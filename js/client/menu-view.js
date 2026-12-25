// ═══════════════════════════════════════════════════════════
// HarpyOrder — Menu View Engine (Categories, Products & Previews)
// ═══════════════════════════════════════════════════════════

var activeCategoryFilter = 'all';
var activeDiscoveryFilter = 'all';
var activeCatalogSort = 'default';
var filterOffersOnly = false;
var filterInStockOnly = false;
var searchDebounceTimer = null;
var currentPreviewProductId = null;

function getCategorySvgIcon(catName) {
  const c = (catName || '').toLowerCase().trim();
  if (c === 'all' || c.includes('كل القائمة') || c.includes('الكل') || c.includes('جميع')) {
    return '<svg viewBox="0 0 24 24" class="cat-svg-icon" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="7" x="3" y="3" rx="2" fill="currentColor" fill-opacity="0.14"/><rect width="7" height="7" x="14" y="3" rx="2"/><rect width="7" height="7" x="14" y="14" rx="2" fill="currentColor" fill-opacity="0.14"/><rect width="7" height="7" x="3" y="14" rx="2"/></svg>';
  }
  if (c === 'fav' || c.includes('مفضل')) {
    return '<svg viewBox="0 0 24 24" class="cat-svg-icon" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>';
  }
  if (c.includes('بيتزا') || c.includes('pizza')) {
    return '<svg viewBox="0 0 24 24" class="cat-svg-icon" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 3 19a11 11 0 0 0 18 0L12 3Z" fill="currentColor" fill-opacity="0.14"/><path d="M5.4 15.2a9 9 0 0 0 13.2 0"/><circle cx="10.5" cy="12" r="1.1" fill="currentColor" stroke="none"/><circle cx="14.2" cy="11" r="1.1" fill="currentColor" stroke="none"/><circle cx="12" cy="16" r="1.1" fill="currentColor" stroke="none"/></svg>';
  }
  if (c.includes('برجر') || c.includes('burger') || c.includes('سماش')) {
    return '<svg viewBox="0 0 24 24" class="cat-svg-icon" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10.5C4 6.5 7.5 4 12 4s8 2.5 8 6.5H4Z" fill="currentColor" fill-opacity="0.16"/><circle cx="9" cy="7.2" r="0.65" fill="currentColor" stroke="none"/><circle cx="12" cy="6.4" r="0.65" fill="currentColor" stroke="none"/><circle cx="15" cy="7.4" r="0.65" fill="currentColor" stroke="none"/><path d="M3 13.2c1.5-1.1 3 1.1 4.5 0s3 1.1 4.5 0 3 1.1 4.5 0 3 1.1 4.5 0"/><rect x="4" y="15.2" width="16" height="2.4" rx="1.2" fill="currentColor" fill-opacity="0.16"/><path d="M5 17.8h14v1a2.2 2.2 0 0 1-2.2 2.2H7.2A2.2 2.2 0 0 1 5 18.8v-1Z"/></svg>';
  }
  if (c.includes('كريب') || c.includes('crepe') || c.includes('crape')) {
    return '<svg viewBox="0 0 24 24" class="cat-svg-icon" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 3.5 18.5a2.5 2.5 0 0 0 2.2 3.5h12.6a2.5 2.5 0 0 0 2.2-3.5L12 3Z" fill="currentColor" fill-opacity="0.14"/><path d="m7.8 13.5 4.2-2.2 4.2 2.2"/><path d="m6.2 17.2 5.8-2.2 5.8 2.2"/></svg>';
  }
  if (c.includes('ساندوتش') || c.includes('سوري') || c.includes('راب') || c.includes('sandwich')) {
    return '<svg viewBox="0 0 24 24" class="cat-svg-icon" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11V8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v3H4Z" fill="currentColor" fill-opacity="0.14"/><path d="M3 13.5h18"/><rect x="4" y="15.5" width="16" height="4.5" rx="2"/></svg>';
  }
  if (c.includes('حواوشي') || c.includes('طاجن') || c.includes('طواجن') || c.includes('فطير')) {
    return '<svg viewBox="0 0 24 24" class="cat-svg-icon" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5" fill="currentColor" fill-opacity="0.12"/><path d="M12 6.5v11"/><path d="m8 8 8 8"/><path d="m16 8-8 8"/></svg>';
  }
  if (c.includes('مشوي') || c.includes('مشاوي') || c.includes('كباب') || c.includes('شاورما') || c.includes('grill') || c.includes('shawarma')) {
    return '<svg viewBox="0 0 24 24" class="cat-svg-icon" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="21" x2="21" y2="3"/><rect x="5" y="13.5" width="5.5" height="5.5" rx="1.4" transform="rotate(-45 7.7 16.2)" fill="currentColor" fill-opacity="0.16"/><rect x="9.5" y="9" width="5.5" height="5.5" rx="1.4" transform="rotate(-45 12.2 11.7)" fill="currentColor" fill-opacity="0.16"/><rect x="14" y="4.5" width="5.5" height="5.5" rx="1.4" transform="rotate(-45 16.7 7.2)" fill="currentColor" fill-opacity="0.16"/></svg>';
  }
  if (c.includes('فراخ') || c.includes('دجاج') || c.includes('تشيكن') || c.includes('chicken') || c.includes('بروست')) {
    return '<svg viewBox="0 0 24 24" class="cat-svg-icon" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4.2a5.3 5.3 0 0 1 5.3 5.3c0 2.9-2.4 5.5-5.7 5.8-.9.1-1.7.6-2.2 1.3l-1.3 1.7a1.8 1.8 0 0 1-2.5.3l-.5-.4a1.8 1.8 0 0 1-2.5-.3l-.4-.5a1.8 1.8 0 0 1 .3-2.5l1.7-1.3c.7-.5 1.2-1.3 1.3-2.2.3-3.3 2.9-5.7 5.8-5.7Z" fill="currentColor" fill-opacity="0.16"/><path d="M15 7.5a2 2 0 0 1 2 2"/></svg>';
  }
  if (c.includes('إضاف') || c.includes('اضاف') || c.includes('extras') || c.includes('addons')) {
    return '<svg viewBox="0 0 24 24" class="cat-svg-icon" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5" fill="currentColor" fill-opacity="0.14"/><line x1="12" y1="8.2" x2="12" y2="15.8"/><line x1="8.2" y1="12" x2="15.8" y2="12"/></svg>';
  }
  if (c.includes('صوص') || c.includes('سلط') || c.includes('salad') || c.includes('sauce') || c.includes('dip')) {
    return '<svg viewBox="0 0 24 24" class="cat-svg-icon" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="8.5" rx="8" ry="3.2" fill="currentColor" fill-opacity="0.14"/><path d="M4 8.5c0 5.5 3.6 10.5 8 10.5s8-5 8-10.5"/><path d="M8 9.2c1.2.8 2.6 1.2 4 1.2s2.8-.4 4-1.2"/></svg>';
  }
  if (c.includes('بطاطس') || c.includes('فرايز') || c.includes('fries') || c.includes('سناكس') || c.includes('مقبلات')) {
    return '<svg viewBox="0 0 24 24" class="cat-svg-icon" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 11.2 7 20a1.6 1.6 0 0 0 1.6 1.4h6.8A1.6 1.6 0 0 0 17 20l1.5-8.8c-1.8 1-4 1.4-6.5 1.4s-4.7-.4-6.5-1.4Z" fill="currentColor" fill-opacity="0.16"/><path d="M7.5 11.5V6a1 1 0 0 1 2 0v5.8"/><path d="M11 12V3.8a1 1 0 0 1 2 0V12"/><path d="M14.5 11.8V6.5a1 1 0 0 1 2 0v5"/></svg>';
  }
  if (c.includes('مشروب') || c.includes('عصير') || c.includes('عصاير') || c.includes('drink') || c.includes('غازية') || c.includes('بيبسي') || c.includes('مياه')) {
    return '<svg viewBox="0 0 24 24" class="cat-svg-icon" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M7 9h10l-1.4 10.6a1.8 1.8 0 0 1-1.8 1.6h-3.6a1.8 1.8 0 0 1-1.8-1.6L7 9Z" fill="currentColor" fill-opacity="0.16"/><path d="M5.5 9h13"/><path d="M7.5 9a4.5 4.5 0 0 1 9 0"/><path d="M12.5 5.2 14 2.5h2.5"/></svg>';
  }
  if (c.includes('حلو') || c.includes('حلويات') || c.includes('ديزرت') || c.includes('dessert') || c.includes('وافل') || c.includes('waffle')) {
    return '<svg viewBox="0 0 24 24" class="cat-svg-icon" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13h16v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-6Z" fill="currentColor" fill-opacity="0.16"/><path d="M4 16.5h16"/><path d="M6 13c0-3 2.5-5 6-5s6 2 6 5"/><path d="M12 8V5.5"/><circle cx="12" cy="4.2" r="1.2" fill="currentColor" stroke="none"/></svg>';
  }
  if (c.includes('مكرونة') || c.includes('باستا') || c.includes('أرز') || c.includes('pasta') || c.includes('rice') || c.includes('نودلز')) {
    return '<svg viewBox="0 0 24 24" class="cat-svg-icon" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 11.5h17a8.5 8.5 0 0 1-17 0Z" fill="currentColor" fill-opacity="0.16"/><path d="M8 7.5c0-1 1-1.5 1-2.5"/><path d="M12 7.5c0-1 1-1.5 1-2.5"/><path d="M16 7.5c0-1 1-1.5 1-2.5"/></svg>';
  }
  if (c.includes('وجب') || c.includes('كومبو') || c.includes('meal')) {
    return '<svg viewBox="0 0 24 24" class="cat-svg-icon" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="15" rx="2.5" fill="currentColor" fill-opacity="0.14"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="10" y1="10" x2="10" y2="19.5"/></svg>';
  }
  // ── Store E-Commerce Categories (Apparel, Watches, Shoes, Fragrances, Tech, Bags) ──
  if (c.includes('أزياء') || c.includes('ملابس') || c.includes('fashion') || c.includes('cloth') || c.includes('هودي') || c.includes('قميص') || c.includes('تيشيرت')) {
    return '<svg viewBox="0 0 24 24" class="cat-svg-icon" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>';
  }
  if (c.includes('ساعة') || c.includes('ساعات') || c.includes('watch')) {
    return '<svg viewBox="0 0 24 24" class="cat-svg-icon" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="7"/><polyline points="12 9 12 12 13.5 13.5"/><path d="m16.51 17.35-.85 3.65h-7.32l-.85-3.65"/><path d="m7.49 6.65.85-3.65h7.32l.85 3.65"/></svg>';
  }
  if (c.includes('حذاء') || c.includes('أحذية') || c.includes('سنيكرز') || c.includes('shoe') || c.includes('sneaker')) {
    return '<svg viewBox="0 0 24 24" class="cat-svg-icon" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 13h4l3-3h6l3 2v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5z"/><path d="M8 10V7"/><path d="M12 9V6"/></svg>';
  }
  if (c.includes('عطر') || c.includes('عطور') || c.includes('عناية') || c.includes('perfume') || c.includes('beauty') || c.includes('ميك اب') || c.includes('تجميل')) {
    return '<svg viewBox="0 0 24 24" class="cat-svg-icon" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="8" width="12" height="13" rx="3"/><path d="M10 5h4v3h-4z"/><line x1="12" y1="2" x2="12" y2="5"/><path d="m16 4 1-1"/><path d="m8 4-1-1"/></svg>';
  }
  if (c.includes('إلكتروني') || c.includes('سماعة') || c.includes('سماعات') || c.includes('tech') || c.includes('gadget') || c.includes('موبايل') || c.includes('phone')) {
    return '<svg viewBox="0 0 24 24" class="cat-svg-icon" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/></svg>';
  }
  if (c.includes('شنط') || c.includes('حقائب') || c.includes('bag') || c.includes('إكسسوار') || c.includes('accessori')) {
    return '<svg viewBox="0 0 24 24" class="cat-svg-icon" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>';
  }
  if (window.NicheEngine && NicheEngine.isStoreMode()) {
    return '<svg viewBox="0 0 24 24" class="cat-svg-icon" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>';
  }
  // Default Appetizing Food Cloche / Plate SVG
  return '<svg viewBox="0 0 24 24" class="cat-svg-icon" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v2"/><path d="M4 18h16"/><path d="M4 18a8 8 0 0 1 16 0"/><line x1="2" y1="20" x2="22" y2="20"/></svg>';
}

