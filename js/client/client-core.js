// ═══════════════════════════════════════════════════════════
// HarpyOrder — Client Core Engine (Navigation, Themes & Bootstrap)
// ═══════════════════════════════════════════════════════════

// ── Web Audio FX Engine (Decoupled to js/core/sound-effects.js) ──
var SoundFX = (typeof window !== 'undefined' && window.SoundFX) ? window.SoundFX : {
  init: () => {},
  playPop: () => {},
  playChime: () => {},
  playCash: () => {}
};

var esc = (s) => (typeof window.escapeHtml === 'function' ? window.escapeHtml(s) : String(s == null ? '' : s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m])));

var elements = {
  soundToggleBtn: document.getElementById('clean-sound-toggle-btn') || document.getElementById('sound-toggle-btn'),
  soundIconOn: null,
  soundIconOff: null,

  themeToggleBtn: document.getElementById('clean-theme-toggle-btn') || document.getElementById('theme-toggle-btn'),
  themeIconDark: null,
  themeIconLight: null,

  storeName: document.getElementById('hero-store-name') || document.getElementById('portfolio-store-name'),
  storeTagline: document.getElementById('hero-store-tagline') || document.getElementById('portfolio-store-tagline'),
  storeLogo: document.getElementById('hero-store-logo') || document.getElementById('portfolio-store-logo'),
  storeWhatsAppLink: null,

  storiesSection: document.getElementById('stories-section'),
  storiesTrack: document.getElementById('stories-track'),

  announcementBar: null,
  announcementText: null,
  deliveryTimeBadge: null,

  lastOrderBanner: null,
  lastOrderSummary: null,
  btnReorder: null,

  discoveryContainer: null,
  searchInput: document.getElementById('search-input'),
  viewModeCycleBtn: document.getElementById('view-mode-cycle-btn'),
  viewToggleGrid: null,
  viewToggleList: null,

  categoriesContainer: document.getElementById('categories-container'),
  heroShowcaseContainer: document.getElementById('hero-showcase-container'),
  productsContainer: document.getElementById('products-container'),

  // Quick Preview Modal
  previewModal: document.getElementById('preview-modal'),
  previewModalBackdrop: document.getElementById('preview-modal-backdrop'),
  previewImg: document.getElementById('preview-img'),
  previewBadge: document.getElementById('preview-badge'),
  previewTitle: document.getElementById('preview-title'),
  previewCategory: document.getElementById('preview-category'),
  previewPrepTime: document.getElementById('preview-preptime'),
  previewPrice: document.getElementById('preview-price'),
  previewDesc: document.getElementById('preview-desc'),
  previewActionWrap: document.getElementById('preview-action-wrap'),
  btnClosePreview: document.getElementById('btn-close-preview'),

  // Customizer Modal
  customizerBackdrop: document.getElementById('customizer-backdrop'),
  customizerModal: document.getElementById('customizer-modal'),
  btnCloseCustomizer: document.getElementById('btn-close-customizer'),
  customizerTitle: document.getElementById('customizer-title'),
  customizerDesc: document.getElementById('customizer-desc'),
  customizerImg: document.getElementById('customizer-img'),
  customizerBasePrice: document.getElementById('customizer-base-price'),
  customizerSizesSection: document.getElementById('customizer-sizes-section'),
  customizerSizesList: document.getElementById('customizer-sizes-list'),
  customizerAddonsSection: document.getElementById('customizer-addons-section'),
  customizerAddonsList: document.getElementById('customizer-addons-list'),
  customizerNotes: document.getElementById('customizer-notes'),
  btnCustomizerQtyMinus: document.getElementById('btn-customizer-qty-minus'),
  btnCustomizerQtyPlus: document.getElementById('btn-customizer-qty-plus'),
  customizerQtyVal: document.getElementById('customizer-qty-val'),
  customizerTotalPrice: document.getElementById('customizer-total-price'),
  btnAddCustomizedCart: document.getElementById('btn-add-customized-cart'),

  // Cart Drawer
  cartDrawer: document.getElementById('cart-drawer'),
  cartDrawerBackdrop: document.getElementById('cart-drawer-backdrop'),
  btnCloseCartDrawer: document.getElementById('btn-close-cart-drawer'),
  stepNavBtns: document.querySelectorAll('.step-nav-btn'),
  checkoutSteps: document.querySelectorAll('.checkout-step'),

  spendTierCard: document.getElementById('spend-tier-card'),
  spendTierMsg: document.getElementById('spend-tier-msg'),
  spendTierPercent: document.getElementById('spend-tier-percent'),
  spendTierFill: document.getElementById('spend-tier-fill'),

  cartSmartPairing: document.getElementById('cart-smart-pairing'),
  pairingItemsList: document.getElementById('pairing-items-list'),

  cartDrawerItems: document.getElementById('cart-drawer-items'),
  promoCodeInput: document.getElementById('promo-code-input'),
  btnApplyPromo: document.getElementById('btn-apply-promo'),
  promoAppliedBadge: document.getElementById('promo-applied-badge'),
  promoAppliedText: document.getElementById('promo-applied-text'),
  btnRemovePromo: document.getElementById('btn-remove-promo'),

  subtotalSummaryRow: document.getElementById('subtotal-summary-row'),
  subtotalValDisplay: document.getElementById('subtotal-val-display'),
  spendTierDiscountRow: document.getElementById('spend-tier-discount-row'),
  spendTierBadge: document.getElementById('spend-tier-badge'),
  spendTierDiscountVal: document.getElementById('spend-tier-discount-val'),
  promoDiscountRow: document.getElementById('promo-discount-row'),
  promoNameBadge: document.getElementById('promo-name-badge'),
  promoDiscountVal: document.getElementById('promo-discount-val'),
  walletDiscountRow: document.getElementById('wallet-discount-row'),
  walletDiscountBadge: document.getElementById('wallet-discount-badge'),
  walletDiscountVal: document.getElementById('wallet-discount-val'),

  cartOriginalStrikethrough: document.getElementById('cart-original-strikethrough'),
  cartTotalPrice: document.getElementById('cart-total-price'),

  custName: document.getElementById('cust-name'),
  custPhone: document.getElementById('cust-phone'),
  custAddress: document.getElementById('cust-address'),
  custNotes: document.getElementById('cust-notes'),
  deliveryFeeRow: document.getElementById('delivery-fee-row'),
  deliveryFeeVal: document.getElementById('delivery-fee-val'),

  payCodOption: document.getElementById('pay-cod-option'),
  payWalletOption: document.getElementById('pay-wallet-option'),
  walletDetailsBox: document.getElementById('wallet-details-box'),
  walletNameLabel: document.getElementById('wallet-name-label'),
  walletDiscountTagLabel: document.getElementById('wallet-discount-tag-label'),
  walletSavingBadge: document.getElementById('wallet-saving-badge'),
  walletNameDisplay: document.getElementById('wallet-name-display'),
  walletNumDisplay: document.getElementById('wallet-num-display'),
  btnCopyNum: document.getElementById('btn-copy-num'),
  copyBtnText: document.getElementById('copy-btn-text'),
  walletAmountReminder: document.getElementById('wallet-amount-reminder'),
  receiptInput: document.getElementById('receipt-input'),
  dropzonePrompt: document.getElementById('dropzone-prompt'),
  receiptPreviewWrap: document.getElementById('receipt-preview-wrap'),
  receiptPreview: document.getElementById('receipt-preview'),
  btnRemoveReceipt: document.getElementById('btn-remove-receipt'),
  receiptStatus: document.getElementById('receipt-status'),
  btnConfirmOrderDirect: document.getElementById('btn-confirm-order-direct'),
  btnSendWhatsApp: document.getElementById('btn-send-whatsapp'),

  // Live Order Tracker Modal
  trackerModal: document.getElementById('tracker-modal'),
  trackerModalBackdrop: document.getElementById('tracker-modal-backdrop'),
  btnCloseTracker: document.getElementById('btn-close-tracker'),
  btnTrackerNewOrder: document.getElementById('btn-tracker-new-order'),
  btnTrackerWhatsapp: document.getElementById('btn-tracker-whatsapp'),
  trackOrderId: document.getElementById('track-order-id'),
  trackOrderEta: document.getElementById('track-order-eta'),
  trackOrderTotal: document.getElementById('track-order-total'),
  trackerItemsList: document.getElementById('tracker-items-list'),

  // Stories Modal
  storyModalBackdrop: document.getElementById('story-modal-backdrop'),
  storyViewerModal: document.getElementById('story-viewer-modal'),
  storyProgressWrap: document.getElementById('story-progress-wrap'),
  storyHeaderLogo: document.getElementById('story-header-logo'),
  storyViewerTitle: document.getElementById('story-viewer-title'),
  storyViewerTime: document.getElementById('story-viewer-time'),
  btnCloseStory: document.getElementById('btn-close-story'),
  storyViewerImg: document.getElementById('story-viewer-img'),
  storyViewerBadge: document.getElementById('story-viewer-badge'),
  storyViewerHeadline: document.getElementById('story-viewer-headline'),
  storyViewerDesc: document.getElementById('story-viewer-desc'),
  btnStoryCta: document.getElementById('btn-story-cta'),
  storyCtaLabel: document.getElementById('story-cta-label'),
  storyTouchPrev: document.getElementById('story-touch-prev'),
  storyTouchNext: document.getElementById('story-touch-next')
};


// Expose elements globally for all client submodules
window.clientElements = elements;

// ── Mobile Back-Button & Modal History Navigation Controller ──
function pushNavState(type, data = {}) {
  try {
    history.pushState({ harpyNav: type, ...data }, '');
  } catch(e) {}
}

function handlePopStateNavigation(event) {
  // 1. Story Viewer
  if (elements.storyViewerModal && elements.storyViewerModal.classList.contains('active')) {
    closeStoryViewer(false);
    return;
  }
  // 2. Live Order Tracker
  if (elements.trackerModal && elements.trackerModal.classList.contains('open')) {
    if (typeof window.closeLiveOrderTracker === 'function') {
      window.closeLiveOrderTracker(false);
    } else if (typeof closeLiveOrderTracker === 'function') {
      closeLiveOrderTracker(false);
    }
    return;
  }
  // 3. Item Customizer
  if (elements.customizerModal && elements.customizerModal.classList.contains('open')) {
    closeCustomizer(false);
    return;
  }
  // 4. Quick Preview
  if (elements.previewModal && elements.previewModal.classList.contains('open')) {
    closeQuickPreview(false);
    return;
  }
  // 5. Cart Drawer & Multi-Step Checkout
  if (elements.cartDrawer && elements.cartDrawer.classList.contains('open')) {
    if (window.__harpySuppressPopstateCartClose) {
      window.__harpySuppressPopstateCartClose = false;
      return;
    }
    // If popped state is still a cart step, ensure drawer stays open!
    if (event.state && event.state.harpyNav && typeof event.state.harpyNav === 'string' && event.state.harpyNav.startsWith('cart_step')) {
      const targetStep = event.state.step || 1;
      goToCheckoutStep(targetStep, false);
      return;
    }
    if (currentCheckoutStep === 3) {
      goToCheckoutStep(2, false);
      return;
    } else if (currentCheckoutStep === 2) {
      goToCheckoutStep(1, false);
      return;
    } else {
      closeCartDrawer(false);
      return;
    }
  }
  // 6. My Account Drawer
  const accountDrawer = document.getElementById('my-account-drawer');
  if (accountDrawer && accountDrawer.classList.contains('open')) {
    closeMyAccountDrawer(false);
    return;
  }
  // 7. QR Code Modal
  const qrModal = document.getElementById('qr-code-modal');
  if (qrModal && qrModal.classList.contains('open')) {
    closeQrModal(false);
    return;
  }
  // 8. Onboard Modal
  const onboardModal = document.getElementById('customer-onboard-modal');
  if (onboardModal && onboardModal.classList.contains('open')) {
    closeCustomerOnboardModal(true, false);
    return;
  }
  // 9. Language Picker Modal
  const langPicker = document.getElementById('lang-picker-modal');
  if (langPicker && langPicker.classList.contains('open')) {
    closeLanguagePickerModal(false);
    return;
  }
}

window.addEventListener('popstate', handlePopStateNavigation);


async function initApp() {
  if (window.__isPortfolio) return;
  Store.initTheme();
  updateThemeToggleIcons();
  updateSoundToggleIcon();
  initViewMode();
  renderCleanProfileUI();

  // Dynamic Dine-in Table Auto-Detection from QR Code
  try {
    const urlParams = new URLSearchParams(window.location.search);
    const tableParam = (urlParams.get('table') || urlParams.get('t') || sessionStorage.getItem('harpy_dinein_table') || '').trim();
    if (tableParam) {
      sessionStorage.setItem('harpy_dinein_table', tableParam);
      window.__harpyDineInTable = tableParam;
      window.__harpyInStoreDineIn = true;
      if (typeof window.setFulfillmentType === 'function') {
        window.setFulfillmentType('dinein');
      }
      if (typeof window.syncTableNumber === 'function') {
        window.syncTableNumber(tableParam);
      }
    }
  } catch(e) {}

  const slug = Store.getRestaurantSlug();
  const isDemo = (slug === 'demo');
  if (isDemo) {
    const curProds = Store.getProducts();
    if (!curProds || curProds.length === 0) {
      if (typeof window !== 'undefined' && window.DEFAULT_PRODUCTS) {
        Store._memoryCache.products = window.DEFAULT_PRODUCTS;
      }
    }
  }
  const curProds = Store.getProducts();
  const hasRealCachedProducts = Array.isArray(curProds) && curProds.length > 0;
  const hasLocalCache = (Store.hasCachedData(slug) && hasRealCachedProducts) || isDemo;

  // 1. Intelligent Dual-Speed Hydration Engine
  // On device with real cached products or demo, wait at most 80ms for instant paint
  // On cold start / fresh device, wait at most 550ms for critical menu trio, then reveal UI with skeletons if still pending
  if (window.__harpyPreloadPromise) {
    const maxWaitTime = hasLocalCache ? 80 : 550;
    try {
      const preloadData = await Promise.race([
        window.__harpyPreloadPromise,
        new Promise(r => setTimeout(() => r(null), maxWaitTime))
      ]);
      if (preloadData && typeof preloadData === 'object') {
        Store.applySnapshotData(preloadData);
      }
    } catch(e) {}

    // Non-blocking background receiver: updates UI only if data actually changed
    window.__harpyPreloadPromise.then(freshData => {
      if (freshData && typeof freshData === 'object' && (!Store.saveLocks || !Store.saveLocks.products)) {
        const changed = Store.applySnapshotData(freshData);
        if (changed) {
          Store.applyTheme();
          renderStoreInfo();
          renderAnnouncement();
          renderDiscoveryRibbon();
          renderCategories();
          renderProducts(true);
        }
        if (freshData.settings) {
          renderAnnouncement();
          if (typeof window.updatePwaBranding === 'function') {
            window.updatePwaBranding(freshData.settings);
          }
        }
      }
    }).catch(() => {});
  }

  // Decoupled Background Stories Stream: Never delays the critical menu or splash dismissal
  if (window.__harpyStoriesPromise) {
    window.__harpyStoriesPromise.then(storiesData => {
      if (storiesData && (!Store.saveLocks || !Store.saveLocks.stories)) {
        const changed = Store.applySnapshotData({ stories: storiesData });
        if (changed || !Store.getStories() || Store.getStories().length === 0) {
          renderStories();
        }
      }
    }).catch(() => {});
  }

  // 2. Render initial UI with preloaded or cached data
  renderStoreInfo();
  renderStories();
  renderAnnouncement();
  renderLastOrderRecall();
  renderDiscoveryRibbon();
  renderCategories();
  renderProducts(true);
  if (Store.syncCartWithLivePricing) {
    try { Store.syncCartWithLivePricing(); } catch(e) {}
  }
  updateLedgerUI();
  setupEventListeners();
  initCustomizerEvents();
  setupSubscriptionWatcher();
  if (window.NicheEngine) {
    NicheEngine.startCountdownLoop(() => {
      if (Store.syncCartWithLivePricing) {
        try { Store.syncCartWithLivePricing(); } catch(e) {}
      }
      if (typeof renderCategories === 'function') renderCategories();
      if (typeof renderProducts === 'function') renderProducts(true);
      if (typeof updateLedgerUI === 'function') updateLedgerUI();
    });
    if (!NicheEngine.isPlatformHost()) {
      NicheEngine.resolveDomainSlug().then(resolved => {
        if (resolved && resolved !== slug && !new URLSearchParams(window.location.search).get('m')) {
          localStorage.setItem('harpy_active_slug', resolved);
          window.location.replace(`?m=${encodeURIComponent(resolved)}${window.location.hash || ''}`);
        }
      }).catch(() => {});
    }
  }
  if (typeof window.initBackgroundOrderTracking === 'function') {
    window.initBackgroundOrderTracking();
  } else if (typeof initBackgroundOrderTracking === 'function') {
    initBackgroundOrderTracking();
  }
  updateAccountDrawerProfileUI();
  checkCustomerOnboarding();
  if (typeof window.checkMultiBranchSelection === 'function') {
    window.checkMultiBranchSelection();
  }

  // 2b. Store status is already rendered in renderStoreInfo() without blocking browsing

  // 3. Pre-decode above-the-fold images so there is zero pop-in when splash disappears
  const topImgs = Array.from(document.querySelectorAll('.food-item-img')).slice(0, 6);
  if (topImgs.length > 0) {
    const decodePromises = topImgs.map(img => {
      if (img.complete) {
        img.classList.add('loaded');
        return Promise.resolve();
      }
      if (typeof img.decode === 'function') {
        return img.decode().then(() => { img.classList.add('loaded'); }).catch(() => {});
      }
      return new Promise(r => {
        img.onload = () => { img.classList.add('loaded'); r(); };
        img.onerror = () => { img.classList.add('loaded'); r(); };
      });
    });
    const maxImageWait = hasLocalCache ? 25 : 100;
    await Promise.race([
      Promise.allSettled(decodePromises),
      new Promise(r => setTimeout(r, maxImageWait))
    ]);
  }

  // 4. Dismiss native splash shield smoothly with instant complete reveal
  const dismissSplash = () => {
    const splash = document.getElementById('app-splash-shield');
    if (splash && !splash.classList.contains('fade-out')) {
      requestAnimationFrame(() => {
        splash.classList.add('fade-out');
        setTimeout(() => { try { splash.remove(); } catch(e) {} }, 220);
      });
    }
  };

  const hasNowProducts = (Store.getProducts() || []).length > 0;
  if (hasLocalCache || hasNowProducts) {
    dismissSplash();
  } else if (window.__harpyPreloadPromise) {
    window.__harpyPreloadPromise.finally(() => {
      dismissSplash();
    });
    setTimeout(dismissSplash, 3800);
  } else {
    dismissSplash();
  }

  // 5. Connect real-time cloud data sync from Firebase Realtime Database
  Store.syncFromCloud(slug, (status) => {
    if (status && status.hasData && status.hasChanges !== false) {
      Store.applyTheme();
      renderStoreInfo();
      renderAnnouncement();
      renderStories();
      renderCategories();
      scheduleRenderProducts(false);
      updateLedgerUI();
      const currentSettings = Store.getSettings();
      if (typeof window.updatePwaBranding === 'function') {
        window.updatePwaBranding(currentSettings);
      }
      // Re-check ordering paused on live data update (handles real-time freeze/unfreeze)
      if (currentSettings.isOrderingPaused) {
        applyOrderingPausedUI(currentSettings);
      } else {
        removeOrderingPausedUI();
      }
    }
  });

  window.addEventListener('store_categories_updated', () => {
    if (typeof renderCategories === 'function') renderCategories();
    if (typeof scheduleRenderProducts === 'function') scheduleRenderProducts(true);
  });
  window.addEventListener('store_products_updated', () => {
    if (typeof scheduleRenderProducts === 'function') scheduleRenderProducts(true);
  });

  // 6. Setup Offline Outbox background queue & auto-retry engine
  setupOutboxSync();

  // 7. Weak-network watchdog: If after 4200ms products container is still empty or displaying skeletons, provide friendly retry UI
  setTimeout(() => {
    const curP = Store.getProducts();
    if (!curP || curP.length === 0) {
      const isCloudReady = typeof Store !== 'undefined' && Store.isCloudDataLoaded && Store.isCloudDataLoaded();
      if (!isCloudReady && elements.productsContainer) {
        elements.productsContainer.innerHTML = `
          <div class="weak-network-fallback-card" style="grid-column: 1 / -1; text-align: center; padding: 45px 20px; background: var(--surface-raised); border: 1px dashed var(--border); border-radius: 16px; margin: 15px 0;">
            <div style="display:flex; justify-content:center; margin-bottom: 12px;"><svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="var(--primary)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="1" y1="1" x2="23" y2="23"></line><path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55"></path><path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39"></path><path d="M10.71 5.05A16 16 0 0 1 22.58 9"></path><path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88"></path><path d="M8.53 16.11a6 6 0 0 1 6.95 0"></path><line x1="12" y1="20" x2="12.01" y2="20"></line></svg></div>
            <h3 style="font-size: 1.05rem; margin-bottom: 6px; color: var(--text-main); font-weight:800;">الاتصال بالإنترنت ضعيف أو بطيء</h3>
            <p style="font-size: 13px; color: var(--text-muted); max-width: 280px; margin: 0 auto 16px; line-height: 1.5;">جارٍ محاولة الاتصال وتحديث قائمة الطعام تلقائياً. يمكنك الضغط أدناه لإعادة المحاولة.</p>
            <button type="button" class="btn btn-primary btn-sm" onclick="location.reload()" style="padding: 8px 22px; font-weight: 700; border-radius: 10px;">
              تحديث القائمة
            </button>
          </div>
        `;
      }
    }
  }, 4200);
}


function setupOutboxSync() {
  if (typeof Store === 'undefined' || !Store.processOutbox) return;

  // Process any pending outbox orders on startup if online
  if (navigator.onLine) {
    Store.processOutbox().then(count => {
      if (count > 0) {
        showToastNotification(`تم بنجاح إرسال وتأكيد ${count} طلب كان في قائمة الانتظار!`, "success");
        renderLastOrderRecall();
        if (typeof renderOrdersView === 'function') renderOrdersView();
        if (typeof initBackgroundOrderTracking === 'function') initBackgroundOrderTracking();
      }
    }).catch(() => {});
  }

  // Auto-retry when connection is restored
  window.addEventListener('online', async () => {
    const settings = Store.getSettings();
    if (settings && settings.isOrderingPaused) {
      showToastNotification("عاد الاتصال بالإنترنت، ولكن استقبال الطلبات متوقف حالياً لدى المطعم.", "warning");
      return;
    }
    showToastNotification("عاد الاتصال بالإنترنت! جارٍ محاولة إرسال الطلبات المعلقة", "info");
    const count = await Store.processOutbox();
    if (count > 0) {
      if (typeof SoundFX !== 'undefined' && SoundFX.playCash) SoundFX.playCash();
      showToastNotification(`تم بنجاح إرسال وتأكيد ${count} طلب كان معلقاً!`, "success");
      Store.clearCart();
      updateLedgerUI();
      renderLastOrderRecall();
      if (typeof renderOrdersView === 'function') renderOrdersView();
      if (typeof initBackgroundOrderTracking === 'function') initBackgroundOrderTracking();
    }
  });

  // Background heartbeat retry every 15 seconds
  setInterval(async () => {
    if (navigator.onLine) {
      const outbox = Store.getOutbox();
      if (outbox && outbox.length > 0) {
        const count = await Store.processOutbox();
        if (count > 0) {
          if (typeof SoundFX !== 'undefined' && SoundFX.playCash) SoundFX.playCash();
          showToastNotification(`تم بنجاح إرسال وتأكيد ${count} طلب كان في قائمة الانتظار!`, "success");
          Store.clearCart();
          updateLedgerUI();
          renderLastOrderRecall();
          if (typeof renderOrdersView === 'function') renderOrdersView();
          if (typeof initBackgroundOrderTracking === 'function') initBackgroundOrderTracking();
        }
      }
    }
  }, 15000);
}

let _lastClientToastMsg = '';
let _lastClientToastTime = 0;

function showToastNotification(message, type = 'success') {
  if (window.NicheEngine && typeof window.NicheEngine.adaptText === 'function' && window.NicheEngine.isStoreMode()) {
    message = window.NicheEngine.adaptText(message);
  }
  const now = Date.now();
  if (message === _lastClientToastMsg && (now - _lastClientToastTime) < 2200) {
    return;
  }
  _lastClientToastMsg = message;
  _lastClientToastTime = now;

  const existing = document.getElementById('harpy-app-toast');
  if (existing) existing.remove();

  let iconSvg = '';
  if (type === 'success') {
    iconSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>`;
  } else if (type === 'warning') {
    iconSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`;
  } else if (type === 'info') {
    iconSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`;
  } else {
    iconSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`;
  }

  const toast = document.createElement('div');
  toast.id = 'harpy-app-toast';
  toast.className = `admin-toast-pill toast-${type}`;
  toast.innerHTML = `
    <div class="toast-icon">
      ${iconSvg}
    </div>
    <div class="toast-text">${message}</div>
  `;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 3200);
}

