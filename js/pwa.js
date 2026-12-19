// ===================================================================
// Order PWA Engine — Native App Experience & Smart Update System
// Version 31.0 — Chic In-App Updates, Instant Branding & WebAPK Integrity
// ===================================================================

(function() {
  'use strict';

  if (window.__isPortfolio) {
    return;
  }

  let deferredPrompt = null;
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;

  const isAdmin = window.location.pathname.includes('admin') || 
                  window.location.search.includes('admin') || 
                  window.location.href.includes('admin') || 
                  document.title.includes('Admin') || 
                  document.title.includes('إدارة');

  const getActiveSlug = () => {
    return (
      window.__harpySlug ||
      (new URLSearchParams(window.location.search)).get('m') ||
      localStorage.getItem('harpy_active_slug') ||
      localStorage.getItem('harpy_admin_active_slug') ||
      localStorage.getItem('harpy_customer_installed_slug') ||
      'king'
    ).toLowerCase().trim();
  };
  let slug = getActiveSlug();

  // Resolve Store Branding for Native App Identity
  let storeName = '';
  let storeLogo = '';
  try {
    const cached = localStorage.getItem('harpy_' + slug + '_settings');
    if (cached) {
      const parsed = JSON.parse(cached);
      if (parsed) {
        if (parsed.storeName) storeName = parsed.storeName;
        if (!storeName && parsed.name) storeName = parsed.name;
        if (parsed.logo) storeLogo = parsed.logo;
      }
    }
  } catch(e) {}

  const MENU_ICON_URL = './assets/icons/order-icon-512.png';
  const ADMIN_ICON_URL = './assets/icons/admin-icon-512.png';
  const MENU_ICON_192 = './assets/icons/order-icon-192.png';
  const ADMIN_ICON_192 = './assets/icons/admin-icon-192.png';
  const fallbackIcon = isAdmin ? ADMIN_ICON_URL : MENU_ICON_URL;

  let appName = isAdmin ? 'Admin' : 'Order';
  let appDisplayName = appName;
  let appIcon = isAdmin ? ADMIN_ICON_URL : MENU_ICON_URL;
  const storageKey = 'pwa_installed_' + (isAdmin ? ('admin_' + slug) : ('menu_' + slug));

  // ── Branding Validation (Standard Platform Branding Always Valid) ──
  function hasValidBranding() {
    return true;
  }

  // ── CSS Keyframe Animations Injection ────────────────────────
  function ensurePwaStyles() {
    if (document.getElementById('harpy-pwa-animations')) return;
    const style = document.createElement('style');
    style.id = 'harpy-pwa-animations';
    style.textContent = `
      @keyframes pwaSlideUp {
        0% { transform: translateX(-50%) translateY(140%); opacity: 0; }
        100% { transform: translateX(-50%) translateY(0); opacity: 1; }
      }
      @keyframes pwaSlideDown {
        0% { transform: translateX(-50%) translateY(0); opacity: 1; }
        100% { transform: translateX(-50%) translateY(160%); opacity: 0; }
      }
      @keyframes pwaUpdateFadeIn {
        0% { transform: translateX(-50%) translateY(-24px) scale(0.96); opacity: 0; }
        100% { transform: translateX(-50%) translateY(0) scale(1); opacity: 1; }
      }
      @keyframes pwaUpdateFadeOut {
        0% { transform: translateX(-50%) translateY(0) scale(1); opacity: 1; }
        100% { transform: translateX(-50%) translateY(-24px) scale(0.96); opacity: 0; }
      }
      @keyframes harpyPulseGlow {
        0%, 100% { opacity: 1; transform: scale(1); box-shadow: 0 0 10px var(--primary); }
        50% { opacity: 0.55; transform: scale(0.88); box-shadow: 0 0 4px var(--primary); }
      }
    `;
    document.head.appendChild(style);
  }
  ensurePwaStyles();

  // ── 1. Real-Time PWA Branding Engine ────────────────────────
  // Updates in-app banner, iOS Touch Icon, and page branding dynamically
  // Ensures authentic HTTPS manifest is ALWAYS used so Google Play WebAPK builds natively WITHOUT any Chrome badge
  function updatePwaBranding(customSettings = null) {
    try {
      slug = getActiveSlug();
      if (customSettings) {
        if ('storeName' in customSettings || 'name' in customSettings) {
          storeName = (customSettings.storeName || customSettings.name || '').trim();
        }
        if ('logo' in customSettings) {
          storeLogo = (customSettings.logo || '').trim();
        }
      }

      appName = isAdmin ? 'Admin' : 'Order';
      appDisplayName = appName;
      appIcon = isAdmin ? ADMIN_ICON_URL : MENU_ICON_URL;

      // Update in-app install banner UI in real-time
      const bannerTitle = document.getElementById('pwa-banner-title');
      const bannerImg = document.getElementById('pwa-banner-img');
      if (bannerTitle && appDisplayName) bannerTitle.textContent = appDisplayName;
      if (bannerImg && appIcon) {
        bannerImg.src = appIcon;
      }

      // Dynamic manifest resolution with authentic standardized identity
      const isNight = document.documentElement.getAttribute('data-theme') === 'dark';
      const cleanPrimary = (storeName || (slug === 'king' ? 'كينج' : slug || 'المطعم')).split('|')[0].trim();
      const finalAppName = isAdmin 
        ? `${cleanPrimary} | لوحة الإدارة` 
        : `${cleanPrimary} | قائمة الطعام`;
      const finalShortName = isAdmin
        ? `إدارة ${cleanPrimary}`
        : cleanPrimary;

      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) metaTheme.setAttribute('content', isNight ? '#12100E' : '#FAF7F2');
      let metaNav = document.querySelector('meta[name="navigation-bar-color"]');
      if (!metaNav) {
        metaNav = document.createElement('meta');
        metaNav.setAttribute('name', 'navigation-bar-color');
        document.head.appendChild(metaNav);
      }
      metaNav.setAttribute('content', isNight ? '#12100E' : '#FAF7F2');

      const manifestObj = {
        id: isAdmin ? (`/admin/?m=${slug}`) : (`/order/?m=${slug}`),
        name: finalAppName,
        short_name: finalShortName,
        description: isAdmin ? `${cleanPrimary} - لوحة الإدارة وتجهيز الطلبات` : `${cleanPrimary} - المنيو الذكي وطلب الأوردر`,
        start_url: isAdmin ? `./admin/?m=${slug}` : `./order/?m=${slug}`,
        scope: isAdmin ? `./admin/` : `./order/`,
        display: "standalone",
        background_color: isNight ? "#12100E" : "#FAF7F2",
        theme_color: isNight ? "#12100E" : "#FAF7F2",
        orientation: "portrait",
        icons: [
          {
            src: appIcon,
            sizes: "512x512",
            type: "image/png",
            purpose: "any"
          },
          {
            src: isAdmin ? ADMIN_ICON_192 : MENU_ICON_192,
            sizes: "192x192",
            type: "image/png",
            purpose: "any"
          },
          {
            src: appIcon,
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable"
          }
        ]
      };

      const authenticHref = isAdmin 
        ? `admin-manifest-${slug}.json?v=94.2` 
        : `manifest-${slug}.json?v=94.2`;

      let manifestLink = document.querySelector('link[rel="manifest"]');
      if (!manifestLink) {
        manifestLink = document.createElement('link');
        manifestLink.rel = 'manifest';
        manifestLink.href = authenticHref;
        document.head.appendChild(manifestLink);
      } else if (manifestLink.getAttribute('href') !== authenticHref) {
        manifestLink.setAttribute('href', authenticHref);
      }

      if (navigator.serviceWorker) {
        const sendMsg = (worker) => {
          try {
            if (worker) {
              worker.postMessage({
                type: 'SET_DYNAMIC_MANIFEST',
                slug: slug,
                isAdmin: isAdmin,
                manifest: manifestObj
              });
            }
          } catch(e) {}
        };
        if (navigator.serviceWorker.controller) {
          sendMsg(navigator.serviceWorker.controller);
        } else if (navigator.serviceWorker.ready) {
          navigator.serviceWorker.ready.then(reg => {
            if (reg && reg.active) sendMsg(reg.active);
          }).catch(() => {});
        }
      }

      // Update Apple iOS Safari home screen icon, favicon & titles dynamically
      try {
        let appleTouch = document.querySelector('link[rel="apple-touch-icon"]');
        if (!appleTouch) {
          appleTouch = document.createElement('link');
          appleTouch.rel = 'apple-touch-icon';
          document.head.appendChild(appleTouch);
        }
        appleTouch.href = appIcon;
        let favicon = document.querySelector('link[rel="icon"]');
        if (favicon) favicon.href = appIcon;
      } catch(e) {}

      if (storeName) {
        try {
          document.title = isAdmin ? `لوحة تحكم: ${storeName}` : `منيو: ${storeName}`;
          let appleTitle = document.querySelector('meta[name="apple-mobile-web-app-title"]');
          if (appleTitle) appleTitle.content = appName;
          let appMeta = document.querySelector('meta[name="application-name"]');
          if (appMeta) appMeta.content = appName;
        } catch(e) {}
      }

      // Dynamic Open Graph & Twitter Social Preview Tags update in real time
      try {
        const updateMeta = (prop, val, isName) => {
          if (!val) return;
          const selector = isName ? `meta[name="${prop}"]` : `meta[property="${prop}"]`;
          let el = document.querySelector(selector);
          if (!el) {
            el = document.createElement('meta');
            if (isName) el.setAttribute('name', prop);
            else el.setAttribute('property', prop);
            document.head.appendChild(el);
          }
          el.setAttribute('content', val);
        };

        const resolvedName = cleanPrimary || storeName || (slug === 'king' ? 'كينج' : slug);
        const resolvedLogo = (storeLogo && (storeLogo.startsWith('http://') || storeLogo.startsWith('https://')))
          ? storeLogo 
          : (appIcon && appIcon.startsWith('http') ? appIcon : 'https://harpymenu.com/assets/brand/og_banner.png');
        
        const socialTitle = isAdmin 
          ? `لوحة إدارة ${resolvedName} — Harpy Admin`
          : `منيو ${resolvedName} — قائمة الطعام والطلبات`;
        
        const customTagline = (customSettings && (customSettings.storeTagline || customSettings.description || customSettings.aboutText)) || '';
        const socialDesc = customTagline || (isAdmin 
          ? `لوحة التحكم السحابية لإدارة طلبات ${resolvedName} وقوائم الطعام والمبيعات.`
          : `تصفح قائمة طعام ${resolvedName} وأشهى الوجبات، واطلب أونلاين مباشرة عبر واتساب.`);

        const cleanSocialUrl = isAdmin 
          ? `https://harpymenu.com/admin/${encodeURIComponent(slug)}`
          : `https://harpymenu.com/${encodeURIComponent(slug)}`;

        updateMeta('og:title', socialTitle);
        updateMeta('og:description', socialDesc);
        updateMeta('og:image', resolvedLogo);
        updateMeta('og:url', cleanSocialUrl);
        updateMeta('og:site_name', resolvedName);

        updateMeta('twitter:card', isAdmin ? 'summary' : 'summary_large_image', true);
        updateMeta('twitter:title', socialTitle, true);
        updateMeta('twitter:description', socialDesc, true);
        updateMeta('twitter:image', resolvedLogo, true);
      } catch(ogErr) {
        console.warn('[PWA] Social meta update error:', ogErr);
      }

      // Sync install UI buttons and banner with updated branding
      if (typeof updateInstallUI === 'function') {
        updateInstallUI();
      }
    } catch (err) {
      console.warn('[PWA] Branding update error:', err);
    }
  }
  updatePwaBranding();

  // ── 2. Clean Update Engine (Handles Code Updates & Live Store Name Updates) ───
  const CURRENT_PWA_BUILD = 'v195.0';

  function isUpdateAlreadyHandled() {
    try {
      const applied = localStorage.getItem('harpy_pwa_build_applied');
      const dismissed = localStorage.getItem('harpy_pwa_build_dismissed');
      return (applied === CURRENT_PWA_BUILD || dismissed === CURRENT_PWA_BUILD);
    } catch(e) {
      return false;
    }
  }

  function showUpdateNotification(updateData = {}) {
    const isNameChange = (updateData.reason === 'name_change');
    // For standard code builds, respect dismissal. For store name changes, ALWAYS show!
    if (!isNameChange && isUpdateAlreadyHandled()) return;

    // Clean any existing modal
    const prevModal = document.getElementById('harpy-pwa-update-modal');
    if (prevModal) {
      try { prevModal.remove(); } catch(e) {}
    }
    const prevBackdrop = document.getElementById('harpy-pwa-update-backdrop');
    if (prevBackdrop) {
      try { prevBackdrop.remove(); } catch(e) {}
    }

    ensurePwaStyles();

    const currentSlug = updateData.slug || getActiveSlug();
    const displayLogo = isAdmin ? ADMIN_ICON_URL : MENU_ICON_URL;
    const targetName = updateData.newName || storeName || (isAdmin ? 'لوحة التحكم' : 'المطعم');
    const cleanPrimary = (targetName || (currentSlug === 'king' ? 'كينج' : currentSlug)).split('|')[0].trim();

    const headline = isNameChange
      ? (isAdmin ? `تحديث اسم لوحة الإدارة: ${cleanPrimary}` : `تحديث تطبيق: ${cleanPrimary}`)
      : (isAdmin ? `تحديث لوحة تحكم: ${cleanPrimary}` : `تحديث تطبيق: ${cleanPrimary}`);

    const subText = isNameChange
      ? `تم تحديث اسم المطعم إلى "${cleanPrimary}". انقر لتحديث اسم وهوية التطبيق على هاتفك فوراً.`
      : `يتوفر إصدار أحدث لتحسين استقرار وسرعة التطبيق.`;

    const btnText = isNameChange
      ? `تحديث اسم وهوية التطبيق الآن`
      : `تحديث التطبيق الآن`;

    const backdrop = document.createElement('div');
    backdrop.id = 'harpy-pwa-update-backdrop';
    backdrop.style.cssText = 'position: fixed; inset: 0; z-index: 999998; background: var(--overlay-backdrop); backdrop-filter: blur(5px); -webkit-backdrop-filter: blur(5px); opacity: 0; transition: opacity 0.3s ease;';

    const card = document.createElement('div');
    card.id = 'harpy-pwa-update-modal';
    card.style.cssText = `
      position: fixed;
      top: 20px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 999999;
      width: calc(100% - 24px);
      max-width: 440px;
      background: var(--surface); border: 1px solid var(--border-strong);
      border: 1.5px solid var(--border);
      border-radius: 20px;
      padding: 18px 20px;
      box-shadow: var(--shadow-lg);
      color: var(--text-main);
      direction: rtl;
      font-family: inherit;
      box-sizing: border-box;
      animation: pwaUpdateFadeIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    `;

    card.innerHTML = `
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:12px;">
        <div style="display:inline-flex; align-items:center; gap:6px; background:var(--primary-subtle); border:1px solid var(--border); padding:4px 11px; border-radius:20px; font-size:12px; font-weight:800; color:var(--primary-text);">
          <span style="width:7px; height:7px; border-radius:50%; background:var(--primary); display:inline-block;"></span>
          ${isNameChange ? 'تحديث هوية التطبيق' : 'تحديث جديد متوفر'}
        </div>
        <button id="btn-update-card-close" style="background:transparent; border:none; color:var(--text-muted); cursor:pointer; font-size:17px; width:28px; height:28px; display:flex; align-items:center; justify-content:center; border-radius:8px;" title="إغلاق"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></button>
      </div>
      <div style="display:flex; align-items:center; gap:12px; margin-bottom:14px;">
        <div style="position:relative; width:48px; height:48px; border-radius:14px; overflow:hidden; flex-shrink:0; background:var(--surface-raised); border:1.5px solid var(--border); box-shadow:var(--shadow-sm);">
          <img src="${displayLogo}" alt="${cleanPrimary}" style="width:100%; height:100%; object-fit:cover; display:block;" onerror="this.src='${fallbackIcon}'">
        </div>
        <div style="flex:1; min-width:0;">
          <div style="font-size:14.5px; font-weight:800; color:var(--text-main); line-height:1.35; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
            ${headline}
          </div>
          <div style="font-size:11.8px; color:var(--text-body); font-weight:500; margin-top:3px; line-height:1.4;">
            ${subText}
          </div>
        </div>
      </div>
      <div style="display:flex; align-items:center; gap:8px;">
        <button id="btn-update-apply-now" style="flex:1; background:var(--primary); color:var(--text-on-primary); border:none; border-radius:12px; padding:11px 16px; font-size:13px; font-weight:800; cursor:pointer; font-family:inherit; box-shadow:var(--shadow-sm); display:flex; align-items:center; justify-content:center; gap:6px;">
          <span>${btnText}</span>
        </button>
        <button id="btn-update-dismiss" style="background:var(--surface-raised); color:var(--text-muted); border:1px solid var(--border); border-radius:12px; padding:11px 16px; font-size:12.5px; font-weight:700; cursor:pointer; font-family:inherit;">
          لاحقاً
        </button>
      </div>
    `;

    document.body.appendChild(backdrop);
    document.body.appendChild(card);
    requestAnimationFrame(() => { backdrop.style.opacity = '1'; });

    const dismissHandler = () => {
      if (!isNameChange) {
        try { localStorage.setItem('harpy_pwa_build_dismissed', CURRENT_PWA_BUILD); } catch(e) {}
      }
      card.style.animation = 'pwaUpdateFadeOut 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards';
      backdrop.style.opacity = '0';
      setTimeout(() => {
        try { card.remove(); backdrop.remove(); } catch(e) {}
      }, 300);
    };

    document.getElementById('btn-update-card-close').addEventListener('click', dismissHandler);
    document.getElementById('btn-update-dismiss').addEventListener('click', dismissHandler);
    backdrop.addEventListener('click', dismissHandler);

    document.getElementById('btn-update-apply-now').addEventListener('click', async () => {
      const applyBtn = document.getElementById('btn-update-apply-now');
      if (applyBtn) {
        applyBtn.disabled = true;
        applyBtn.innerHTML = `<span>جاري تحديث هوية التطبيق...</span>`;
      }

      const activeSlug = updateData.slug || getActiveSlug();
      const updatedName = targetName;
      const cleanPrimary = (updatedName || (activeSlug === 'king' ? 'كينج' : activeSlug)).split('|')[0].trim();
      const finalAppName = isAdmin ? `${cleanPrimary} | لوحة الإدارة` : `${cleanPrimary} | قائمة الطعام`;
      const finalShortName = isAdmin ? `إدارة ${cleanPrimary}` : cleanPrimary;

      try {
        localStorage.setItem('harpy_known_store_name_' + activeSlug, updatedName);
        localStorage.setItem('harpy_pwa_build_applied', CURRENT_PWA_BUILD);
        localStorage.removeItem('harpy_pwa_build_dismissed');
      } catch(e) {}

      // Synthesize dynamic manifest object
      const isNight = document.documentElement.getAttribute('data-theme') === 'dark';
      const manifestObj = {
        id: isAdmin ? (`/admin/?m=${activeSlug}`) : (`/order/?m=${activeSlug}`),
        name: finalAppName,
        short_name: finalShortName,
        description: isAdmin ? `${cleanPrimary} - لوحة الإدارة وتجهيز الطلبات` : `${cleanPrimary} - المنيو الذكي وطلب الأوردر`,
        start_url: isAdmin ? `./admin/?m=${activeSlug}` : `./order/?m=${activeSlug}`,
        scope: isAdmin ? `./admin/` : `./order/`,
        display: "standalone",
        background_color: isNight ? "#12100E" : "#FAF7F2",
        theme_color: isNight ? "#12100E" : "#FAF7F2",
        orientation: "portrait",
        icons: [
          { src: appIcon, sizes: "512x512", type: "image/png", purpose: "any" },
          { src: isAdmin ? ADMIN_ICON_192 : MENU_ICON_192, sizes: "192x192", type: "image/png", purpose: "any" },
          { src: appIcon, sizes: "512x512", type: "image/png", purpose: "maskable" }
        ]
      };

      // Refresh manifest tag in DOM with unique cache-buster URL
      const ts = Date.now();
      const authenticHref = isAdmin 
        ? `admin-manifest-${activeSlug}.json?v=${ts}&name=${encodeURIComponent(cleanPrimary)}` 
        : `manifest-${activeSlug}.json?v=${ts}&name=${encodeURIComponent(cleanPrimary)}`;

      let manifestLink = document.querySelector('link[rel="manifest"]');
      if (manifestLink) {
        manifestLink.setAttribute('href', authenticHref);
      }

      // Update in-page identity
      document.title = isAdmin ? `إدارة: ${cleanPrimary}` : `منيو: ${cleanPrimary}`;
      const appNameMeta = document.querySelector('meta[name="application-name"]');
      if (appNameMeta) appNameMeta.content = finalShortName;
      const appleTitleMeta = document.querySelector('meta[name="apple-mobile-web-app-title"]');
      if (appleTitleMeta) appleTitleMeta.content = finalShortName;

      // Broadcast to Service Worker
      userRequestedSwReload = true;
      if (navigator.serviceWorker && navigator.serviceWorker.controller) {
        navigator.serviceWorker.controller.postMessage({
          type: 'SET_DYNAMIC_MANIFEST',
          slug: activeSlug,
          isAdmin: isAdmin,
          manifest: manifestObj
        });
        navigator.serviceWorker.controller.postMessage({ type: 'SKIP_WAITING' });
      }

      if (window.__swRegistration) {
        try { await window.__swRegistration.update(); } catch(e) {}
      }

      showToast(`تم تحديث اسم وهوية التطبيق بنجاح!`);
      card.style.animation = 'pwaUpdateFadeOut 0.25s forwards';
      backdrop.style.opacity = '0';
      setTimeout(() => {
        try { card.remove(); backdrop.remove(); } catch(e) {}
        window.location.reload();
      }, 350);
    });
  }

  window.showUpdateNotification = showUpdateNotification;

  window.triggerPwaIdentityUpdate = function(newName) {
    const curSlug = getActiveSlug();
    const cleanName = (newName || '').trim();
    if (!cleanName) return;
    showUpdateNotification({
      slug: curSlug,
      newName: cleanName,
      reason: 'name_change'
    });
  };

  // ── 3. Listen for Store Settings Live Updates ──
  function checkNameChangeUpdate(settings) {
    if (!settings || (!settings.storeName && !settings.name)) return;
    const curSlug = getActiveSlug();
    const newName = (settings.storeName || settings.name || '').trim();
    if (!newName) return;

    const knownKey = 'harpy_known_store_name_' + curSlug;
    const lastKnown = localStorage.getItem(knownKey);

    if (lastKnown && lastKnown !== newName) {
      console.log(`[PWA] Store name changed from "${lastKnown}" to "${newName}". Prompting update.`);
      showUpdateNotification({
        slug: curSlug,
        newName: newName,
        oldName: lastKnown,
        reason: 'name_change'
      });
    } else if (!lastKnown) {
      localStorage.setItem(knownKey, newName);
    }
  }

  window.addEventListener('harpy_settings_updated', (e) => {
    if (e && e.detail) {
      updatePwaBranding(e.detail);
      checkNameChangeUpdate(e.detail);
    }
  });
  window.addEventListener('store_settings_updated', () => {
    try {
      const s = JSON.parse(localStorage.getItem('harpy_' + getActiveSlug() + '_settings') || '{}');
      if (s) {
        updatePwaBranding(s);
        checkNameChangeUpdate(s);
      }
    } catch(e) {}
  });

  window.updatePwaBranding = updatePwaBranding;
  window.updateDynamicManifest = updatePwaBranding;

  // ── 4. App Installation State Verification ───────────────────
  function isAppInstalled() {
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || 
                         window.navigator.standalone === true ||
                         document.referrer.includes('android-app://');
    return !!isStandalone;
  }

  function saveStoredIdentity(targetSlug, data) {
    try {
      if (targetSlug && data) {
        localStorage.setItem('harpy_installed_identity_' + targetSlug, JSON.stringify(data));
      }
    } catch(e) {}
  }

  function markAppAsInstalled() {
    try {
      if (isAdmin) {
        localStorage.setItem('harpy_admin_active_slug', slug);
      } else {
        localStorage.setItem('harpy_customer_installed_slug', slug);
      }
      saveStoredIdentity(slug, { storeName: storeName, logo: storeLogo });
    } catch (e) {}
    const banner = document.getElementById('order-pwa-banner');
    if (banner) {
      banner.style.animation = 'pwaSlideDown 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards';
      setTimeout(() => banner.remove(), 350);
    }
  }

  let userRequestedSwReload = false;

  // ── 5. Register Service Worker with Clean Update Engine ───────
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      // Resolve root Service Worker accurately from both root and /order/ or /admin/ subfolders
      const isSubdirApp = /\/(order|admin|menu)(\/|$)/i.test(window.location.pathname);
      const swUrl = isSubdirApp ? '../sw.js' : './sw.js';

      // NEVER forcibly reload the page on background controllerchange — only reload when
      // the user explicitly clicks the Update button! This eliminates random refresh/flicker.
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (userRequestedSwReload) {
          userRequestedSwReload = false;
          window.location.reload();
        }
      });

      navigator.serviceWorker.register(swUrl, { scope: isSubdirApp ? '../' : './', updateViaCache: 'none' })
        .then(reg => {
          window.__swRegistration = reg;

          // If user already updated or dismissed this build, NEVER show
          if (isUpdateAlreadyHandled()) return;

          if (reg.waiting && navigator.serviceWorker.controller) {
            showUpdateNotification({
              slug: getActiveSlug(),
              newName: storeName || 'Order',
              newLogo: isAdmin ? ADMIN_ICON_URL : MENU_ICON_URL,
              isSystemUpdate: true
            });
          }

          reg.addEventListener('updatefound', () => {
            const newWorker = reg.installing;
            if (newWorker) {
              newWorker.addEventListener('statechange', () => {
                if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                  if (!isUpdateAlreadyHandled()) {
                    showUpdateNotification({
                      slug: getActiveSlug(),
                      newName: storeName || 'Order',
                      newLogo: isAdmin ? ADMIN_ICON_URL : MENU_ICON_URL,
                      isSystemUpdate: true
                    });
                  }
                }
              });
            }
          });
        })
        .catch(() => {});
    });
  }

  // ── 6. Capture Android / Desktop Install Prompt ──────────────
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    window.__deferredPWAInstallPrompt = e;
    updateInstallUI();
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    window.__deferredPWAInstallPrompt = null;
    markAppAsInstalled();
    updateInstallUI();
    showToast(`تم تثبيت ${appDisplayName} بنجاح كبرنامج مستقل على جهازك.`);
  });

  // ── 7. Smart Install UI Controller (Header Buttons + Bottom Banner) ──
  function updateInstallUI() {
    const installed = isAppInstalled();
    const valid = hasValidBranding();

    const adminBtn = document.getElementById('btn-admin-install-app');
    const adminDrawerBtn = document.getElementById('btn-admin-drawer-install');
    const menuBtn = document.getElementById('btn-menu-install-app');
    const menuDrawerItem = document.getElementById('account-install-item');
    const banner = document.getElementById('order-pwa-banner');

    if (installed || !valid) {
      if (adminBtn) adminBtn.style.display = 'none';
      if (adminDrawerBtn) adminDrawerBtn.style.display = 'none';
      if (menuBtn) menuBtn.style.display = 'none';
      if (menuDrawerItem) menuDrawerItem.style.display = 'none';
      if (banner) banner.remove();
      return;
    }

    // App is NOT in standalone - Show install buttons
    if (adminBtn && isAdmin) {
      adminBtn.style.display = 'inline-flex';
      const btnText = document.getElementById('btn-admin-install-text');
      if (btnText) btnText.textContent = 'تثبيت التطبيق';
    }
    if (adminDrawerBtn && isAdmin) {
      adminDrawerBtn.style.display = 'flex';
    }
    if (menuBtn && !isAdmin) {
      menuBtn.style.display = 'inline-flex';
      const btnText = document.getElementById('btn-menu-install-text');
      if (btnText) btnText.textContent = 'تثبيت التطبيق';
    }
    if (menuDrawerItem && !isAdmin) {
      menuDrawerItem.style.display = 'flex';
    }

    renderInstallBanner();
  }

  // ── 8. Render In-App Floating Install Banner ─────────────────
  function renderInstallBanner() {
    // Intrusive bottom banner disabled to keep customer menu clean and unobstructed
    const existing = document.getElementById('order-pwa-banner');
    if (existing) existing.remove();
  }

  // ── 9. Celebratory Install Modal Immediately After Saving Settings ───
  function showInstallNowModal(opts = {}) {
    if (isAppInstalled()) return;
    const targetName = (opts.name || storeName || '').trim();
    const targetLogo = isAdmin ? ADMIN_ICON_URL : MENU_ICON_URL;
    if (!hasValidBranding()) return;

    if (document.getElementById('harpy-pwa-install-modal')) return;
    ensurePwaStyles();

    const displayTitle = isAdmin ? 'تطبيق Admin' : 'تطبيق Order';

    const backdrop = document.createElement('div');
    backdrop.id = 'harpy-pwa-install-backdrop';
    backdrop.style.cssText = 'position: fixed; inset: 0; z-index: 999998; background: var(--overlay-backdrop); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); opacity: 0; transition: opacity 0.3s ease;';

    const card = document.createElement('div');
    card.id = 'harpy-pwa-install-modal';
    card.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%) scale(0.94);
      z-index: 999999;
      width: calc(100% - 32px);
      max-width: 430px;
      background: var(--surface);
      border: 1.5px solid var(--border);
      border-radius: 22px;
      padding: 24px 20px;
      box-shadow: var(--shadow-lg);
      color: var(--text-main);
      direction: rtl;
      font-family: inherit;
      box-sizing: border-box;
      text-align: center;
      transition: all 0.32s cubic-bezier(0.16, 1, 0.3, 1);
    `;

    card.innerHTML = `
      <div style="display:inline-flex; align-items:center; gap:8px; background:var(--primary-subtle); border:1px solid var(--border); padding:6px 14px; border-radius:30px; font-size:12.5px; font-weight:800; color:var(--primary-text); margin-bottom:16px;">
        <span style="width:8px; height:8px; border-radius:50%; background:var(--primary); display:inline-block; animation: harpyPulseGlow 1.5s infinite;"></span>
        تم حفظ هوية المطعم بنجاح!
      </div>

      <div style="position:relative; width:84px; height:84px; border-radius:22px; overflow:hidden; margin:0 auto 14px auto; background:var(--surface-raised); border:2.5px solid var(--border); box-shadow:var(--shadow-md);">
        <img src="${targetLogo}" alt="${displayTitle}" style="width:100%; height:100%; object-fit:cover; display:block;" onerror="this.src='${fallbackIcon}'">
      </div>

      <h3 style="font-size:19px; font-weight:900; color:var(--text-main); margin:0 0 6px 0; line-height:1.3;">
        ${displayTitle}
      </h3>
      <p style="font-size:13px; color:var(--text-body); margin:0 0 20px 0; line-height:1.5;">
        يمكنك الآن تثبيت ${isAdmin ? 'لوحة التحكم' : 'تطبيق المنيو'} كـ <strong style="color:var(--primary-text);">Application مستقل</strong> على هاتفك أو جهازك لسرعة الوصول وإدارة الطلبات 
      </p>

      <div style="display:flex; flex-direction:column; gap:10px;">
        <button id="btn-modal-install-now" style="width:100%; background:var(--primary); color:var(--text-on-primary); border:none; border-radius:14px; padding:13px 18px; font-size:14.5px; font-weight:800; cursor:pointer; font-family:inherit; box-shadow:var(--shadow-sm); display:flex; align-items:center; justify-content:center; gap:8px;">
          <span>تثبيت التطبيق الآن</span>
        </button>
        <button id="btn-modal-install-dismiss" style="width:100%; background:var(--surface-raised); color:var(--text-muted); border:1px solid var(--border); border-radius:14px; padding:11px 16px; font-size:13px; font-weight:700; cursor:pointer; font-family:inherit;">
          لاحقاً
        </button>
      </div>
    `;

    document.body.appendChild(backdrop);
    document.body.appendChild(card);
    requestAnimationFrame(() => {
      backdrop.style.opacity = '1';
      card.style.transform = 'translate(-50%, -50%) scale(1)';
    });

    const closeHandler = () => {
      backdrop.style.opacity = '0';
      card.style.transform = 'translate(-50%, -50%) scale(0.92)';
      card.style.opacity = '0';
      setTimeout(() => {
        try { card.remove(); backdrop.remove(); } catch(e) {}
      }, 300);
    };

    document.getElementById('btn-modal-install-dismiss').addEventListener('click', closeHandler);
    backdrop.addEventListener('click', closeHandler);

    document.getElementById('btn-modal-install-now').addEventListener('click', () => {
      closeHandler();
      setTimeout(() => {
        window.triggerPWAInstall();
      }, 150);
    });
  }

  // ── 10. Direct Native App Install Trigger ────────────────────
  window.triggerPWAInstall = async function() {
    const installBtn = document.getElementById('btn-pwa-banner-install');
    const origText = installBtn ? installBtn.textContent : 'تثبيت الآن';

    // Fast-wait for deferredPrompt if user clicked immediately
    if (!deferredPrompt && !isIOS) {
      if (installBtn) {
        installBtn.textContent = 'جاري التثبيت';
        installBtn.disabled = true;
      }
      await new Promise((resolve) => {
        let timer = null;
        const handler = (e) => {
          clearTimeout(timer);
          window.removeEventListener('beforeinstallprompt', handler);
          resolve(e);
        };
        window.addEventListener('beforeinstallprompt', handler);
        timer = setTimeout(() => {
          window.removeEventListener('beforeinstallprompt', handler);
          resolve(null);
        }, 1500);
      });
      if (installBtn) {
        installBtn.textContent = origText;
        installBtn.disabled = false;
      }
    }

    // 1. Direct Native Browser Prompt (Android / Windows Chrome & Edge / Mac Chrome)
    if (deferredPrompt) {
      try {
        deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice && choice.outcome === 'accepted') {
          markAppAsInstalled();
          updateInstallUI();
          showToast(`تم تثبيت ${appDisplayName} بنجاح كبرنامج مستقل.`);
        }
        deferredPrompt = null;
        window.__deferredPWAInstallPrompt = null;
      } catch (err) {
        console.warn('[PWA] Native prompt error:', err);
      }
      return;
    }

    // 2. Apple iOS Safari Guidance
    if (isIOS) {
      showToast(`لتثبيت ${appDisplayName} على iPhone: اضغط زر المشاركة (Share) أسفل المتصفح واختر "إضافة إلى الشاشة الرئيسية".`);
      return;
    }

    // 3. Standalone mode check
    if (isAppInstalled()) {
      showToast(`${appDisplayName} مفتوح بالفعل داخل التطبيق!`);
      return;
    }

    // 4. Fallback if beforeinstallprompt is not supported or hasn't fired
    showToast(`لتثبيت التطبيق: اضغط على قائمة المتصفح (⋮) واختر "تثبيت التطبيق" أو "إضافة إلى الشاشة الرئيسية".`);
  };

  function showToast(msg) {
    const toast = document.createElement('div');
    toast.style.cssText = 'position: fixed; top: 24px; left: 50%; transform: translateX(-50%); z-index: 100000; background: var(--surface); color: var(--text-main); border: 1px solid var(--border); padding: 12px 20px; border-radius: 12px; font-size: 13px; font-weight: 700; direction: rtl; box-shadow: var(--shadow-md);';
    toast.textContent = msg;
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.4s ease';
      setTimeout(() => toast.remove(), 400);
    }, 4000);
  }

  // Expose global methods
  window.hasValidBranding = hasValidBranding;
  window.updateInstallUI = updateInstallUI;
  window.showInstallNowModal = showInstallNowModal;
  window.renderInstallBanner = renderInstallBanner;
  window.markAppAsInstalled = markAppAsInstalled;
  window.isAppInstalled = isAppInstalled;
  window.updatePwaBranding = updatePwaBranding;
  window.updateDynamicManifest = updatePwaBranding;

  // Auto-init on DOM ready
  async function initInstallState() {
    if ('getInstalledRelatedApps' in navigator && isAppInstalled()) {
      try {
        const apps = await navigator.getInstalledRelatedApps();
        const expectedId = isAdmin ? '/admin/' : '/menu/';
        const match = apps && apps.some(a => a.id === expectedId || (a.url && a.url.includes(expectedId)));
        if (match) {
          markAppAsInstalled();
          updateInstallUI();
          return;
        }
      } catch (e) {}
    }
    updateInstallUI();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      setTimeout(initInstallState, 250);
    });
  } else {
    setTimeout(initInstallState, 250);
  }
})();