function getCategoryEmoji(catName) {
  return '';
}

function renderDiscoveryRibbon() {
  if (!elements.discoveryContainer) return;
  const favorites = Store.getFavorites();
  const labelAll = (typeof t === 'function' ? t('cat_all', 'جميع الأصناف') : 'جميع الأصناف');
  const labelFav = (typeof t === 'function' ? t('cat_fav', 'المفضلة') : 'المفضلة');

  const discoveryTags = [
    { 
      id: 'all', 
      label: `<svg class="icon icon-sm" viewBox="0 0 24 24"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg><span>${labelAll}</span>`, 
      count: null 
    },
    { 
      id: 'fav', 
      label: `<svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg><span>${labelFav}</span> <span class="chip-count font-num">${favorites.length}</span>`, 
      count: favorites.length 
    }
  ];

  elements.discoveryContainer.innerHTML = discoveryTags.map(tag => `
    <button class="discovery-chip ${activeDiscoveryFilter === tag.id ? 'active' : ''}" onclick="handleDiscoveryFilter('${tag.id}')">
      ${tag.label}
    </button>
  `).join('');
}

window.handleDiscoveryFilter = function(filterId) {
  activeDiscoveryFilter = filterId;
  activeCategoryFilter = 'all';
  renderDiscoveryRibbon();
  renderCategories();
  renderProducts();

  if (elements.discoveryContainer) {
    const activeBtn = elements.discoveryContainer.querySelector('.discovery-chip.active');
    if (activeBtn) {
      scrollPillToCenter(elements.discoveryContainer, activeBtn);
    }
  }
};

function extractCategoryEmojiAndLabel(catName) {
  const raw = catName || '';
  const emojiMatch = raw.match(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/u);
  const cleanLabel = raw.replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, '').trim();
  let emoji = emojiMatch ? emojiMatch[0] : null;
  if (!emoji) {
    emoji = getCategoryEmoji(cleanLabel);
  }
  return { emoji: emoji || '', label: cleanLabel || raw };
}

let lastRenderedCategoriesSignature = '';