function updateThemeToggleIcons() {
  const currentMode = Store.getThemeMode();
  const iconDark = elements.themeIconDark || document.getElementById('theme-icon-dark');
  const iconLight = elements.themeIconLight || document.getElementById('theme-icon-light');

  if (iconDark && iconLight) {
    if (currentMode === 'light') {
      iconDark.style.display = 'inline-block';
      iconLight.style.display = 'none';
    } else {
      iconDark.style.display = 'none';
      iconLight.style.display = 'inline-block';
    }
  }

  // Update Account View ("حسابي") theme row
  const themeStatusText = document.getElementById('clean-theme-status-text');
  const themeToggleLabel = document.getElementById('clean-theme-toggle-label');
  const themeToggleBtn = document.getElementById('clean-theme-toggle-btn');
  const isDark = (currentMode === 'dark');
  if (themeStatusText) {
    themeStatusText.textContent = isDark ? 'الوضع الداكن (Night Mode)' : 'الوضع النهاري (Light Mode)';
  }
  if (themeToggleLabel) {
    themeToggleLabel.textContent = isDark ? 'تفعيل النهاري' : 'تفعيل الداكن';
  }
  if (themeToggleBtn) {
    themeToggleBtn.classList.toggle('active', isDark);
  }
}

let lastThemeToggleTimestamp = 0;
window.handleThemeToggle = function() {
  const now = Date.now();
  if (now - lastThemeToggleTimestamp < 250) return;
  lastThemeToggleTimestamp = now;

  const currentMode = Store.getThemeMode();
  const newMode = (currentMode === 'light') ? 'dark' : 'light';

  // Instant DOM synchronization
  const root = document.documentElement;
  const body = document.body;
  root.setAttribute('data-theme', newMode);
  if (body) body.setAttribute('data-theme', newMode);

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', newMode === 'dark' ? '#12100E' : '#FAF7F2');
  }

  const s = (typeof Store !== 'undefined' && Store.getSettings) ? Store.getSettings() : {};
  const newPreset = (newMode === 'light') ? 'cream' : ((s.themePreset && s.themePreset !== 'cream') ? s.themePreset : 'charcoal');
  root.setAttribute('data-theme-preset', newPreset);
  if (body) body.setAttribute('data-theme-preset', newPreset);

  Store.setThemeMode(newMode);
  updateThemeToggleIcons();
  if (typeof renderCleanProfileUI === 'function') renderCleanProfileUI();
  if (typeof SoundFX !== 'undefined' && SoundFX.playPop) SoundFX.playPop();
};
window.toggleTheme = window.handleThemeToggle;

function updateSoundToggleIcon() {
  const enabled = Store.getSoundEnabled();
  if (elements.soundIconOn && elements.soundIconOff) {
    if (enabled) {
      elements.soundIconOn.style.display = 'inline-block';
      elements.soundIconOff.style.display = 'none';
      if (elements.soundToggleBtn) elements.soundToggleBtn.classList.remove('muted');
    } else {
      elements.soundIconOn.style.display = 'none';
      elements.soundIconOff.style.display = 'inline-block';
      if (elements.soundToggleBtn) elements.soundToggleBtn.classList.add('muted');
    }
  }

  // Update Account View ("حسابي") sound row
  const soundToggleLabel = document.getElementById('clean-sound-toggle-label');
  const soundToggleBtn = document.getElementById('clean-sound-toggle-btn');
  if (soundToggleLabel) {
    soundToggleLabel.textContent = enabled ? 'صوت مفعل' : 'صوت صامت';
  }
  if (soundToggleBtn) {
    soundToggleBtn.classList.toggle('active', enabled);
  }
}

let lastSoundToggleTimestamp = 0;
window.handleSoundToggle = function() {
  const now = Date.now();
  if (now - lastSoundToggleTimestamp < 250) return;
  lastSoundToggleTimestamp = now;
  const prevEnabled = Store.getSoundEnabled();
  const nextEnabled = !prevEnabled;
  Store.setSoundEnabled(nextEnabled);
  updateSoundToggleIcon();
  if (typeof renderCleanProfileUI === 'function') renderCleanProfileUI();
  if (nextEnabled) {
    if (typeof SoundFX !== 'undefined' && SoundFX.playPop) SoundFX.playPop();
  }
};
window.toggleSound = window.handleSoundToggle;

// ── 3-Dots More Options Menu (Hero Navigation) ────────────
window.toggleHeroMoreMenu = function(e) {
  if (e) {
    if (typeof e.stopPropagation === 'function') e.stopPropagation();
    if (typeof e.preventDefault === 'function') e.preventDefault();
  }
  const dropdown = document.getElementById('hero-more-dropdown');
  const triggerBtn = document.getElementById('btn-hero-more-menu');
  if (!dropdown) return;
  const isOpen = dropdown.classList.contains('show') || dropdown.style.display === 'flex';
  if (isOpen) {
    closeHeroMoreMenu();
  } else {
    dropdown.style.display = 'flex';
    requestAnimationFrame(() => {
      dropdown.classList.add('show');
    });
    if (triggerBtn) triggerBtn.classList.add('active');
  }
};

window.closeHeroMoreMenu = function() {
  const dropdown = document.getElementById('hero-more-dropdown');
  const triggerBtn = document.getElementById('btn-hero-more-menu');
  if (!dropdown) return;
  dropdown.classList.remove('show');
  setTimeout(() => {
    if (!dropdown.classList.contains('show')) {
      dropdown.style.display = 'none';
    }
  }, 200);
  if (triggerBtn) triggerBtn.classList.remove('active');
};

document.addEventListener('click', function(e) {
  const wrapper = document.querySelector('.hero-more-menu-wrapper');
  if (wrapper && !wrapper.contains(e.target)) {
    closeHeroMoreMenu();
  }
});


const VIEW_MODE_ICONS = {
  dual: `<svg class="icon icon-sm" viewBox="0 0 24 24"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>`,
  large: `<svg class="icon icon-sm" viewBox="0 0 24 24"><rect width="18" height="8" x="3" y="3" rx="1.5"/><rect width="18" height="8" x="3" y="13" rx="1.5"/></svg>`,
  list: `<svg class="icon icon-sm" viewBox="0 0 24 24"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>`
};

const VIEW_MODE_TITLES = {
  dual: 'طريقة العرض: صنفين بجانب بعض (انقر للتغيير)',
  large: 'طريقة العرض: بطاقة كبيرة (انقر للتغيير)',
  list: 'طريقة العرض: قائمة سريعة (انقر للتغيير)'
};

function initViewMode() {
  const mode = Store.getViewMode();
  applyViewMode(mode);
}

function applyViewMode(mode) {
  const validModes = ['dual', 'large', 'list'];
  const activeMode = validModes.includes(mode) ? mode : 'dual';

  const container = elements.productsContainer || document.getElementById('products-container');
  if (container) {
    container.classList.remove('view-mode-grid', 'view-mode-list', 'view-mode-dual', 'view-mode-large');
    container.classList.add(`view-mode-${activeMode}`);
  }

  const cycleBtn = elements.viewModeCycleBtn || document.getElementById('view-mode-cycle-btn');
  if (cycleBtn) {
    cycleBtn.innerHTML = VIEW_MODE_ICONS[activeMode] || VIEW_MODE_ICONS.dual;
    cycleBtn.title = VIEW_MODE_TITLES[activeMode] || '';
    cycleBtn.setAttribute('data-mode', activeMode);
    cycleBtn.classList.add('active');
  }

  if (elements.viewToggleGrid) elements.viewToggleGrid.classList.toggle('active', activeMode === 'dual' || activeMode === 'large');
  if (elements.viewToggleList) elements.viewToggleList.classList.toggle('active', activeMode === 'list');
}

function cycleViewMode() {
  const currentMode = Store.getViewMode();
  let nextMode = 'dual';
  if (currentMode === 'dual') {
    nextMode = 'large';
  } else if (currentMode === 'large') {
    nextMode = 'list';
  } else {
    nextMode = 'dual';
  }
  handleViewModeChange(nextMode);
}

function handleViewModeChange(mode) {
  Store.setViewMode(mode);
  applyViewMode(mode);

  const cycleBtn = elements.viewModeCycleBtn || document.getElementById('view-mode-cycle-btn');
  if (cycleBtn) {
    cycleBtn.classList.add('anim-rotate-pop');
    setTimeout(() => {
      if (cycleBtn) cycleBtn.classList.remove('anim-rotate-pop');
    }, 260);
  }
}

function renderStoreInfo() {
  const settings = Store.getSettings();
  const slug = Store.getRestaurantSlug();
  const isDemo = (slug === 'demo');
  const isStore = (settings && settings.businessType === 'store') ||
    (window.NicheEngine && typeof window.NicheEngine.isStoreMode === 'function' && window.NicheEngine.isStoreMode());

  const displayName = settings.storeName || (isDemo ? "سوبر برجر | Super Burger" : (isStore ? "متجرنا المتميز" : "مطعمنا المتميز"));
  const displayTagline = settings.storeTagline || (isDemo ? "أشهى المأكولات الطازجة" : (isStore ? "منتجات مختارة بأعلى جودة" : "أشهى وألذ المأكولات المحضرة يومياً"));
  const displayLogo = (settings.logo && settings.logo.trim() && settings.logo !== 'null') ? settings.logo : 'assets/portfolio/logo.png';
  const hasCustomCover = !!(settings.cover && settings.cover.trim() && settings.cover !== 'null');
  const displayCover = hasCustomCover ? settings.cover : (isStore ? '' : 'assets/portfolio/order_restaurant_showcase.jpg');
  const curLang = (typeof window.I18n !== 'undefined') ? window.I18n.getLanguage() : 'ar';
  const rawDelivery = settings.deliveryTime || (isStore ? 'شحن سريع خلال 24 - 48 ساعة' : '25 - 35 دقيقة');
  const displayDelivery = (curLang === 'en') ? (isStore ? (settings.deliveryTime || 'Fast Shipping 24 - 48h') : rawDelivery.replace(/دقيقة|دقائق/g, 'mins')) : rawDelivery;

  if (elements.storeName) elements.storeName.textContent = displayName;
  if (elements.storeTagline) elements.storeTagline.textContent = displayTagline;
  if (elements.storeLogo) elements.storeLogo.src = displayLogo;

  // Update Portfolio elements in #view-portfolio
  const pStoreName = document.getElementById('portfolio-store-name');
  if (pStoreName) pStoreName.textContent = displayName;

  const pStoreTagline = document.getElementById('portfolio-store-tagline');
  if (pStoreTagline) pStoreTagline.textContent = displayTagline;

  const pStoreLogo = document.getElementById('portfolio-store-logo');
  if (pStoreLogo) pStoreLogo.src = displayLogo;

  const pCoverImg = document.getElementById('portfolio-cover-img');
  if (pCoverImg) {
    if (isStore && !hasCustomCover) {
      pCoverImg.removeAttribute('src');
      pCoverImg.style.display = 'none';
      if (pCoverImg.parentElement) pCoverImg.parentElement.classList.add('store-default-cover');
    } else {
      pCoverImg.src = displayCover;
      pCoverImg.style.display = '';
      if (pCoverImg.parentElement) pCoverImg.parentElement.classList.remove('store-default-cover');
    }
  }

  const pAboutText = document.getElementById('portfolio-about-text');
  if (pAboutText) {
    const defaultAboutAr = isStore
      ? 'نوفر لك تشكيلة مميزة من المنتجات الأصلية المختارة بعناية بأعلى جودة وأفضل سعر مع شحن وتوصيل سريع.'
      : 'في مطعمنا بنقدملك طعم أصيل ووصفات مميزة بأجود المكونات وبدون أي تنازلات على الجودة. كل وجبة بتحكي قصة نكهة من قلب المطبخ.';
    const rawAbout = settings.aboutText || settings.storeTagline || (typeof window.t === 'function' ? window.t('portfolio_about_default', defaultAboutAr) : defaultAboutAr);
    pAboutText.textContent = (isStore && window.NicheEngine && typeof window.NicheEngine.adaptText === 'function')
      ? window.NicheEngine.adaptText(rawAbout)
      : rawAbout;
  }

  const pDeliveryTime = document.getElementById('portfolio-delivery-time');
  if (pDeliveryTime) {
    pDeliveryTime.textContent = displayDelivery;
  }
  const pDeliveryTimeBadge = document.getElementById('portfolio-delivery-time-badge');
  if (pDeliveryTimeBadge) {
    pDeliveryTimeBadge.textContent = displayDelivery;
  }

  const pAddressText = document.getElementById('portfolio-address-text');
  if (pAddressText) {
    pAddressText.textContent = settings.address || (typeof window.t === 'function' ? window.t('portfolio_address_default', 'العنوان متاح عبر خدمة التوصيل والاستلام من الفرع') : 'العنوان متاح عبر خدمة التوصيل والاستلام من الفرع');
  }

  const pMapLink = document.getElementById('portfolio-map-link');
  if (pMapLink) {
    pMapLink.href = settings.locationUrl || ('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(settings.address || displayName));
  }

  const cleanWaNum = (settings.whatsappNumber || '').replace(/\D/g, '');
  const pWaBtn = document.getElementById('portfolio-wa-btn');
  if (pWaBtn) {
    pWaBtn.href = `https://wa.me/${cleanWaNum}?text=${encodeURIComponent(isStore ? 'مرحباً، أود الاستفسار عن المنتجات والطلبات ' : 'مرحباً، أود الاستفسار عن تفاصيل المنيو والطلبات ')}`;
  }

  const rawPhone = settings.phone || settings.whatsappNumber || '';
  const pPhoneBtn = document.getElementById('portfolio-phone-btn');
  if (pPhoneBtn) {
    pPhoneBtn.href = rawPhone ? `tel:${rawPhone.replace(/\s+/g, '')}` : '#';
  }

  // Bind Restaurant Social Media Channels (Facebook, Instagram, TikTok)
  const pSocialBrandName = document.getElementById('portfolio-social-brand-name');
  if (pSocialBrandName) pSocialBrandName.textContent = displayName;

  const pSocialCard = document.getElementById('portfolio-social-card');
  const pFbBtn = document.getElementById('portfolio-social-fb');
  const pIgBtn = document.getElementById('portfolio-social-ig');
  const pTtBtn = document.getElementById('portfolio-social-tt');

  const cleanFb = (settings.facebookUrl || '').trim();
  if (pFbBtn) {
    if (cleanFb) {
      pFbBtn.href = cleanFb;
      pFbBtn.style.opacity = '1';
      pFbBtn.style.pointerEvents = 'auto';
    } else {
      pFbBtn.href = `https://www.facebook.com/search/top?q=${encodeURIComponent(displayName)}`;
      pFbBtn.style.opacity = '0.75';
    }
  }

  const cleanIg = (settings.instagramUrl || '').trim();
  if (pIgBtn) {
    if (cleanIg) {
      pIgBtn.href = cleanIg;
      pIgBtn.style.opacity = '1';
      pIgBtn.style.pointerEvents = 'auto';
    } else {
      pIgBtn.href = `https://www.instagram.com/explore/tags/${encodeURIComponent(displayName.replace(/\s+/g, ''))}`;
      pIgBtn.style.opacity = '0.75';
    }
  }

  const cleanTt = (settings.tiktokUrl || '').trim();
  if (pTtBtn) {
    if (cleanTt) {
      pTtBtn.href = cleanTt;
      pTtBtn.style.opacity = '1';
      pTtBtn.style.pointerEvents = 'auto';
    } else {
      pTtBtn.href = `https://www.tiktok.com/search?q=${encodeURIComponent(displayName)}`;
      pTtBtn.style.opacity = '0.75';
    }
  }

  const pYtBtn = document.getElementById('portfolio-social-yt');
  const cleanYt = (settings.youtubeUrl || '').trim();
  if (pYtBtn) {
    if (cleanYt) {
      pYtBtn.href = cleanYt;
      pYtBtn.style.display = 'inline-flex';
      pYtBtn.style.opacity = '1';
      pYtBtn.style.pointerEvents = 'auto';
    } else {
      pYtBtn.style.display = 'none';
    }
  }

  // Optional custom texts for the 3 highlight cards
  const hl = (settings.homeHighlights && typeof settings.homeHighlights === 'object') ? settings.homeHighlights : {};
  const hl1T = document.getElementById('portfolio-hl1-title'); if (hl1T && hl.card1Title) hl1T.textContent = hl.card1Title;
  const hl1S = document.getElementById('portfolio-hl1-sub'); if (hl1S && hl.card1Sub) hl1S.textContent = hl.card1Sub;
  const hl2S = document.getElementById('portfolio-hl2-sub'); if (hl2S && hl.card2Sub) hl2S.textContent = hl.card2Sub;
  const hl3T = document.getElementById('portfolio-hl3-title'); if (hl3T && hl.card3Title) hl3T.textContent = hl.card3Title;
  const hl3S = document.getElementById('portfolio-hl3-sub'); if (hl3S && hl.card3Sub) hl3S.textContent = hl.card3Sub;

  // Load & sync live customer reviews for the Rating button
  if (typeof window.refreshPortfolioRatingBadge === 'function') {
    window.refreshPortfolioRatingBadge();
  }

  // Render Portfolio Gallery Strip (custom settings.homeGallery OR auto top 6 menu item images)
  if (typeof window.renderPortfolioGalleryStrip === 'function') {
    window.renderPortfolioGalleryStrip(settings);
  }

  if (pSocialCard) {
    pSocialCard.style.display = 'block';
  }

  // Update PWA install banner & branding with restaurant name & logo
  if (typeof window.updatePwaBranding === 'function') {
    window.updatePwaBranding(settings);
  }

  // Menu Compact Header Brand bindings (Matching Mockup)
  const heroStoreName = document.getElementById('hero-store-name');
  if (heroStoreName) {
    if (curLang === 'ar' && displayName.includes(' | ') && window.innerWidth <= 600) {
      heroStoreName.textContent = displayName.split(' | ')[0].trim();
      heroStoreName.title = displayName;
    } else {
      heroStoreName.textContent = displayName;
    }
  }

  const heroStoreTagline = document.getElementById('hero-store-tagline');
  if (heroStoreTagline) heroStoreTagline.textContent = displayTagline;

  const heroStoreLogo = document.getElementById('hero-store-logo');
  if (heroStoreLogo) heroStoreLogo.src = displayLogo;

  // Hero Cover Image in Menu view (if present)
  const heroCoverImg = document.getElementById('hero-cover-img');
  if (heroCoverImg) {
    heroCoverImg.src = displayCover;
    heroCoverImg.style.display = 'block';
  }

  // Hero Delivery Time in Menu view
  const heroDelivery = document.getElementById('hero-delivery-time');
  if (heroDelivery) {
    heroDelivery.textContent = displayDelivery;
  }

  // Hero Open/Closed Status Badge (Dynamic: مفتوح الآن / مغلق الآن)
  const heroStatusChip = document.getElementById('hero-status-chip');
  const heroStatusText = document.getElementById('hero-status-text');
  const pStatusChip = document.getElementById('portfolio-status-chip');
  const pStatusText = document.getElementById('portfolio-status-text');
  const pStatusBanner = document.getElementById('portfolio-current-status-banner');

  const isClosed = (settings.isOrderingPaused === true);

  if (heroStatusChip && heroStatusText) {
    if (isClosed) {
      heroStatusChip.classList.remove('open');
      heroStatusChip.classList.add('closed');
      heroStatusText.textContent = (typeof window.t === 'function') ? window.t('status_closed_now', 'مغلق الآن') : 'مغلق الآن';
    } else {
      heroStatusChip.classList.remove('closed');
      heroStatusChip.classList.add('open');
      heroStatusText.textContent = (typeof window.t === 'function') ? window.t('status_open_now', 'مفتوح الآن') : 'مفتوح الآن';
    }
  }

  if (pStatusChip && pStatusText) {
    if (isClosed) {
      pStatusChip.classList.remove('open');
      pStatusChip.classList.add('closed');
      pStatusText.textContent = (typeof window.t === 'function') ? window.t('status_closed_now', 'مغلق الآن') : 'مغلق الآن';
    } else {
      pStatusChip.classList.remove('closed');
      pStatusChip.classList.add('open');
      pStatusText.textContent = (typeof window.t === 'function') ? window.t('status_open_now', 'مفتوح الآن') : 'مفتوح الآن';
    }
  }

  if (pStatusBanner) {
    if (isClosed) {
      pStatusBanner.className = 'status-badge-inline closed';
      pStatusBanner.textContent = (typeof window.t === 'function') ? window.t('status_closed_banner', 'المطعم مغلق حالياً عن استقبال الطلبات') : 'المطعم مغلق حالياً عن استقبال الطلبات';
    } else {
      pStatusBanner.className = 'status-badge-inline open';
      pStatusBanner.textContent = (typeof window.t === 'function') ? window.t('status_open_banner', 'نستقبل طلباتكم الآن بكل حب') : 'نستقبل طلباتكم الآن بكل حب';
    }
  }

  // Sync favorites badge count in hero nav
  const heroFavBadge = document.getElementById('hero-fav-badge-count');
  if (heroFavBadge) {
    const favCount = (Store.getFavorites && typeof Store.getFavorites === 'function') ? Store.getFavorites().length : 0;
    heroFavBadge.textContent = favCount;
    heroFavBadge.style.display = favCount > 0 ? 'inline-block' : 'none';
  }

  if (elements.storeWhatsAppLink) {
    elements.storeWhatsAppLink.href = `https://wa.me/${cleanWaNum}`;
  }

  // Sync Digital Wallet & Cash Transfer Details
  const formatWalletAccount = (raw) => {
    if (!raw) return '';
    const trimmed = String(raw).trim();
    if (!trimmed) return '';
    if (trimmed.includes('@')) return trimmed;
    let digits = trimmed.replace(/\D/g, '');
    if (digits.startsWith('0020') && digits.length >= 13) {
      digits = '0' + digits.slice(4);
    } else if (digits.startsWith('20') && digits.length === 12) {
      digits = '0' + digits.slice(2);
    }
    return digits || trimmed;
  };

  const rawWallet = (settings.walletNumber || '').trim();
  const walletPhone = (settings.phone || '').trim();
  const walletWa = (settings.whatsappNumber || '').trim();
  const activeWalletNum = formatWalletAccount(rawWallet) ||
                          formatWalletAccount(walletPhone) ||
                          formatWalletAccount(walletWa) ||
                          "";

  const activeWalletName = (settings.walletName || '').trim() || "فودافون كاش / إنستاباي";

  if (elements.walletNameDisplay) {
    elements.walletNameDisplay.textContent = activeWalletName;
  }
  const walletNameLabel = elements.walletNameLabel || document.getElementById('wallet-name-label');
  if (walletNameLabel) {
    walletNameLabel.textContent = activeWalletName;
  }

  // Wallet discount labels
  const walletDiscountTagLabel = elements.walletDiscountTagLabel || document.getElementById('wallet-discount-tag-label');
  const walletSavingBadge = elements.walletSavingBadge || document.getElementById('wallet-saving-badge');
  const hasWalletDiscount = settings.enableWalletDiscount !== false;
  const walletVal = settings.walletDiscountValue !== undefined ? settings.walletDiscountValue : 10;
  const isPercent = settings.walletDiscountType !== 'fixed';
  const curr = (typeof window.getCurrency === 'function') ? window.getCurrency(settings.currency) : (settings.currency || "ج.م");
  const discountStr = isPercent ? `${walletVal}%` : `${walletVal} ${curr}`;

  if (walletDiscountTagLabel) {
    if (hasWalletDiscount && walletVal > 0) {
      walletDiscountTagLabel.textContent = `خصم ${discountStr} فوري`;
      walletDiscountTagLabel.style.display = 'inline-block';
    } else {
      walletDiscountTagLabel.style.display = 'none';
    }
  }
  if (walletSavingBadge) {
    if (hasWalletDiscount && walletVal > 0) {
      walletSavingBadge.textContent = `خصم ${discountStr} مفعّل`;
      walletSavingBadge.style.display = 'inline-block';
    } else {
      walletSavingBadge.style.display = 'none';
    }
  }
  if (elements.walletNumDisplay) {
    elements.walletNumDisplay.textContent = activeWalletNum;
  }

  // Subscription Contact Link Sync (Visibility is strictly controlled by setupSubscriptionWatcher + ModuleEnforcer)
  const contactBtn = document.getElementById('sub-suspended-contact-btn');
  const slugNow = (typeof Store !== 'undefined' && Store.getRestaurantSlug) ? Store.getRestaurantSlug() : '';
  const curStatusNow = slugNow ? localStorage.getItem(`harpy_${slugNow}_sub_status`) : '';
  if (contactBtn && settings.whatsappNumber && curStatusNow !== 'deleted') {
    contactBtn.href = `https://wa.me/${(settings.whatsappNumber || '').replace(/\D/g, '')}`;
  }

  // Dual-Mode Adaptive Terminology, 24/7 Store Badge, Filters, Return Policy & +18 Gate
  if (window.NicheEngine) {
    NicheEngine.applyTerminology(settings);
    const normMods = NicheEngine.normalizeModules(settings.modules || {}, settings.businessType);

    const isPaused = (settings.isOrderingPaused === true);
    if (!isPaused && normMods.store24_7 === true) {
      const lbl247 = NicheEngine.getTerm('store_open_247', curLang, settings) || (curLang === 'en' ? 'Open 24/7 for Orders' : 'متاح لاستقبال الطلبات 24 ساعة');
      const heroStTxt = document.getElementById('hero-status-text');
      const portStTxt = document.getElementById('portfolio-status-text');
      if (heroStTxt) heroStTxt.textContent = lbl247;
      if (portStTxt) portStTxt.textContent = lbl247;
    }

    const filtersBar = document.getElementById('client-catalog-filters-bar');
    if (filtersBar) {
      filtersBar.style.display = (normMods.catalogFilters === true) ? 'flex' : 'none';
    }

    const policyText = (settings.returnPolicyText || '').trim();
    const policyEnabled = (normMods.returnPolicy === true) && policyText.length > 0;
    const pPolicyCard = document.getElementById('store-return-policy-card');
    const pPolicyTxt = document.getElementById('store-return-policy-text');
    const cPolicyBadge = document.getElementById('cart-return-policy-badge');
    const cPolicyTxt = document.getElementById('cart-return-policy-text');
    if (pPolicyCard && pPolicyTxt) {
      pPolicyCard.style.display = policyEnabled ? 'block' : 'none';
      if (policyEnabled) pPolicyTxt.textContent = policyText;
    }
    if (cPolicyBadge && cPolicyTxt) {
      cPolicyBadge.style.display = policyEnabled ? 'flex' : 'none';
      if (policyEnabled) cPolicyTxt.textContent = policyText;
    }

    if (typeof window.checkAgeGate18 === 'function') {
      window.checkAgeGate18(settings, normMods);
    }
  }
}


// ── Fly-to-Cart Particle Animation ─────────────────────────
function animateFlyToCart(sourceElement, imageUrl) {
  if (!sourceElement) return;
  const targetElement = document.getElementById('nav-tab-cart') || document.getElementById('desktop-nav-cart');
  if (!targetElement) return;

  const rect = sourceElement.getBoundingClientRect();
  const targetRect = targetElement.getBoundingClientRect();
  if (targetRect.width === 0 && targetRect.height === 0) return;

  const particle = document.createElement('img');
  particle.src = imageUrl || '';
  particle.className = 'flying-dish-particle';
  particle.style.top = `${rect.top + rect.height / 2 - 24}px`;
  particle.style.left = `${rect.left + rect.width / 2 - 24}px`;
  document.body.appendChild(particle);

  requestAnimationFrame(() => {
    particle.style.transform = `translate(${targetRect.left + targetRect.width / 2 - (rect.left + rect.width / 2)}px, ${targetRect.top + targetRect.height / 2 - (rect.top + rect.height / 2)}px) scale(0.2)`;
    particle.style.opacity = '0.2';
  });

  setTimeout(() => {
    particle.remove();
    targetElement.animate([
      { transform: 'scale(1)' },
      { transform: 'scale(1.25)' },
      { transform: 'scale(1)' }
    ], { duration: 300, easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)' });
  }, 650);
}

function updatePromoMarqueeSpeed(forceRestart = false) {
  const track = document.getElementById('promo-marquee-track');
  const viewport = document.getElementById('promo-marquee-viewport');
  if (!track || !viewport) return;

  const promoCard = document.getElementById('promo-deal-card');
  if (!promoCard || promoCard.style.display === 'none') return;

  const firstGroupBefore = track.querySelector('.promo-marquee-group');
  if (!firstGroupBefore) return;

  // Never measure or clone while #view-menu or #promo-deal-card is hidden (display:none -> width 0),
  // otherwise clamping 0px -> 60px inflates clones and locks in an ultra-fast duration upon returning to Menu!
  const measuredVw = viewport.clientWidth || viewport.getBoundingClientRect().width || 0;
  const measuredSingleW = firstGroupBefore.getBoundingClientRect().width || 0;
  if (!promoCard.offsetParent || measuredVw <= 0 || measuredSingleW <= 0) {
    track.dataset.marqueePending = '1';
    return;
  }
  delete track.dataset.marqueePending;

  // Remove dynamically cloned extra groups first so baseline count stays 4 even pairs
  track.querySelectorAll('.promo-marquee-group.promo-clone-extra').forEach(n => n.remove());

  const baseGroups = Array.from(track.querySelectorAll('.promo-marquee-group'));
  const firstGroup = baseGroups[0];
  if (!firstGroup) return;

  const vw = Math.max(viewport.clientWidth || 0, 320);
  const singleW = Math.max(firstGroup.getBoundingClientRect().width || 0, 60);

  // Ensure each half (total/2) spans at least viewport + buffer so there is NEVER a blank gap
  const minHalfWidth = vw + 140;
  let halfCount = 2; // baseline is 4 groups = 2 per half
  while (halfCount * singleW < minHalfWidth && halfCount < 16) {
    halfCount += 1;
  }

  const neededTotal = halfCount * 2;
  const currentTotal = baseGroups.length;
  for (let i = currentTotal; i < neededTotal; i++) {
    const clone = firstGroup.cloneNode(true);
    clone.classList.add('promo-clone-extra');
    clone.setAttribute('aria-hidden', 'true');
    clone.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
    track.appendChild(clone);
  }

  // Constant comfortable reading pace (~24px/sec) regardless of text length, screen size, or RTL/LTR language
  const SPEED_PX_PER_SEC = 24;
  const halfDistance = Math.max(track.scrollWidth / 2, singleW * halfCount, vw);
  const durationSec = Math.max(22, +(halfDistance / SPEED_PX_PER_SEC).toFixed(2));
  const prevDur = track.dataset.marqueeDuration || '';
  const prevTotal = track.dataset.marqueeGroups || '';

  track.style.setProperty('--marquee-duration', durationSec + 's');
  track.style.animationDuration = durationSec + 's';
  track.dataset.marqueeGroups = String(neededTotal);

  if (forceRestart || prevDur !== String(durationSec) || prevTotal !== String(neededTotal)) {
    track.dataset.marqueeDuration = String(durationSec);
    track.style.animation = 'none';
    void track.offsetWidth;
    track.style.animation = '';
    track.style.animationDuration = durationSec + 's';
  }
}

if (typeof window !== 'undefined' && !window.__harpyMarqueeResizeBound) {
  window.__harpyMarqueeResizeBound = true;
  let _marqueeResizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(_marqueeResizeTimer);
    _marqueeResizeTimer = setTimeout(() => updatePromoMarqueeSpeed(false), 180);
  }, { passive: true });

  if (typeof document !== 'undefined' && document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      requestAnimationFrame(() => updatePromoMarqueeSpeed(false));
    });
  }
}

