import assert from 'node:assert';
import crypto from 'node:crypto';
import worker from '../src/index.js';

let pass = 0, fail = 0;
async function test(name, fn) {
  try {
    await fn();
    pass++;
    console.log(`[PASS] ${name}`);
  } catch (err) {
    fail++;
    console.error(`[FAIL] ${name}:`, err.message);
  }
}

function b64url(input) {
  const buf = Buffer.isBuffer(input) ? input : Buffer.from(input);
  return buf.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

// Minimal CBOR encoder for generating real WebAuthn attestationObject & COSE keys in tests
function cborEncode(val) {
  function encodeHeader(major, len) {
    const m = major << 5;
    if (len < 24) return Buffer.from([m | len]);
    if (len <= 0xff) return Buffer.from([m | 24, len]);
    if (len <= 0xffff) {
      const b = Buffer.alloc(3);
      b[0] = m | 25;
      b.writeUInt16BE(len, 1);
      return b;
    }
    const b = Buffer.alloc(5);
    b[0] = m | 26;
    b.writeUInt32BE(len, 1);
    return b;
  }
  if (typeof val === 'number') {
    return val >= 0 ? encodeHeader(0, val) : encodeHeader(1, -1 - val);
  }
  if (Buffer.isBuffer(val) || val instanceof Uint8Array) {
    const buf = Buffer.from(val);
    return Buffer.concat([encodeHeader(2, buf.length), buf]);
  }
  if (typeof val === 'string') {
    const buf = Buffer.from(val, 'utf8');
    return Buffer.concat([encodeHeader(3, buf.length), buf]);
  }
  if (val instanceof Map) {
    const parts = [encodeHeader(5, val.size)];
    for (const [k, v] of val.entries()) {
      parts.push(cborEncode(k), cborEncode(v));
    }
    return Buffer.concat(parts);
  }
  throw new Error('Unsupported CBOR test type');
}

function buildAuthData({ rpId, flags, signCount, credIdBuf, coseKeyBuf }) {
  const rpIdHash = crypto.createHash('sha256').update(rpId).digest();
  const header = Buffer.alloc(5);
  header[0] = flags;
  header.writeUInt32BE(signCount, 1);
  if (!credIdBuf) return Buffer.concat([rpIdHash, header]);
  const aaguid = Buffer.alloc(16, 0x11);
  const credLen = Buffer.alloc(2);
  credLen.writeUInt16BE(credIdBuf.length, 0);
  return Buffer.concat([rpIdHash, header, aaguid, credLen, credIdBuf, coseKeyBuf]);
}

const mockEnv = {
  FIREBASE_PROJECT_ID: 'harpy-order',
  RTDB_BASE_URL: 'https://harpy-order-default-rtdb.firebaseio.com',
  MASTER_ADMIN_SECRET: 'SuperStrongMasterPass!2026',
  JWT_SIGNING_SECRET: 'jwt-signing-secret-test-64chars-abcdefghijklmnopqrstuvwxyz123456',
  FIREBASE_MASTER_KEY: 'legacy-master-key-fallback',
  ALLOW_LOCALHOST_CORS: 'true'
};

const mockState = {
  rtdb: {
    masterConfig: { founderName: 'Abdelraouf', sessionVersion: 100 }
  }
};

const originalFetch = globalThis.fetch;
globalThis.fetch = async (urlStr, opts = {}) => {
  const u = new URL(urlStr);
  const body = opts.body ? JSON.parse(opts.body) : null;
  if (u.hostname === 'harpy-order-default-rtdb.firebaseio.com') {
    const clean = u.pathname.replace(/^\/+/, '').replace(/\.json$/, '').split('/').filter(Boolean);
    const method = (opts.method || 'GET').toUpperCase();
    if (method === 'GET') {
      let cur = mockState.rtdb;
      for (const p of clean) cur = cur ? cur[p] : undefined;
      return new Response(JSON.stringify(cur === undefined ? null : cur), { status: 200 });
    }
    if (method === 'PUT' || method === 'PATCH') {
      let cur = mockState.rtdb;
      for (let i = 0; i < clean.length - 1; i++) {
        cur[clean[i]] = cur[clean[i]] || {};
        cur = cur[clean[i]];
      }
      const last = clean[clean.length - 1];
      if (method === 'PATCH' && cur[last] && typeof cur[last] === 'object' && typeof body === 'object') {
        Object.assign(cur[last], body);
      } else {
        cur[last] = body;
      }
      return new Response(JSON.stringify(body), { status: 200 });
    }
    if (method === 'DELETE') {
      let cur = mockState.rtdb;
      for (let i = 0; i < clean.length - 1; i++) cur = cur ? cur[clean[i]] : undefined;
      if (cur) delete cur[clean[clean.length - 1]];
      return new Response('null', { status: 200 });
    }
  }
  return new Response(JSON.stringify({ error: 'Unmocked ' + urlStr }), { status: 500 });
};

const ORIGIN = 'https://harpymenu.com';
const RP_ID = 'harpymenu.com';

// Generate real ES256 (P-256) keypair simulating a phone passkey authenticator
const ecPair = crypto.generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
const jwkPub = ecPair.publicKey.export({ format: 'jwk' });
const coseKeyMap = new Map([
  [1, 2],    // kty: EC2
  [3, -7],   // alg: ES256
  [-1, 1],   // crv: P-256
  [-2, Buffer.from(jwkPub.x, 'base64url')],
  [-3, Buffer.from(jwkPub.y, 'base64url')]
]);
const coseKeyBuf = cborEncode(coseKeyMap);
const credIdBuf = crypto.randomBytes(32);
const credIdB64 = b64url(credIdBuf);

let masterToken = '';
let registeredPkId = '';

await test('Login with password to obtain Master Bearer JWT for registration', async () => {
  const r = await worker.fetch(new Request('https://api.harpymenu.com/api/master/login', {
    method: 'POST',
    headers: { Origin: ORIGIN, 'CF-Connecting-IP': '10.0.0.1', 'Content-Type': 'application/json' },
    body: JSON.stringify({ password: mockEnv.MASTER_ADMIN_SECRET })
  }), mockEnv);
  assert.strictEqual(r.status, 200);
  const d = await r.json();
  assert.ok(d.token);
  masterToken = d.token;
});

await test('Passkey status initially reports available: false', async () => {
  const r = await worker.fetch(new Request('https://api.harpymenu.com/api/master/passkey/status', {
    method: 'POST',
    headers: { Origin: ORIGIN, 'Content-Type': 'application/json' },
    body: '{}'
  }), mockEnv);
  assert.strictEqual(r.status, 200);
  const d = await r.json();
  assert.strictEqual(d.available, false);
  assert.strictEqual(d.count, 0);
  assert.strictEqual(d.rpId, RP_ID);
});

await test('Register options rejects unauthenticated requests', async () => {
  const r = await worker.fetch(new Request('https://api.harpymenu.com/api/master/passkeys/register/options', {
    method: 'POST',
    headers: { Origin: ORIGIN, 'Content-Type': 'application/json' },
    body: '{}'
  }), mockEnv);
  assert.strictEqual(r.status, 401);
});

let regChallengeToken = '';
let regChallenge = '';
await test('Register options returns valid WebAuthn creation options', async () => {
  const r = await worker.fetch(new Request('https://api.harpymenu.com/api/master/passkeys/register/options', {
    method: 'POST',
    headers: { Origin: ORIGIN, Authorization: `Bearer ${masterToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ deviceName: 'iPhone Test' })
  }), mockEnv);
  assert.strictEqual(r.status, 200);
  const d = await r.json();
  assert.ok(d.challengeToken);
  assert.strictEqual(d.options.rp.id, RP_ID);
  assert.strictEqual(d.options.authenticatorSelection.userVerification, 'required');
  regChallengeToken = d.challengeToken;
  regChallenge = d.options.challenge;
});

await test('Register verify accepts real ES256 attestationObject and saves JWK', async () => {
  const clientDataJSON = Buffer.from(JSON.stringify({
    type: 'webauthn.create',
    challenge: regChallenge,
    origin: ORIGIN,
    crossOrigin: false
  }));
  // Flags: UP (0x01) | UV (0x04) | AT (0x40) = 0x45
  const authData = buildAuthData({ rpId: RP_ID, flags: 0x45, signCount: 5, credIdBuf, coseKeyBuf });
  const attObj = cborEncode(new Map([
    ['fmt', 'none'],
    ['attStmt', new Map()],
    ['authData', authData]
  ]));

  const r = await worker.fetch(new Request('https://api.harpymenu.com/api/master/passkeys/register/verify', {
    method: 'POST',
    headers: { Origin: ORIGIN, Authorization: `Bearer ${masterToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      challengeToken: regChallengeToken,
      deviceName: 'iPhone Abdelraouf',
      credential: {
        id: credIdB64,
        rawId: credIdB64,
        type: 'public-key',
        response: {
          attestationObject: b64url(attObj),
          clientDataJSON: b64url(clientDataJSON),
          transports: ['internal', 'hybrid']
        }
      }
    })
  }), mockEnv);
  assert.strictEqual(r.status, 200);
  const d = await r.json();
  assert.strictEqual(d.ok, true);
  assert.strictEqual(d.passkey.deviceName, 'iPhone Abdelraouf');
  assert.strictEqual(d.passkey.rpId, RP_ID);
  assert.strictEqual('jwk' in d.passkey, false);
  registeredPkId = d.passkey.id;
});

await test('Register verify rejects replayed challengeToken', async () => {
  const r = await worker.fetch(new Request('https://api.harpymenu.com/api/master/passkeys/register/verify', {
    method: 'POST',
    headers: { Origin: ORIGIN, Authorization: `Bearer ${masterToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      challengeToken: regChallengeToken,
      deviceName: 'Replay',
      credential: {
        id: credIdB64,
        rawId: credIdB64,
        type: 'public-key',
        response: { attestationObject: 'AA', clientDataJSON: 'AA' }
      }
    })
  }), mockEnv);
  assert.strictEqual(r.status, 400);
});

await test('Passkey status & list reflect registered device without exposing JWK', async () => {
  const rs = await worker.fetch(new Request('https://api.harpymenu.com/api/master/passkey/status', {
    method: 'POST',
    headers: { Origin: ORIGIN, 'Content-Type': 'application/json' },
    body: '{}'
  }), mockEnv);
  const ds = await rs.json();
  assert.strictEqual(ds.available, true);
  assert.strictEqual(ds.count, 1);

  const rl = await worker.fetch(new Request('https://api.harpymenu.com/api/master/passkeys', {
    method: 'GET',
    headers: { Origin: ORIGIN, Authorization: `Bearer ${masterToken}` }
  }), mockEnv);
  assert.strictEqual(rl.status, 200);
  const dl = await rl.json();
  assert.strictEqual(dl.passkeys.length, 1);
  assert.strictEqual(dl.passkeys[0].id, registeredPkId);
  assert.strictEqual('jwk' in dl.passkeys[0], false);

  const rCfg = await worker.fetch(new Request('https://api.harpymenu.com/api/master/rtdb', {
    method: 'POST',
    headers: { Origin: ORIGIN, Authorization: `Bearer ${masterToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ path: 'masterConfig.json', method: 'GET' })
  }), mockEnv);
  const dCfg = await rCfg.json();
  assert.strictEqual(dCfg.data.passkeyCount, 1);
  assert.strictEqual('passkeys' in dCfg.data, false);
  assert.strictEqual('passkeyChallenges' in dCfg.data, false);
});

function signAssertion({ challenge, signCount, privKey = ecPair.privateKey, origin = ORIGIN, flags = 0x05 }) {
  const clientDataJSON = Buffer.from(JSON.stringify({
    type: 'webauthn.get',
    challenge,
    origin,
    crossOrigin: false
  }));
  const authData = buildAuthData({ rpId: RP_ID, flags, signCount });
  const clientHash = crypto.createHash('sha256').update(clientDataJSON).digest();
  const signedData = Buffer.concat([authData, clientHash]);
  const signature = crypto.sign('sha256', signedData, privKey); // ASN.1 DER
  return {
    id: credIdB64,
    rawId: credIdB64,
    type: 'public-key',
    response: {
      authenticatorData: b64url(authData),
      clientDataJSON: b64url(clientDataJSON),
      signature: b64url(signature)
    }
  };
}

await test('Passkey login succeeds with valid ES256 DER signature and updates signCount', async () => {
  const optRes = await worker.fetch(new Request('https://api.harpymenu.com/api/master/passkey/login/options', {
    method: 'POST',
    headers: { Origin: ORIGIN, 'Content-Type': 'application/json' },
    body: '{}'
  }), mockEnv);
  assert.strictEqual(optRes.status, 200);
  const optData = await optRes.json();
  assert.strictEqual(optData.options.allowCredentials[0].id, credIdB64);

  const credential = signAssertion({ challenge: optData.options.challenge, signCount: 6 });
  const vRes = await worker.fetch(new Request('https://api.harpymenu.com/api/master/passkey/login/verify', {
    method: 'POST',
    headers: { Origin: ORIGIN, 'CF-Connecting-IP': '10.0.0.2', 'Content-Type': 'application/json' },
    body: JSON.stringify({ challengeToken: optData.challengeToken, credential })
  }), mockEnv);
  assert.strictEqual(vRes.status, 200);
  const vData = await vRes.json();
  assert.strictEqual(vData.ok, true);
  assert.ok(vData.token && vData.token.includes('.'));
  assert.strictEqual(vData.passkey.id, registeredPkId);
  assert.strictEqual(mockState.rtdb.masterConfig.passkeys[registeredPkId].signCount, 6);
  assert.ok(mockState.rtdb.masterConfig.passkeys[registeredPkId].lastUsedAt > 0);
});

await test('Passkey login rejects wrong signature and signCount regression', async () => {
  // Wrong private key
  const opt1 = await (await worker.fetch(new Request('https://api.harpymenu.com/api/master/passkey/login/options', {
    method: 'POST',
    headers: { Origin: ORIGIN, 'Content-Type': 'application/json' },
    body: '{}'
  }), mockEnv)).json();
  const wrongKey = crypto.generateKeyPairSync('ec', { namedCurve: 'prime256v1' }).privateKey;
  const rBadSig = await worker.fetch(new Request('https://api.harpymenu.com/api/master/passkey/login/verify', {
    method: 'POST',
    headers: { Origin: ORIGIN, 'CF-Connecting-IP': '10.0.0.3', 'Content-Type': 'application/json' },
    body: JSON.stringify({
      challengeToken: opt1.challengeToken,
      credential: signAssertion({ challenge: opt1.options.challenge, signCount: 7, privKey: wrongKey })
    })
  }), mockEnv);
  assert.strictEqual(rBadSig.status, 401);

  // Regressed signCount (<= stored 6)
  const opt2 = await (await worker.fetch(new Request('https://api.harpymenu.com/api/master/passkey/login/options', {
    method: 'POST',
    headers: { Origin: ORIGIN, 'Content-Type': 'application/json' },
    body: '{}'
  }), mockEnv)).json();
  const rReplayCount = await worker.fetch(new Request('https://api.harpymenu.com/api/master/passkey/login/verify', {
    method: 'POST',
    headers: { Origin: ORIGIN, 'CF-Connecting-IP': '10.0.0.3', 'Content-Type': 'application/json' },
    body: JSON.stringify({
      challengeToken: opt2.challengeToken,
      credential: signAssertion({ challenge: opt2.options.challenge, signCount: 6 })
    })
  }), mockEnv);
  assert.strictEqual(rReplayCount.status, 401);
});

await test('DELETE /api/master/passkeys/:id revokes device immediately', async () => {
  const rDel = await worker.fetch(new Request(`https://api.harpymenu.com/api/master/passkeys/${registeredPkId}`, {
    method: 'DELETE',
    headers: { Origin: ORIGIN, Authorization: `Bearer ${masterToken}` }
  }), mockEnv);
  assert.strictEqual(rDel.status, 200);

  const rs = await (await worker.fetch(new Request('https://api.harpymenu.com/api/master/passkey/status', {
    method: 'POST',
    headers: { Origin: ORIGIN, 'Content-Type': 'application/json' },
    body: '{}'
  }), mockEnv)).json();
  assert.strictEqual(rs.available, false);
  assert.strictEqual(rs.count, 0);

  const rOpt = await worker.fetch(new Request('https://api.harpymenu.com/api/master/passkey/login/options', {
    method: 'POST',
    headers: { Origin: ORIGIN, 'Content-Type': 'application/json' },
    body: '{}'
  }), mockEnv);
  assert.strictEqual(rOpt.status, 404);
});

globalThis.fetch = originalFetch;
console.log(`\nPasskey WebAuthn Unit Tests: ${pass} PASSED, ${fail} FAILED`);
if (fail > 0) process.exit(1);