function renderCategories() {
  if (!elements.categoriesContainer) return;
  const categories = Store.getCategories();

  if (categories.length === 0 && typeof Store !== 'undefined' && Store.isCloudDataLoaded && !Store.isCloudDataLoaded()) {
    lastRenderedCategoriesSignature = '';
    elements.categoriesContainer.innerHTML = `
      <div class="cat-card-pill skeleton-shimmer" style="width:72px; height:36px; border-radius:18px; opacity:0.65; display:inline-block;"></div>
      <div class="cat-card-pill skeleton-shimmer" style="width:88px; height:36px; border-radius:18px; opacity:0.65; display:inline-block;"></div>
      <div class="cat-card-pill skeleton-shimmer" style="width:78px; height:36px; border-radius:18px; opacity:0.65; display:inline-block;"></div>
      <div class="cat-card-pill skeleton-shimmer" style="width:96px; height:36px; border-radius:18px; opacity:0.65; display:inline-block;"></div>
    `;
    return;
  }

  const curLang = (typeof I18n !== 'undefined') ? I18n.getLanguage() : 'ar';
  const visibleProdsForCat = Store.getProducts().filter(p => p && p.visible !== false);
  const offersCount = (window.NicheEngine)
    ? visibleProdsForCat.filter(p => NicheEngine.isOfferActive(p)).length
    : 0;
  const currentSig = curLang + '_' + offersCount + '_' + JSON.stringify(categories);

  // Only re-build DOM if the list of categories actually changed!
  if (lastRenderedCategoriesSignature !== currentSig) {
    lastRenderedCategoriesSignature = currentSig;
    const favCount = (Store.getFavorites && typeof Store.getFavorites === 'function') ? Store.getFavorites().length : 0;
    const isAllActive = (activeCategoryFilter === 'all' && activeDiscoveryFilter === 'all');
    const isFavActive = (activeDiscoveryFilter === 'fav');
    const isOffersActive = (!isFavActive && activeCategoryFilter === '__offers__');

    let html = `
      <button class="cat-card-pill cat-pill ${isAllActive ? 'active' : ''}" data-cat="all" onclick="handleCategoryFilter('all')" title="${(typeof t === "function" ? t("cat_all", "الكل") : "الكل")}">
        <div class="cat-card-icon">${getCategorySvgIcon('all')}</div>
        <span class="cat-card-label">${(typeof t === "function" ? t("cat_all", "الكل") : "الكل")}</span>
      </button>
    `;

    if (offersCount > 0) {
      const offersLbl = (curLang === 'en') ? 'Hot Offers' : 'العروض الحالية';
      html += `
        <button class="cat-card-pill cat-pill cat-pill-offers ${isOffersActive ? 'active' : ''}" data-cat="__offers__" onclick="handleCategoryFilter('__offers__')" title="${offersLbl}">
          <div class="cat-card-icon"><svg viewBox="0 0 24 24" class="cat-svg-icon" fill="currentColor"><path d="M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67z"/></svg></div>
          <span class="cat-card-label">${offersLbl}</span>
        </button>
      `;
    }

    if (favCount > 0) {
      html += `
        <button class="cat-card-pill cat-pill ${isFavActive ? 'active' : ''}" data-cat="fav" onclick="handleCategoryFilter('fav')" title="${(typeof t === "function" ? t("cat_fav", "المفضلة") : "المفضلة")}">
          <div class="cat-card-icon">${getCategorySvgIcon('fav')}</div>
          <span class="cat-card-label">${(typeof t === "function" ? t("cat_fav", "المفضلة") : "المفضلة")} (${favCount})</span>
        </button>
      `;
    }

    html += categories.map(cat => {
      const isSelected = (!isFavActive && activeCategoryFilter === cat);
      const cleanLabel = (cat || '').replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1FA00}-\u{1FAFF}\u{FE00}-\u{FE0F}]/gu, '').trim() || cat;
      const iconSvg = getCategorySvgIcon(cat);
      return `
        <button class="cat-card-pill cat-pill ${isSelected ? 'active' : ''}" data-cat="${encodeURIComponent(cat)}" onclick="handleCategoryFilter(decodeURIComponent(this.dataset.cat))" title="${(typeof window.tr === "function" ? window.tr(cleanLabel) : cleanLabel)}">
          <div class="cat-card-icon">${iconSvg}</div>
          <span class="cat-card-label">${(typeof window.tr === "function" ? window.tr(cleanLabel) : cleanLabel)}</span>
        </button>
      `;
    }).join('');

    elements.categoriesContainer.innerHTML = html;
  } else {
    // Fast in-place class toggle with 0 DOM reconstruction
    updateCategoryPillsActiveState();
  }
}

function updateCategoryPillsActiveState() {
  if (!elements.categoriesContainer) return;
  const pills = elements.categoriesContainer.querySelectorAll('.cat-card-pill, .cat-pill');
  pills.forEach(pill => {
    const rawCat = pill.dataset.cat;
    let isMatch = false;
    if (activeDiscoveryFilter === 'fav') {
      isMatch = (rawCat === 'fav');
    } else if (activeCategoryFilter === 'all') {
      isMatch = (rawCat === 'all');
    } else {
      isMatch = (decodeURIComponent(rawCat) === activeCategoryFilter);
    }
    pill.classList.toggle('active', isMatch);
  });
}

function scrollPillToCenter(container, pillEl) {
  if (!container || !pillEl) return;
  const containerWidth = container.clientWidth;
  const pillLeft = pillEl.offsetLeft;
  const pillWidth = pillEl.offsetWidth;
  const targetScroll = pillLeft - (containerWidth / 2) + (pillWidth / 2);
  container.scrollTo({
    left: targetScroll,
    behavior: 'smooth'
  });
}

window.handleCategoryFilter = function(cat) {
  if (cat === 'fav') {
    activeDiscoveryFilter = 'fav';
    activeCategoryFilter = 'all';
  } else {
    activeDiscoveryFilter = 'all';
    activeCategoryFilter = cat;
  }

  // 1. Instant in-place UI active state update (0ms, 0 DOM recreation)
  updateCategoryPillsActiveState();
  syncHeaderFavButton();

  // 2. Smoothly center selected pill in horizontal strip
  if (elements.categoriesContainer) {
    const activeBtn = elements.categoriesContainer.querySelector('.cat-pill.active');
    if (activeBtn) {
      scrollPillToCenter(elements.categoriesContainer, activeBtn);
    }
  }

  // 3. Fast discovery ribbon sync
  if (elements.discoveryContainer) {
    elements.discoveryContainer.querySelectorAll('.discovery-chip').forEach(c => {
      c.classList.toggle('active', c.getAttribute('onclick')?.includes("'all'"));
    });
  }

  // 4. Instant 0ms product filtering (CSS display toggle)
  renderProducts();
};

let lastRenderedProductsSignature = '';
let renderProductsRAF = null;

function scheduleRenderProducts(forceRebuild = false) {
  if (forceRebuild) {
    if (renderProductsRAF) cancelAnimationFrame(renderProductsRAF);
    renderProductsRAF = null;
    renderProducts(true);
    return;
  }
  if (renderProductsRAF) return;
  renderProductsRAF = requestAnimationFrame(() => {
    renderProductsRAF = null;
    renderProducts(false);
  });
}