function renderAnnouncement() {
  const settings = Store.getSettings();
  const promoCard = document.getElementById('promo-deal-card');
  const promoTitle = document.getElementById('promo-deal-title');

  if (!promoCard) return;

  const isAnnouncementDisabled = (settings && settings.modules && settings.modules.announcementBar === false) ||
                                 (window.ModuleEnforcer && window.ModuleEnforcer.modules && window.ModuleEnforcer.modules.announcementBar === false);
  if (isAnnouncementDisabled) {
    promoCard.style.setProperty('display', 'none', 'important');
    if (elements && elements.announcementBar) elements.announcementBar.style.setProperty('display', 'none', 'important');
    return;
  }

  const rawText = (settings && settings.announcementText ? settings.announcementText.trim() : '');
  const hasText = rawText.length > 0;
  const isEnabled = (settings.showAnnouncement === true || settings.showAnnouncement === 'true' || hasText);
  const hasAnnouncement = isEnabled && hasText;

  if (hasAnnouncement) {
    promoCard.style.removeProperty('display');
    promoCard.style.display = 'flex';
    if (promoTitle) {
      const curLang = (typeof I18n !== 'undefined') ? I18n.getLanguage() : 'ar';
      let cleanText = (curLang !== 'ar' && typeof tr === 'function') 
        ? tr(rawText) 
        : rawText;
      if (typeof cleanText === 'string') {
        cleanText = cleanText.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE00}-\u{FE0F}]/gu, '').trim();
      }
      const prevText = promoTitle.textContent;
      promoTitle.textContent = cleanText;
      ['promo-deal-title-clone-1', 'promo-deal-title-clone-2', 'promo-deal-title-clone-3'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = cleanText;
      });
      requestAnimationFrame(() => updatePromoMarqueeSpeed(prevText !== cleanText));
    }
  } else {
    promoCard.style.setProperty('display', 'none', 'important');
  }

  if (elements.announcementBar) {
    elements.announcementBar.style.setProperty('display', 'none', 'important');
  }
}

window.handlePromoTickerClick = function(e) {
  const settings = Store.getSettings();
  let code = null;
  if (settings && Array.isArray(settings.promoCodes) && settings.promoCodes.length > 0) {
    code = settings.promoCodes[0].code;
  }
  if (!code && settings && settings.announcementText) {
    const match = settings.announcementText.match(/كود[:\s]*([A-Za-z0-9_-]+)/i) || settings.announcementText.match(/code[:\s]*([A-Za-z0-9_-]+)/i);
    if (match) code = match[1];
  }
  if (code && navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(code).then(() => {
      if (typeof window.showToast === 'function') {
        window.showToast(`تم نسخ كود الخصم (${code}) بنجاح!`, 'success');
      }
    }).catch(() => {});
  }
};


// ── Store Ordering Paused (Friendly Non-Blocking Notice When Attempting to Order) ──
function showOrderingPausedNotice(customMsg) {
  const s = Store.getSettings();
  const backdrop = document.getElementById('ordering-paused-backdrop');
  const modal = document.getElementById('ordering-paused-modal');
  const msgEl = document.getElementById('ordering-paused-modal-msg');
  const titleEl = document.getElementById('ordering-paused-title');
  const iconEl = document.getElementById('ordering-paused-icon');
  const waBtn = document.getElementById('ordering-paused-wa-btn');

  const isStorePaused = (s && s.businessType === 'store') || (window.NicheEngine && NicheEngine.isStoreMode());
  if (msgEl) {
    msgEl.textContent = customMsg || (s && s.orderingPausedMessage)
      ? (customMsg || s.orderingPausedMessage)
      : (isStorePaused
          ? 'عذراً، المتجر لا يستقبل طلبات جديدة في الوقت الحالي. يمكنك تصفح المنتجات والأسعار بحرية، وسنعاود استقبال الطلبات قريباً!'
          : 'عذراً، المطعم لا يستقبل طلبات جديدة في الوقت الحالي. يمكنك تصفح قائمة الطعام والأسعار بحرية، وسنعاود استقبال الطلبات قريباً! ');
  }
  if (titleEl) titleEl.textContent = isStorePaused ? 'المتجر متوقف حالياً عن استقبال الطلبات' : 'المطعم متوقف حالياً عن استقبال الطلبات';
  if (iconEl) iconEl.innerHTML = '<svg class="icon" viewBox="0 0 24 24" style="width:32px; height:32px;"><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg>';

  if (waBtn && s && s.whatsappNumber) {
    const cleanWa = String(s.whatsappNumber).replace(/\D/g, '');
    waBtn.href = `https://wa.me/${cleanWa}?text=${encodeURIComponent('مرحباً، متى يبدأ استقبال الطلبات؟')}`;
    waBtn.style.display = 'inline-block';
  } else if (waBtn) {
    waBtn.style.display = 'none';
  }

  if (backdrop) backdrop.classList.add('active');
  if (modal) modal.classList.add('active');
}

function closeOrderingPausedNotice() {
  const backdrop = document.getElementById('ordering-paused-backdrop');
  const modal = document.getElementById('ordering-paused-modal');
  if (backdrop) backdrop.classList.remove('active');
  if (modal) modal.classList.remove('active');
}

function checkOrderingPaused() {
  const s = Store.getSettings();
  if (s.isOrderingPaused === true) {
    showOrderingPausedNotice(s.orderingPausedMessage);
    return true;
  }
  return false;
}

function applyOrderingPausedUI(settings) {
  renderStoreInfo();
}

function removeOrderingPausedUI() {
  closeOrderingPausedNotice();
  renderStoreInfo();
}

window.showOrderingPausedNotice = showOrderingPausedNotice;
window.closeOrderingPausedNotice = closeOrderingPausedNotice;
window.openOrderingPausedModal = showOrderingPausedNotice;
window.closeOrderingPausedModal = closeOrderingPausedNotice;

function setupSubscriptionWatcher() {
  const suspendedBackdrop = document.getElementById('subscription-suspended-backdrop');
  const suspendedOverlay = document.getElementById('subscription-suspended-overlay');
  const contactBtn = document.getElementById('sub-suspended-contact-btn');
  const titleEl = document.getElementById('sub-suspended-title');
  const descEl = document.getElementById('sub-suspended-desc');
  const iconEl = document.getElementById('sub-suspended-icon');

  const slug = Store.getRestaurantSlug();
  const cachedStatus = localStorage.getItem(`harpy_${slug}_sub_status`);

  const applyStatusUI = (statusReason) => {
    document.body.classList.add('harpy-account-locked');
    if (suspendedBackdrop) suspendedBackdrop.classList.add('active');
    if (suspendedOverlay) suspendedOverlay.classList.add('active');

    if (statusReason === 'deleted') {
      try {
        document.title = 'الرابط غير صالح — 404';
        const elName = document.getElementById('store-name');
        if (elName) elName.textContent = 'غير متوفر';
        const elLogo = document.getElementById('store-logo');
        if (elLogo) elLogo.style.display = 'none';
        const elTagline = document.getElementById('store-tagline');
        if (elTagline) elTagline.textContent = '';
      } catch(e) {}
      if (iconEl) {
        iconEl.innerHTML = '<svg class="icon" viewBox="0 0 24 24" style="width:32px; height:32px; stroke-width:1.8;"><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg>';
        iconEl.style.background = 'var(--surface-raised)';
        iconEl.style.color = 'var(--text-muted)';
      }
      if (titleEl) titleEl.textContent = 'الرابط غير صحيح أو غير متوفر';
      if (descEl) descEl.textContent = 'عذراً، هذا الرابط غير موجود أو لم يعد متوفراً حالياً. يرجى التأكد من كتابة العنوان بشكل سليم أو إعادة مسح كود QR الصحيح.';
      if (contactBtn) {
        contactBtn.href = window.location.origin ? (window.location.origin + '/') : '/';
        contactBtn.target = '_self';
        contactBtn.textContent = 'الذهاب للصفحة الرئيسية';
      }
    } else if (statusReason === 'expired') {
      const settings = Store.getSettings();
      const isStoreSt = (settings && settings.businessType === 'store') || (window.NicheEngine && NicheEngine.isStoreMode());
      if (iconEl) iconEl.innerHTML = '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>';
      if (titleEl) titleEl.textContent = isStoreSt ? 'انتهت صلاحية اشتراك هذا المتجر' : 'انتهت صلاحية اشتراك هذا المطعم';
      if (descEl) descEl.textContent = isStoreSt ? 'صفحة هذا المتجر متوقفة مؤقتاً لانتهاء الباقة. يرجى التجديد للاستمرار.' : 'قائمة هذا المطعم متوقفة مؤقتاً لانتهاء الباقة. يرجى التجديد للاستمرار.';
      if (contactBtn) {
        const cleanWa = (settings.whatsappNumber || '').replace(/\D/g, '');
        contactBtn.href = `https://wa.me/${cleanWa}?text=${encodeURIComponent(`مرحباً، أود الاستفسار عن تجديد اشتراك ${isStoreSt ? 'متجر' : 'منيو'} ${settings.storeName || slug}`)}`;
        contactBtn.textContent = isStoreSt ? 'تواصل مع المتجر لتجديد الاشتراك' : 'تواصل مع المطعم لتجديد الاشتراك';
      }
    } else {
      const settings = Store.getSettings();
      const isStoreSt = (settings && settings.businessType === 'store') || (window.NicheEngine && NicheEngine.isStoreMode());
      if (iconEl) iconEl.innerHTML = '<svg class="icon" viewBox="0 0 24 24" style="width:28px; height:28px;"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>';
      if (titleEl) titleEl.textContent = 'عفواً، الخدمة متوقفة مؤقتاً';
      if (descEl) descEl.textContent = isStoreSt ? 'هذا المتجر غير متاح حالياً لتلقي طلبات الأونلاين أو جاري تجديد الاشتراك.' : 'قائمة هذا المطعم غير متاحة حالياً لتلقي طلبات الأونلاين أو جاري تجديد الاشتراك.';
      if (contactBtn) {
        const cleanWa = (settings.whatsappNumber || '').replace(/\D/g, '');
        contactBtn.href = `https://wa.me/${cleanWa}?text=${encodeURIComponent(`مرحباً، أود الاستفسار عن ${isStoreSt ? 'متجر' : 'منيو'} ${settings.storeName || slug}`)}`;
        contactBtn.textContent = isStoreSt ? 'تواصل مع المتجر عبر الواتساب' : 'تواصل مع المطعم عبر الواتساب';
      }
    }
  };

  // Apply cached suspended/deleted/blocked state immediately on page load to prevent flashing
  if (cachedStatus === 'suspended' || cachedStatus === 'blocked' || cachedStatus === 'expired' || cachedStatus === 'deleted' || cachedStatus === 'inactive') {
    applyStatusUI(cachedStatus);
    const _slug = slug;
    fetch(`https://harpy-order-default-rtdb.firebaseio.com/licenses/${_slug}.json`, { cache: 'no-store' })
      .then(r => r.ok ? r.json().then(lic => ({ ok: true, lic })) : { ok: false, lic: null })
      .then(({ ok, lic }) => {
        if (!ok) return;
        const parseExpMs = (v) => {
          if (!v || v === '0') return 0;
          const n = typeof v === 'number' ? v : (/^\d+$/.test(String(v)) ? Number(v) : new Date(v).getTime());
          if (!n || isNaN(n)) return 0;
          return n < 10000000000 ? n * 1000 : n;
        };
        const expMs = lic ? parseExpMs(lic.expiresAt) : 0;
        const isLicActive = Boolean(
          lic &&
          lic.active !== false &&
          lic.suspended !== true &&
          !['suspended', 'blocked', 'inactive', 'expired', 'deleted'].includes(String(lic.status || '').toLowerCase()) &&
          (!expMs || Date.now() <= expMs)
        );
        if (isLicActive) {
          // Re-activated by Master!
          try { localStorage.setItem(`harpy_${_slug}_sub_status`, 'active'); } catch(e) {}
          document.documentElement.classList.remove('harpy-account-locked');
          document.body.classList.remove('harpy-account-locked');
          if (suspendedBackdrop) {
            suspendedBackdrop.classList.remove('active');
            suspendedBackdrop.style.removeProperty('display');
          }
          if (suspendedOverlay) {
            suspendedOverlay.classList.remove('active');
            suspendedOverlay.style.removeProperty('display');
          }
        } else if (lic && lic.status === 'deleted') {
          try { Store.purgeRestaurantCache(_slug); } catch(e) {}
          try { localStorage.setItem(`harpy_${_slug}_sub_status`, 'deleted'); } catch(e) {}
          applyStatusUI('deleted');
        } else if (lic && (lic.status || expMs)) {
          applyStatusUI(expMs && Date.now() > expMs ? 'expired' : (lic.status || 'suspended'));
        } else if (lic === null && _slug !== 'demo') {
          try { Store.purgeRestaurantCache(_slug); } catch(e) {}
          try { localStorage.setItem(`harpy_${_slug}_sub_status`, 'deleted'); } catch(e) {}
          applyStatusUI('deleted');
        }
      })
      .catch(() => {});
  }

  Store.startSubscriptionWatcher((status) => {
    if (!status.active) {
      applyStatusUI(status.reason);
    } else {
      document.documentElement.classList.remove('harpy-account-locked');
      document.body.classList.remove('harpy-account-locked');
      if (suspendedBackdrop) {
        suspendedBackdrop.classList.remove('active');
        suspendedBackdrop.style.removeProperty('display');
      }
      if (suspendedOverlay) {
        suspendedOverlay.classList.remove('active');
        suspendedOverlay.style.removeProperty('display');
      }
    }
  });

  window.addEventListener('harpy_subscription_status', (e) => {
    if (e && e.detail) {
      if (!e.detail.active) {
        applyStatusUI(e.detail.reason);
      } else {
        document.documentElement.classList.remove('harpy-account-locked');
        document.body.classList.remove('harpy-account-locked');
        if (suspendedBackdrop) {
          suspendedBackdrop.classList.remove('active');
          suspendedBackdrop.style.removeProperty('display');
        }
        if (suspendedOverlay) {
          suspendedOverlay.classList.remove('active');
          suspendedOverlay.style.removeProperty('display');
        }
      }
    }
  });
}

// ═══════════════════════════════════════════════════════════
// CUSTOMER PROFILE & ONBOARDING ENGINE ("حسابي" & Auto-Fill)
// ═══════════════════════════════════════════════════════════

function getCustomerProfile() {
  try {
    const raw = localStorage.getItem('harpy_customer_profile');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && (parsed.name || parsed.phone || parsed.address)) return parsed;
    }
  } catch(e) {}
  // Legacy fallback: check past order fields
  try {
    const legacyName = localStorage.getItem('harpy_last_order_customer_name') || '';
    const legacyPhone = localStorage.getItem('harpy_last_order_customer_phone') || '';
    const legacyAddress = localStorage.getItem('harpy_last_order_customer_address') || '';
    if (legacyName || legacyPhone || legacyAddress) {
      const p = { name: legacyName.trim(), phone: legacyPhone.trim(), address: legacyAddress.trim(), updatedAt: Date.now() };
      localStorage.setItem('harpy_customer_profile', JSON.stringify(p));
      return p;
    }
  } catch(e) {}
  // Also check Store.getLastOrder() if available
  try {
    if (typeof Store !== 'undefined' && Store.getLastOrder) {
      const last = Store.getLastOrder();
      if (last && last.customer && (last.customer.name || last.customer.phone || last.customer.address)) {
        const p = {
          name: (last.customer.name || '').trim(),
          phone: (last.customer.phone || '').trim(),
          address: (last.customer.address || '').trim(),
          updatedAt: Date.now()
        };
        localStorage.setItem('harpy_customer_profile', JSON.stringify(p));
        return p;
      }
    }
  } catch(e) {}
  return null;
}

function normalizeCustomerDigits(val) {
  return String(val || '')
    .replace(/[٠-٩]/g, d => '0123456789'['٠١٢٣٤٥٦٧٨٩'.indexOf(d)])
    .replace(/[۰-۹]/g, d => '0123456789'['۰۱۲۳۴۵۶۷۸۹'.indexOf(d)]);
}
window.normalizeCustomerDigits = normalizeCustomerDigits;

function syncProfileToCheckoutInputs(profile) {
  if (!profile) return;
  const nameInp = elements.custName || document.getElementById('cust-name');
  const phoneInp = elements.custPhone || document.getElementById('cust-phone');
  const addrInp = elements.custAddress || document.getElementById('cust-address');
  if (nameInp && !nameInp.value.trim() && profile.name) nameInp.value = profile.name;
  if (phoneInp && !phoneInp.value.trim() && profile.phone) phoneInp.value = profile.phone;
  if (addrInp && !addrInp.value.trim() && profile.address) addrInp.value = profile.address;
  if (typeof window.updateCartSavedProfileCard === 'function') {
    window.updateCartSavedProfileCard();
  }
}
window.syncProfileToCheckoutInputs = syncProfileToCheckoutInputs;

function saveCustomerProfile(name, phone, address = '', notes = '', lang = '') {
  if (!name && !phone && !address) return false;
  let storedAvatar = '';
  try {
    const raw = localStorage.getItem('harpy_customer_profile');
    if (raw) {
      const p = JSON.parse(raw);
      if (p && typeof p.avatar === 'string' && p.avatar.startsWith('data:image/')) storedAvatar = p.avatar;
    }
  } catch(e) {}
  const current = getCustomerProfile() || {};
  const cleanName = (name !== undefined && name !== null ? String(name) : (current.name || '')).trim();
  const cleanPhone = normalizeCustomerDigits(phone !== undefined && phone !== null ? String(phone) : (current.phone || '')).trim();
  const cleanAddress = (address !== undefined && address !== null ? String(address) : (current.address || '')).trim();
  const cleanNotes = (notes !== undefined && notes !== null ? String(notes) : (current.notes || '')).trim();
  const cleanLang = (lang !== undefined && lang !== null && lang !== '' ? String(lang) : (current.lang || (typeof I18n !== 'undefined' ? I18n.getLanguage() : 'ar'))).trim();

  const profile = {
    name: cleanName,
    phone: cleanPhone,
    address: cleanAddress,
    notes: cleanNotes,
    lang: cleanLang,
    avatar: (current && typeof current.avatar === 'string' && current.avatar.startsWith('data:image/')) ? current.avatar : storedAvatar,
    updatedAt: Date.now()
  };

  try {
    localStorage.setItem('harpy_customer_profile', JSON.stringify(profile));
    if (cleanName) localStorage.setItem('harpy_last_order_customer_name', cleanName);
    if (cleanPhone) localStorage.setItem('harpy_last_order_customer_phone', cleanPhone);
    if (cleanAddress) localStorage.setItem('harpy_last_order_customer_address', cleanAddress);
    if (cleanLang) localStorage.setItem('harpy_customer_lang', cleanLang);
  } catch(e) {}

  const nameInp = elements.custName || document.getElementById('cust-name');
  const phoneInp = elements.custPhone || document.getElementById('cust-phone');
  const addrInp = elements.custAddress || document.getElementById('cust-address');
  if (nameInp && cleanName) nameInp.value = cleanName;
  if (phoneInp && cleanPhone) phoneInp.value = cleanPhone;
  if (addrInp && cleanAddress) addrInp.value = cleanAddress;

  updateAccountDrawerProfileUI();
  if (typeof renderCleanProfileUI === 'function') renderCleanProfileUI();
  if (typeof window.updateCartSavedProfileCard === 'function') window.updateCartSavedProfileCard();
  return true;
}