function renderProducts(forceRebuild = false) {
  if (renderProductsRAF) {
    cancelAnimationFrame(renderProductsRAF);
    renderProductsRAF = null;
  }
  if (!elements.productsContainer) return;

  const allProds = Store.getProducts().filter(p => p.visible !== false);
  const settings = Store.getSettings();
  const currency = (typeof window.t === 'function' ? window.t('currency', settings.currency || "ج.م") : (settings.currency || "ج.م"));
  const favorites = Store.getFavorites();
  const cart = Store.getCart();
  const searchQuery = (elements.searchInput && elements.searchInput.value || '').trim().toLowerCase();

  // Dynamic Section Heading Sync (e.g. "الأكثر مبيعاً")
  const secTitleEl = document.getElementById('menu-section-title');
  if (secTitleEl) {
    if (searchQuery) {
      const prefix = (typeof window.t === 'function' ? window.t('search_results_for', 'نتائج البحث عن') : 'نتائج البحث عن');
      secTitleEl.textContent = `${prefix} "${searchQuery}"`;
    } else if (activeDiscoveryFilter === 'fav') {
      secTitleEl.textContent = (typeof window.t === 'function' ? window.t('cat_fav', 'الأصناف المفضلة') : 'الأصناف المفضلة');
    } else if (activeCategoryFilter === '__offers__') {
      secTitleEl.textContent = (typeof window.I18n !== 'undefined' && I18n.getLanguage() === 'en') ? 'Special Timed Offers' : 'العروض والخصومات الحالية';
    } else if (activeCategoryFilter === 'all') {
      secTitleEl.textContent = (typeof window.t === 'function' ? window.t('sec_featured_items', 'الأكثر مبيعاً') : 'الأكثر مبيعاً');
    } else {
      const cleanCat = (activeCategoryFilter || '').replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1FA00}-\u{1FAFF}\u{FE00}-\u{FE0F}]/gu, '').trim();
      secTitleEl.textContent = (typeof window.getProductCategory === 'function' ? window.getProductCategory(cleanCat || activeCategoryFilter) : (typeof window.tr === 'function' ? window.tr(cleanCat || activeCategoryFilter) : (cleanCat || activeCategoryFilter)));
    }
  }

  // Fast content signature to detect real product data & live offer expiration changes
  const curLang = (typeof I18n !== 'undefined') ? I18n.getLanguage() : 'ar';
  const now = Date.now();
  const currentSig = curLang + '_' + activeCatalogSort + '_' + allProds.map(p => {
    const eff = Store.getEffectiveProductPrice ? Store.getEffectiveProductPrice(p, now) : p.price;
    const orig = Store.getEffectiveProductOriginalPrice ? Store.getEffectiveProductOriginalPrice(p, now) : (p.originalPrice || 0);
    const stk = (p.stockQty !== undefined && p.stockQty !== null) ? p.stockQty : '';
    return `${p.id}_${eff}_${orig}_${stk}_${p.name}_${p.category}_${p.isFeatured ? 1 : 0}_${p.badge || ''}_${(p.sizes || []).length}_${(p.addons || []).length}`;
  }).join('|');

  const existingCards = elements.productsContainer.querySelectorAll('.food-item-card');
  const needsFullBuild = forceRebuild || existingCards.length === 0 || currentSig !== lastRenderedProductsSignature || allProds.length !== existingCards.length;

  if (needsFullBuild) {
    lastRenderedProductsSignature = currentSig;

    // Priority Sorting
    let sortedProds = [...allProds];
    if (activeCatalogSort === 'price-asc') {
      sortedProds.sort((a, b) => (Store.getEffectiveProductPrice(a, now)) - (Store.getEffectiveProductPrice(b, now)));
    } else if (activeCatalogSort === 'price-desc') {
      sortedProds.sort((a, b) => (Store.getEffectiveProductPrice(b, now)) - (Store.getEffectiveProductPrice(a, now)));
    } else if (activeCatalogSort === 'offers-first') {
      sortedProds.sort((a, b) => {
        const aOff = (window.NicheEngine && NicheEngine.isOfferActive(a, now)) ? 1 : 0;
        const bOff = (window.NicheEngine && NicheEngine.isOfferActive(b, now)) ? 1 : 0;
        return bOff - aOff;
      });
    }

    if (sortedProds.length === 0) {
      const isCloudReady = typeof Store !== 'undefined' && Store.isCloudDataLoaded && Store.isCloudDataLoaded();
      if (!isCloudReady) {
        lastRenderedProductsSignature = '';
        elements.productsContainer.innerHTML = renderSkeletonCards(6);
      } else if (typeof navigator !== 'undefined' && !navigator.onLine) {
        elements.productsContainer.innerHTML = `
          <div class="empty-state" style="grid-column: 1 / -1; padding: 60px 20px;">
            <svg class="empty-icon" viewBox="0 0 24 24" style="width:64px;height:64px;opacity:0.35;"><path d="M1 1l22 22"/><path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55"/><path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39"/><path d="M10.71 5.05A16 16 0 0 1 22.56 9"/><path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>
            <div class="empty-title" style="font-size:1.1rem; color:var(--text-main);">أنت غير متصل بالإنترنت</div>
            <p style="font-size:13px; color:var(--text-muted); max-width:260px; margin: 8px auto 16px;">يرجى التحقق من اتصال الشبكة لإظهار أحدث أصناف المنيو.</p>
            <button type="button" class="btn btn-primary btn-sm" onclick="location.reload()" style="padding: 7px 18px; font-weight:700;">إعادة المحاولة</button>
          </div>
        `;
      } else {
        const isStoreEmpty = !!(window.NicheEngine && typeof window.NicheEngine.isStoreMode === 'function' && window.NicheEngine.isStoreMode());
        elements.productsContainer.innerHTML = `
          <div class="empty-state" style="grid-column: 1 / -1; padding: 60px 20px;">
            <svg class="empty-icon" viewBox="0 0 24 24" style="width:64px;height:64px;opacity:0.3;"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            <div class="empty-title" style="font-size:1.1rem;">${isStoreEmpty ? 'المنتجات قيد الإعداد' : 'المنيو قيد الإعداد'}</div>
            <p style="font-size:13px; color:var(--text-muted); max-width:260px; margin: 8px auto 0;">${isStoreEmpty ? 'يقوم المتجر حالياً بإضافة قائمة المنتجات. تفضل بالعودة قريباً!' : 'يقوم المطعم حالياً بإضافة قائمة الأصناف. ارجع قريباً!'}</p>
          </div>
        `;
      }
    } else {
      elements.productsContainer.innerHTML = sortedProds.map((p, idx) => renderProductCard(p, currency, idx)).join('');
    }
  }

  // Precompute Lookup Maps for O(1) instantaneous access
  const prodMap = new Map();
  allProds.forEach(p => prodMap.set(p.id, p));

  const cartQtyMap = new Map();
  cart.forEach(i => {
    if (!i.selectedSize && (!i.selectedAddons || i.selectedAddons.length === 0)) {
      const id = i.productId || i.id;
      cartQtyMap.set(id, (cartQtyMap.get(id) || 0) + (i.qty || 1));
    }
  });

  // 0ms Fast In-Place Visibility Filtering & In-Place Stepper Updates
  let visibleCount = 0;
  const cards = elements.productsContainer.querySelectorAll('.food-item-card');
  cards.forEach(card => {
    const pid = card.dataset.productId;
    const p = prodMap.get(pid);
    if (!p) {
      card.style.display = 'none';
      card.classList.add('is-hidden');
      return;
    }

    const isFav = favorites.includes(p.id);
    const hasOfferNow = !!(window.NicheEngine && NicheEngine.isOfferActive(p, now));
    const availQty = (Store.getAvailableStockQty) ? Store.getAvailableStockQty(p) : null;
    const catMatch = (activeDiscoveryFilter === 'fav')
      ? isFav
      : (activeCategoryFilter === '__offers__'
          ? hasOfferNow
          : (activeCategoryFilter === 'all' || p.category === activeCategoryFilter));

    const offersChipMatch = !filterOffersOnly || hasOfferNow;
    const stockChipMatch = !filterInStockOnly || (availQty === null || availQty > 0);

    const pDesc = (p.desc || p.description || '').toLowerCase();
    const pCategory = (p.category || '').toLowerCase();
    const pBrand = (p.brand || '').toLowerCase();
    const pBadge = (p.badge || '').toLowerCase();
    const pNameEn = (p.name_en || (typeof window.tr === 'function' ? window.tr(p.name) : '')).toLowerCase();
    const pDescEn = (p.desc_en || (typeof window.tr === 'function' ? window.tr(pDesc) : '')).toLowerCase();
    const pCatEn = (p.category_en || (typeof window.tr === 'function' ? window.tr(pCategory) : '')).toLowerCase();
    const searchMatch = !searchQuery || (
      p.name.toLowerCase().includes(searchQuery) ||
      pNameEn.includes(searchQuery) ||
      pDesc.includes(searchQuery) ||
      pDescEn.includes(searchQuery) ||
      pCategory.includes(searchQuery) ||
      pCatEn.includes(searchQuery) ||
      pBrand.includes(searchQuery) ||
      pBadge.includes(searchQuery)
    );

    if (catMatch && offersChipMatch && stockChipMatch && searchMatch) {
      card.style.display = '';
      card.classList.remove('is-hidden');
      visibleCount++;

      // In-place button stepper update (skips DOM traversal if qty didn't change)
      const hasOptions = (p.sizes && p.sizes.length > 0) || (p.addons && p.addons.length > 0);
      if (!hasOptions) {
        const qty = cartQtyMap.get(p.id) || 0;
        const qtyStr = String(qty);
        if (card.dataset.renderedQty !== qtyStr) {
          card.dataset.renderedQty = qtyStr;
          const btnContainer = card.querySelector('.food-item-footer > div:last-child');
          if (btnContainer) {
            btnContainer.innerHTML = renderCardActionButton(p, qty);
          }
        }
      }

      // In-place heart icon active state sync (skips DOM traversal if fav status didn't change)
      const favStr = isFav ? '1' : '0';
      if (card.dataset.renderedFav !== favStr) {
        card.dataset.renderedFav = favStr;
        const favBtnTop = card.querySelector('.card-top-actions .btn-fav-toggle');
        if (favBtnTop) {
          favBtnTop.classList.toggle('active', isFav);
          const svg = favBtnTop.querySelector('svg');
          if (svg) svg.style.fill = isFav ? 'currentColor' : 'none';
        }
        const favBtnInline = card.querySelector('.btn-fav-inline');
        if (favBtnInline) {
          favBtnInline.classList.toggle('active', isFav);
          const svg = favBtnInline.querySelector('svg');
          if (svg) svg.style.fill = isFav ? 'currentColor' : 'none';
        }
      }
    } else {
      card.style.display = 'none';
      card.classList.add('is-hidden');
    }
  });

  const headerFavBtnSync = document.getElementById('btn-header-fav-filter');
  if (headerFavBtnSync) syncHeaderFavButton();

  // Handle Search / Filter Empty State Overlay
  let emptyOverlay = elements.productsContainer.querySelector('.dynamic-empty-filter-state');
  if (visibleCount === 0 && allProds.length > 0) {
    if (!emptyOverlay) {
      emptyOverlay = document.createElement('div');
      emptyOverlay.className = 'empty-state dynamic-empty-filter-state';
      emptyOverlay.style.gridColumn = '1 / -1';
      elements.productsContainer.appendChild(emptyOverlay);
    }
    const isFavEmpty = (activeDiscoveryFilter === 'fav');
    emptyOverlay.innerHTML = isFavEmpty
      ? `
        <svg class="empty-icon" viewBox="0 0 24 24" style="color:var(--primary);"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
        <div class="empty-title">لا توجد أصناف في المفضلة بعد</div>
        <p style="font-size:12.5px; color:var(--text-muted); margin-bottom:10px;">اضغط على علامة القلب على أي صنف لإضافته إلى مفضلتك والوصول إليه بسرعة.</p>
        <button type="button" class="btn-quick-add" onclick="handleCategoryFilter('all')" style="margin:0 auto;">تصفح كل الأصناف</button>
      `
      : `
        <svg class="empty-icon" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        <div class="empty-title">${typeof t === 'function' ? t('search_no_results', 'لا توجد أصناف مطابقة') : 'لا توجد أصناف مطابقة'}</div>
        <p style="font-size:12px; color:var(--text-muted);">${typeof t === 'function' ? t('search_try_other', 'جرب البحث بكلمة أخرى أو تصفح باقي الأقسام') : 'جرب البحث بكلمة أخرى أو تصفح باقي الأقسام'}</p>
      `;
    emptyOverlay.style.display = 'block';
  } else if (emptyOverlay) {
    emptyOverlay.style.display = 'none';
  }

  // Hero Featured
  const featured = allProds.find(p => p.isFeatured);
  if (elements.heroShowcaseContainer) {
    if (featured && activeCategoryFilter === 'all' && activeDiscoveryFilter === 'all' && !searchQuery) {
      elements.heroShowcaseContainer.style.display = 'block';
      elements.heroShowcaseContainer.innerHTML = renderHeroShowcase(featured, currency);
    } else {
      elements.heroShowcaseContainer.style.display = 'none';
    }
  }
}

window.handleCardClick = function(event, productId) {
  // If clicked directly on or inside interactive buttons/steppers, do not trigger preview
  if (event.target.closest('.btn-fav-toggle, .btn-fav-inline, .btn-quick-add, .qty-stepper, .qty-stepper-btn')) {
    return;
  }
  openQuickPreview(productId);
};

function renderHeroShowcase(p, currency) {
  const isFav = Store.isFavorite(p.id);
  const cart = Store.getCart();
  const cartItem = cart.find(i => (i.productId === p.id || i.id === p.id) && !i.selectedSize && (!i.selectedAddons || i.selectedAddons.length === 0));
  const effPrice = Store.getEffectiveProductPrice ? Store.getEffectiveProductPrice(p) : p.price;
  const effOrig = Store.getEffectiveProductOriginalPrice ? Store.getEffectiveProductOriginalPrice(p) : (p.originalPrice || 0);
  const discPct = (window.NicheEngine) ? NicheEngine.getDiscountPercent(p) : 0;
  const isTimed = !!(window.NicheEngine && NicheEngine.isTimedOfferActive(p));
  const qty = cartItem ? cartItem.qty : 0;
  const hasOptions = (p.sizes && p.sizes.length > 0) || (p.addons && p.addons.length > 0);

  return `
    <div class="hero-product-card" onclick="handleCardClick(event, '${p.id}')">
      <div class="hero-product-img-wrap">
        <img src="${p.image}" class="hero-product-img" alt="${(typeof window.getProductName === 'function' ? window.getProductName(p) : p.name)}" loading="eager" fetchpriority="high" decoding="async">
        <span class="hero-badge-tag">${(typeof window.getProductBadge === 'function' ? window.getProductBadge(p.badge || 'اختيار الشيف') : (p.badge || 'اختيار الشيف'))}</span>
        ${discPct > 0 ? `<span class="offer-discount-badge font-num">-${discPct}%</span>` : ''}
      </div>
      <div class="hero-product-content">
        <div>
          <div class="hero-meta-row">
            <span class="meta-chip">${(typeof window.getProductCategory === 'function' ? window.getProductCategory(p.category) : p.category)}</span>
            <span class="meta-chip"><svg class="icon icon-sm" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> ${(p.prepTime ? p.prepTime.replace(/دقيقة|دقائق/g, (typeof t === "function" ? t("mins", "mins") : "mins")) : ("15 " + (typeof t === "function" ? t("mins", "mins") : "mins")))}</span>
          </div>
          <h2 class="hero-product-title">${(typeof window.getProductName === 'function' ? window.getProductName(p) : p.name)}</h2>
          <p class="hero-product-desc">${(typeof window.getProductDesc === 'function' ? window.getProductDesc(p) : (p.desc || p.description || ''))}</p>
          ${isTimed ? `<div class="offer-countdown-pill" data-offer-ends="${p.offerEndsAt}"><span class="offer-countdown-label">${p.offerLabel ? Store.escapeHtml(p.offerLabel) : 'ينتهي خلال'}</span><span class="offer-timer-digits font-num"><span class="cd-seg cd-h">--</span><span class="cd-seg cd-m">--</span><span class="cd-seg cd-s">--</span></span></div>` : ''}
        </div>
        <div class="hero-product-footer">
          <div class="hero-price font-num">
            ${effOrig > effPrice ? `<span class="price-crossed" style="font-size:14px;">${effOrig} ${currency}</span>` : ''}
            ${effPrice} <span>${currency}</span>
          </div>
          <div style="display:flex; align-items:center; gap:8px;">
            <button class="btn-fav-toggle ${isFav ? 'active' : ''}" onclick="event.stopPropagation(); handleToggleFav('${p.id}')" title="إضافة للمفضلة">
              <svg class="icon" viewBox="0 0 24 24" style="fill: ${isFav ? 'currentColor' : 'none'};"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
            </button>
            ${(!isOrderingDisabled() && hasOptions) ? `
              <button class="btn-quick-add" onclick="event.stopPropagation(); openCustomizer('${p.id}')">
                <span>${(typeof t === "function" ? t("btn_customize", "تخصيص") : "تخصيص")}</span>
              </button>
            ` : renderCardActionButton(p, qty)}
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderProductCard(p, currency, index = 0) {
  const isFav = Store.isFavorite(p.id);
  const cart = Store.getCart();
  const cartItem = cart.find(i => (i.productId === p.id || i.id === p.id) && !i.selectedSize && (!i.selectedAddons || i.selectedAddons.length === 0));
  const qty = cartItem ? cartItem.qty : 0;
  const hasOptions = (p.sizes && p.sizes.length > 0) || (p.addons && p.addons.length > 0);
  const isAboveFold = index < 6;
  const existingCard = elements.productsContainer ? elements.productsContainer.querySelector(`.food-item-card[data-product-id="${p.id}"]`) : null;
  const existingImg = existingCard ? existingCard.querySelector('.food-item-img') : null;
  const fallbackImg = 'assets/portfolio/order_restaurant_showcase.jpg';
  const prodImg = (p.image && p.image.trim() && p.image !== 'null') ? p.image : fallbackImg;
  const isAlreadyLoaded = existingImg && (existingImg.classList.contains('loaded') || existingImg.complete) && existingImg.getAttribute('src') === prodImg;

  const effPrice = Store.getEffectiveProductPrice ? Store.getEffectiveProductPrice(p) : p.price;
  const effOrig = Store.getEffectiveProductOriginalPrice ? Store.getEffectiveProductOriginalPrice(p) : (p.originalPrice || 0);
  const discPct = (window.NicheEngine) ? NicheEngine.getDiscountPercent(p) : 0;
  const isTimed = !!(window.NicheEngine && NicheEngine.isTimedOfferActive(p));
  const availQty = Store.getAvailableStockQty ? Store.getAvailableStockQty(p) : null;
  const isSoldOut = (availQty !== null && availQty <= 0) || p.soldOut === true || p.available === false;

  const showTimedBadge = isTimed && !isSoldOut;

  return `
    <div class="food-item-card ${isSoldOut ? 'is-sold-out' : ''} ${showTimedBadge ? 'has-timed-offer' : ''}" data-product-id="${p.id}" data-rendered-qty="${qty}" data-rendered-fav="${isFav ? '1' : '0'}" onclick="handleCardClick(event, '${p.id}')">
      <div class="food-item-media">
        <img src="${prodImg}" class="food-item-img ${isAlreadyLoaded ? 'loaded' : ''}" alt="" ${isAboveFold ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'} decoding="async" onload="this.classList.add('loaded')" onerror="this.onerror=null; this.src='${fallbackImg}'; this.classList.add('loaded');">
        <div class="card-top-actions">
          ${discPct > 0 ? `<span class="offer-discount-badge font-num">-${discPct}%</span>` : (p.badge ? `<span class="card-badge">${(typeof window.getProductBadge === 'function' ? window.getProductBadge(p.badge) : p.badge)}</span>` : '<span></span>')}
          <button class="btn-fav-toggle ${isFav ? 'active' : ''}" onclick="event.stopPropagation(); handleToggleFav('${p.id}')" title="إضافة للمفضلة">
            <svg class="icon" viewBox="0 0 24 24" style="fill: ${isFav ? 'currentColor' : 'none'};"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
          </button>
        </div>
        ${isSoldOut ? `<span class="stock-out-badge prod-piece-stock-badge">نفدت الكمية</span>` : (availQty !== null && availQty <= 5 ? `<span class="stock-low-badge prod-piece-stock-badge font-num">متبقي ${availQty} فقط</span>` : '')}
      </div>
      ${showTimedBadge ? `<div class="offer-countdown-pill card-seam-timer" data-offer-ends="${p.offerEndsAt}"><span class="offer-countdown-label">${p.offerLabel ? Store.escapeHtml(p.offerLabel) : 'ينتهي'}</span><span class="offer-timer-digits font-num"><span class="cd-seg cd-h">--</span><span class="cd-seg cd-m">--</span><span class="cd-seg cd-s">--</span></span></div>` : ''}

      <div class="food-item-body">
        <div class="item-meta-tags">
          <div style="display:flex; align-items:center; gap:6px;">
            ${(function() {
              const isStore = !!(window.NicheEngine && typeof window.NicheEngine.isStoreMode === 'function' && window.NicheEngine.isStoreMode());
              if (isStore) {
                if (p.prepTime && p.prepTime.trim()) {
                  return `
                    <span class="item-prep-time">
                      <svg class="icon icon-sm" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                      <span>${Store.escapeHtml(p.prepTime)}</span>
                    </span>
                  `;
                }
                return '';
              }
              return `
                <span class="item-prep-time">
                  <svg class="icon icon-sm" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  <span>${(p.prepTime ? p.prepTime.replace(/دقيقة|دقائق/g, (typeof t === "function" ? t("mins", "mins") : "mins")) : ("15 " + (typeof t === "function" ? t("mins", "mins") : "mins")))}</span>
                </span>
              `;
            })()}
            <span style="font-size:11.5px; color:var(--text-muted);">${(function() {
              const isStore = !!(window.NicheEngine && typeof window.NicheEngine.isStoreMode === 'function' && window.NicheEngine.isStoreMode());
              const catLabel = (typeof window.getProductCategory === "function" ? window.getProductCategory(p.category) : (typeof window.tr === "function" ? window.tr(p.category) : p.category));
              const brandLabel = p.brand ? ` • ${Store.escapeHtml(p.brand)}` : '';
              return isStore ? `${catLabel}${brandLabel}` : `• ${catLabel}${brandLabel}`;
            })()}</span>
          </div>
          <button class="btn-fav-inline ${isFav ? 'active' : ''}" onclick="event.stopPropagation(); handleToggleFav('${p.id}')" title="إضافة للمفضلة">
            <svg class="icon icon-sm" viewBox="0 0 24 24" style="fill: ${isFav ? 'currentColor' : 'none'};"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
          </button>
        </div>

        <h3 class="food-item-title">${(typeof window.getProductName === "function" ? window.getProductName(p) : (typeof window.tr === "function" ? window.tr(p.name) : p.name))}</h3>
        <p class="food-item-desc">${(typeof window.getProductDesc === "function" ? window.getProductDesc(p) : (typeof window.tr === "function" ? window.tr(p.desc || p.description || "") : (p.desc || p.description || "")))}</p>

        <div class="food-item-footer">
          <div class="food-item-price font-num">
            ${effOrig > effPrice ? `<span class="price-crossed">${effOrig} ${currency}</span>` : ''}
            ${effPrice} <span>${currency}</span>
          </div>
          <div>
            ${(!isOrderingDisabled() && hasOptions && !isSoldOut) ? `
              <button class="btn-quick-add" onclick="event.stopPropagation(); openCustomizer('${p.id}')">
                <span>${(typeof t === "function" ? t("btn_customize", "تخصيص") : "تخصيص")}</span>
              </button>
            ` : renderCardActionButton(p, qty)}
          </div>
        </div>
      </div>
    </div>
  `;
}

function isOrderingDisabled() {
  if (document.documentElement.getAttribute('data-mod-ordering') === 'false') return true;
  if (window.Store && typeof window.Store.getSettings === 'function') {
    const st = window.Store.getSettings();
    if (st && st.modules && st.modules.ordering === false) return true;
  }
  return false;
}

function renderCardActionButton(product, qty) {
  if (isOrderingDisabled()) {
    return `
      <button class="btn-quick-add" onclick="event.stopPropagation(); openQuickPreview('${product.id}')" style="background:var(--bg-surface-elevated, rgba(255,255,255,0.06)); border:1px solid var(--border-light, rgba(255,255,255,0.1)); color:var(--text-secondary); width:auto; padding:0 12px;">
        <span style="font-size:11.5px; font-weight:700;">تفاصيل</span>
      </button>
    `;
  }
  const availQty = Store.getAvailableStockQty ? Store.getAvailableStockQty(product) : null;
  if ((availQty !== null && availQty <= 0) || product.soldOut === true || product.available === false) {
    return `<button class="btn-quick-add btn-sold-out-disabled" disabled onclick="event.stopPropagation()" style="opacity:0.55; cursor:not-allowed;"><span>نفدت الكمية</span></button>`;
  }
  if (qty > 0) {
    return `
      <div class="qty-stepper">
        <button class="qty-stepper-btn" onclick="event.stopPropagation(); handleUpdateItemQty('${product.id}', -1)" title="تقليل">
          ${qty === 1 ? '<svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/></svg>' : '−'}
        </button>
        <span class="qty-stepper-val font-num">${qty}</span>
        <button class="qty-stepper-btn" onclick="event.stopPropagation(); handleUpdateItemQty('${product.id}', 1)" title="زيادة">+</button>
      </div>
    `;
  } else {
    return `
      <button class="btn-quick-add" onclick="event.stopPropagation(); handleQuickAddItem('${product.id}', this)">
        <svg class="icon icon-sm" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        <span>${(typeof t === "function" ? t("btn_add", "إضافة") : "إضافة")}</span>
      </button>
    `;
  }
}

function syncHeaderFavButton() {
  const headerFavBtn = document.getElementById('btn-header-fav-filter');
  if (!headerFavBtn) return;
  const favCount = (Store.getFavorites && typeof Store.getFavorites === 'function') ? Store.getFavorites().length : 0;
  const isFavActive = (activeDiscoveryFilter === 'fav');
  headerFavBtn.classList.toggle('active', isFavActive);
  headerFavBtn.setAttribute('aria-pressed', isFavActive ? 'true' : 'false');
  const badgeEl = document.getElementById('header-fav-count-badge');
  if (badgeEl) {
    if (favCount > 0) {
      badgeEl.textContent = String(favCount);
      badgeEl.style.display = 'inline-flex';
    } else {
      badgeEl.style.display = 'none';
    }
  }
  const heartSvg = headerFavBtn.querySelector('svg');
  if (heartSvg) {
    heartSvg.style.fill = isFavActive ? 'currentColor' : 'none';
  }
}

window.handleHeaderFavToggle = function() {
  if (activeDiscoveryFilter === 'fav') {
    window.handleCategoryFilter('all');
  } else {
    window.handleCategoryFilter('fav');
    const sec = document.getElementById('products-container') || document.getElementById('menu-section-title');
    if (sec && typeof sec.scrollIntoView === 'function') {
      sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
  syncHeaderFavButton();
};

window.handleToggleFav = function(productId) {
  Store.toggleFavorite(productId);
  if (typeof SoundFX !== 'undefined' && SoundFX && typeof SoundFX.playPop === 'function') {
    SoundFX.playPop();
  }
  const nowFav = Store.isFavorite(productId);
  // Instant tactile heart update + pop animation before full sync
  document.querySelectorAll(`.food-item-card[data-product-id="${productId}"] .btn-fav-toggle, .food-item-card[data-product-id="${productId}"] .btn-fav-inline`).forEach(btn => {
    btn.classList.toggle('active', nowFav);
    btn.setAttribute('aria-pressed', nowFav ? 'true' : 'false');
    const svg = btn.querySelector('svg');
    if (svg) svg.style.fill = nowFav ? 'currentColor' : 'none';
    btn.classList.remove('fav-pop');
    void btn.offsetWidth;
    btn.classList.add('fav-pop');
  });
  renderCategories();
  syncHeaderFavButton();
  renderProducts(true);
};


function findMatchingCartItem(cart, target) {
  if (!cart || !Array.isArray(cart) || !target) return null;
  const targetPid = target.productId || target.id;
  const targetSizeName = target.selectedSize ? target.selectedSize.name : null;
  const targetAddonNames = (target.selectedAddons || []).map(a => a.name).sort().join(',');
  const targetNotes = (target.notes || '').trim();

  return cart.find(i => {
    const iPid = i.productId || i.id;
    if (iPid !== targetPid) return false;

    const iSizeName = i.selectedSize ? i.selectedSize.name : null;
    if (iSizeName !== targetSizeName) return false;

    const iAddonNames = (i.selectedAddons || []).map(a => a.name).sort().join(',');
    if (iAddonNames !== targetAddonNames) return false;

    const iNotes = (i.notes || '').trim();
    if (iNotes !== targetNotes) return false;

    return true;
  });
}

window.handleQuickAddItem = function(productId, triggerElement) {
  if (isOrderingDisabled()) return;
  if (checkOrderingPaused()) return;

  const prods = Store.getProducts();
  const p = prods.find(item => item.id === productId);
  if (!p) return;

  const availQty = Store.getAvailableStockQty ? Store.getAvailableStockQty(p) : null;
  if ((availQty !== null && availQty <= 0) || p.soldOut === true || p.available === false) {
    if (typeof showToastNotification === 'function') showToastNotification("عذراً، نفدت الكمية المتاحة لهذا المنتج", "warning");
    return;
  }

  const hasOptions = (p.sizes && p.sizes.length > 0) || (p.addons && p.addons.length > 0);
  if (hasOptions) {
    openCustomizer(productId);
    return;
  }

  const cart = Store.getCart();
  const totalInCartForProduct = cart.filter(i => (i.productId || i.id) === p.id).reduce((s, i) => s + (i.qty || 1), 0);
  if (availQty !== null && totalInCartForProduct >= availQty) {
    if (typeof showToastNotification === 'function') showToastNotification(`متوفر ${availQty} قطعة فقط في المخزون حالياً`, "warning");
    return;
  }

  const effPrice = Store.getEffectiveProductPrice ? Store.getEffectiveProductPrice(p) : p.price;
  const isTimed = !!(window.NicheEngine && NicheEngine.isTimedOfferActive(p));
  const dummyQuery = {
    productId: p.id,
    selectedSize: null,
    selectedAddons: [],
    notes: ''
  };
  const existing = findMatchingCartItem(cart, dummyQuery);
  if (existing) {
    existing.qty += 1;
    existing.price = effPrice;
    existing.basePrice = effPrice;
    existing.appliedOfferEndsAt = isTimed ? p.offerEndsAt : 0;
  } else {
    cart.push({
      id: 'c_' + p.id + '_' + Date.now(),
      productId: p.id,
      name: p.name,
      name_en: p.name_en || (typeof window.tr === 'function' ? window.tr(p.name) : ''),
      basePrice: effPrice,
      price: effPrice,
      appliedOfferEndsAt: isTimed ? p.offerEndsAt : 0,
      image: (p.image && typeof p.image === 'string' && !p.image.startsWith('data:')) ? p.image : '',
      category: p.category,
      category_en: p.category_en || (typeof window.tr === 'function' ? window.tr(p.category) : ''),
      selectedSize: null,
      selectedAddons: [],
      notes: '',
      qty: 1
    });
  }
  Store.saveCart(cart);
  SoundFX.playPop();

  if (triggerElement) {
    animateFlyToCart(triggerElement, p.image);
  }

  updateLedgerUI();
  renderProducts();
};

window.handleUpdateItemQty = function(cartItemId, change) {
  if (change > 0 && checkOrderingPaused()) return;

  let cart = Store.getCart();
  // 1. Exact match by unique cart item id (e.g. from cart drawer)
  let existing = cart.find(i => i.id === cartItemId);

  // 2. If not found by unique id, match standard/base item by product id (e.g. from product card stepper)
  if (!existing) {
    existing = cart.find(i => (i.productId === cartItemId || i.id === cartItemId) && !i.selectedSize && (!i.selectedAddons || i.selectedAddons.length === 0));
  }

  // 3. Fallback to any item with that productId
  if (!existing) {
    existing = cart.find(i => i.productId === cartItemId || i.id === cartItemId);
  }

  if (!existing) return;

  if (change > 0 && Store.getAvailableStockQty) {
    const prod = (Store.getProducts() || []).find(p => p.id === (existing.productId || existing.id));
    if (prod) {
      const avail = Store.getAvailableStockQty(prod);
      const totalForProd = cart.filter(i => (i.productId || i.id) === prod.id).reduce((s, i) => s + (i.qty || 1), 0);
      if (avail !== null && totalForProd >= avail) {
        if (typeof showToastNotification === 'function') showToastNotification(`متوفر ${avail} قطعة فقط بالمخزون حالياً`, "warning");
        return;
      }
    }
  }

  existing.qty += change;
  if (existing.qty <= 0) {
    cart = cart.filter(i => i.id !== existing.id);
  }
  Store.saveCart(cart);
  SoundFX.playPop();
  updateLedgerUI();
  renderProducts();

  if (currentPreviewProductId === cartItemId || (existing && currentPreviewProductId === existing.productId)) {
    updatePreviewModalActions(existing ? existing.productId : cartItemId);
  }
};

window.openQuickPreview = function(productId) {
  const prods = Store.getProducts();
  const p = prods.find(item => item.id === productId);
  if (!p) return;

  currentPreviewProductId = productId;
  const s = Store.getSettings();
  const currency = (typeof window.getCurrency === 'function') ? window.getCurrency(s.currency) : (typeof window.t === 'function' ? window.t('currency', s.currency || "ج.م") : (s.currency || "ج.م"));

  if (elements.previewImg) elements.previewImg.src = p.image;
  if (elements.previewBadge) {
    const bText = p.badge ? (typeof window.getProductBadge === 'function' ? window.getProductBadge(p.badge) : (typeof window.tr === 'function' ? window.tr(p.badge) : p.badge)) : '';
    elements.previewBadge.textContent = bText || (typeof window.t === 'function' ? window.t('badge_featured', 'مميز') : 'مميز');
    elements.previewBadge.style.display = p.badge ? 'inline-block' : 'none';
  }
  if (elements.previewTitle) elements.previewTitle.textContent = (typeof window.getProductName === 'function' ? window.getProductName(p) : (typeof window.tr === 'function' ? window.tr(p.name) : p.name));
  if (elements.previewCategory) elements.previewCategory.textContent = (typeof window.getProductCategory === 'function' ? window.getProductCategory(p.category) : (typeof window.tr === 'function' ? window.tr(p.category) : p.category));
  if (elements.previewPrepTime) {
    const isStore = !!(window.NicheEngine && typeof window.NicheEngine.isStoreMode === 'function' && window.NicheEngine.isStoreMode());
    if (isStore) {
      if (p.prepTime && p.prepTime.trim()) {
        elements.previewPrepTime.textContent = p.prepTime;
        elements.previewPrepTime.style.display = 'block';
      } else {
        elements.previewPrepTime.style.display = 'none';
      }
    } else {
      const prep = p.prepTime || '15 دقيقة';
      elements.previewPrepTime.textContent = prep.replace(/دقيقة|دقائق/g, (typeof t === "function" ? t("mins", "mins") : "mins"));
      elements.previewPrepTime.style.display = 'block';
    }
  }
  if (elements.previewPrice) {
    const effPrice = Store.getEffectiveProductPrice ? Store.getEffectiveProductPrice(p) : p.price;
    const effOrig = Store.getEffectiveProductOriginalPrice ? Store.getEffectiveProductOriginalPrice(p) : (p.originalPrice || 0);
    elements.previewPrice.innerHTML = `
      ${effOrig > effPrice ? `<span class="price-crossed" style="font-size:13px;">${effOrig} ${currency}</span>` : ''}
      ${effPrice} <span>${currency}</span>
    `;
  }
  if (elements.previewDesc) elements.previewDesc.textContent = (typeof window.getProductDesc === 'function' ? window.getProductDesc(p) : (typeof window.tr === 'function' ? window.tr(p.desc || p.description || '') : (p.desc || p.description || '')));

  // Store-mode Multi-Image Gallery Strip in Quick Preview
  const prevThumbsWrap = document.getElementById('preview-gallery-thumbs');
  if (prevThumbsWrap) {
    const mods = (window.ModuleEnforcer && window.ModuleEnforcer.modules) ? window.ModuleEnforcer.modules : (s.modules || {});
    const extraImgs = Array.isArray(p.images) ? p.images.filter(Boolean) : [];
    const allImgs = [p.image, ...extraImgs.filter(u => u && u !== p.image)].filter(Boolean);
    if (mods.multiImageGallery !== false && allImgs.length > 1) {
      prevThumbsWrap.style.display = 'flex';
      prevThumbsWrap.innerHTML = allImgs.map((u, idx) => `
        <button type="button" class="customizer-thumb-btn ${idx === 0 ? 'active' : ''}" onclick="window.selectPreviewGalleryImage('${u.replace(/'/g, "\\'")}', this)">
          <img src="${u}" alt="" loading="lazy">
        </button>
      `).join('');
    } else {
      prevThumbsWrap.style.display = 'none';
      prevThumbsWrap.innerHTML = '';
    }
  }

  // Brand & Piece Stock Chips in Quick Preview
  const brandChip = document.getElementById('preview-brand-chip');
  if (brandChip) {
    if (p.brand && p.brand.trim()) {
      brandChip.textContent = p.brand.trim();
      brandChip.style.display = 'inline-flex';
    } else {
      brandChip.style.display = 'none';
    }
  }
  const stockChip = document.getElementById('preview-stock-badge');
  if (stockChip) {
    const avail = Store.getAvailableStockQty ? Store.getAvailableStockQty(p) : null;
    if (avail !== null) {
      stockChip.style.display = 'inline-flex';
      stockChip.classList.toggle('is-out', avail <= 0);
      stockChip.classList.toggle('is-low', avail > 0 && avail <= 5);
      stockChip.textContent = avail <= 0 ? 'نفدت الكمية' : `متوفر بالمخزون: ${avail} قطعة`;
    } else {
      stockChip.style.display = 'none';
    }
  }

  updatePreviewModalActions(productId);

  if (elements.previewModal) elements.previewModal.classList.add('open');
  if (elements.previewModalBackdrop) elements.previewModalBackdrop.classList.add('open');
  document.body.classList.add('preview-open');
  pushNavState('preview', { productId });
};

function updatePreviewModalActions(productId) {
  if (!elements.previewActionWrap) return;
  const prods = Store.getProducts();
  const p = prods.find(item => item.id === productId);
  if (!p) return;

  if (isOrderingDisabled()) {
    const isStorePreview = !!(window.NicheEngine && typeof window.NicheEngine.isStoreMode === 'function' && window.NicheEngine.isStoreMode());
    elements.previewActionWrap.innerHTML = `
      <div style="display:inline-flex; align-items:center; gap:6px; font-size:12px; font-weight:700; color:var(--text-secondary); background:rgba(255,255,255,0.06); padding:8px 16px; border-radius:20px; border:1px solid rgba(255,255,255,0.1);">
        <span>${isStorePreview ? 'كتالوج منتجات للعرض فقط' : 'قائمة طعام للعرض فقط'}</span>
      </div>
    `;
    return;
  }

  const hasOptions = (p.sizes && p.sizes.length > 0) || (p.addons && p.addons.length > 0);
  if (hasOptions) {
    elements.previewActionWrap.innerHTML = `
      <button class="btn btn-primary" onclick="closeQuickPreview(); openCustomizer('${p.id}');" style="padding:8px 20px;">
        <span>${typeof t === "function" ? t("btn_customize", "تخصيص وإضافة") : "تخصيص وإضافة"}</span>
      </button>
    `;
    return;
  }

  const cart = Store.getCart();
  const cartItem = cart.find(i => i.productId === productId || i.id === productId);
  const qty = cartItem ? cartItem.qty : 0;

  elements.previewActionWrap.innerHTML = renderCardActionButton(p, qty);
}

function closeQuickPreview(triggerHistoryBack = true) {
  currentPreviewProductId = null;
  if (elements.previewModal) elements.previewModal.classList.remove('open');
  if (elements.previewModalBackdrop) elements.previewModalBackdrop.classList.remove('open');
  document.body.classList.remove('preview-open');
  if (triggerHistoryBack && window.history.state && window.history.state.harpyNav === 'preview') {
    try { history.back(); } catch(e) {}
  }
}

function renderSkeletonCards(count = 6) {
  let html = '';
  for (let i = 0; i < count; i++) {
    html += `
      <div class="food-item-card skeleton-card">
        <div class="food-item-media skeleton-shimmer" style="height:150px; border-radius:14px 14px 0 0;"></div>
        <div class="food-item-body" style="padding:14px;">
          <div class="skeleton-line skeleton-shimmer" style="width:75%; height:15px;"></div>
          <div class="skeleton-line skeleton-shimmer" style="width:45%; height:11px; margin-bottom:12px;"></div>
          <div class="food-item-footer" style="margin-top:auto; display:flex; justify-content:space-between; align-items:center;">
            <div class="skeleton-line skeleton-shimmer" style="width:55px; height:20px; margin-bottom:0;"></div>
            <div class="skeleton-btn skeleton-shimmer"></div>
          </div>
        </div>
      </div>
    `;
  }
  return html;
}

window.renderSkeletonCards = renderSkeletonCards;
window.renderCategories = renderCategories;
window.renderDiscoveryRibbon = renderDiscoveryRibbon;
window.renderProducts = renderProducts;
window.scheduleRenderProducts = scheduleRenderProducts;
window.updateCategoryPillsActiveState = updateCategoryPillsActiveState;
window.scrollPillToCenter = scrollPillToCenter;
window.renderHeroShowcase = renderHeroShowcase;
window.renderProductCard = renderProductCard;
window.renderCardActionButton = renderCardActionButton;
window.findMatchingCartItem = findMatchingCartItem;
window.updatePreviewModalActions = updatePreviewModalActions;
window.closeQuickPreview = closeQuickPreview;

window.invalidateCategorySignature = function() { lastRenderedCategoriesSignature = ''; };
window.invalidateProductSignature = function() { lastRenderedProductsSignature = ''; };
window.renderCategories = renderCategories;
window.renderProducts = renderProducts;
window.renderDiscoveryRibbon = renderDiscoveryRibbon;

window.selectPreviewGalleryImage = function(url, btnEl) {
  if (elements.previewImg && url) elements.previewImg.src = url;
  if (btnEl && btnEl.parentElement) {
    btnEl.parentElement.querySelectorAll('.customizer-thumb-btn').forEach(b => b.classList.remove('active'));
    btnEl.classList.add('active');
  }
};

function syncCatalogFilterResetBtn() {
  const rst = document.getElementById('btn-filter-reset');
  if (!rst) return;
  const active = (activeCatalogSort !== 'default') || filterOffersOnly || filterInStockOnly;
  rst.style.display = active ? 'inline-flex' : 'none';
}

window.setCatalogSortMode = function(mode) {
  activeCatalogSort = mode || 'default';
  syncCatalogFilterResetBtn();
  renderProducts(true);
};

window.toggleCatalogOffersFilter = function() {
  filterOffersOnly = !filterOffersOnly;
  const btn = document.getElementById('btn-filter-offers-only');
  if (btn) btn.classList.toggle('active', filterOffersOnly);
  syncCatalogFilterResetBtn();
  renderProducts();
};

window.toggleCatalogInStockFilter = function() {
  filterInStockOnly = !filterInStockOnly;
  const btn = document.getElementById('btn-filter-instock-only');
  if (btn) btn.classList.toggle('active', filterInStockOnly);
  syncCatalogFilterResetBtn();
  renderProducts();
};

window.resetCatalogFilters = function() {
  activeCatalogSort = 'default';
  filterOffersOnly = false;
  filterInStockOnly = false;
  const sel = document.getElementById('catalog-sort-select');
  if (sel) sel.value = 'default';
  document.getElementById('btn-filter-offers-only')?.classList.remove('active');
  document.getElementById('btn-filter-instock-only')?.classList.remove('active');
  syncCatalogFilterResetBtn();
  renderProducts(true);
};