function checkCustomerOnboarding() {
  // If restaurant is in "Digital Menu View Only" mode (ordering: false), never prompt customer onboarding
  const mods = (window.ModuleEnforcer && window.ModuleEnforcer.modules) ||
               (window.Store && typeof window.Store.getSettings === 'function' && window.Store.getSettings()?.modules) || {};
  if (mods.ordering === false || document.documentElement.getAttribute('data-mod-ordering') === 'false') {
    return;
  }

  const profile = getCustomerProfile();
  if (profile) {
    syncProfileToCheckoutInputs(profile);
    if (profile.lang && typeof I18n !== 'undefined' && I18n.getLanguage() !== profile.lang) {
      I18n.setLanguage(profile.lang, false);
    }
    updateAccountDrawerProfileUI();
    if (typeof renderCleanProfileUI === 'function') renderCleanProfileUI();
  }

  // Check if visitor has completed or skipped Language & Profile Onboarding
  const hasOnboarded = localStorage.getItem('harpy_customer_lang_onboarded');
  const hasSkipped = sessionStorage.getItem('harpy_onboard_skipped');

  // Also check URL flag to force open for testing: ?onboard or ?lang
  const urlParams = new URLSearchParams(window.location.search);
  const forceOpen = urlParams.has('onboard') || urlParams.has('lang');

  if ((!hasOnboarded && !hasSkipped) || forceOpen) {
    document.body.classList.add('onboard-open');
    document.documentElement.classList.add('onboard-active');
    setTimeout(() => {
      openCustomerOnboardModal();
    }, 120);
  }
}

function openCustomerOnboardModal() {
  const mods = (window.ModuleEnforcer && window.ModuleEnforcer.modules) ||
               (window.Store && typeof window.Store.getSettings === 'function' && window.Store.getSettings()?.modules) || {};
  if (mods.ordering === false || document.documentElement.getAttribute('data-mod-ordering') === 'false') {
    return;
  }

  const backdrop = document.getElementById('customer-onboard-backdrop');
  const modal = document.getElementById('customer-onboard-modal');
  if (backdrop && modal) {
    document.body.classList.add('onboard-open');
    document.documentElement.classList.add('onboard-active');
    backdrop.classList.add('active', 'open', 'show');
    modal.classList.add('open', 'show');
    pushNavState('onboard_modal');
    const curLang = (typeof I18n !== 'undefined') ? I18n.getLanguage() : 'ar';
    if (typeof window.selectOnboardLanguage === 'function') {
      window.selectOnboardLanguage(curLang);
    }

    // Pre-populate input fields if profile already exists
    const profile = getCustomerProfile();
    const nameInput = document.getElementById('onboard-name');
    const phoneInput = document.getElementById('onboard-phone');
    const addressInput = document.getElementById('onboard-address');
    if (nameInput && profile && profile.name && !nameInput.value) nameInput.value = profile.name;
    if (phoneInput && profile && profile.phone && !phoneInput.value) phoneInput.value = profile.phone;
    if (addressInput && profile && profile.address && !addressInput.value) addressInput.value = profile.address;
    if (typeof window.renderOnboardAvatarPreview === 'function') {
      window.renderOnboardAvatarPreview((profile && profile.avatar) || '');
    }

    setTimeout(() => {
      if (nameInput && !nameInput.value && window.innerWidth > 768) nameInput.focus();
    }, 300);
  }
}

window.selectOnboardLanguage = function(langCode) {
  if (typeof I18n === 'undefined') return;
  const langConfig = I18n.supportedLanguages[langCode] || I18n.supportedLanguages.ar;

  document.querySelectorAll('.onboard-lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === langCode);
  });

  const modal = document.getElementById('customer-onboard-modal');
  if (modal) {
    modal.setAttribute('dir', langConfig.dir);
  }

  I18n.setLanguage(langCode, true);
};

function closeCustomerOnboardModal(skipped = false, updateHistory = true) {
  const backdrop = document.getElementById('customer-onboard-backdrop');
  const modal = document.getElementById('customer-onboard-modal');
  if (backdrop) backdrop.classList.remove('active', 'open', 'show');
  if (modal) modal.classList.remove('open', 'show');
  document.body.classList.remove('onboard-open');
  document.documentElement.classList.remove('onboard-active');
  if (skipped) {
    sessionStorage.setItem('harpy_onboard_skipped', 'true');
  }
  if (updateHistory && history.state && history.state.harpyNav === 'onboard_modal') {
    history.back();
  }
}

function handleCustomerOnboardSubmit(e) {
  if (e) {
    e.preventDefault();
    e.stopPropagation();
  }
  const nameInput = document.getElementById('onboard-name');
  const phoneInput = document.getElementById('onboard-phone');
  const addressInput = document.getElementById('onboard-address');
  const name = nameInput ? nameInput.value.trim() : '';
  const phone = normalizeCustomerDigits(phoneInput ? phoneInput.value : '').trim();
  const address = addressInput ? addressInput.value.trim() : '';
  const activeBtn = document.querySelector('.onboard-lang-btn.active');
  const lang = activeBtn ? activeBtn.getAttribute('data-lang') : (typeof I18n !== 'undefined' ? I18n.getLanguage() : 'ar');

  if (!name || name.length < 2) {
    const msg = (typeof t === 'function') ? t('err_invalid_name', 'يرجى كتابة الاسم بشكل صحيح') : "يرجى كتابة الاسم بشكل صحيح";
    showToastNotification(msg, "error");
    if (nameInput) nameInput.focus();
    return;
  }
  const phoneDigitsOnly = phone.replace(/[\s\-+()]/g, '');
  if (!phoneDigitsOnly || phoneDigitsOnly.length < 8) {
    const msg = (typeof t === 'function') ? t('err_invalid_phone', 'يرجى كتابة رقم هاتف صحيح') : "يرجى كتابة رقم هاتف صحيح";
    showToastNotification(msg, "error");
    if (phoneInput) phoneInput.focus();
    return;
  }

  saveCustomerProfile(name, phone, address, '', lang);
  localStorage.setItem('harpy_customer_lang_onboarded', 'true');
  if (typeof I18n !== 'undefined') {
    I18n.setLanguage(lang, true);
  }
  closeCustomerOnboardModal(false, false);
  const toastText = (typeof t === 'function') ? t('toast_profile_saved') : "تم حفظ بياناتك بنجاح";
  showToastNotification(`${toastText} (${name})`, "success");
  if (typeof SoundFX !== 'undefined' && SoundFX.playPop) SoundFX.playPop();
}

window.openLanguagePickerModal = function() {
  const backdrop = document.getElementById('lang-picker-backdrop');
  const modal = document.getElementById('lang-picker-modal');
  const list = document.getElementById('lang-picker-options-list');
  if (!backdrop || !modal) return;

  const curLang = (typeof I18n !== 'undefined') ? I18n.getLanguage() : 'ar';
  const langs = (typeof I18n !== 'undefined') ? I18n.supportedLanguages : {};

  if (list) {
    list.innerHTML = Object.values(langs).map(l => {
      const isSelected = (l.code === curLang);
      return `
        <button type="button" onclick="selectLanguageOption('${l.code}')" style="width:100%; border:1.5px solid ${isSelected ? 'var(--primary)' : 'var(--border)'}; background:${isSelected ? 'var(--primary-subtle)' : 'var(--surface)'}; border-radius:12px; padding:12px 14px; display:flex; justify-content:space-between; align-items:center; cursor:pointer; text-align:${l.dir === 'rtl' ? 'right' : 'left'}; font-family:inherit; transition:all 0.18s ease;">
          <div style="display:flex; align-items:center; gap:10px;">
            
            <div style="text-align:${l.dir === 'rtl' ? 'right' : 'left'};">
              <div style="font-size:14px; font-weight:900; color:var(--text-main); line-height:1.2;">${l.name}</div>
              <div style="font-size:11px; color:var(--text-muted); line-height:1.2; margin-top:2px;">${l.englishName}</div>
            </div>
          </div>
          ${isSelected ? `<span style="font-size:11px; font-weight:800; color:var(--primary); background:var(--primary-subtle); padding:3px 8px; border-radius:6px;">${l.code === 'ar' ? 'النشطة' : 'Active'}</span>` : ''}
        </button>
      `;
    }).join('');
  }

  backdrop.classList.add('active', 'open', 'show');
  modal.classList.add('open', 'show');
  pushNavState('lang_picker_modal');
};

window.closeLanguagePickerModal = function(updateHistory = true) {
  const backdrop = document.getElementById('lang-picker-backdrop');
  const modal = document.getElementById('lang-picker-modal');
  if (backdrop) backdrop.classList.remove('active', 'open', 'show');
  if (modal) modal.classList.remove('open', 'show');
  if (updateHistory && history.state && history.state.harpyNav === 'lang_picker_modal') {
    history.back();
  }
};

window.selectLanguageOption = function(langCode) {
  if (typeof I18n !== 'undefined') {
    I18n.setLanguage(langCode, true);
  }
  closeLanguagePickerModal(false);
  const langName = (I18n && I18n.supportedLanguages[langCode]) ? I18n.supportedLanguages[langCode].name : langCode;
  const msg = (typeof t === 'function') ? t('toast_lang_changed') : "تم تغيير لغة التطبيق بنجاح";
  showToastNotification(`${msg} (${langName})`, "success");
  if (typeof SoundFX !== 'undefined' && SoundFX.playPop) SoundFX.playPop();
};

window.toggleAppLanguage = function() {
  const cur = (typeof I18n !== 'undefined') ? I18n.getLanguage() : 'ar';
  const next = (cur === 'ar') ? 'en' : 'ar';
  if (typeof I18n !== 'undefined') {
    I18n.setLanguage(next, true);
  }
  const langName = (I18n && I18n.supportedLanguages[next]) ? I18n.supportedLanguages[next].name : next;
  const msg = (typeof t === 'function') ? t('toast_lang_changed') : "تم تغيير لغة التطبيق بنجاح";
  showToastNotification(`${msg} (${langName})`, "success");
  if (typeof SoundFX !== 'undefined' && SoundFX.playPop) SoundFX.playPop();
};

// ── MY ACCOUNT DRAWER ─────────────────────────────────────

function openMyAccountDrawer() {
  const backdrop = document.getElementById('my-account-backdrop');
  const drawer = document.getElementById('my-account-drawer');
  if (!drawer) return;

  updateAccountDrawerProfileUI();

  if (backdrop) backdrop.classList.add('active');
  drawer.classList.add('open');
  document.body.classList.add('cart-drawer-open');
  pushNavState('account_drawer');
  if (typeof SoundFX !== 'undefined' && SoundFX.playPop) SoundFX.playPop();
}

function closeMyAccountDrawer(updateHistory = true) {
  const backdrop = document.getElementById('my-account-backdrop');
  const drawer = document.getElementById('my-account-drawer');
  if (backdrop) backdrop.classList.remove('active');
  if (drawer) drawer.classList.remove('open');
  document.body.classList.remove('cart-drawer-open');
  toggleEditProfileForm(false);
  if (updateHistory && history.state && history.state.harpyNav === 'account_drawer') {
    history.back();
  }
}

function updateAccountDrawerProfileUI() {
  const profile = getCustomerProfile();
  const nameEl = document.getElementById('account-display-name');
  const phoneEl = document.getElementById('account-display-phone');
  const avatarChar = document.getElementById('account-avatar-char');
  const favCountEl = document.getElementById('account-fav-count');
  const soundStateEl = document.getElementById('account-sound-state');
  const lastOrderSub = document.getElementById('account-last-order-sub');
  const waLink = document.getElementById('account-whatsapp-link');

  if (profile) {
    if (nameEl) nameEl.textContent = profile.name;
    if (phoneEl) phoneEl.textContent = profile.phone;
    if (avatarChar) {
      avatarChar.textContent = profile.name.trim().charAt(0) || 'م';
    }
  } else {
    if (nameEl) nameEl.textContent = 'عميلنا العزيز';
    if (phoneEl) phoneEl.textContent = 'انقر تعديل لتسجيل بياناتك';
    if (avatarChar) avatarChar.innerHTML = '<svg class="icon" viewBox="0 0 24 24" style="width:24px; height:24px;"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';
  }

  if (favCountEl) {
    const favs = (Store.getFavorites && typeof Store.getFavorites === 'function') ? Store.getFavorites() : [];
    favCountEl.textContent = favs.length;
  }

  if (soundStateEl) {
    const soundOn = (Store.getSoundEnabled && typeof Store.getSoundEnabled === 'function') ? Store.getSoundEnabled() : true;
    soundStateEl.textContent = soundOn ? 'مفعلة' : 'مكتومة';
  }

  const lastOrderId = localStorage.getItem('harpy_last_order_id');
  if (lastOrderSub) {
    lastOrderSub.textContent = lastOrderId ? `طلب مسجل (${lastOrderId})` : 'لا توجد طلبات سابقة مسجلة';
  }

  const settings = Store.getSettings();
  if (waLink && settings && settings.whatsappNumber) {
    const cleanWa = String(settings.whatsappNumber).replace(/\D/g, '');
    waLink.href = `https://wa.me/${cleanWa}`;
    waLink.style.display = 'flex';
  }

  // Pre-fill edit inputs if form is rendered
  const editName = document.getElementById('edit-profile-name');
  const editPhone = document.getElementById('edit-profile-phone');
  const editAddress = document.getElementById('edit-profile-address');
  const addrEl = document.getElementById('account-display-address');
  if (profile) {
    if (editName && !editName.value) editName.value = profile.name || '';
    if (editPhone && !editPhone.value) editPhone.value = profile.phone || '';
    if (editAddress && !editAddress.value) editAddress.value = profile.address || '';
    if (addrEl) {
      if (profile.address) {
        addrEl.textContent = profile.address;
        addrEl.style.display = 'block';
      } else {
        addrEl.style.display = 'none';
      }
    }
  } else if (addrEl) {
    addrEl.style.display = 'none';
  }
}

function toggleEditProfileForm(show) {
  const form = document.getElementById('account-edit-form');
  if (!form) return;
  const isCurrentlyOpen = form.style.display === 'block';
  const shouldOpen = (typeof show === 'boolean') ? show : !isCurrentlyOpen;
  form.style.display = shouldOpen ? 'block' : 'none';
  if (shouldOpen) {
    const profile = getCustomerProfile();
    const editName = document.getElementById('edit-profile-name');
    const editPhone = document.getElementById('edit-profile-phone');
    const editAddress = document.getElementById('edit-profile-address');
    if (profile) {
      if (editName) editName.value = profile.name || '';
      if (editPhone) editPhone.value = profile.phone || '';
      if (editAddress) editAddress.value = profile.address || '';
    }
    if (editName) editName.focus();
  }
}

function handleAccountEditSubmit(e) {
  if (e) {
    e.preventDefault();
    e.stopPropagation();
  }
  const submittedFormId = e && e.target && e.target.id ? e.target.id : '';
  const cleanNameInput = document.getElementById('edit-profile-name-clean');
  const cleanPhoneInput = document.getElementById('edit-profile-phone-clean');
  const cleanAddressInput = document.getElementById('edit-profile-address-clean');
  const drawerNameInput = document.getElementById('edit-profile-name');
  const drawerPhoneInput = document.getElementById('edit-profile-phone');
  const drawerAddressInput = document.getElementById('edit-profile-address');
  const drawerForm = document.getElementById('account-edit-form');
  const cleanForm = document.getElementById('clean-profile-edit-form');
  const isDrawerForm = submittedFormId === 'account-edit-form' ||
    (submittedFormId !== 'clean-profile-edit-form' && drawerForm && drawerForm.style.display !== 'none' && (!cleanForm || cleanForm.style.display === 'none'));

  const editName = isDrawerForm ? (drawerNameInput || cleanNameInput) : (cleanNameInput || drawerNameInput);
  const editPhone = isDrawerForm ? (drawerPhoneInput || cleanPhoneInput) : (cleanPhoneInput || drawerPhoneInput);
  const editAddress = isDrawerForm ? (drawerAddressInput || cleanAddressInput) : (cleanAddressInput || drawerAddressInput);
  const name = editName ? editName.value.trim() : '';
  const phone = normalizeCustomerDigits(editPhone ? editPhone.value : '').trim();
  const address = editAddress ? editAddress.value.trim() : '';

  if (!name || name.length < 2) {
    showToastNotification("يرجى إدخال اسم صحيح (حرفين على الأقل)", "error");
    return;
  }
  const cleanDigits = phone.replace(/[\s\-+()]/g, '');
  if (!cleanDigits || cleanDigits.length < 8) {
    showToastNotification("يرجى إدخال رقم هاتف صحيح", "error");
    return;
  }

  saveCustomerProfile(name, phone, address);
  toggleEditProfileForm(false);
  toggleCleanProfileEdit(false);
  renderCleanProfileUI();
  updateAccountDrawerProfileUI();

  // Auto-fill checkout fields if available
  const cName = elements.custName || document.getElementById('cust-name');
  const cPhone = elements.custPhone || document.getElementById('cust-phone');
  const cAddr = elements.custAddress || document.getElementById('cust-address');
  if (cName) cName.value = name;
  if (cPhone) cPhone.value = phone;
  if (cAddr && address) cAddr.value = address;
  if (typeof window.updateCartSavedProfileCard === 'function') window.updateCartSavedProfileCard();

  showToastNotification("تم حفظ وتحديث بياناتك بنجاح", "success");
}

// ── CLEAN PROFILE UI ("حسابي" Sleek View) ───────────────────

function renderCleanProfileUI() {
  const profile = getCustomerProfile();
  const nameEl = document.getElementById('clean-profile-name');
  const phoneEl = document.getElementById('clean-profile-phone');
  const avatarChar = document.getElementById('clean-avatar-char');
  const waLink = document.getElementById('clean-account-wa-link');
  const addrPill = document.getElementById('clean-profile-address');
  const addrText = document.getElementById('clean-profile-address-text');
  const addrStatusText = document.getElementById('clean-address-status-text');

  const defaultUserSvg = `<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:22px; height:22px;"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`;

  if (profile && profile.name) {
    if (nameEl) {
      nameEl.textContent = profile.name;
      nameEl.style.textAlign = 'start';
    }
    if (phoneEl) {
      phoneEl.textContent = profile.phone || '';
      phoneEl.style.direction = 'ltr';
      phoneEl.style.unicodeBidi = 'isolate';
      phoneEl.style.textAlign = 'start';
    }
    if (avatarChar) {
      if (profile.avatar && /^data:image\/(webp|jpeg|png);base64,/.test(profile.avatar)) {
        avatarChar.innerHTML = `<img src="${profile.avatar}" alt="avatar" style="width:100%;height:100%;object-fit:cover;border-radius:50%;display:block;">`;
      } else {
        const initial = (profile.name.trim().charAt(0) || 'ع').toUpperCase();
        avatarChar.textContent = initial;
      }
    }
    const rmBtn = document.getElementById('btn-remove-customer-avatar');
    if (rmBtn) rmBtn.style.display = (profile.avatar ? 'inline-flex' : 'none');
  } else {
    const rmBtn = document.getElementById('btn-remove-customer-avatar');
    if (rmBtn) rmBtn.style.display = (profile && profile.avatar ? 'inline-flex' : 'none');
    if (avatarChar && profile && profile.avatar && /^data:image\/(webp|jpeg|png);base64,/.test(profile.avatar)) {
      avatarChar.innerHTML = `<img src="${profile.avatar}" alt="avatar" style="width:100%;height:100%;object-fit:cover;border-radius:50%;display:block;">`;
    }
    if (nameEl) {
      nameEl.textContent = (typeof window.t === 'function' ? window.t('val_guest_user', 'عميلنا العزيز') : 'عميلنا العزيز');
      nameEl.style.textAlign = 'start';
    }
    if (phoneEl) {
      phoneEl.textContent = (typeof window.t === 'function' ? window.t('val_guest_hint', 'انقر على تعديل لحفظ اسمك ورقمك وعنوانك') : 'انقر على تعديل لحفظ اسمك ورقمك وعنوانك');
      phoneEl.style.direction = 'rtl';
      phoneEl.style.textAlign = 'start';
    }
    if (avatarChar) avatarChar.innerHTML = defaultUserSvg;
  }

  if (profile && profile.address) {
    if (addrPill) addrPill.style.display = 'inline-flex';
    if (addrText) addrText.textContent = profile.address;
    if (addrStatusText) addrStatusText.textContent = profile.address;
  } else {
    if (addrPill) addrPill.style.display = 'none';
    if (addrStatusText) addrStatusText.textContent = (typeof window.t === 'function' ? window.t('val_no_address', 'لم تسجل عنواناً بعد — انقر للإضافة وتوفير الوقت في الطلبات') : 'لم تسجل عنواناً بعد — انقر للإضافة وتوفير الوقت في الطلبات');
  }

  // Update theme row info
  const isDark = (Store.getThemeMode() === 'dark' || document.documentElement.getAttribute('data-theme') === 'dark');
  const themeStatusText = document.getElementById('clean-theme-status-text');
  const themeToggleLabel = document.getElementById('clean-theme-toggle-label');
  const themeToggleBtn = document.getElementById('clean-theme-toggle-btn');
  if (themeStatusText) themeStatusText.textContent = isDark ? (typeof window.t === 'function' ? window.t('account_theme_dark', 'الوضع الداكن (Night Mode)') : 'الوضع الداكن (Night Mode)') : (typeof window.t === 'function' ? window.t('account_theme_light', 'الوضع النهاري (Light Mode)') : 'الوضع النهاري (Light Mode)');
  if (themeToggleLabel) themeToggleLabel.textContent = isDark ? (typeof window.t === 'function' ? window.t('account_theme_btn_light', 'تفعيل الفاتح') : 'تفعيل الفاتح') : (typeof window.t === 'function' ? window.t('account_theme_btn_dark', 'تفعيل الداكن') : 'تفعيل الداكن');
  if (themeToggleBtn) themeToggleBtn.classList.toggle('active', isDark);

  // Update sound row info
  const soundEnabled = Store.getSoundEnabled();
  const soundToggleLabel = document.getElementById('clean-sound-toggle-label');
  const soundToggleBtn = document.getElementById('clean-sound-toggle-btn');
  if (soundToggleLabel) soundToggleLabel.textContent = soundEnabled ? (typeof window.t === 'function' ? window.t('account_sound_on', 'صوت مفعل') : 'صوت مفعل') : (typeof window.t === 'function' ? window.t('account_sound_off', 'صوت مكتوم') : 'صوت مكتوم');
  if (soundToggleBtn) soundToggleBtn.classList.toggle('active', soundEnabled);

  // Update language row status
  const curLang = (typeof I18n !== 'undefined') ? I18n.getLanguage() : 'ar';
  const cleanLangSub = document.getElementById('clean-language-status-text');
  if (cleanLangSub && typeof I18n !== 'undefined' && I18n.supportedLanguages[curLang]) {
    const l = I18n.supportedLanguages[curLang];
    cleanLangSub.textContent = `${l.name} (${l.englishName})`;
  }

  // WhatsApp link
  const settings = (typeof Store !== 'undefined' && Store.getSettings) ? Store.getSettings() : {};
  if (waLink && settings.whatsappNumber) {
    const cleanWa = settings.whatsappNumber.replace(/\D/g, '');
    waLink.href = `https://wa.me/${cleanWa}?text=${encodeURIComponent('مرحباً، أود التواصل مع خدمة العملاء')}`;
  }
}

function toggleCleanProfileEdit(show) {
  const form = document.getElementById('clean-profile-edit-form');
  if (!form) return;
  const isCurrentlyOpen = (form.style.display !== 'none');
  const shouldOpen = (typeof show === 'boolean') ? show : !isCurrentlyOpen;
  form.style.display = shouldOpen ? 'block' : 'none';
  if (shouldOpen) {
    const profile = getCustomerProfile();
    const editName = document.getElementById('edit-profile-name-clean');
    const editPhone = document.getElementById('edit-profile-phone-clean');
    const editAddress = document.getElementById('edit-profile-address-clean');
    if (profile) {
      if (editName) editName.value = profile.name || '';
      if (editPhone) editPhone.value = profile.phone || '';
      if (editAddress) editAddress.value = profile.address || '';
    }
    if (editName) editName.focus();
  }
}

// ── ORDERS VIEW & LIVE TRACKING TAB ("طلباتي") ──────────────

function triggerOrdersTabPulse() {
  const tabOrders = document.getElementById('nav-tab-orders');
  const desktopOrders = document.getElementById('desktop-nav-orders');
  const pulseDot = document.getElementById('order-pulse-dot');
  const desktopPulseDot = document.getElementById('desktop-order-pulse-dot');
  if (tabOrders) tabOrders.classList.add('order-pulsing');
  if (desktopOrders) desktopOrders.classList.add('order-pulsing');
  if (pulseDot) pulseDot.style.display = 'block';
  if (desktopPulseDot) desktopPulseDot.style.display = 'inline-block';
}

function clearOrdersTabPulse() {
  const tabOrders = document.getElementById('nav-tab-orders');
  const desktopOrders = document.getElementById('desktop-nav-orders');
  const pulseDot = document.getElementById('order-pulse-dot');
  const desktopPulseDot = document.getElementById('desktop-order-pulse-dot');
  if (tabOrders) tabOrders.classList.remove('order-pulsing');
  if (desktopOrders) desktopOrders.classList.remove('order-pulsing');
  if (pulseDot) pulseDot.style.display = 'none';
  if (desktopPulseDot) desktopPulseDot.style.display = 'none';
}

function renderOrdersView() {
  const lastOrder = (typeof Store !== 'undefined' && Store.getLastOrder) ? Store.getLastOrder() : null;
  const history = (typeof Store !== 'undefined' && Store.getOrderHistory) ? Store.getOrderHistory() : [];
  const settings = (typeof Store !== 'undefined' && Store.getSettings) ? Store.getSettings() : {};
  const currency = (typeof window.t === 'function' ? window.t('currency', settings.currency || 'ج.م') : (settings.currency || 'ج.م'));

  const cardActive = document.getElementById('active-order-tracking-card');
  const secPrevious = document.getElementById('previous-orders-section');
  const emptyState = document.getElementById('orders-empty-state');
  const prevList = document.getElementById('previous-orders-list');

  const slug = (typeof Store !== 'undefined' && Store.getRestaurantSlug) ? Store.getRestaurantSlug() : 'demo';
  const deletedIds = (typeof Store !== 'undefined' && Store.getDeletedOrderIds) ? Store.getDeletedOrderIds(slug) : new Set();
  
  let isLastOrderDeleted = false;
  if (lastOrder) {
    const lCid = String(lastOrder.orderId || lastOrder.id || '').replace(/[^a-zA-Z0-9_-]/g, '');
    if (deletedIds.has(lCid) || deletedIds.has(lastOrder.orderId) || deletedIds.has(lastOrder.id)) {
      isLastOrderDeleted = true;
      if (typeof Store !== 'undefined' && Store.saveLastOrder) Store.saveLastOrder(null);
    }
  }

  // Terminal status check: delivered or cancelled orders are moved to previous history, not active tracker
  const isTerminalStatus = lastOrder && (lastOrder.status === 'delivered' || lastOrder.status === 'cancelled');

  if (lastOrder && isTerminalStatus && !isLastOrderDeleted) {
    if (typeof Store !== 'undefined' && typeof Store.addOrderToHistory === 'function') {
      Store.addOrderToHistory(lastOrder);
    }
  }

  const currentHistory = (typeof Store !== 'undefined' && Store.getOrderHistory) ? Store.getOrderHistory() : (history || []);

  let cleanHistory = (currentHistory || []).filter(h => {
    if (!h) return false;
    const hCid = String(h.orderId || h.id || '').replace(/[^a-zA-Z0-9_-]/g, '');
    return !deletedIds.has(hCid) && !deletedIds.has(h.orderId) && !deletedIds.has(h.id);
  });

  // Keep strictly only 1 single latest order in previous orders history
  cleanHistory = cleanHistory.slice(0, 1);

  const hasActiveOrder = !!(!isLastOrderDeleted && lastOrder && !lastOrder.archived && !isTerminalStatus && lastOrder.items && lastOrder.items.length > 0);
  const hasHistory = (cleanHistory && cleanHistory.length > 0);

  if (!hasActiveOrder && !hasHistory) {
    if (cardActive) cardActive.style.display = 'none';
    if (secPrevious) secPrevious.style.display = 'none';
    if (emptyState) emptyState.style.display = 'block';
    return;
  }

  if (emptyState) emptyState.style.display = 'none';

  // 1. Active Order Live Tracker Card
  if (hasActiveOrder) {
    if (cardActive) cardActive.style.display = 'block';

    const orderIdEl = document.getElementById('orders-active-id');
    if (orderIdEl) orderIdEl.textContent = lastOrder.orderId || '#ORD-NEW';

    const typePill = document.getElementById('orders-active-type-pill');
    if (typePill) {
      const addrLower = String(lastOrder.customer?.address || '').toLowerCase();
      const rawF = String(lastOrder.fulfillmentType || lastOrder.orderType || '').toLowerCase();
      let tbl = lastOrder.tableNumber;
      if (!tbl) {
        const m = addrLower.match(/(?:طاولة|طاولة رقم|table)\s*([0-9A-Za-z\u0660-\u0669]+)/i);
        if (m) tbl = m[1];
      }
      if (rawF === 'dinein' || rawF === 'dine_in' || addrLower.includes('صالة') || addrLower.includes('طاولة')) {
        typePill.textContent = `${typeof window.t === 'function' ? window.t('fulfillment_dinein', 'في الصالة') : 'في الصالة'} (${tbl ? (typeof window.t === 'function' ? window.t('field_table', 'طاولة') : 'طاولة') + ' ' + tbl : '1'})`;
      } else if (rawF === 'takeaway' || addrLower.includes('استلام') || addrLower.includes('تيك أواي') || addrLower.includes('سفري')) {
        typePill.textContent = (typeof window.t === 'function' ? window.t('fulfillment_takeaway', 'استلام من الفرع') : 'استلام من الفرع');
      } else {
        typePill.textContent = (typeof window.t === 'function' ? window.t('fulfillment_delivery', 'توصيل دليفري') : 'توصيل دليفري');
      }
    }

    // Update 4-stage stepper
    try {
      updateOrdersStepperUI(lastOrder.status || 'pending', lastOrder);
    } catch (eStepper) {
      console.warn('[OrdersView] Stepper UI render notice:', eStepper);
    }

    // Items list
    const itemsList = document.getElementById('orders-active-items-list');
    if (itemsList && Array.isArray(lastOrder.items) && lastOrder.items.length > 0) {
      itemsList.innerHTML = lastOrder.items.map(it => {
        const itName = esc(typeof window.getProductName === 'function' ? window.getProductName(it) : (typeof window.tr === 'function' ? window.tr(it.name) : it.name));
        const itSize = it.selectedSize ? `[${esc(typeof window.getSizeName === 'function' ? window.getSizeName(it.selectedSize) : (typeof window.tr === 'function' ? window.tr(it.selectedSize.name) : it.selectedSize.name))}]` : '';
        const itemPrice = parseFloat(it.price || 0) || 0;
        const itemQty = parseInt(it.qty || 1, 10) || 1;
        return `
        <div style="display:flex; justify-content:space-between; align-items:center; font-size:12.5px; padding:4px 0; border-bottom:1px dashed var(--border);">
          <span><b style="color:var(--primary); font-weight:800;">${esc(itemQty)}x</b> ${itName} ${itSize}</span>
          <span class="font-num" style="font-weight:700;">${(itemPrice * itemQty).toFixed(2)} ${currency}</span>
        </div>
      `;
      }).join('');
    }

    // Total
    const totalEl = document.getElementById('orders-active-total');
    if (totalEl) {
      const fallbackSum = (lastOrder.items || []).reduce((sum, it) => sum + ((parseFloat(it.price || 0) || 0) * (parseInt(it.qty || 1, 10) || 1)), 0);
      const computedTotal = parseFloat(lastOrder.finalTotal) || parseFloat(lastOrder.total) || fallbackSum || 0;
      totalEl.textContent = `${computedTotal.toFixed(2)} ${currency}`;
    }

    // Direct WhatsApp & Phone contact
    const waBtn = document.getElementById('orders-active-wa-btn');
    if (waBtn && settings.whatsappNumber) {
      const cleanWa = settings.whatsappNumber.replace(/\D/g, '');
      waBtn.href = `https://wa.me/${cleanWa}?text=${encodeURIComponent(`مرحباً، أستفسر عن طلبي رقم ${lastOrder.orderId}`)}`;
    }
    const phoneBtn = document.getElementById('orders-active-phone-btn');
    if (phoneBtn && (settings.phone || settings.whatsappNumber)) {
      const rawP = (settings.phone || settings.whatsappNumber).replace(/\s+/g, '');
      phoneBtn.href = `tel:${rawP}`;
    }
  } else {
    if (cardActive) cardActive.style.display = 'none';
  }

  // 2. Previous Orders / Re-order Section
  if (hasHistory) {
    if (secPrevious) secPrevious.style.display = 'block';
    if (prevList) {
      prevList.innerHTML = cleanHistory.map(order => {
        const rawId = order.orderId || '#ORD';
        const cleanId = String(rawId).replace(/[^a-zA-Z0-9#\-_]/g, '');
        const safeOrderId = cleanId || '#ORD';
        const dateLocale = (typeof window.I18n !== 'undefined' && window.I18n.getLanguage() === 'en') ? 'en-US' : 'ar-EG';
        const dateStr = order.createdAt ? new Date(order.createdAt).toLocaleDateString(dateLocale, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : (typeof window.t === 'function' ? window.t('past_order', 'طلب سابق') : 'طلب سابق');
        const isEn = (typeof window.I18n !== 'undefined' && window.I18n.getLanguage() === 'en');
        const itemsSummary = (order.items || []).map(i => `${esc(i.qty)}x ${esc(typeof window.getProductName === 'function' ? window.getProductName(i) : (typeof window.tr === 'function' ? window.tr(i.name) : i.name))}`).join(isEn ? ', ' : '، ');
        let fulfillmentBadge = (typeof window.t === 'function' ? window.t('fulfillment_delivery', 'دليفري') : 'دليفري');
        if (order.fulfillmentType === 'takeaway') fulfillmentBadge = (typeof window.t === 'function' ? window.t('fulfillment_takeaway', 'تيك أواي') : 'تيك أواي');
        else if (order.fulfillmentType === 'dinein') fulfillmentBadge = `${typeof window.t === 'function' ? window.t('fulfillment_dinein', 'صالة') : 'صالة'} (${esc(order.tableNumber || '-')})`;

        const st = order.status || 'pending';
        let stBadge = (typeof window.t === 'function' ? window.t('order_status_pending', 'قيد المراجعة') : 'قيد المراجعة');
        let stColor = 'var(--primary)';
        let stBg = 'var(--status-preparing-subtle, var(--warning-subtle))';
        if (st === 'preparing') {
          stBadge = (typeof window.t === 'function' ? window.t('order_status_preparing', 'جاري التجهيز') : 'جاري التجهيز');
          stColor = 'var(--status-preparing)';
          stBg = 'var(--status-preparing-subtle, var(--warning-subtle))';
        } else if (st === 'out_for_delivery') {
          stBadge = (order.fulfillmentType === 'takeaway' || order.orderType === 'takeaway') ? (typeof window.t === 'function' ? window.t('order_status_ready', 'جاهز للاستلام') : 'جاهز للاستلام') : (typeof window.t === 'function' ? window.t('order_status_out', 'في الطريق') : 'في الطريق');
          stColor = 'var(--info)';
          stBg = 'var(--info-subtle)';
        } else if (st === 'delivered') {
          stBadge = (typeof window.t === 'function' ? window.t('order_status_delivered', 'تم التسليم') : 'تم التسليم');
          stColor = 'var(--success)';
          stBg = 'var(--success-subtle)';
        } else if (st === 'cancelled') {
          stBadge = (typeof window.t === 'function' ? window.t('order_status_cancelled', 'ملغي') : 'ملغي');
          stColor = 'var(--danger)';
          stBg = 'var(--danger-subtle)';
        }

        return `
          <div class="previous-order-card" style="background:var(--surface-raised); border:1px solid var(--border-strong); border-radius:14px; padding:12px 14px; margin-bottom:12px; box-shadow:var(--shadow-sm);">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; margin-bottom:8px;">
              <div style="display:flex; flex-direction:column; gap:2px; min-width:0;">
                <strong class="font-num" style="color:var(--text-main); font-size:13.5px; font-weight:800;">${esc(safeOrderId)}</strong>
                <span style="font-size:11px; color:var(--text-muted);">${dateStr}</span>
              </div>
              <div class="previous-order-badges" style="display:flex; gap:6px; align-items:center; flex-shrink:0;">
                <span class="previous-order-badge" style="background:var(--surface-hover); color:var(--text-muted);">${fulfillmentBadge}</span>
                <span class="previous-order-badge" style="background:${stBg}; color:${stColor}; font-weight:800;">${stBadge}</span>
                <button type="button" class="btn-delete-history-order" onclick="window.deleteCustomerHistoryOrder && window.deleteCustomerHistoryOrder('${cleanId}')" title="مسح الطلب من السجل" aria-label="مسح الطلب">
                  <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>
              </div>
            </div>
            <p style="font-size:12px; color:var(--text-body); margin:6px 0 10px 0; line-height:1.4; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${itemsSummary}</p>
            <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--border); padding-top:8px;">
              <span class="font-num" style="font-weight:800; font-size:13px; color:var(--text-main);">${(parseFloat(order.finalTotal) || 0).toFixed(2)} ${currency}</span>
              <button type="button" class="btn btn-primary btn-reorder-action" onclick="window.reorderPreviousOrder && window.reorderPreviousOrder('${cleanId}')">
                <span>${typeof window.t === 'function' ? window.t('btn_reorder', 'إعادة الطلب') : 'إعادة الطلب'}</span>
              </button>
            </div>
            ${st === 'delivered' && typeof window.buildOrderRateWidgetHtml === 'function' ? window.buildOrderRateWidgetHtml(cleanId, order) : ''}
          </div>
        `;
      }).join('');
    }
  } else {
    if (secPrevious) secPrevious.style.display = 'none';
  }
}

// ── HARPY PRO LUXURY CUSTOM CONFIRM MODAL ENGINE ─────────
let harpyConfirmResolve = null;

window.showHarpyConfirmModal = function({
  title = "مسح الطلب من السجل",
  message = "هل تريد إخفاء ومسح هذا الطلب من هاتفك؟ (لن يؤثر على سجل المطعم)",
  confirmText = "مسح من هاتفي",
  cancelText = "إلغاء وتراجع",
  isDanger = true
} = {}) {
  return new Promise((resolve) => {
    harpyConfirmResolve = resolve;
    const modal = document.getElementById('harpy-confirm-modal');
    const backdrop = document.getElementById('harpy-confirm-backdrop');
    const titleEl = document.getElementById('harpy-confirm-title');
    const msgEl = document.getElementById('harpy-confirm-msg');
    const acceptBtn = document.getElementById('btn-harpy-confirm-accept');

    if (titleEl) titleEl.textContent = title;
    if (msgEl) msgEl.innerHTML = message;
    if (acceptBtn) {
      acceptBtn.textContent = confirmText;
      acceptBtn.style.background = isDanger ? 'var(--danger)' : 'var(--primary)';
      acceptBtn.onclick = () => window.closeHarpyConfirmModal(true);
    }

    if (modal) modal.classList.add('open');
    if (backdrop) backdrop.classList.add('open');
  });
};

window.closeHarpyConfirmModal = function(result = false) {
  const modal = document.getElementById('harpy-confirm-modal');
  const backdrop = document.getElementById('harpy-confirm-backdrop');
  if (modal) modal.classList.remove('open');
  if (backdrop) backdrop.classList.remove('open');

  if (typeof harpyConfirmResolve === 'function') {
    const res = harpyConfirmResolve;
    harpyConfirmResolve = null;
    res(result);
  }
};

window.cancelActiveCustomerOrder = async function() {
  const lastOrder = (typeof Store !== 'undefined' && Store.getLastOrder) ? Store.getLastOrder() : null;
  const orderId = (lastOrder && (lastOrder.orderId || lastOrder.id)) || (document.getElementById('orders-active-id')?.textContent || '').trim();
  
  const confirmed = await window.showHarpyConfirmModal({
    title: "إخفاء بطاقة المتابعة",
    message: "هل تريد إخفاء هذا الطلب من شاشة المتابعة بهاتفك؟<br><span style='font-size:0.82rem; opacity:0.8;'>* سيبقى الطلب مسجلاً لدى المطعم دون أي حذف من نظامهم.</span>",
    confirmText: "إخفاء من هاتفي",
    cancelText: "إلغاء وتراجع",
    isDanger: true
  });
  if (!confirmed) return;

  const card = document.getElementById('active-order-tracking-card');
  if (card) {
    card.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
    card.style.opacity = '0';
    card.style.transform = 'scale(0.96)';
    setTimeout(() => { card.style.display = 'none'; }, 200);
  }

  try {
    if (typeof Store !== 'undefined') {
      Store.saveLastOrder(null);
      if (orderId && Store.removeOrderFromHistory) {
        Store.removeOrderFromHistory(orderId);
      }
    }
  } catch(e) {}

  if (typeof initBackgroundOrderTracking === 'function') {
    initBackgroundOrderTracking();
  }
  if (typeof renderOrdersView === 'function') {
    setTimeout(renderOrdersView, 220);
  }
  if (typeof renderLastOrderRecall === 'function') {
    renderLastOrderRecall();
  }
};

window.deleteCustomerHistoryOrder = async function(orderId) {
  if (!orderId) return;
  const confirmed = await window.showHarpyConfirmModal({
    title: "مسح الطلب من سجلك",
    message: "هل تريد مسح هذا الطلب من سجل طلباتك على هاتفك؟<br><span style='font-size:0.82rem; opacity:0.8;'>* سيبقى الطلب مسجلاً لدى المطعم دون أي حذف من نظامهم.</span>",
    confirmText: "مسح من هاتفي",
    cancelText: "إلغاء وتراجع",
    isDanger: true
  });
  if (!confirmed) return;

  try {
    if (typeof Store !== 'undefined') {
      if (Store.removeOrderFromHistory) {
        Store.removeOrderFromHistory(orderId);
      }
      const curLast = Store.getLastOrder();
      if (curLast) {
        const lCid = String(curLast.orderId || curLast.id || '').replace(/[^a-zA-Z0-9_-]/g, '');
        const targetCid = String(orderId).replace(/[^a-zA-Z0-9_-]/g, '');
        if (lCid === targetCid || curLast.orderId === orderId || curLast.id === orderId) {
          Store.saveLastOrder(null);
        }
      }
    }
  } catch(e) {}

  if (typeof initBackgroundOrderTracking === 'function') {
    initBackgroundOrderTracking();
  }
  if (typeof renderOrdersView === 'function') {
    renderOrdersView();
  }
  if (typeof renderLastOrderRecall === 'function') {
    renderLastOrderRecall();
  }
};

function updateOrdersStepperUI(status = 'pending', order = null) {
  const step1 = document.getElementById('orders-step-1');
  const step2 = document.getElementById('orders-step-2');
  const step3 = document.getElementById('orders-step-3');
  const step4 = document.getElementById('orders-step-4');

  const step1Icon = document.getElementById('orders-step-1-icon');
  const step1Name = document.getElementById('orders-step-1-name');
  const step2Icon = document.getElementById('orders-step-2-icon');
  const step2Name = document.getElementById('orders-step-2-name');
  const step3Icon = document.getElementById('orders-step-3-icon');
  const step3Name = document.getElementById('orders-step-3-name');
  const step4Icon = document.getElementById('orders-step-4-icon');
  const step4Name = document.getElementById('orders-step-4-name');

  const fill = document.getElementById('orders-stepper-fill');
  const descEl = document.getElementById('orders-active-desc');
  const etaEl = document.getElementById('orders-active-eta');
  const etaIcon = document.getElementById('orders-active-eta-icon');
  const etaTitle = document.getElementById('orders-active-eta-title');
  const locBanner = document.getElementById('orders-active-location-banner');
  const locIcon = document.getElementById('orders-active-location-icon');
  const locText = document.getElementById('orders-active-location-text');

  const settings = (typeof Store !== 'undefined' && Store.getSettings) ? Store.getSettings() : {};

  // Detect fulfillment and table number robustly
  const rawType = String((order && (order.fulfillmentType || order.orderType)) || window.currentFulfillmentType || 'delivery').toLowerCase();
  const addr = String(order?.customer?.address || '').toLowerCase();
  let tableNumber = order?.tableNumber || null;
  if (!tableNumber) {
    const match = addr.match(/(?:طاولة|طاولة رقم|table)\s*([0-9A-Za-z\u0660-\u0669]+)/i);
    if (match) tableNumber = match[1];
  }

  const isDineIn = rawType === 'dinein' || rawType === 'dine_in' || addr.includes('صالة') || addr.includes('طاولة');
  const isTakeaway = !isDineIn && (rawType === 'takeaway' || addr.includes('استلام') || addr.includes('تيك أواي') || addr.includes('سفري'));
  const isDelivery = !isDineIn && !isTakeaway;
  const isStoreStepper = !!(window.NicheEngine && typeof window.NicheEngine.isStoreMode === 'function' && window.NicheEngine.isStoreMode());

  // 1. Stage names tailored to fulfillment
  if (isDineIn) {
    if (step1Name) step1Name.textContent = (typeof window.t === 'function' ? window.t('step_dinein_1', 'تسجيل الطلب') : 'تسجيل الطلب');
    if (step2Name) step2Name.textContent = (typeof window.t === 'function' ? window.t('step_dinein_2', 'قيد الطهي') : 'قيد الطهي');
    if (step3Name) step3Name.textContent = (typeof window.t === 'function' ? window.t('step_dinein_3', 'تقديم للطاولة') : 'تقديم للطاولة');
    if (step4Name) step4Name.textContent = (typeof window.t === 'function' ? window.t('step_dinein_4', 'بالهناء والشفاء') : 'بالهناء والشفاء');

    if (etaTitle) etaTitle.textContent = (typeof window.t === 'function') ? window.t('eta_title_dinein', 'خدمة الصالة والمائدة') : 'خدمة الصالة والمائدة';
    if (etaEl) etaEl.textContent = `${typeof window.t === 'function' ? window.t('table_number_prefix', 'طاولة رقم') : 'طاولة رقم'} (${tableNumber || '1'})`;

    if (locBanner && locText) {
      locBanner.style.display = 'flex';
      locText.innerHTML = `${typeof window.t === 'function' ? window.t('service_location', 'مكان الخدمة') : 'مكان الخدمة'}: <strong>${typeof window.t === 'function' ? window.t('table_number_prefix', 'طاولة رقم') : 'طاولة رقم'} ${tableNumber || '1'} (${typeof window.t === 'function' ? window.t('fulfillment_dinein', 'في الصالة') : 'في الصالة'})</strong>`;
    }
  } else if (isTakeaway) {
    if (step1Name) step1Name.textContent = (typeof window.t === 'function' ? window.t('step_takeaway_1', 'استلام الطلب') : 'استلام الطلب');
    if (step2Name) step2Name.textContent = isStoreStepper ? 'تجهيز وتغليف' : (typeof window.t === 'function' ? window.t('step_takeaway_2', 'تجهيز وتعليب') : 'تجهيز وتعليب');
    if (step3Name) step3Name.textContent = isStoreStepper ? 'جاهز للاستلام' : (typeof window.t === 'function' ? window.t('step_takeaway_3', 'جاهز بالفرع') : 'جاهز بالفرع');
    if (step4Name) step4Name.textContent = (typeof window.t === 'function' ? window.t('step_takeaway_4', 'تم الاستلام') : 'تم الاستلام');

    if (etaTitle) etaTitle.textContent = (typeof window.t === 'function') ? window.t('eta_title_takeaway', 'وقت التجهيز للاستلام') : 'وقت التجهيز للاستلام';
    if (etaEl) etaEl.textContent = `15 - 20 ${typeof window.t === 'function' ? window.t('mins', 'دقيقة') : 'دقيقة'}`;

    if (locBanner && locText) {
      locBanner.style.display = 'flex';
      locText.innerHTML = `${typeof window.t === 'function' ? window.t('pickup_location', 'مكان الاستلام') : 'مكان الاستلام'}: <strong>${isStoreStepper ? 'مقر المتجر الرئيسي مباشرة' : (typeof window.t === 'function' ? window.t('pickup_counter', 'كاونتر فرع المطعم الرئيسي مباشرة') : 'كاونتر فرع المطعم الرئيسي مباشرة')}</strong>`;
    }
  } else {
    // Delivery
    if (step1Name) step1Name.textContent = (typeof window.t === 'function' ? window.t('order_stepper_step1', 'استلام الطلب') : 'استلام الطلب');
    if (step2Name) step2Name.textContent = isStoreStepper ? 'قيد التجهيز' : (typeof window.t === 'function' ? window.t('order_stepper_step2', 'في المطبخ') : 'في المطبخ');
    if (step3Name) step3Name.textContent = isStoreStepper ? 'تم الشحن' : (typeof window.t === 'function' ? window.t('order_stepper_step3', 'مع الكابتن') : 'مع الكابتن');
    if (step4Name) step4Name.textContent = (typeof window.t === 'function' ? window.t('order_stepper_step4', 'تم التوصيل') : 'تم التوصيل');

    if (etaTitle) etaTitle.textContent = (typeof window.t === 'function') ? window.t('eta_title_delivery', 'الوقت التقديري للوصول') : 'الوقت التقديري للوصول';
    if (etaEl) etaEl.textContent = settings.deliveryTime || '25 - 35 دقيقة';

    if (locBanner && locText) {
      locBanner.style.display = 'flex';
      const userAddr = order?.customer?.address || order?.address || '';
      locText.innerHTML = `${typeof window.t === 'function' ? window.t('delivery_address_label', 'عنوان التوصيل') : 'عنوان التوصيل'}: <strong>${userAddr || (typeof window.t === 'function' ? window.t('default_address', 'العنوان المسجل للطلب') : 'العنوان المسجل للطلب')}</strong>`;
    }
  }

  // 2. Stepper progression
  [step1, step2, step3, step4].forEach(s => {
    if (s) s.classList.remove('active', 'completed');
  });

  const checkSvg = `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;

  if (step1Icon) step1Icon.textContent = '1';
  if (step2Icon) step2Icon.textContent = '2';
  if (step3Icon) step3Icon.textContent = '3';
  if (step4Icon) step4Icon.textContent = '4';

  if (status === 'pending') {
    if (step1) step1.classList.add('active');
    if (fill) fill.style.width = '25%';
    if (descEl) {
      if (isDineIn) descEl.textContent = `تم تسجيل طلبك وتوجيهه إلى مطبخ الصالة لطاولة (${tableNumber || '1'})، جاري التأكيد.`;
      else if (isTakeaway) descEl.textContent = isStoreStepper ? 'تم تسجيل طلبك للاستلام من المتجر، وسنبدأ تجهيزه وتغليفه فوراً.' : 'تم تسجيل طلبك للاستلام من الفرع، وسنبدأ تحضيره طازجاً فوراً.';
      else descEl.textContent = isStoreStepper ? 'تم استلام طلبك بنجاح وهو قيد المراجعة في المتجر الآن.' : 'تم استلام طلبك بنجاح وهو قيد المراجعة في المطعم الآن.';
    }
  } else if (status === 'preparing') {
    if (step1) { step1.classList.add('completed'); if (step1Icon) step1Icon.innerHTML = checkSvg; }
    if (step2) step2.classList.add('active');
    if (fill) fill.style.width = '50%';
    if (descEl) {
      if (isDineIn) descEl.textContent = `طهاة المطعم يجهزون وجبتك الساخنة الآن لتقديمها لطاولة (${tableNumber || '1'}).`;
      else if (isTakeaway) descEl.textContent = isStoreStepper ? 'جاري فحص وتغليف منتجاتك بعناية لتكون جاهزة فور وصولك للمتجر.' : 'جاري تحضير طلبك وتعليبه بعناية ليكون ساخناً وجاهزاً فور وصولك للفرع.';
      else descEl.textContent = isStoreStepper ? 'فريق المتجر يقوم الآن بتجهيز وتغليف طلبك بأعلى جودة.' : 'طهاة المطعم يجهزون وجبتك الطازجة الآن بأعلى معايير الجودة.';
    }
  } else if (status === 'out_for_delivery') {
    if (step1) { step1.classList.add('completed'); if (step1Icon) step1Icon.innerHTML = checkSvg; }
    if (step2) { step2.classList.add('completed'); if (step2Icon) step2Icon.innerHTML = checkSvg; }
    if (step3) step3.classList.add('active');
    if (fill) fill.style.width = '75%';
    if (descEl) {
      if (isDineIn) descEl.textContent = `وجبتك جاهزة تماماً! طاقم الخدمة يقدمها الآن إلى طاولة رقم (${tableNumber || '1'}).`;
      else if (isTakeaway) descEl.textContent = isStoreStepper ? 'طلبك جاهز تماماً الآن للاستلام من المتجر، تفضل بالاستلام.' : 'طلبك جاهز تماماً الآن على كاونتر الاستلام بالفرع، تفضل بالاستلام.';
      else descEl.textContent = isStoreStepper ? 'مندوب الشحن استلم طلبك وهو في الطريق إلى عنوانك الآن.' : 'الكابتن استلم وجبتك وهو في الطريق إلى عنوانك الآن.';
    }
  } else if (status === 'delivered') {
    if (step1) { step1.classList.add('completed'); if (step1Icon) step1Icon.innerHTML = checkSvg; }
    if (step2) { step2.classList.add('completed'); if (step2Icon) step2Icon.innerHTML = checkSvg; }
    if (step3) { step3.classList.add('completed'); if (step3Icon) step3Icon.innerHTML = checkSvg; }
    if (step4) { step4.classList.add('completed', 'active'); if (step4Icon) step4Icon.innerHTML = checkSvg; }
    if (fill) fill.style.width = '100%';
    if (descEl) {
      if (isDineIn) descEl.textContent = `بالهناء والشفاء! نتمنى لك تجربة طعام رائعة في ضيافتنا، أهلاً بك دائماً.`;
      else if (isTakeaway) descEl.textContent = isStoreStepper ? 'تم تسليمك الطلب بنجاح، سعداء بتسوقك معنا دائماً.' : 'تم تسليمك الطلب بالفرع بنجاح، بالهناء والشفاء وسعداء بزيارتك دائماً.';
      else descEl.textContent = isStoreStepper ? 'تم تسليم الطلب بنجاح إلى عنوانك! سعداء بتسوقك من متجرنا دائماً.' : 'تم تسليم الطلب بنجاح إلى باب منزلك! بالهناء والشفاء، سعداء بخدمتك دائماً.';
    }
  } else if (status === 'cancelled') {
    if (fill) fill.style.width = '0%';
    if (descEl) descEl.textContent = isStoreStepper ? 'تم إلغاء هذا الطلب من قِبل إدارة المتجر.' : (typeof window.t === 'function' ? window.t('desc_cancelled') : 'تم إلغاء هذا الطلب من قِبل إدارة المطعم.');
  }
}

function reorderPreviousOrder(orderId) {
  if (checkOrderingPaused()) return;
  const history = (typeof Store !== 'undefined' && Store.getOrderHistory) ? Store.getOrderHistory() : [];
  const lastOrder = (typeof Store !== 'undefined' && Store.getLastOrder) ? Store.getLastOrder() : null;

  let found = history.find(o => o.orderId === orderId);
  if (!found && lastOrder && lastOrder.orderId === orderId) found = lastOrder;

  if (!found || !found.items || found.items.length === 0) {
    showToastNotification("تعذر العثور على أصناف هذا الطلب", "error");
    return;
  }

  // Refill cart with the exact items
  Store.saveCart([...found.items]);

  // Refill customer details & fulfillment if present
  if (found.customer) {
    if (elements.custName && found.customer.name) elements.custName.value = found.customer.name;
    if (elements.custPhone && found.customer.phone) elements.custPhone.value = found.customer.phone;
    if (elements.custAddress && found.customer.address && found.fulfillmentType === 'delivery') {
      elements.custAddress.value = found.customer.address;
    }
  }
  if (found.fulfillmentType && typeof window.setFulfillmentType === 'function') {
    window.setFulfillmentType(found.fulfillmentType);
  }
  if (found.tableNumber) {
    const tableInput = document.getElementById('cust-table-number');
    if (tableInput) tableInput.value = found.tableNumber;
  }

  updateLedgerUI();
  renderProducts();
  showToastNotification("تمت إضافة أصناف الطلب إلى سلتك بنجاح!", "success");
  if (typeof openCartDrawer === 'function') openCartDrawer();
}

// ── DIGITAL MENU QR CODE MODAL (Chef Harpy Mascot Static & Cached) ──

let cachedClientHarpyImg = null;
let clientStickerCachedDataUrl = null;
let clientStickerCachedUrl = null;
let isClientHarpyPrecomputing = false;

function loadClientHarpyTemplate() {
  return new Promise((resolve) => {
    if (cachedClientHarpyImg && cachedClientHarpyImg.complete && cachedClientHarpyImg.naturalWidth > 0) {
      return resolve(cachedClientHarpyImg);
    }
    const candidates = [
      '../assets/brand/chef_harpy_qr_template.webp',
      '/assets/brand/chef_harpy_qr_template.webp',
      'assets/brand/chef_harpy_qr_template.webp',
      '../assets/brand/chef_harpy_qr_template.png',
      '/assets/brand/chef_harpy_qr_template.png',
      'assets/brand/chef_harpy_qr_template.png'
    ];
    let idx = 0;
    function tryNext() {
      if (idx >= candidates.length) return resolve(null);
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => { cachedClientHarpyImg = img; resolve(img); };
      img.onerror = () => { idx++; tryNext(); };
      img.src = candidates[idx];
    }
    tryNext();
  });
}

// Background pre-computation: ensure mascot template is fetched & sticker pre-drawn
function precomputeClientHarpyQR() {
  if (typeof QRCode === 'undefined') {
    setTimeout(precomputeClientHarpyQR, 200);
    return;
  }
  loadClientHarpyTemplate().then(() => {
    renderClientHarpyQR(false);
  });
}

// Initiate background precompute on idle
if (typeof window !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      setTimeout(precomputeClientHarpyQR, 400);
    });
  } else {
    setTimeout(precomputeClientHarpyQR, 400);
  }
}

async function renderClientHarpyQR(showLoading = true) {
  const canvas = document.getElementById('client-harpy-canvas');
  if (!canvas) return;
  const loading = document.getElementById('client-harpy-loading');
  const hiddenGen = document.getElementById('client-harpy-hidden-gen');
  const linkText = document.getElementById('client-qr-link-text');

  const currentUrl = window.location.href;
  if (linkText) linkText.textContent = currentUrl;

  // If already rendered for this exact URL, paint immediately with 0 delay
  if (clientStickerCachedUrl === currentUrl && clientStickerCachedDataUrl) {
    if (loading) loading.style.display = 'none';
    return;
  }

  if (isClientHarpyPrecomputing) return;
  isClientHarpyPrecomputing = true;

  if (showLoading && loading) {
    loading.style.display = 'flex';
  }

  try {
    if (hiddenGen) hiddenGen.innerHTML = '';
    const container = hiddenGen || document.createElement('div');
    container.innerHTML = '';

    if (typeof QRCode !== 'undefined') {
      try {
        new QRCode(container, {
          text: currentUrl,
          width: 440,
          height: 440,
          colorDark: '#0f172a',
          colorLight: '#ffffff',
          correctLevel: QRCode.CorrectLevel.H
        });
      } catch(e) {}
    }

    await new Promise(r => setTimeout(r, 40));
    let qrSource = container.querySelector('canvas');
    if (!qrSource || qrSource.width === 0) {
      qrSource = container.querySelector('img');
      if (qrSource && !qrSource.complete) {
        await new Promise(r => { qrSource.onload = r; qrSource.onerror = r; setTimeout(r, 300); });
      }
    }

    const templateImg = await loadClientHarpyTemplate();

    canvas.width = 1254;
    canvas.height = 1254;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, 1254, 1254);

    if (templateImg) {
      ctx.drawImage(templateImg, 0, 0, 1254, 1254);
    } else {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, 1254, 1254);
    }

    // Exact inner acrylic sign dimensions and angle:
    // The acrylic sign held by Chef Harpy is naturally tilted at -7.8 degrees around (428, 818)
    const cx = 428;
    const cy = 818;
    const angleRad = (-7.8 * Math.PI) / 180;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angleRad);

    // In rotated local space, center is (0, 0):
    const cardW = 460;
    const cardH = 460;
    const cardRadius = 24;

    // Fill inner sign with pure white to cover dummy AI QR seamlessly
    if (typeof ctx.roundRect === 'function') {
      ctx.beginPath();
      ctx.roundRect(-cardW / 2, -cardH / 2, cardW, cardH, cardRadius);
    } else {
      ctx.beginPath();
      ctx.rect(-cardW / 2, -cardH / 2, cardW, cardH);
    }
    ctx.fillStyle = '#ffffff';
    ctx.fill();

    // Draw real scannable QR Code centered in the rotated acrylic stand
    const qrSize = 410;
    if (qrSource) {
      ctx.drawImage(qrSource, -qrSize / 2, -qrSize / 2, qrSize, qrSize);
    }

    ctx.restore();

    // Store in cache
    clientStickerCachedUrl = currentUrl;
    clientStickerCachedDataUrl = canvas.toDataURL('image/png');

  } catch(err) {
    console.warn('Error in renderClientHarpyQR:', err);
  } finally {
    isClientHarpyPrecomputing = false;
    if (loading) loading.style.display = 'none';
  }
}

function openQrModal() {
  const backdrop = document.getElementById('qr-modal-backdrop');
  const modal = document.getElementById('qr-code-modal');
  if (!modal) return;

  const currentUrl = window.location.href;
  const linkText = document.getElementById('client-qr-link-text');
  if (linkText) linkText.textContent = currentUrl;

  const modalTitle = document.getElementById('qr-modal-title');
  if (modalTitle) {
    const urlParams = new URLSearchParams(window.location.search);
    const tbl = (urlParams.get('table') || urlParams.get('t') || sessionStorage.getItem('harpy_dinein_table') || window.__harpyDineInTable || '').trim();
    if (tbl) {
      modalTitle.textContent = `كود طاولة ${tbl} (QR)`;
    } else {
      modalTitle.textContent = 'رمز المنيو الرقمي (QR)';
    }
  }

  const loading = document.getElementById('client-harpy-loading');

  // If already rendered, show instantly with zero delay & zero spinner
  if (clientStickerCachedUrl === currentUrl && clientStickerCachedDataUrl) {
    if (loading) loading.style.display = 'none';
  } else {
    renderClientHarpyQR(true);
  }

  if (backdrop) backdrop.classList.add('active');
  modal.classList.add('open');
  pushNavState('qr_modal');
}

function downloadClientHarpySticker() {
  const canvas = document.getElementById('client-harpy-canvas');
  if (!canvas) return;
  const settings = Store.getSettings() || {};
  const storeName = (settings.storeName || 'Restaurant').replace(/[\s\/\\]+/g, '_');
  const link = document.createElement('a');
  link.download = `QR_Menu_${storeName}.png`;
  link.href = canvas.toDataURL('image/png');
  document.body.appendChild(link);
  link.click();
  link.remove();
  if (typeof showToastNotification === 'function') {
    showToastNotification('تم تحميل صورة الـ QR بنجاح!', 'success');
  }
}

window.downloadClientHarpySticker = downloadClientHarpySticker;

function closeQrModal(updateHistory = true) {
  const backdrop = document.getElementById('qr-modal-backdrop');
  const modal = document.getElementById('qr-code-modal');
  if (backdrop) backdrop.classList.remove('active');
  if (modal) modal.classList.remove('open');
  if (updateHistory && history.state && history.state.harpyNav === 'qr_modal') {
    history.back();
  }
}

function shareMenuLink() {
  const settings = Store.getSettings();
  const isStoreShare = (settings && settings.businessType === 'store') || (window.NicheEngine && NicheEngine.isStoreMode());
  const title = settings.storeName || (isStoreShare ? 'المتجر الإلكتروني' : 'منيو المطعم');
  const url = window.location.href;

  if (navigator.share) {
    navigator.share({
      title: title,
      text: isStoreShare ? `تفضل بزيارة متجر ${title} والتسوق أونلاين:` : `تفضل بزيارة قائمة طعام ${title} والطلب أونلاين:`,
      url: url
    }).catch(() => {});
  } else {
    copyMenuLink();
  }
}

function copyMenuLink() {
  const url = window.location.href;
  const copyBtnText = document.getElementById('copy-menu-link-text');
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(() => {
      if (copyBtnText) copyBtnText.textContent = 'تم نسخ الرابط بنجاح!';
      showToastNotification("تم نسخ رابط المنيو إلى الحافظة", "success");
      setTimeout(() => {
        if (copyBtnText) copyBtnText.textContent = 'نسخ الرابط إلى الحافظة';
      }, 3000);
    }).catch(() => {
      showToastNotification("تعذر النسخ التلقائي، يمكنك نسخ الرابط من المتصفح", "info");
    });
  } else {
    showToastNotification("يمكنك نسخ الرابط من شريط عنوان المتصفح", "info");
  }
}

// ── BOTTOM NAVIGATION BAR CONTROLLER (5 Tabs RTL) ──────────

function handleNavTabClick(tabId) {
  const tabs = document.querySelectorAll('.bottom-nav-bar .nav-tab-btn');
  const desktopLinks = document.querySelectorAll('.desktop-header-nav .desktop-nav-link');
  const viewHome = document.getElementById('view-portfolio');
  const viewMenu = document.getElementById('view-menu');
  const viewOrders = document.getElementById('view-orders');
  const viewAccount = document.getElementById('view-account');

  // Helper to switch views cleanly
  function switchAppView(activeView) {
    [viewHome, viewMenu, viewOrders, viewAccount].forEach(v => {
      if (v) {
        v.style.display = 'none';
        v.classList.remove('active');
      }
    });
    if (activeView) {
      activeView.style.display = 'block';
      activeView.classList.add('active');
    }
    window.scrollTo(0, 0);
  }

  // Helper to sync active state across mobile & desktop navigation
  function setActiveNavTab(id) {
    tabs.forEach(t => t.classList.remove('active'));
    desktopLinks.forEach(l => l.classList.remove('active'));
    const clickedTab = document.getElementById('nav-tab-' + id);
    const clickedDesktop = document.getElementById('desktop-nav-' + id);
    const desktopPill = document.getElementById('desktop-account-pill');
    if (clickedTab) clickedTab.classList.add('active');
    if (clickedDesktop) clickedDesktop.classList.add('active');
    if (desktopPill) desktopPill.classList.toggle('active', id === 'account');
  }

  // If navigating away from cart, ensure cart drawer closes immediately!
  if (tabId !== 'cart') {
    if (typeof window.closeCartDrawer === 'function') {
      window.closeCartDrawer(false);
    }
  }

  if (tabId === 'home') {
    setActiveNavTab('home');
    switchAppView(viewHome);
  } else if (tabId === 'cart') {
    setActiveNavTab('cart');
    if (typeof openCartDrawer === 'function') {
      openCartDrawer();
    }
  } else if (tabId === 'menu') {
    setActiveNavTab('menu');
    switchAppView(viewMenu);
    requestAnimationFrame(() => updatePromoMarqueeSpeed(false));
  } else if (tabId === 'orders') {
    setActiveNavTab('orders');
    clearOrdersTabPulse();
    switchAppView(viewOrders);
    renderOrdersView();
  } else if (tabId === 'account') {
    setActiveNavTab('account');
    switchAppView(viewAccount);
    renderCleanProfileUI();
  }
}


window.rerenderAllCustomerViews = function() {
  const lang = (typeof I18n !== 'undefined') ? I18n.getLanguage() : 'ar';
  
  // 1. Re-apply DOM translations to all static data-i18n tags
  if (typeof I18n !== 'undefined' && I18n.applyDOMTranslations) {
    I18n.applyDOMTranslations(lang);
  }

  // 2. Translate bottom nav labels
  const navHome = document.querySelector('#nav-tab-home .nav-tab-label');
  const navMenu = document.querySelector('#nav-tab-menu .nav-tab-label');
  const navSearch = document.querySelector('#nav-tab-search .nav-tab-label');
  const navCart = document.querySelector('#nav-tab-cart .nav-tab-label');
  const navOrders = document.querySelector('#nav-tab-orders .nav-tab-label');
  const navAccount = document.querySelector('#nav-tab-account .nav-tab-label');
  if (navHome) navHome.textContent = (typeof t === 'function') ? t('nav_home', 'الرئيسية') : 'الرئيسية';
  if (navMenu) navMenu.textContent = (typeof t === 'function') ? t('nav_menu', 'المنيو') : 'المنيو';
  if (navSearch) navSearch.textContent = (typeof t === 'function') ? t('nav_search', 'البحث') : 'البحث';
  if (navCart) navCart.textContent = (typeof t === 'function') ? t('nav_cart', 'السلة') : 'السلة';
  if (navOrders) navOrders.textContent = (typeof t === 'function') ? t('nav_orders', 'طلباتي') : 'طلباتي';
  if (navAccount) navAccount.textContent = (typeof t === 'function') ? t('nav_account', 'حسابي') : 'حسابي';

  // 3. Translate search bar placeholder (fit comfortably on all screens + store/restaurant adaptive)
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    const isStoreSearch = !!(window.NicheEngine && typeof window.NicheEngine.isStoreMode === 'function' && window.NicheEngine.isStoreMode());
    const fallbackPh = isStoreSearch
      ? (lang === 'en' ? 'Search store...' : 'ابحث في المتجر...')
      : (lang === 'en' ? 'Search menu...' : 'ابحث في المنيو...');
    const storeTerm = (window.NicheEngine && typeof window.NicheEngine.getTerm === 'function')
      ? window.NicheEngine.getTerm('search_input_ph', lang)
      : null;
    searchInput.placeholder = storeTerm || (typeof t === 'function' ? t('search_input_ph', fallbackPh) : fallbackPh);
  }

  // 4. Update language indicator in #view-account and drawer
  const cleanLangSub = document.getElementById('clean-language-status-text');
  if (cleanLangSub && typeof I18n !== 'undefined' && I18n.supportedLanguages[lang]) {
    const l = I18n.supportedLanguages[lang];
    cleanLangSub.textContent = `${l.name} (${l.englishName})`;
  }
  const cleanLangBtn = document.getElementById('clean-language-toggle-btn');
  if (cleanLangBtn) {
    cleanLangBtn.innerHTML = (lang === 'ar') ? '<span>English</span>' : '<span>العربية</span>';
  }
  const accountLangSub = document.getElementById('account-language-sub');
  if (accountLangSub && typeof I18n !== 'undefined' && I18n.supportedLanguages[lang]) {
    const l = I18n.supportedLanguages[lang];
    accountLangSub.textContent = `${l.name} (${l.englishName})`;
  }

  // 5. Invalidate category cache signature & re-render categories
  try {
    if (typeof window.invalidateCategorySignature === 'function') window.invalidateCategorySignature();
    if (typeof window.renderDiscoveryRibbon === 'function') window.renderDiscoveryRibbon();
    if (typeof window.renderCategories === 'function') window.renderCategories();
  } catch(e) {}

  // 6. Invalidate products signature & re-render products
  try {
    if (typeof window.invalidateProductSignature === 'function') window.invalidateProductSignature();
    if (typeof window.renderProducts === 'function') window.renderProducts(true);
  } catch(e) {}

  // 7. Store info & announcements
  try {
    if (typeof renderStoreInfo === 'function') renderStoreInfo();
    if (typeof renderAnnouncement === 'function') renderAnnouncement();
  } catch(e) {}

  // 8. Cart drawer & Ledger UI
  try {
    if (typeof updateLedgerUI === 'function') updateLedgerUI();
    if (typeof renderCartDrawerItems === 'function') renderCartDrawerItems();
  } catch(e) {}

  // 9. Orders view & Stepper
  try {
    if (typeof renderOrdersView === 'function') renderOrdersView();
  } catch(e) {}

  // 10. Profile UI
  try {
    if (typeof renderCleanProfileUI === 'function') renderCleanProfileUI();
    if (typeof updateAccountDrawerProfileUI === 'function') updateAccountDrawerProfileUI();
  } catch(e) {}

  // 11. Quick Preview Modal auto-refresh if open
  try {
    const previewModal = document.getElementById('quick-preview-modal');
    if (previewModal && previewModal.classList.contains('open') && window.currentPreviewProductId && typeof window.openQuickPreview === 'function') {
      window.openQuickPreview(window.currentPreviewProductId);
    }
  } catch(e) {}
};

window.pushNavState = pushNavState;
window.handlePopStateNavigation = handlePopStateNavigation;
window.showToastNotification = showToastNotification;
window.animateFlyToCart = animateFlyToCart;
window.checkOrderingPaused = checkOrderingPaused;
window.renderStoreInfo = renderStoreInfo;
window.renderAnnouncement = renderAnnouncement;
window.initApp = initApp;
window.setupSubscriptionWatcher = setupSubscriptionWatcher;
window.setupOutboxSync = setupOutboxSync;
window.updateThemeToggleIcons = updateThemeToggleIcons;
window.updateSoundToggleIcon = updateSoundToggleIcon;
window.handleSoundToggle = handleSoundToggle;
window.initViewMode = initViewMode;
window.applyViewMode = applyViewMode;
window.handleViewModeChange = handleViewModeChange;
window.cycleViewMode = cycleViewMode;

// Export New Customer & Bottom Bar Features Globally
window.getCustomerProfile = getCustomerProfile;
window.saveCustomerProfile = saveCustomerProfile;
window.checkCustomerOnboarding = checkCustomerOnboarding;
window.openCustomerOnboardModal = openCustomerOnboardModal;
window.closeCustomerOnboardModal = closeCustomerOnboardModal;
window.handleCustomerOnboardSubmit = handleCustomerOnboardSubmit;
window.openMyAccountDrawer = openMyAccountDrawer;
window.closeMyAccountDrawer = closeMyAccountDrawer;
window.updateAccountDrawerProfileUI = updateAccountDrawerProfileUI;
window.toggleEditProfileForm = toggleEditProfileForm;
window.handleAccountEditSubmit = handleAccountEditSubmit;
window.renderCleanProfileUI = renderCleanProfileUI;
window.toggleCleanProfileEdit = toggleCleanProfileEdit;
window.triggerOrdersTabPulse = triggerOrdersTabPulse;
window.clearOrdersTabPulse = clearOrdersTabPulse;
window.handleNavTabClick = handleNavTabClick;
window.renderOrdersView = renderOrdersView;
window.updateOrdersStepperUI = updateOrdersStepperUI;
window.reorderPreviousOrder = reorderPreviousOrder;
window.openQrModal = openQrModal;
window.closeQrModal = closeQrModal;
window.shareMenuLink = shareMenuLink;
window.copyMenuLink = copyMenuLink;
window.handleNavTabClick = handleNavTabClick;


// ═══════════════════════════════════════════════════════════
// Multi-Branch & Dine-In Table Storefront Engine
// ═══════════════════════════════════════════════════════════

function updateHeaderBranchPill() {
  const pill = document.getElementById('header-branch-pill');
  const text = document.getElementById('header-branch-pill-text');
  const icon = document.getElementById('header-branch-pill-icon');
  const arrow = document.getElementById('header-branch-pill-arrow');
  const accountBranchItem = document.getElementById('account-branch-item');
  const accountBranchSub = document.getElementById('account-branch-name-sub');

  if (!pill) return;

  const hideAll = () => {
    document.body.classList.remove('has-multiple-branches', 'has-active-dinein-table');
    pill.style.setProperty('display', 'none', 'important');
    if (accountBranchItem) accountBranchItem.style.setProperty('display', 'none', 'important');
  };

  const isModuleActive = (modName) => {
    if (typeof Store !== 'undefined' && typeof Store.isModuleEnabled === 'function') {
      return Store.isModuleEnabled(modName);
    }
    if (typeof ModuleEnforcer !== 'undefined' && ModuleEnforcer.modules) {
      return ModuleEnforcer.modules[modName] !== false;
    }
    return true;
  };

  const urlParams = new URLSearchParams(window.location.search);
  const dineInTable = (urlParams.get('table') || urlParams.get('t') || sessionStorage.getItem('harpy_dinein_table') || window.__harpyDineInTable || '').trim();

  if (dineInTable && isModuleActive('smartTables')) {
    document.body.classList.add('has-active-dinein-table');
    pill.style.removeProperty('display');
    pill.style.display = 'inline-flex';
    pill.style.border = '1px solid var(--primary)';
    pill.style.background = 'var(--primary-subtle)';
    pill.style.color = 'var(--primary)';
    pill.style.cursor = 'default';
    if (icon) icon.innerHTML = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/></svg>';
    if (text) text.textContent = `طاولة ${dineInTable} (صالة)`;
    if (arrow) arrow.style.display = 'none';
    if (accountBranchItem) accountBranchItem.style.setProperty('display', 'none', 'important');
    return;
  }

  if (!isModuleActive('branches')) {
    hideAll();
    return;
  }

  const branches = (typeof Store !== 'undefined' && Store.getBranches) ? Store.getBranches() : [];
  if (Array.isArray(branches) && branches.length > 1) {
    const curSlug = Store.getRestaurantSlug();
    const curB = branches.find(b => b.slug === curSlug);
    const branchName = curB ? curB.name : 'اختر الفرع';

    document.body.classList.add('has-multiple-branches');
    pill.style.removeProperty('display');
    pill.style.display = 'inline-flex';
    pill.style.cursor = 'pointer';
    pill.style.border = '1px solid var(--border)';
    pill.style.background = 'var(--surface)';
    pill.style.color = 'var(--text-main)';
    if (arrow) arrow.style.display = 'inline';
    if (icon) icon.innerHTML = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7z"/><circle cx="12" cy="9" r="2.5"/></svg>';
    if (text) text.textContent = branchName;

    if (accountBranchItem) {
      accountBranchItem.style.removeProperty('display');
      accountBranchItem.style.display = 'flex';
      if (accountBranchSub) accountBranchSub.textContent = `الفرع الحالي: ${branchName}`;
    }
  } else {
    hideAll();
  }
}

function renderCustomerBranchCards(branches, currentSlug) {
  const safeStr = (s) => (s || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  return branches.map(b => {
    const isCurrent = (b.slug === currentSlug);
    const bName = safeStr(b.name || b.slug);
    const bAddr = safeStr(b.address || 'خدمة صالة وتيك أواي وتوصيل منزلي');
    return `
      <div class="branch-picker-item ${isCurrent ? 'active' : ''}" onclick="selectStoreBranch('${safeStr(b.slug)}')">
        <div class="branch-picker-info">
          <div class="branch-picker-icon-box">
            ${isCurrent ? '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>' : '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>'}
          </div>
          <div>
            <div class="branch-picker-name">${bName}</div>
            <div class="branch-picker-address">${bAddr}</div>
          </div>
        </div>
        <div class="branch-picker-pill">
          ${isCurrent ? 'الفرع الحالي' : 'طلب من هنا ←'}
        </div>
      </div>
    `;
  }).join('');
}

window.openBranchPickerFromHeader = function() {
  const urlParams = new URLSearchParams(window.location.search);
  const isDineIn = urlParams.has('table') || urlParams.has('t') || sessionStorage.getItem('harpy_dinein_table');
  if (isDineIn) return; // Don't switch branch if seated at in-store table

  const modal = document.getElementById('branch-picker-modal');
  const backdrop = document.getElementById('branch-picker-backdrop');
  const list = document.getElementById('branch-picker-list');
  if (!modal || !list) return;

  const branches = (typeof Store !== 'undefined' && Store.getBranches) ? Store.getBranches() : [];
  if (branches.length <= 1) return;

  const currentSlug = Store.getRestaurantSlug();
  list.innerHTML = renderCustomerBranchCards(branches, currentSlug);

  modal.classList.add('open', 'show');
  modal.style.display = 'block';
  if (backdrop) {
    backdrop.classList.add('open', 'show');
    backdrop.style.display = 'block';
  }
};

window.closeBranchPickerModal = function() {
  sessionStorage.setItem('harpy_branch_picked', 'dismissed');
  const modal = document.getElementById('branch-picker-modal');
  const backdrop = document.getElementById('branch-picker-backdrop');
  if (modal) {
    modal.classList.remove('open', 'show');
    modal.style.display = 'none';
  }
  if (backdrop) {
    backdrop.classList.remove('open', 'show');
    backdrop.style.display = 'none';
  }
};

window.checkMultiBranchSelection = function() {
  updateHeaderBranchPill();

  const urlParams = new URLSearchParams(window.location.search);
  const isDineIn = urlParams.has('table') || urlParams.has('t') || sessionStorage.getItem('harpy_dinein_table');
  if (isDineIn) return; // In-Store Dine-in Exception: seated at a table, NEVER prompt!

  const settings = (typeof Store !== 'undefined' && Store.getSettings) ? Store.getSettings() : {};
  const branches = (Array.isArray(settings.branches) && settings.branches.length > 1) ? settings.branches : [];
  if (branches.length <= 1) return; // Single-branch restaurant: NEVER prompt!

  if (sessionStorage.getItem('harpy_branch_picked')) return;

  const modal = document.getElementById('branch-picker-modal');
  const backdrop = document.getElementById('branch-picker-backdrop');
  const list = document.getElementById('branch-picker-list');
  if (!modal || !list) return;

  const currentSlug = Store.getRestaurantSlug();
  list.innerHTML = renderCustomerBranchCards(branches, currentSlug);

  modal.classList.add('open', 'show');
  modal.style.display = 'block';
  if (backdrop) {
    backdrop.classList.add('open', 'show');
    backdrop.style.display = 'block';
  }
};

window.selectStoreBranch = function(slug) {
  sessionStorage.setItem('harpy_branch_picked', slug);
  const curSlug = Store.getRestaurantSlug();
  if (curSlug !== slug) {
    window.location.href = `?m=${encodeURIComponent(slug)}`;
  } else {
    window.closeBranchPickerModal();
    updateHeaderBranchPill();
  }
};

window.updateHeaderBranchPill = updateHeaderBranchPill;

// ── +18 Age Verification Gate Controller ─────────────────────
window.checkAgeGate18 = function(settings, normMods) {
  const s = settings || (typeof Store !== 'undefined' && Store.getSettings ? Store.getSettings() : {});
  const mods = normMods || (window.NicheEngine ? NicheEngine.normalizeModules(s.modules || {}, s.businessType) : (s.modules || {}));
  const modal = document.getElementById('age-gate-modal');
  const backdrop = document.getElementById('age-gate-backdrop');
  if (!modal) return;

  if (mods.ageGate18 !== true) {
    modal.classList.remove('open', 'show');
    modal.style.display = 'none';
    if (backdrop) {
      backdrop.classList.remove('open', 'show');
      backdrop.style.display = 'none';
    }
    return;
  }

  const slug = (typeof Store !== 'undefined' && Store.getRestaurantSlug) ? Store.getRestaurantSlug() : 'default';
  if (localStorage.getItem(`harpy_${slug}_age18_ok`) === '1') return;

  const titleEl = document.getElementById('age-gate-title');
  const descEl = document.getElementById('age-gate-desc');
  const confirmBtn = document.getElementById('btn-age-gate-confirm');
  const declineBtn = document.getElementById('btn-age-gate-decline');
  const statusPill = document.getElementById('age-gate-status-pill');
  if (titleEl) titleEl.textContent = s.ageGateTitle || 'تحقق من العمر (+18 عاماً)';
  if (descEl) descEl.textContent = s.ageGateDesc || 'يحتوي هذا المتجر على منتجات مخصصة للبالغين فوق 18 عاماً فقط. بدخولك للمتجر تقر بأن عمرك 18 سنة أو أكثر.';
  if (confirmBtn) confirmBtn.style.display = '';
  if (declineBtn) {
    declineBtn.style.display = '';
    declineBtn.textContent = 'أقل من 18 عاماً (مغادرة)';
    declineBtn.onclick = () => window.declineAgeGate18 && window.declineAgeGate18();
  }
  if (statusPill) {
    statusPill.textContent = 'تحقق مطلوب للدخول';
    statusPill.classList.remove('declined');
  }
  modal.classList.remove('is-declined');

  modal.style.display = 'block';
  modal.classList.add('open', 'show');
  if (backdrop) {
    backdrop.style.display = 'block';
    backdrop.classList.add('open', 'show');
  }
};

window.confirmAgeGate18 = function() {
  const slug = (typeof Store !== 'undefined' && Store.getRestaurantSlug) ? Store.getRestaurantSlug() : 'default';
  try { localStorage.setItem(`harpy_${slug}_age18_ok`, '1'); } catch(e) {}
  const modal = document.getElementById('age-gate-modal');
  const backdrop = document.getElementById('age-gate-backdrop');
  if (modal) {
    modal.classList.remove('open', 'show', 'is-declined');
    modal.style.display = 'none';
  }
  if (backdrop) {
    backdrop.classList.remove('open', 'show');
    backdrop.style.display = 'none';
  }
};

window.declineAgeGate18 = function() {
  const modal = document.getElementById('age-gate-modal');
  const titleEl = document.getElementById('age-gate-title');
  const descEl = document.getElementById('age-gate-desc');
  const confirmBtn = document.getElementById('btn-age-gate-confirm');
  const declineBtn = document.getElementById('btn-age-gate-decline');
  const statusPill = document.getElementById('age-gate-status-pill');
  if (modal) modal.classList.add('is-declined');
  if (statusPill) {
    statusPill.textContent = 'الدخول مقيد (+18)';
    statusPill.classList.add('declined');
  }
  if (titleEl) titleEl.textContent = 'عذراً، هذا المتجر مخصص للبالغين فقط (+18)';
  if (descEl) descEl.textContent = 'لا يُسمح بتصفح أو طلب منتجات هذا المتجر لمن هم دون سن 18 عاماً. يمكنك إغلاق الصفحة أو التأكيد لاحقاً عند بلوغ السن القانوني.';
  if (confirmBtn) confirmBtn.style.display = 'none';
  if (declineBtn) {
    declineBtn.textContent = 'مراجعة خيار التأكيد';
    declineBtn.onclick = () => window.checkAgeGate18 && window.checkAgeGate18();
  }
};

// ── OPTIONAL CUSTOMER AVATAR UPLOAD & SMART COMPRESSION ─────────────────
window.triggerCustomerAvatarPicker = function() {
  const input = document.getElementById('clean-avatar-file-input');
  if (input) input.click();
};

function compressCustomerAvatarFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('تعذر قراءة الصورة'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('صيغة الصورة غير مدعومة'));
      img.onload = () => {
        const size = 160;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) return reject(new Error('المتصفح لا يدعم معالجة الصور'));

        // Smart square center-crop with high-quality smoothing
        const srcMin = Math.min(img.naturalWidth || img.width, img.naturalHeight || img.height);
        const sx = Math.max(0, ((img.naturalWidth || img.width) - srcMin) / 2);
        const sy = Math.max(0, ((img.naturalHeight || img.height) - srcMin) / 2);
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, sx, sy, srcMin, srcMin, 0, 0, size, size);

        // Adaptive WebP compression (fallback JPEG) targeting <= 24KB data URL
        let best = '';
        const formats = ['image/webp', 'image/jpeg'];
        for (const fmt of formats) {
          for (const q of [0.84, 0.74, 0.64, 0.54]) {
            const candidate = canvas.toDataURL(fmt, q);
            if (candidate && candidate.startsWith(`data:${fmt};base64,`)) {
              best = candidate;
              if (candidate.length <= 24000) return resolve(candidate);
            }
          }
        }
        if (best && best.length <= 32000) return resolve(best);
        reject(new Error('حجم الصورة كبير جداً، جرّب صورة أبسط'));
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  });
}

window.handleCustomerAvatarSelected = async function(event) {
  const file = event && event.target && event.target.files ? event.target.files[0] : null;
  if (!file) return;
  if (!file.type || !file.type.startsWith('image/')) {
    if (typeof showToastNotification === 'function') showToastNotification('يرجى اختيار ملف صورة صالح', 'warning');
    event.target.value = '';
    return;
  }

  const ring = document.getElementById('clean-avatar-loading-ring');
  const wrap = ring ? ring.closest('.clean-avatar-upload-wrap') : null;
  if (ring) ring.style.display = 'block';
  if (wrap) wrap.classList.add('is-processing');

  try {
    const startMs = Date.now();
    const compressedDataUrl = await compressCustomerAvatarFile(file);
    // Keep a smooth, intentional ~650ms processing shimmer so the transition feels crisp & premium
    const elapsed = Date.now() - startMs;
    if (elapsed < 650) await new Promise(r => setTimeout(r, 650 - elapsed));

    const current = getCustomerProfile() || {};
    current.avatar = compressedDataUrl;
    current.updatedAt = Date.now();
    try {
      localStorage.setItem('harpy_customer_profile', JSON.stringify(current));
    } catch (e) {
      throw new Error('مساحة التخزين ممتلئة على الجهاز');
    }

    if (typeof renderCleanProfileUI === 'function') renderCleanProfileUI();
    if (typeof updateAccountDrawerProfileUI === 'function') updateAccountDrawerProfileUI();
    if (typeof showToastNotification === 'function') {
      showToastNotification('تم تجهيز صورتك وحفظها بأفضل جودة وحجم خفيف ✨', 'success');
    }
  } catch (err) {
    if (typeof showToastNotification === 'function') {
      showToastNotification((err && err.message) || 'تعذر تجهيز الصورة', 'error');
    }
  } finally {
    if (ring) ring.style.display = 'none';
    if (wrap) wrap.classList.remove('is-processing');
    if (event && event.target) event.target.value = '';
  }
};

window.renderOnboardAvatarPreview = function(avatarUrl) {
  const preview = document.getElementById('onboard-avatar-preview');
  const rmBtn = document.getElementById('btn-remove-onboard-avatar');
  if (!preview) return;
  if (avatarUrl && /^data:image\/(webp|jpeg|png);base64,/.test(avatarUrl)) {
    preview.innerHTML = `<img src="${avatarUrl}" alt="avatar" style="width:100%;height:100%;object-fit:cover;border-radius:50%;display:block;">`;
    preview.classList.add('has-photo');
    if (rmBtn) rmBtn.style.display = 'inline-flex';
  } else {
    preview.innerHTML = `<svg class="icon" viewBox="0 0 24 24" style="width:28px; height:28px; stroke-width:1.9;"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`;
    preview.classList.remove('has-photo');
    if (rmBtn) rmBtn.style.display = 'none';
  }
};

window.triggerOnboardAvatarPicker = function() {
  const input = document.getElementById('onboard-avatar-file-input');
  if (input) input.click();
};

window.handleOnboardAvatarSelected = async function(event) {
  const file = event && event.target && event.target.files ? event.target.files[0] : null;
  if (!file) return;
  if (!file.type || !file.type.startsWith('image/')) {
    if (typeof showToastNotification === 'function') showToastNotification('يرجى اختيار ملف صورة صالح', 'warning');
    event.target.value = '';
    return;
  }

  const ring = document.getElementById('onboard-avatar-loading-ring');
  const wrap = document.getElementById('onboard-avatar-wrap');
  if (ring) ring.style.display = 'block';
  if (wrap) wrap.classList.add('is-processing');

  try {
    const startMs = Date.now();
    const compressedDataUrl = await compressCustomerAvatarFile(file);
    const elapsed = Date.now() - startMs;
    if (elapsed < 500) await new Promise(r => setTimeout(r, 500 - elapsed));

    let current = {};
    try {
      const raw = localStorage.getItem('harpy_customer_profile');
      if (raw) current = JSON.parse(raw) || {};
    } catch (e) {}
    current.avatar = compressedDataUrl;
    current.updatedAt = Date.now();
    try {
      localStorage.setItem('harpy_customer_profile', JSON.stringify(current));
    } catch (e) {
      throw new Error('مساحة التخزين ممتلئة على الجهاز');
    }

    window.renderOnboardAvatarPreview(compressedDataUrl);
    if (typeof renderCleanProfileUI === 'function') renderCleanProfileUI();
    if (typeof updateAccountDrawerProfileUI === 'function') updateAccountDrawerProfileUI();
    if (typeof showToastNotification === 'function') {
      showToastNotification('تم اختيار صورتك بنجاح ✨', 'success');
    }
  } catch (err) {
    if (typeof showToastNotification === 'function') {
      showToastNotification((err && err.message) || 'تعذر تجهيز الصورة', 'error');
    }
  } finally {
    if (ring) ring.style.display = 'none';
    if (wrap) wrap.classList.remove('is-processing');
    if (event && event.target) event.target.value = '';
  }
};

window.removeOnboardAvatar = function() {
  let current = {};
  try {
    const raw = localStorage.getItem('harpy_customer_profile');
    if (raw) current = JSON.parse(raw) || {};
  } catch (e) {}
  if (!current.avatar) return;
  delete current.avatar;
  current.updatedAt = Date.now();
  try {
    localStorage.setItem('harpy_customer_profile', JSON.stringify(current));
  } catch (e) {}
  window.renderOnboardAvatarPreview('');
  if (typeof renderCleanProfileUI === 'function') renderCleanProfileUI();
  if (typeof updateAccountDrawerProfileUI === 'function') updateAccountDrawerProfileUI();
};

window.sharePortfolioPage = async function() {
  const s = (typeof Store !== 'undefined' && Store.getSettings) ? Store.getSettings() : {};
  const title = s.storeName || document.title || 'Harpy Order';
  const text = s.storeTagline || `تصفح منيو ${title} واطلب أونلاين بسهولة`;
  const url = window.location.href;

  if (navigator.share) {
    try {
      await navigator.share({ title, text, url });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }

  // Fallback Share Sheet (WhatsApp, Telegram, Facebook, Copy) for non-HTTPS LAN / desktop browsers
  const shareText = `${title}\n${text}\n${url}`;
  let sheet = document.getElementById('harpy-share-sheet');
  if (sheet) sheet.remove();

  sheet = document.createElement('div');
  sheet.id = 'harpy-share-sheet';
  sheet.style.cssText = 'position:fixed;inset:0;z-index:10060;background:rgba(0,0,0,0.65);backdrop-filter:blur(6px);display:flex;align-items:flex-end;justify-content:center;padding:0;direction:rtl;';
  sheet.innerHTML = `
    <div style="width:100%;max-width:480px;background:var(--surface,#171614);color:var(--text-main,#fff);border-top:1px solid var(--border-strong,rgba(255,255,255,0.14));border-radius:22px 22px 0 0;padding:18px 16px calc(22px + env(safe-area-inset-bottom,0px));box-shadow:0 -12px 36px rgba(0,0,0,0.5);">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
        <span style="font-size:15px;font-weight:900;">مشاركة المنيو عبر</span>
        <button type="button" id="harpy-share-close" style="width:32px;height:32px;border-radius:50%;border:1px solid var(--border);background:var(--surface-raised);color:var(--text-main);font-size:18px;cursor:pointer;">×</button>
      </div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;text-align:center;">
        <a href="https://wa.me/?text=${encodeURIComponent(shareText)}" target="_blank" rel="noopener" style="text-decoration:none;color:inherit;display:flex;flex-direction:column;align-items:center;gap:6px;font-size:11.5px;font-weight:800;">
          <span style="width:48px;height:48px;border-radius:14px;background:#16A34A;color:#fff;display:flex;align-items:center;justify-content:center;">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M20.52 3.48A11.93 11.93 0 0 0 12.04 0C5.46 0 .1 5.36.1 11.94a11.89 11.89 0 0 0 1.6 6L0 24l6.23-1.63a11.9 11.9 0 0 0 5.8 1.49h.01c6.58 0 11.94-5.36 11.94-11.94 0-3.19-1.24-6.19-3.46-8.44z"/></svg>
          </span>
          <span>واتساب</span>
        </a>
        <a href="https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title + ' — ' + text)}" target="_blank" rel="noopener" style="text-decoration:none;color:inherit;display:flex;flex-direction:column;align-items:center;gap:6px;font-size:11.5px;font-weight:800;">
          <span style="width:48px;height:48px;border-radius:14px;background:#0284C7;color:#fff;display:flex;align-items:center;justify-content:center;">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M21.9 4.6 18.6 20c-.2 1.1-.9 1.4-1.8.9l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.1L18.1 6.5c.4-.4-.1-.6-.6-.2L6 13.5 1.1 12c-1.1-.3-1.1-1.1.2-1.6L20.4 3c.9-.3 1.7.2 1.5 1.6z"/></svg>
          </span>
          <span>تليجرام</span>
        </a>
        <a href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}" target="_blank" rel="noopener" style="text-decoration:none;color:inherit;display:flex;flex-direction:column;align-items:center;gap:6px;font-size:11.5px;font-weight:800;">
          <span style="width:48px;height:48px;border-radius:14px;background:#1877F2;color:#fff;display:flex;align-items:center;justify-content:center;">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M13.874 23.854v-8.385h2.796l.532-3.47h-3.328V9.749c0-.949.465-1.874 1.956-1.874h1.513V4.922s-1.374-.235-2.686-.235c-2.741 0-4.533 1.662-4.533 4.669v2.643H7.078v3.47h3.047v8.385a12.1 12.1 0 0 0 3.749 0z"/></svg>
          </span>
          <span>فيسبوك</span>
        </a>
        <button type="button" id="harpy-share-copy" style="border:none;background:transparent;color:inherit;display:flex;flex-direction:column;align-items:center;gap:6px;font-size:11.5px;font-weight:800;cursor:pointer;padding:0;font-family:inherit;">
          <span style="width:48px;height:48px;border-radius:14px;background:var(--primary,#F97316);color:#fff;display:flex;align-items:center;justify-content:center;">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
          </span>
          <span>نسخ الرابط</span>
        </button>
      </div>
    </div>
  `;
  document.body.appendChild(sheet);
  sheet.addEventListener('click', (e) => { if (e.target === sheet) sheet.remove(); });
  sheet.querySelector('#harpy-share-close').onclick = () => sheet.remove();
  sheet.querySelector('#harpy-share-copy').onclick = async () => {
    let copied = false;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try { await navigator.clipboard.writeText(url); copied = true; } catch (e) {}
    }
    if (!copied) {
      try {
        const ta = document.createElement('textarea');
        ta.value = url;
        ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none;';
        document.body.appendChild(ta);
        ta.select();
        copied = document.execCommand('copy');
        ta.remove();
      } catch (e) {}
    }
    sheet.remove();
    if (typeof showToastNotification === 'function') {
      showToastNotification(copied ? 'تم نسخ رابط المنيو ✨' : 'انسخ الرابط من شريط العنوان', copied ? 'success' : 'info');
    }
  };
};

window.renderPortfolioGalleryStrip = function(settings) {
  const strip = document.getElementById('portfolio-gallery-strip');
  const dotsWrap = document.getElementById('portfolio-gallery-dots');
  if (!strip) return;
  const s = settings || (typeof Store !== 'undefined' && Store.getSettings ? Store.getSettings() : {});
  let images = [];

  if (Array.isArray(s.homeGallery) && s.homeGallery.length > 0) {
    images = s.homeGallery
      .map(u => String(u || '').trim())
      .filter(u => u && (u.startsWith('http://') || u.startsWith('https://') || u.startsWith('data:image/') || u.startsWith('assets/')));
  }

  // Smart fallback: auto-pull up to 6 truly distinct product images from menu (normalized URL dedup)
  const normalizeImgKey = (u) => {
    try {
      const s = String(u || '').trim();
      if (!s) return '';
      if (s.startsWith('data:')) return s.slice(0, 120) + ':' + s.length;
      const parsed = new URL(s, window.location.origin);
      return (parsed.origin + parsed.pathname).toLowerCase();
    } catch (e) {
      return String(u || '').trim().split('?')[0].split('#')[0].toLowerCase();
    }
  };
  if (images.length > 0) {
    const seenCustom = new Set();
    images = images.filter(u => {
      const k = normalizeImgKey(u);
      if (!k || seenCustom.has(k)) return false;
      seenCustom.add(k);
      return true;
    });
  }
  if (images.length === 0 && typeof Store !== 'undefined' && typeof Store.getProducts === 'function') {
    const prods = Store.getProducts() || [];
    const seen = new Set();
    for (const p of prods) {
      const url = (p && (p.image || p.img || p.photo) || '').trim();
      const key = normalizeImgKey(url);
      if (url && key && !seen.has(key) && !/placeholder/i.test(url)) {
        seen.add(key);
        images.push(url);
      }
      if (images.length >= 6) break;
    }
  }

  if (images.length === 0) {
    strip.style.display = 'none';
    strip.innerHTML = '';
    if (dotsWrap) { dotsWrap.style.display = 'none'; dotsWrap.innerHTML = ''; }
    return;
  }

  window.__portfolioGalleryImages = images;
  const maxVisible = images.length > 4 ? 4 : images.length;
  const extraCount = Math.max(0, images.length - maxVisible);

  const thumbsHtml = images.slice(0, maxVisible).map((url, idx) => `
    <button type="button" class="portfolio-gallery-thumb ${idx === 0 ? 'is-active' : ''}" onclick="window.selectPortfolioGalleryThumb(${idx}, true)" aria-label="عرض الصورة ${idx + 1}">
      <img src="${url.replace(/"/g, '&quot;')}" alt="صورة ${idx + 1}" loading="lazy">
    </button>
  `).join('');

  const moreHtml = extraCount > 0 ? `
    <button type="button" class="portfolio-gallery-more-tile" onclick="window.openPortfolioGalleryLightbox(${maxVisible})" aria-label="عرض باقي الصور">
      <span class="portfolio-gallery-more-count font-num" dir="ltr" style="unicode-bidi:isolate;">+${extraCount}</span>
      <span class="portfolio-gallery-more-label">صور أخرى</span>
    </button>
  ` : '';

  strip.style.gridTemplateColumns = `repeat(${maxVisible + (extraCount > 0 ? 1 : 0)}, 1fr)`;
  strip.innerHTML = thumbsHtml + moreHtml;
  strip.style.display = 'grid';

  if (dotsWrap) {
    dotsWrap.innerHTML = images.slice(0, maxVisible).map((_, idx) =>
      `<span class="portfolio-gallery-dot ${idx === 0 ? 'active' : ''}"></span>`
    ).join('');
    dotsWrap.style.display = 'flex';
  }
};

window.selectPortfolioGalleryThumb = function(idx, openModal = false) {
  document.querySelectorAll('#portfolio-gallery-strip .portfolio-gallery-thumb').forEach((btn, i) => {
    btn.classList.toggle('is-active', i === idx);
  });
  document.querySelectorAll('#portfolio-gallery-dots .portfolio-gallery-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === idx);
  });
  if (openModal && typeof window.openPortfolioGalleryLightbox === 'function') {
    window.openPortfolioGalleryLightbox(idx);
  }
};

window.openPortfolioGalleryLightbox = function(startIndex = 0) {
  const images = window.__portfolioGalleryImages || [];
  if (!images.length) return;
  let current = Math.max(0, Math.min(startIndex, images.length - 1));

  let overlay = document.getElementById('portfolio-gallery-lightbox');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'portfolio-gallery-lightbox';
    overlay.style.cssText = 'position:fixed;inset:0;z-index:10050;background:rgba(5,5,5,0.92);backdrop-filter:blur(8px);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:18px;box-sizing:border-box;';
    overlay.innerHTML = `
      <button type="button" id="pg-lb-close" aria-label="إغلاق" style="position:absolute;top:16px;left:16px;width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,255,255,0.2);background:rgba(255,255,255,0.1);color:#fff;font-size:22px;cursor:pointer;display:flex;align-items:center;justify-content:center;">×</button>
      <div id="pg-lb-counter" class="font-num" style="position:absolute;top:24px;right:20px;color:#fff;font-size:13px;font-weight:800;opacity:0.85;"></div>
      <img id="pg-lb-img" alt="معاينة الصورة" style="max-width:100%;max-height:74vh;border-radius:16px;object-fit:contain;box-shadow:0 16px 48px rgba(0,0,0,0.6);">
      <div style="display:flex;align-items:center;gap:14px;margin-top:16px;">
        <button type="button" id="pg-lb-prev" style="padding:8px 18px;border-radius:10px;border:1px solid rgba(255,255,255,0.2);background:rgba(255,255,255,0.1);color:#fff;font-weight:800;font-size:13px;cursor:pointer;">السابق</button>
        <button type="button" id="pg-lb-next" style="padding:8px 18px;border-radius:10px;border:1px solid rgba(255,255,255,0.2);background:var(--primary,#F97316);color:#fff;font-weight:800;font-size:13px;cursor:pointer;">التالي</button>
      </div>
    `;
    document.body.appendChild(overlay);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) overlay.style.display = 'none'; });
    overlay.querySelector('#pg-lb-close').onclick = () => { overlay.style.display = 'none'; };
  }

  const updateView = () => {
    const imgEl = overlay.querySelector('#pg-lb-img');
    const ctrEl = overlay.querySelector('#pg-lb-counter');
    if (imgEl) imgEl.src = images[current];
    if (ctrEl) ctrEl.textContent = `${current + 1} / ${images.length}`;
    if (typeof window.selectPortfolioGalleryThumb === 'function') {
      window.selectPortfolioGalleryThumb(current, false);
    }
  };

  overlay.querySelector('#pg-lb-prev').onclick = () => {
    current = (current - 1 + images.length) % images.length;
    updateView();
  };
  overlay.querySelector('#pg-lb-next').onclick = () => {
    current = (current + 1) % images.length;
    updateView();
  };

  updateView();
  overlay.style.display = 'flex';
};

window.removeCustomerAvatar = function() {
  const current = getCustomerProfile() || {};
  if (!current.avatar) return;
  delete current.avatar;
  current.updatedAt = Date.now();
  try {
    localStorage.setItem('harpy_customer_profile', JSON.stringify(current));
  } catch (e) {}
  if (typeof renderCleanProfileUI === 'function') renderCleanProfileUI();
  if (typeof updateAccountDrawerProfileUI === 'function') updateAccountDrawerProfileUI();
  if (typeof showToastNotification === 'function') {
    showToastNotification('تمت إزالة الصورة الشخصية', 'info');
  }
};

// ═══════════════════════════════════════════════════════════
// CUSTOMER REVIEWS & RATINGS ENGINE (v207.3)
// ═══════════════════════════════════════════════════════════
const HARPY_RTDB_BASE = 'https://harpy-order-default-rtdb.firebaseio.com';
const HARPY_QUICK_REVIEW_TAGS = ['الطعم ممتاز', 'الأكل سخن', 'توصيل سريع', 'تغليف رائع'];

function getReviewsSlug() {
  return (typeof Store !== 'undefined' && Store.getRestaurantSlug) ? Store.getRestaurantSlug() : 'demo';
}

function getLocalReviewsCacheKey(slug) {
  return `harpy_${slug}_reviews_cache`;
}

function readLocalReviewsCache(slug) {
  try {
    const raw = localStorage.getItem(getLocalReviewsCacheKey(slug));
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function writeLocalReviewsCache(slug, list) {
  try {
    localStorage.setItem(getLocalReviewsCacheKey(slug), JSON.stringify(Array.isArray(list) ? list : []));
  } catch (e) {}
}

function getRatedOrdersMap(slug) {
  try {
    const raw = localStorage.getItem(`harpy_${slug}_rated_orders`);
    const obj = raw ? JSON.parse(raw) : {};
    return (obj && typeof obj === 'object') ? obj : {};
  } catch (e) {
    return {};
  }
}

function saveRatedOrderLocal(slug, orderId, rating) {
  try {
    const map = getRatedOrdersMap(slug);
    map[orderId] = rating;
    localStorage.setItem(`harpy_${slug}_rated_orders`, JSON.stringify(map));
  } catch (e) {}
}

const HARPY_REVIEWS_CACHE_TTL_MS = 3 * 60 * 1000; // 3 minutes — instant open & zero unnecessary Firebase reads

window.fetchRestaurantReviews = async function(forceRefresh = false) {
  const slug = getReviewsSlug();
  const isFresh = window.__harpyReviewsCacheSlug === slug
    && Array.isArray(window.__harpyReviewsCache)
    && (Date.now() - (window.__harpyReviewsCacheTs || 0) < HARPY_REVIEWS_CACHE_TTL_MS);
  if (!forceRefresh && isFresh) {
    return window.__harpyReviewsCache;
  }
  const localFallback = readLocalReviewsCache(slug);
  try {
    const res = await fetch(`${HARPY_RTDB_BASE}/restaurants/${encodeURIComponent(slug)}/reviews.json`);
    if (res.ok) {
      const data = await res.json();
      if (data && typeof data === 'object') {
        const list = Object.entries(data)
          .filter(([, v]) => v && typeof v === 'object' && v.rating >= 1 && v.rating <= 5)
          .map(([id, v]) => ({ id, ...v }))
          .sort((a, b) => (Number(b.createdAt) || 0) - (Number(a.createdAt) || 0));
        window.__harpyReviewsCache = list;
        window.__harpyReviewsCacheSlug = slug;
        window.__harpyReviewsCacheTs = Date.now();
        writeLocalReviewsCache(slug, list);
        return list;
      }
      window.__harpyReviewsCache = [];
      window.__harpyReviewsCacheSlug = slug;
      window.__harpyReviewsCacheTs = Date.now();
      return [];
    }
  } catch (e) {}
  return localFallback;
};

window.refreshPortfolioRatingBadge = async function() {
  const reviews = await window.fetchRestaurantReviews(false);
  const visible = (reviews || []).filter(r => r.hidden !== true);
  const titleEl = document.getElementById('portfolio-hl3-title');
  const subEl = document.getElementById('portfolio-hl3-sub');
  if (!titleEl) return;
  if (visible.length > 0) {
    const avg = visible.reduce((sum, r) => sum + (Number(r.rating) || 0), 0) / visible.length;
    titleEl.textContent = `${avg.toFixed(1)}`;
  } else {
    titleEl.textContent = '4.8';
  }
  if (subEl) subEl.textContent = 'شوف آراء عملائنا ‹';
};

function renderReviewsModalBody(body, reviews) {
  if (!body) return;
  if (!reviews || reviews.length === 0) {
    body.innerHTML = `
      <div style="text-align:center;padding:28px 16px;border:1px dashed var(--border);border-radius:16px;background:var(--surface-raised);">
        <div style="font-size:32px;color:#F59E0B;margin-bottom:8px;">★★★★★</div>
        <div style="font-size:14.5px;font-weight:800;color:var(--text-main);margin-bottom:4px;">لا توجد تقييمات بعد</div>
        <div style="font-size:12px;color:var(--text-muted);line-height:1.5;">بعد استلام طلبك، يمكنك تقييم تجربتك من قسم «طلباتي» لتظهر هنا لباقي العملاء.</div>
      </div>
    `;
    return;
  }

  const avg = reviews.reduce((s, r) => s + (Number(r.rating) || 0), 0) / reviews.length;
  const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  reviews.forEach(r => {
    const k = Math.min(5, Math.max(1, Math.round(Number(r.rating) || 5)));
    counts[k]++;
  });

  const barsHtml = [5, 4, 3, 2, 1].map(star => {
    const pct = Math.round((counts[star] / reviews.length) * 100);
    return `
      <div style="display:flex;align-items:center;gap:8px;font-size:11px;font-weight:700;">
        <span class="font-num" style="width:22px;color:#F59E0B;">${star}★</span>
        <div style="flex:1;height:6px;border-radius:999px;background:var(--border);overflow:hidden;">
          <div style="width:${pct}%;height:100%;background:#F59E0B;border-radius:999px;"></div>
        </div>
        <span class="font-num" style="width:26px;text-align:left;color:var(--text-muted);">${counts[star]}</span>
      </div>
    `;
  }).join('');

  const listHtml = reviews.slice(0, 20).map(r => {
    const stars = '★'.repeat(Math.round(r.rating || 0)) + '☆'.repeat(5 - Math.round(r.rating || 0));
    const rawName = String(r.customerName || 'عميل').trim() || 'عميل';
    const safeName = (typeof esc === 'function') ? esc(rawName) : rawName;
    const initial = (typeof esc === 'function') ? esc(rawName.charAt(0).toUpperCase()) : rawName.charAt(0).toUpperCase();
    const avatarUrl = (typeof r.customerAvatar === 'string' && /^data:image\/(webp|jpeg|png);base64,/.test(r.customerAvatar)) ? r.customerAvatar : '';
    const avatarHtml = avatarUrl
      ? `<img src="${avatarUrl}" alt="${safeName}" style="width:34px;height:34px;border-radius:50%;object-fit:cover;border:1.5px solid var(--primary);flex-shrink:0;">`
      : `<div style="width:34px;height:34px;border-radius:50%;background:var(--primary-subtle);color:var(--primary);border:1.5px solid rgba(249,115,22,0.32);display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:900;flex-shrink:0;">${initial}</div>`;
    const safeComment = (typeof esc === 'function') ? esc(r.comment || '') : (r.comment || '');
    const tags = Array.isArray(r.tags) ? r.tags : [];
    const dateStr = r.createdAt ? new Date(r.createdAt).toLocaleDateString('ar-EG', { day: 'numeric', month: 'short' }) : '';
    return `
      <div style="padding:11px 12px;border-radius:14px;border:1px solid var(--border);background:var(--surface-raised);display:flex;flex-direction:column;gap:6px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <div style="display:flex;align-items:center;gap:9px;min-width:0;">
            ${avatarHtml}
            <div style="min-width:0;">
              <strong style="display:block;font-size:13px;color:var(--text-main);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${safeName}</strong>
              <div style="color:#F59E0B;font-size:12px;letter-spacing:1px;line-height:1.1;margin-top:2px;">${stars}</div>
            </div>
          </div>
          <span style="font-size:11px;color:var(--text-muted);flex-shrink:0;">${dateStr}</span>
        </div>
        ${tags.length ? `<div style="display:flex;flex-wrap:wrap;gap:4px;">${tags.map(t => `<span style="font-size:10px;font-weight:700;padding:2px 7px;border-radius:999px;background:var(--primary-subtle);color:var(--primary);">${(typeof esc === 'function') ? esc(t) : t}</span>`).join('')}</div>` : ''}
        ${safeComment ? `<p style="margin:2px 0 0;font-size:12px;line-height:1.45;color:var(--text-body);">${safeComment}</p>` : ''}
      </div>
    `;
  }).join('');

  body.innerHTML = `
    <div style="display:grid;grid-template-columns:108px 1fr;gap:12px;align-items:center;padding:12px;border-radius:16px;border:1px solid rgba(245,158,11,0.28);background:rgba(245,158,11,0.06);">
      <div style="text-align:center;">
        <div class="font-num" style="font-size:30px;font-weight:900;color:#F59E0B;line-height:1;">${avg.toFixed(1)}</div>
        <div style="font-size:11px;color:var(--text-muted);margin-top:4px;font-weight:700;">${reviews.length} تقييم</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:4px;">${barsHtml}</div>
    </div>
    <div style="display:flex;flex-direction:column;gap:8px;">${listHtml}</div>
  `;
}

window.openReviewsModal = async function() {
  let modal = document.getElementById('harpy-reviews-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'harpy-reviews-modal';
    modal.style.cssText = 'position:fixed;inset:0;z-index:10060;background:rgba(0,0,0,0.68);backdrop-filter:blur(8px);display:none;align-items:flex-end;justify-content:center;direction:rtl;';
    modal.innerHTML = `
      <div style="width:100%;max-width:480px;max-height:84vh;background:var(--surface,#171614);color:var(--text-main,#fff);border-top:1px solid var(--border-strong,rgba(255,255,255,0.14));border-radius:22px 22px 0 0;padding:16px 16px calc(20px + env(safe-area-inset-bottom,0px));box-shadow:0 -14px 40px rgba(0,0,0,0.5);display:flex;flex-direction:column;gap:12px;box-sizing:border-box;">
        <div style="display:flex;align-items:center;justify-content:space-between;">
          <div style="display:flex;align-items:center;gap:8px;">
            <span style="color:#F59E0B;font-size:19px;">★</span>
            <h3 style="margin:0;font-size:16px;font-weight:900;">آراء وتقييمات العملاء</h3>
          </div>
          <button type="button" id="harpy-reviews-close" aria-label="إغلاق" style="width:32px;height:32px;border-radius:50%;border:1px solid var(--border);background:var(--surface-raised);color:var(--text-main);font-size:18px;cursor:pointer;">×</button>
        </div>
        <div id="harpy-reviews-body" style="overflow-y:auto;display:flex;flex-direction:column;gap:10px;padding-bottom:6px;"></div>
      </div>
    `;
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.style.display = 'none'; });
    modal.querySelector('#harpy-reviews-close').onclick = () => { modal.style.display = 'none'; };
    document.body.appendChild(modal);
  }

  const slug = getReviewsSlug();
  const body = modal.querySelector('#harpy-reviews-body');
  const cachedAll = (window.__harpyReviewsCacheSlug === slug && Array.isArray(window.__harpyReviewsCache))
    ? window.__harpyReviewsCache
    : readLocalReviewsCache(slug);
  const hasCache = Array.isArray(cachedAll) && cachedAll.length > 0;
  const cachedSignature = hasCache ? JSON.stringify(cachedAll.map(r => `${r.id}:${r.hidden ? 1 : 0}:${r.rating}`)) : '';

  if (body) {
    if (hasCache || (window.__harpyReviewsCacheSlug === slug && Array.isArray(window.__harpyReviewsCache))) {
      renderReviewsModalBody(body, cachedAll.filter(r => r.hidden !== true));
    } else {
      body.innerHTML = `<div style="text-align:center;padding:24px;color:var(--text-muted);font-size:13px;">جاري تحميل آراء العملاء...</div>`;
    }
  }
  modal.style.display = 'flex';

  // Silent SWR refresh only when cache is stale (> 3 minutes)
  const isFresh = window.__harpyReviewsCacheSlug === slug
    && Array.isArray(window.__harpyReviewsCache)
    && (Date.now() - (window.__harpyReviewsCacheTs || 0) < HARPY_REVIEWS_CACHE_TTL_MS);
  if (isFresh) return;

  const freshAll = await window.fetchRestaurantReviews(false);
  if (!body) return;
  const freshSignature = JSON.stringify((freshAll || []).map(r => `${r.id}:${r.hidden ? 1 : 0}:${r.rating}`));
  if (!hasCache || freshSignature !== cachedSignature) {
    renderReviewsModalBody(body, (freshAll || []).filter(r => r.hidden !== true));
  }
};

window.buildOrderRateWidgetHtml = function(cleanId, order) {
  const slug = getReviewsSlug();
  const ratedMap = getRatedOrdersMap(slug);
  const existingRating = ratedMap[cleanId];
  const safeId = String(cleanId || '').replace(/[^a-zA-Z0-9#\-_]/g, '');

  if (existingRating) {
    const locUrl = (typeof Store !== 'undefined' && Store.getSettings && Store.getSettings()?.locationUrl) || '';
    const googlePrompt = (Number(existingRating) === 5 && locUrl)
      ? `<a href="${locUrl.replace(/"/g, '&quot;')}" target="_blank" rel="noopener" style="color:var(--primary);text-decoration:none;font-size:11px;font-weight:800;">قيّمنا على جوجل ماب ‹</a>`
      : '';
    return `
      <div class="order-rate-done" id="rate-box-${safeId}">
        <span>شكراً! تم تسجيل تقييمك (${existingRating}★)</span>
        ${googlePrompt}
      </div>
    `;
  }

  const tagsHtml = HARPY_QUICK_REVIEW_TAGS.map(tag =>
    `<button type="button" class="order-rate-tag" onclick="this.classList.toggle('active')">${tag}</button>`
  ).join('');

  return `
    <div class="order-rate-box" id="rate-box-${safeId}" data-rating="0">
      <div style="font-size:11.5px;font-weight:800;color:var(--text-main);text-align:center;">قيّم تجربتك مع هذا الطلب</div>
      <div class="order-rate-stars">
        ${[1, 2, 3, 4, 5].map(n => `<button type="button" class="order-rate-star-btn" data-star="${n}" onclick="window.setOrderRateStar('${safeId}', ${n})" aria-label="${n} نجوم">★</button>`).join('')}
      </div>
      <div class="order-rate-tags">${tagsHtml}</div>
      <input type="text" class="order-rate-comment" id="rate-comment-${safeId}" maxlength="350" placeholder="اكتب رأيك باختصار (اختياري)">
      <button type="button" class="btn btn-primary btn-sm" style="width:100%;font-weight:800;border-radius:9px;" onclick="window.submitOrderReview('${safeId}')">إرسال التقييم</button>
    </div>
  `;
};

window.setOrderRateStar = function(orderId, star) {
  const box = document.getElementById(`rate-box-${orderId}`);
  if (!box) return;
  box.dataset.rating = String(star);
  box.querySelectorAll('.order-rate-star-btn').forEach(btn => {
    const s = Number(btn.getAttribute('data-star'));
    btn.classList.toggle('active', s <= star);
  });
};

window.submitOrderReview = async function(orderId) {
  const box = document.getElementById(`rate-box-${orderId}`);
  if (!box) return;
  const rating = Number(box.dataset.rating || 0);
  if (rating < 1 || rating > 5) {
    if (typeof showToastNotification === 'function') showToastNotification('اختر عدد النجوم أولاً', 'warning');
    return;
  }
  const commentEl = document.getElementById(`rate-comment-${orderId}`);
  const comment = (commentEl ? commentEl.value : '').trim().slice(0, 380);
  const tags = Array.from(box.querySelectorAll('.order-rate-tag.active')).map(el => el.textContent.trim()).slice(0, 4);
  const profile = (typeof getCustomerProfile === 'function' ? getCustomerProfile() : null) || {};
  const customerName = (profile.name || 'عميل').trim();
  const customerPhone = (profile.phone || '').trim();
  const customerAvatar = (typeof profile.avatar === 'string' && /^data:image\/(webp|jpeg|png);base64,/.test(profile.avatar) && profile.avatar.length <= 32000) ? profile.avatar : '';
  const slug = getReviewsSlug();

  // Attach order context (items summary & total & phone fallback) for Admin follow-up
  let orderPhone = customerPhone;
  let orderTotal = 0;
  let orderItemsSummary = '';
  try {
    if (typeof Store !== 'undefined' && typeof Store.getOrderHistory === 'function') {
      const matched = (Store.getOrderHistory() || []).find(o => String(o.orderId || o.id || '').replace(/[^a-zA-Z0-9#\-_]/g, '') === String(orderId).replace(/[^a-zA-Z0-9#\-_]/g, ''));
      if (matched) {
        if (!orderPhone && matched.customer && matched.customer.phone) orderPhone = String(matched.customer.phone).trim();
        orderTotal = parseFloat(matched.finalTotal) || 0;
        if (Array.isArray(matched.items) && matched.items.length) {
          orderItemsSummary = matched.items.slice(0, 4).map(it => `${it.qty || 1}x ${it.name || ''}`).join('، ');
        }
      }
    }
  } catch (e) {}

  const reviewObj = {
    orderId,
    customerName,
    customerPhone: orderPhone,
    customerAvatar,
    orderTotal,
    orderItemsSummary,
    rating,
    comment,
    tags,
    hidden: false,
    createdAt: Date.now()
  };

  // Save locally immediately
  const cached = readLocalReviewsCache(slug).filter(r => r.id !== orderId && r.orderId !== orderId);
  cached.unshift({ id: orderId, ...reviewObj });
  writeLocalReviewsCache(slug, cached);
  window.__harpyReviewsCache = cached;
  window.__harpyReviewsCacheSlug = slug;
  window.__harpyReviewsCacheTs = Date.now();
  saveRatedOrderLocal(slug, orderId, rating);

  // Sync to Firebase RTDB (best-effort)
  const safeKey = encodeURIComponent(String(orderId).replace(/[^a-zA-Z0-9#\-_]/g, ''));
  try {
    await fetch(`${HARPY_RTDB_BASE}/restaurants/${encodeURIComponent(slug)}/reviews/${safeKey}.json`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reviewObj)
    });
  } catch (e) {}

  box.outerHTML = window.buildOrderRateWidgetHtml(orderId, {});
  window.refreshPortfolioRatingBadge();
  if (typeof showToastNotification === 'function') {
    showToastNotification('شكراً لتقييمك! رأيك يهمنا جداً ✨', 'success');
  }
};
