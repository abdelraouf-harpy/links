// ═══════════════════════════════════════════════════════════
// HarpyOrder — Unified Visual Menu & Item Modifier Engine
// ═══════════════════════════════════════════════════════════

let prodImageUploader = null;
let currentEditingProductId = null;
let currentCatalogCategoryFilter = 'all';
let currentCatalogSearch = '';

function setupProductManagement() {
  prodImageUploader = bindDeviceImageUploader({
    dropzoneId: 'prod-image-dropzone',
    fileInputId: 'prod-img-file',
    promptId: 'prod-image-prompt',
    previewWrapId: 'prod-preview-wrap',
    previewImgId: 'prod-preview-img',
    removeBtnId: 'btn-remove-prod-img',
    hiddenUrlInputId: 'prod-img-url'
  });

  if (adminElements.btnOpenAddProduct) {
    adminElements.btnOpenAddProduct.addEventListener('click', () => openProductModal(null));
  }
  if (adminElements.btnCloseProductModal) {
    adminElements.btnCloseProductModal.addEventListener('click', closeProductModal);
  }
  if (adminElements.btnCancelProduct) {
    adminElements.btnCancelProduct.addEventListener('click', closeProductModal);
  }
  if (adminElements.productModalBackdrop) {
    adminElements.productModalBackdrop.addEventListener('click', closeProductModal);
  }

  if (adminElements.btnAddSizeRow) {
    adminElements.btnAddSizeRow.addEventListener('click', () => {
      addSizeRow('', '');
      syncRecipeSizesUI();
    });
  }
  if (adminElements.btnAddAddonRow) {
    adminElements.btnAddAddonRow.addEventListener('click', () => {
      addAddonRow('', 10);
      syncRecipeAddonsUI();
    });
  }

  if (adminElements.productForm) {
    adminElements.productForm.addEventListener('submit', (e) => {
      e.preventDefault();
      saveProductForm();
    });
  }

  const prodPriceInput = document.getElementById('prod-price');
  if (prodPriceInput) {
    prodPriceInput.addEventListener('input', () => {
      if (typeof updateRecipeProfitCockpit === 'function') updateRecipeProfitCockpit();
    });
  }

  window.addEventListener('store_products_updated', () => renderCatalog());
  window.addEventListener('store_categories_updated', () => renderCatalog());
  window.addEventListener('store_raw_materials_updated', () => {
    if (typeof updateRecipeProfitCockpit === 'function') updateRecipeProfitCockpit();
  });
}

function handleCatalogSearch(val) {
  currentCatalogSearch = (val || '').trim().toLowerCase();
  renderCatalogItemsOnly();
}

function setCatalogCategoryFilter(cat) {
  currentCatalogCategoryFilter = cat;
  window.currentCatalogCategoryFilter = cat;
  renderCatalog();
}

window.quickAddCategoryPrompt = function() {
  if (typeof window.openCategoryModal === 'function') {
    window.openCategoryModal(null);
  }
};

function renderCatalogCategoryActionsBar() {
  const bar = document.getElementById('catalog-category-actions-bar');
  if (!bar) return;

  if (!currentCatalogCategoryFilter || currentCatalogCategoryFilter === 'all') {
    bar.style.display = 'none';
    bar.innerHTML = '';
    return;
  }

  const c = currentCatalogCategoryFilter;
  const cats = Store.getCategories();
  const prods = Store.getProducts();
  const count = prods.filter(p => p && p.category === c).length;
  const countLabel = count === 0 ? '0 صنف' : (count === 1 ? 'صنف واحد' : (count === 2 ? 'صنفان' : (count >= 3 && count <= 10 ? `${count} أصناف` : `${count} صنف`)));

  bar.style.display = 'block';
  bar.innerHTML = `
    <div style="background:var(--surface-raised); border:1px solid var(--border); border-radius:var(--radius-sm); padding:9px 13px; display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; animation:fadeIn 0.15s ease-out;">
      <div style="display:flex; align-items:center; gap:8px;">
        <span style="width:8px; height:8px; border-radius:50%; background:var(--primary); display:inline-block;"></span>
        <span style="font-size:12px; color:var(--text-muted); font-weight:700;">القسم الحالي:</span>
        <strong style="font-size:13.5px; color:var(--text-main); font-weight:900;">${Store.escapeHtml(c)}</strong>
        <span style="font-size:11px; background:var(--primary-subtle); color:var(--primary); padding:2px 8px; border-radius:10px; font-weight:800;" class="font-num">${countLabel}</span>
      </div>
      <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
        <button type="button" class="btn btn-primary btn-sm" onclick="openReorderProductsModal(decodeURIComponent('${encodeURIComponent(c)}'))" style="font-size:11.5px; font-weight:800; padding:5px 12px; border-radius:var(--radius-sm); display:inline-flex; align-items:center; gap:5px; cursor:pointer;" title="ترتيب الأصناف داخل هذا القسم">
          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m3 16 4 4 4-4"/><path d="M7 20V4"/><path d="m21 8-4-4-4 4"/><path d="M17 4v16"/></svg>
          <span>ترتيب أصناف القسم</span>
        </button>
        <button type="button" class="btn btn-ghost btn-sm" onclick="openCategoryEditModalByName(decodeURIComponent('${encodeURIComponent(c)}'))" style="font-size:11.5px; font-weight:800; padding:5px 10px; border:1px solid var(--border); border-radius:var(--radius-sm); display:inline-flex; align-items:center; gap:5px; background:var(--surface);" title="تعديل اسم القسم">
          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
          <span>تعديل اسم القسم</span>
        </button>
        <button type="button" class="btn btn-danger btn-sm" onclick="deleteCategoryFast(decodeURIComponent('${encodeURIComponent(c)}'))" style="font-size:11.5px; font-weight:800; padding:5px 10px; border-radius:var(--radius-sm); display:inline-flex; align-items:center; gap:5px; cursor:pointer;" title="حذف هذا القسم">
          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
          <span>حذف القسم</span>
        </button>
      </div>
    </div>
  `;
}

function renderCatalogCategoryRail() {
  const rail = document.getElementById('catalog-category-rail');
  if (!rail) return;

  const cats = Store.getCategories();
  const prods = Store.getProducts();

  let html = `
    <button type="button" class="btn btn-sm btn-cat-chip ${currentCatalogCategoryFilter === 'all' ? 'active' : ''}" onclick="setCatalogCategoryFilter('all')" style="border-radius:999px; padding:6px 14px; font-weight:800; font-size:12px; white-space:nowrap; border:1px solid var(--border); background:${currentCatalogCategoryFilter === 'all' ? 'var(--primary)' : 'var(--surface)'}; color:${currentCatalogCategoryFilter === 'all' ? 'var(--text-on-primary)' : 'var(--text-main)'}; cursor:pointer; display:inline-flex; align-items:center; gap:6px;">
      <span>كل الأصناف</span>
      <span style="font-size:10px; background:${currentCatalogCategoryFilter === 'all' ? 'var(--primary-subtle)' : 'var(--surface-raised)'}; padding:1px 6px; border-radius:10px;">${prods.length}</span>
    </button>
  `;

  cats.forEach(c => {
    const count = prods.filter(p => p && p.category === c).length;
    const isActive = currentCatalogCategoryFilter === c;
    html += `
      <button type="button" class="btn btn-sm btn-cat-chip ${isActive ? 'active' : ''}" onclick="setCatalogCategoryFilter(decodeURIComponent('${encodeURIComponent(c)}'))" style="border-radius:999px; padding:6px 14px; font-weight:800; font-size:12px; white-space:nowrap; border:1px solid var(--border); background:${isActive ? 'var(--primary)' : 'var(--surface)'}; color:${isActive ? 'var(--text-on-primary)' : 'var(--text-main)'}; cursor:pointer; display:inline-flex; align-items:center; gap:6px;">
        <span>${Store.escapeHtml(c)}</span>
        <span style="font-size:10px; background:${isActive ? 'var(--primary-subtle)' : 'var(--surface-raised)'}; padding:1px 6px; border-radius:10px;">${count}</span>
      </button>
    `;
  });

  rail.innerHTML = html;
  renderCatalogCategoryActionsBar();
}

function renderCatalog() {
  renderCatalogCategoryRail();
  renderCatalogItemsOnly();
}

function renderCatalogItemsOnly() {
  if (!adminElements.catalogContainer) return;
  const prods = Store.getProducts();
  const currency = Store.getSettings().currency || "ج.م";

  if (prods.length === 0) {
    if (Store.isCloudDataLoaded && !Store.isCloudDataLoaded()) {
      adminElements.catalogContainer.innerHTML = `
        <div style="grid-column:1/-1; text-align:center; padding:45px 20px; background:var(--surface); border:1px dashed var(--border); border-radius:var(--radius-md);">
          <div style="width:28px; height:28px; border:3px solid var(--border); border-top-color:var(--primary); border-radius:50%; animation:spin 0.8s linear infinite; margin:0 auto 12px;"></div>
          <div style="font-size:14px; font-weight:700; color:var(--text-muted);">جاري تحميل أصناف المنيو</div>
        </div>
      `;
      return;
    }

    const isStoreCatEmpty = !!(window.NicheEngine && typeof NicheEngine.isStoreMode === 'function' && NicheEngine.isStoreMode());
    adminElements.catalogContainer.innerHTML = `
      <div style="grid-column:1/-1; text-align:center; padding:45px 20px; background:var(--surface); border:1px dashed var(--border-strong); border-radius:var(--radius-md);">
        <div style="margin-bottom:12px;"><svg class="icon" viewBox="0 0 24 24" style="width:38px; height:38px; color:var(--text-muted);">${isStoreCatEmpty ? '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>' : '<path d="M18 2v6a3 3 0 0 1-3 3 3 3 0 0 1-3-3V2"/><path d="M15 11v11"/><path d="M5 2v13a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2V2"/><path d="M7 2v6"/><path d="M8 17v5"/>'}</svg></div>
        <div style="font-size:16px; font-weight:800; color:var(--text-main); margin-bottom:6px;">${isStoreCatEmpty ? 'لا توجد منتجات في المتجر بعد' : 'لا توجد أصناف في المنيو بعد'}</div>
        <div style="font-size:12.5px; color:var(--text-muted); margin-bottom:20px; max-width:320px; margin-left:auto; margin-right:auto;">
          ${isStoreCatEmpty ? 'ابدأ بإضافة أول منتج في كتالوج متجرك وحدد السعر والصورة والقسم بسهولة' : 'ابدأ بإضافة أول صنف أو وجبة في منيو مطعمك وحدد السعر والصورة والأقسام بسهولة'}
        </div>
        <button type="button" class="btn btn-primary" onclick="openProductModal(null)" style="padding:10px 22px; font-weight:800; font-size:0.9rem; display:inline-flex; align-items:center; gap:6px;">
          <svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          <span>${isStoreCatEmpty ? 'إضافة أول منتج الآن' : 'إضافة أول صنف الآن'}</span>
        </button>
      </div>
    `;
    return;
  }

  // Filter products by category & search
  let filtered = prods.filter(p => {
    if (currentCatalogCategoryFilter !== 'all' && p.category !== currentCatalogCategoryFilter) {
      return false;
    }
    if (currentCatalogSearch) {
      const matchName = (p.name || '').toLowerCase().includes(currentCatalogSearch);
      const matchDesc = (p.desc || '').toLowerCase().includes(currentCatalogSearch);
      const matchCat = (p.category || '').toLowerCase().includes(currentCatalogSearch);
      if (!matchName && !matchDesc && !matchCat) return false;
    }
    return true;
  });

  if (filtered.length === 0) {
    adminElements.catalogContainer.innerHTML = `
      <div style="grid-column:1/-1; text-align:center; padding:40px 20px; background:var(--surface); border:1px dashed var(--border); border-radius:var(--radius-md); color:var(--text-muted);">
        <div style="font-size:15px; font-weight:800; color:var(--text-main); margin-bottom:4px;">لا توجد أصناف مطابقة لبحثك</div>
        <div style="font-size:12px; margin-bottom:14px;">جرب تغيير كلمة البحث أو اختيار قسم آخر</div>
        ${currentCatalogCategoryFilter !== 'all' ? `
          <button type="button" class="btn btn-primary btn-sm" onclick="openProductModalForCategory('${Store.escapeHtml(currentCatalogCategoryFilter)}')" style="font-weight:800; display:inline-flex; align-items:center; gap:6px;">
            <svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            <span>إضافة صنف في قسم "${Store.escapeHtml(currentCatalogCategoryFilter)}"</span>
          </button>
        ` : ''}
      </div>
    `;
    return;
  }

  if (typeof syncBulkUndoButtonVisibility === 'function') {
    syncBulkUndoButtonVisibility();
  }

  const isSpecificCat = (currentCatalogCategoryFilter && currentCatalogCategoryFilter !== 'all');
  const now = Date.now();
  const isPieceStockEnabled = !!(Store.isPieceStockActive && Store.isPieceStockActive());

  adminElements.catalogContainer.innerHTML = filtered.map((p, idx) => {
    const hasRecipe = p.recipe && (
      (Array.isArray(p.recipe.base) && p.recipe.base.length > 0) ||
      (p.recipe.sizes && Object.keys(p.recipe.sizes).length > 0) ||
      (p.recipe.addons && Object.keys(p.recipe.addons).length > 0)
    );
    const isFirst = (idx === 0);
    const isLast = (idx === filtered.length - 1);
    const effPrice = (window.NicheEngine) ? NicheEngine.getEffectiveProductPrice(p, now) : (p.price || 0);
    const effOrig = (window.NicheEngine) ? NicheEngine.getEffectiveProductOriginalPrice(p, now) : (p.originalPrice || 0);
    const isTimedActive = !!(window.NicheEngine && NicheEngine.isTimedOfferActive(p, now));
    const hasStockVal = (p.stockQty !== undefined && p.stockQty !== null && p.stockQty !== '');
    const stockNum = hasStockVal ? Math.max(0, Number(p.stockQty)) : null;

    return `
      <div class="admin-product-card ${p.visible === false ? 'hidden-item' : ''}" data-id="${p.id}" data-prod-idx="${idx}" ${isSpecificCat ? 'draggable="true"' : ''} style="background:var(--surface-raised); border:1px solid var(--border); border-radius:var(--radius-sm); overflow:hidden; display:flex; flex-direction:column; position:relative;">
        <div style="position:relative; width:100%; height:140px; background:var(--bg);">
          <img src="${p.image}" alt="${p.name}" loading="lazy" decoding="async" style="width:100%; height:100%; object-fit:cover;">
          ${isSpecificCat ? `<span style="position:absolute; top:8px; right:8px; background:var(--primary); color:var(--text-on-primary); font-size:10.5px; font-weight:800; padding:2px 7px; border-radius:10px; z-index:2; box-shadow:var(--shadow-sm);" class="font-num" title="ترتيب الصنف في هذا القسم">#${idx + 1}</span>` : ''}
          ${p.badge ? `<span style="position:absolute; top:8px; ${isSpecificCat ? 'right:44px;' : 'right:8px;'} background:var(--surface); color:var(--text-main); border:1px solid var(--border); font-size:10px; font-weight:800; padding:2px 6px; border-radius:4px; z-index:2;">${p.badge}</span>` : ''}
          ${p.isFeatured ? `<span style="position:absolute; top:8px; left:8px; background:var(--primary); color:var(--text-on-primary); font-size:10px; font-weight:800; padding:2px 6px; border-radius:4px; z-index:2;">هيرو</span>` : ''}
          ${isTimedActive ? `
            <div class="admin-offer-timer-pill" data-offer-ends="${p.offerEndsAt}">
              <span class="admin-offer-timer-label">عرض مؤقت</span>
              <span class="offer-timer-digits font-num"><span class="cd-seg cd-h">--</span><span class="cd-sep">:</span><span class="cd-seg cd-m">--</span><span class="cd-sep">:</span><span class="cd-seg cd-s">--</span></span>
            </div>
          ` : ''}
          ${hasRecipe ? `
            <span style="position:absolute; bottom:8px; right:8px; background:var(--success); color:var(--text-on-success); font-size:9.5px; font-weight:800; padding:2px 6px; border-radius:4px; display:inline-flex; align-items:center; gap:3px; z-index:2;">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              مربوط بالمخزون
            </span>
          ` : ''}
        </div>

        <div style="padding:12px; flex:1; display:flex; flex-direction:column; justify-content:space-between;">
          <div>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:4px; flex-wrap:wrap;">
              <div style="font-size:11px; color:var(--text-muted);">${p.category}${p.brand ? ` • ${Store.escapeHtml(p.brand)}` : ''}</div>
              ${isPieceStockEnabled && stockNum !== null ? `
                <span class="prod-piece-stock-badge admin-stock-pill font-num ${stockNum <= 0 ? 'is-out' : (stockNum <= 5 ? 'is-low' : 'is-ok')}">
                  ${stockNum <= 0 ? 'نفدت الكمية' : `المخزون: ${stockNum}`}
                </span>
              ` : ''}
            </div>
            <div style="font-size:14px; font-weight:800; color:var(--text-main); line-height:1.3; margin-bottom:6px;">${p.name}</div>
            <div style="display:flex; align-items:center; gap:6px; margin-bottom:8px; flex-wrap:wrap;">
              <input type="number" class="form-input font-num" value="${effPrice}" step="0.5" style="padding:4px 8px; font-size:13px; font-weight:800; max-width:80px;" onchange="updateProductPriceFast('${p.id}', this.value)">
              <span class="font-num" style="font-size:12px; font-weight:700; color:var(--primary);">${currency}</span>
              ${effOrig > effPrice ? `<span class="font-num" style="font-size:11px; color:var(--text-muted); text-decoration:line-through;">${effOrig} ${currency}</span>` : ''}
            </div>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid var(--border); padding-top:10px; margin-top:8px; gap:8px;">
            <div style="display:flex; align-items:center; gap:5px;">
              <button class="btn btn-ghost btn-sm btn-admin-action btn-visibility-toggle ${p.visible === false ? 'btn-hidden-state' : ''}" onclick="toggleProductVisibilityFast('${p.id}', this)" title="${p.visible === false ? 'إظهار الصنف في المنيو' : 'إخفاء الصنف من المنيو'}" style="display:inline-flex; align-items:center; gap:5px; font-weight:700; font-size:12px; padding:5px 9px;">
                ${p.visible === false 
                  ? `<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--text-muted);"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/></svg><span>مخفي</span>`
                  : `<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--success);"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg><span>ظاهر</span>`
                }
              </button>
              ${isSpecificCat ? `
                <div style="display:inline-flex; align-items:center; gap:2px; background:var(--surface); border:1px solid var(--border); border-radius:6px; padding:2px;">
                  <button type="button" class="btn-prod-reorder" onclick="moveProductInCatalog('${p.id}', 'up')" ${isFirst ? 'disabled' : ''} style="width:24px; height:24px; border:none; background:none; cursor:pointer; color:var(--text-main); display:inline-flex; align-items:center; justify-content:center; border-radius:4px;" title="تقديم الصنف">
                    <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="18 15 12 9 6 15"></polyline></svg>
                  </button>
                  <button type="button" class="btn-prod-reorder" onclick="moveProductInCatalog('${p.id}', 'down')" ${isLast ? 'disabled' : ''} style="width:24px; height:24px; border:none; background:none; cursor:pointer; color:var(--text-main); display:inline-flex; align-items:center; justify-content:center; border-radius:4px;" title="تأخير الصنف">
                    <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"></polyline></svg>
                  </button>
                </div>
              ` : ''}
            </div>

            <div style="display:flex; gap:6px; align-items:center;">
              <button class="btn btn-ghost btn-sm btn-admin-action" onclick="openProductModal('${p.id}')" title="تعديل بيانات الصنف" style="display:inline-flex; align-items:center; gap:5px; font-weight:700; font-size:12px; padding:5px 10px;">
                <svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>
                <span>تعديل</span>
              </button>
              <button class="btn btn-ghost btn-sm btn-admin-action btn-admin-delete" onclick="deleteProductFast('${p.id}')" title="حذف الصنف نهائياً" style="color:var(--danger); padding:5px 8px; border-radius:6px;">
                <svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  if (isSpecificCat) {
    bindCatalogCardsDragAndDrop(adminElements.catalogContainer, currentCatalogCategoryFilter);
  }
}

window.openProductModalForCategory = function(catName) {
  openProductModal(null);
  if (adminElements.prodCategory && catName) {
    adminElements.prodCategory.value = catName;
    const catDisp = document.getElementById('prod-category-display');
    if (catDisp) catDisp.textContent = catName;
  }
};

window.updateProductPriceFast = async function(id, newPrice) {
  const num = parseFloat(newPrice);
  if (isNaN(num) || num < 0) return;
  await Store.updateProduct(id, { price: num });
};

window.toggleProductVisibilityFast = async function(id, btnElement) {
  const prods = Store.getProducts();
  const p = prods.find(item => item.id === id);
  if (!p) return;

  const newVis = p.visible === false;
  
  const card = document.querySelector(`.admin-product-card[data-id="${id}"]`);
  const btn = btnElement || (card ? card.querySelector('.btn-visibility-toggle') : null);

  if (card) {
    card.classList.toggle('hidden-item', !newVis);
  }
  if (btn) {
    btn.classList.toggle('btn-hidden-state', !newVis);
    btn.title = newVis ? 'إخفاء الصنف من المنيو' : 'إظهار الصنف في المنيو';
    btn.innerHTML = newVis 
      ? `<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--success);"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg><span>ظاهر</span>`
      : `<svg class="icon icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--text-muted);"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/></svg><span>مخفي</span>`;
  }

  await Store.updateProduct(id, { visible: newVis });
};

window.deleteProductFast = async function(id) {
  const isStoreDel = !!(window.NicheEngine && typeof NicheEngine.isStoreMode === 'function' && NicheEngine.isStoreMode());
  const p = Store.getProducts().find(item => item.id === id);
  const name = p ? p.name : (isStoreDel ? 'هذا المنتج' : 'هذا الصنف');
  const confirmed = await showCustomConfirm({
    title: isStoreDel ? "حذف منتج من المتجر" : "حذف صنف من المنيو",
    message: isStoreDel ? `هل أنت متأكد من رغبتك في حذف المنتج "<strong>${name}</strong>" نهائياً من المتجر؟` : `هل أنت متأكد من رغبتك في حذف الصنف "<strong>${name}</strong>" نهائياً من المنيو؟`,
    confirmText: isStoreDel ? "حذف المنتج" : "حذف الصنف",
    cancelText: "إلغاء",
    isDanger: true
  });
  if (confirmed) {
    await Store.deleteProduct(id);
    renderCatalog();
    showToastNotification("تم حذف الصنف بنجاح", "success");
  }
};

// ═══════════════════════════════════════════════════════════
// RECIPE & RAW MATERIALS BUILDER (PER SIZE & PER ADDON)
// Eliminates native OS select popups using luxury picker sheet
// ═══════════════════════════════════════════════════════════

function renderRecipeMatPickerHtml(materialId = '', fontSize = '12px') {
  const mats = (Store.getRawMaterials ? Store.getRawMaterials() : []) || [];
  const found = mats.find(m => m.id === materialId);
  const displayName = found ? found.name : '-- اختر المادة الخام --';
  const unit = found ? (found.unit || '') : '';

  return `
    <div class="recipe-mat-picker-wrap" style="flex:1; min-width:0; position:relative;">
      <input type="hidden" class="recipe-mat-select" value="${materialId || ''}" data-unit="${unit}">
      <button type="button" class="custom-select-trigger recipe-mat-trigger" style="padding:5px 9px; font-size:${fontSize}; width:100%;" onclick="openRecipeMaterialPicker(this)">
        <span class="trigger-label text-truncate" style="flex:1; text-align:right;">
          <span class="recipe-mat-name-display">${Store.escapeHtml(displayName)}</span>
        </span>
        <svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>
      </button>
    </div>
  `;
}

window.openRecipeMaterialPicker = function(triggerBtn) {
  const row = triggerBtn.closest('.recipe-base-row, .recipe-size-item-row, .recipe-addon-item-row');
  if (!row) return;

  const hiddenInput = row.querySelector('.recipe-mat-select');
  const nameDisplay = row.querySelector('.recipe-mat-name-display');
  const unitLabel = row.querySelector('.recipe-unit-label');
  const currentVal = hiddenInput ? hiddenInput.value : '';

  const mats = (Store.getRawMaterials ? Store.getRawMaterials() : []) || [];
  if (mats.length === 0) {
    if (typeof showToastNotification === 'function') {
      showToastNotification("يرجى إضافة مواد خام أولاً في تاب المخزون", "info");
    }
    return;
  }

  const items = mats.map(m => ({
    id: m.id,
    label: m.name,
    badge: m.unit || '',
    sublabel: `${m.stock ?? 0} ${m.unit || ''} متوفر`,
    icon: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="var(--primary)" stroke-width="2"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/></svg>`
  }));

  window.openOptionPickerSheet({
    title: 'اختيار المادة الخام للمكون',
    iconSvg: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/></svg>`,
    items: items,
    selectedValue: currentVal,
    onSelect: (chosen) => {
      if (hiddenInput) {
        hiddenInput.value = chosen.id;
        hiddenInput.setAttribute('data-unit', chosen.badge || '');
        hiddenInput.dispatchEvent(new Event('change', { bubbles: true }));
      }
      if (nameDisplay) nameDisplay.textContent = chosen.label;
      if (unitLabel) unitLabel.textContent = chosen.badge || '';
      if (typeof updateRecipeProfitCockpit === 'function') updateRecipeProfitCockpit();
    }
  });
};

function updateRecipeProfitCockpit() {
  const costEl = document.getElementById('recipe-live-cost');
  const priceEl = document.getElementById('recipe-live-price');
  const profitEl = document.getElementById('recipe-live-profit');
  const badgeEl = document.getElementById('recipe-live-margin-badge');
  const pricingRow = document.getElementById('recipe-smart-pricing-row');

  if (!costEl || !priceEl || !profitEl || !badgeEl) return;

  const mats = (Store.getRawMaterials ? Store.getRawMaterials() : []) || [];
  const matMap = new Map(mats.map(m => [String(m.id), m]));
  const currency = (Store.getSettings ? Store.getSettings().currency : 'ج.م') || 'ج.م';

  let totalCost = 0;
  document.querySelectorAll('#prod-recipe-base-list .recipe-base-row').forEach(row => {
    const matId = row.querySelector('.recipe-mat-select')?.value;
    const amt = parseFloat(row.querySelector('.recipe-amount-input')?.value) || 0;
    if (matId && amt > 0) {
      const mat = matMap.get(String(matId));
      const unitCost = parseFloat(mat?.costPerUnit) || 0;
      totalCost += (amt * unitCost);
    }
  });

  const priceVal = parseFloat(document.getElementById('prod-price')?.value) || 0;
  const netProfit = priceVal - totalCost;
  const marginPct = priceVal > 0 ? Math.round((netProfit / priceVal) * 100) : 0;

  costEl.textContent = `${totalCost.toFixed(2)} ${currency}`;
  priceEl.textContent = `${priceVal.toFixed(2)} ${currency}`;

  if (priceVal > 0 || totalCost > 0) {
    if (netProfit >= 0) {
      profitEl.textContent = `+${netProfit.toFixed(2)} ${currency}`;
      profitEl.style.color = 'var(--success)';
    } else {
      profitEl.textContent = `${netProfit.toFixed(2)} ${currency}`;
      profitEl.style.color = 'var(--danger)';
    }

    if (netProfit < 0) {
      badgeEl.style.background = 'var(--danger-subtle)';
      badgeEl.style.color = 'var(--danger)';
      badgeEl.textContent = `${marginPct}% (خسارة)`;
    } else if (marginPct < 30) {
      badgeEl.style.background = 'var(--warning-subtle)';
      badgeEl.style.color = 'var(--warning)';
      badgeEl.textContent = `${marginPct}% (منخفض)`;
    } else if (marginPct >= 50) {
      badgeEl.style.background = 'var(--success-subtle)';
      badgeEl.style.color = 'var(--success)';
      badgeEl.textContent = `${marginPct}% (ممتاز)`;
    } else {
      badgeEl.style.background = 'var(--success-subtle)';
      badgeEl.style.color = 'var(--success)';
      badgeEl.textContent = `${marginPct}% (متزن)`;
    }
  } else {
    profitEl.textContent = `0.00 ${currency}`;
    profitEl.style.color = 'var(--text-main)';
    badgeEl.style.background = 'var(--success-subtle)';
    badgeEl.style.color = 'var(--success)';
    badgeEl.textContent = `0%`;
  }

  if (pricingRow) {
    pricingRow.style.display = totalCost > 0 ? 'flex' : 'none';
  }
}

window.applySuggestedPrice = function(targetMarginPct) {
  const mats = (Store.getRawMaterials ? Store.getRawMaterials() : []) || [];
  const matMap = new Map(mats.map(m => [String(m.id), m]));

  let totalCost = 0;
  document.querySelectorAll('#prod-recipe-base-list .recipe-base-row').forEach(row => {
    const matId = row.querySelector('.recipe-mat-select')?.value;
    const amt = parseFloat(row.querySelector('.recipe-amount-input')?.value) || 0;
    if (matId && amt > 0) {
      const mat = matMap.get(String(matId));
      const unitCost = parseFloat(mat?.costPerUnit) || 0;
      totalCost += (amt * unitCost);
    }
  });

  if (totalCost <= 0) {
    if (typeof showToastNotification === 'function') {
      showToastNotification("يرجى تحديد مكونات وكميات الوجبة أولاً لاحتساب التكلفة", "info");
    }
    return;
  }
  const marginRatio = (targetMarginPct || 50) / 100;
  if (marginRatio >= 1) return;
  
  let suggested = totalCost / (1 - marginRatio);
  suggested = Math.ceil(suggested);
  if (suggested > 20 && (suggested % 5 === 1 || suggested % 5 === 4)) {
    suggested = Math.round(suggested / 5) * 5;
  }

  const priceInput = document.getElementById('prod-price');
  if (priceInput) {
    priceInput.value = suggested;
    updateRecipeProfitCockpit();
  }
};
window.updateRecipeProfitCockpit = updateRecipeProfitCockpit;

function getRawMaterialSelectOptions(selectedId = '') {
  const mats = (Store.getRawMaterials ? Store.getRawMaterials() : []) || [];
  if (mats.length === 0) {
    return `<option value="">(يرجى إضافة مواد خام أولاً في تاب المخزون)</option>`;
  }
  return `<option value="">-- اختر المادة الخام --</option>` + mats.map(m => `
    <option value="${m.id}" data-unit="${m.unit}" ${m.id === selectedId ? 'selected' : ''}>
      ${Store.escapeHtml(m.name)} (${m.unit})
    </option>
  `).join('');
}

window.addRecipeBaseRow = function(materialId = '', amount = '') {
  const list = document.getElementById('prod-recipe-base-list');
  if (!list) return;

  const mats = (Store.getRawMaterials ? Store.getRawMaterials() : []) || [];
  const found = mats.find(m => m.id === materialId);
  const initialUnit = found ? (found.unit || '') : '';

  const div = document.createElement('div');
  div.className = 'recipe-base-row';
  div.style.display = 'flex';
  div.style.gap = '8px';
  div.style.alignItems = 'center';
  div.innerHTML = `
    ${renderRecipeMatPickerHtml(materialId, '12px')}
    <div style="display:flex; align-items:center; gap:4px; width:115px; flex-shrink:0;">
      <input type="number" class="form-input font-num recipe-amount-input" placeholder="المقدار" value="${amount}" step="any" min="0" style="padding:6px 8px; font-size:12px; flex:1;">
      <span class="recipe-unit-label text-muted" style="font-size:11px; font-weight:700; min-width:26px;">${initialUnit}</span>
    </div>
    <button type="button" class="btn btn-ghost btn-sm" style="color:var(--danger); padding:4px 8px;" onclick="this.parentElement.remove(); if(typeof updateRecipeProfitCockpit==='function') updateRecipeProfitCockpit();">
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
    </button>
  `;

  const amtInput = div.querySelector('.recipe-amount-input');
  if (amtInput) {
    amtInput.addEventListener('input', () => {
      if (typeof updateRecipeProfitCockpit === 'function') updateRecipeProfitCockpit();
    });
  }

  list.appendChild(div);
  if (typeof updateRecipeProfitCockpit === 'function') updateRecipeProfitCockpit();
};

function syncRecipeSizesUI(savedSizesRecipe = null) {
  const container = document.getElementById('prod-recipe-sizes-list');
  if (!container) return;

  const sizeRows = document.querySelectorAll('#prod-sizes-list .size-row-item');
  if (sizeRows.length === 0) {
    container.innerHTML = `<div style="font-size:11px; color:var(--text-muted); font-style:italic;">لم يتم تحديد أحجام لهذا الصنف.</div>`;
    return;
  }

  // Preserve existing input values if any
  const currentValues = savedSizesRecipe || {};
  if (!savedSizesRecipe) {
    container.querySelectorAll('.recipe-size-block').forEach(block => {
      const sName = block.getAttribute('data-size-name');
      if (sName) {
        currentValues[sName] = [];
        block.querySelectorAll('.recipe-size-item-row').forEach(row => {
          const mId = row.querySelector('.recipe-mat-select')?.value;
          const amt = row.querySelector('.recipe-amount-input')?.value;
          if (mId && amt) {
            currentValues[sName].push({ materialId: mId, amount: parseFloat(amt) || 0 });
          }
        });
      }
    });
  }

  container.innerHTML = '';

  sizeRows.forEach(sr => {
    const name = (sr.querySelector('.size-name-input')?.value || '').trim();
    if (!name) return;

    const block = document.createElement('div');
    block.className = 'recipe-size-block';
    block.setAttribute('data-size-name', name);
    block.style.background = 'var(--surface)';
    block.style.border = '1px solid var(--border)';
    block.style.borderRadius = '8px';
    block.style.padding = '8px 10px';

    block.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
        <span style="font-size:11.5px; font-weight:800; color:var(--text-main);">حجم: <strong>${Store.escapeHtml(name)}</strong></span>
        <button type="button" class="btn btn-ghost btn-sm" onclick="addRecipeSizeRow(decodeURIComponent('${encodeURIComponent(name)}'))" style="font-size:11px; padding:2px 8px; border:1px solid var(--border);">إضافة مكوّن</button>
      </div>
      <div class="recipe-size-items-wrap" id="recipe-size-wrap-${encodeURIComponent(name)}" style="display:flex; flex-direction:column; gap:6px;"></div>
    `;

    container.appendChild(block);

    const itemsWrap = block.querySelector('.recipe-size-items-wrap');
    const existing = currentValues[name] || [];
    if (existing.length > 0) {
      existing.forEach(r => addRecipeSizeRow(name, r.materialId, r.amount));
    }
  });
}

window.addRecipeSizeRow = function(sizeName, materialId = '', amount = '') {
  const wrap = document.getElementById(`recipe-size-wrap-${encodeURIComponent(sizeName)}`);
  if (!wrap) return;

  const mats = (Store.getRawMaterials ? Store.getRawMaterials() : []) || [];
  const found = mats.find(m => m.id === materialId);
  const initialUnit = found ? (found.unit || '') : '';

  const div = document.createElement('div');
  div.className = 'recipe-size-item-row';
  div.style.display = 'flex';
  div.style.gap = '6px';
  div.style.alignItems = 'center';
  div.innerHTML = `
    ${renderRecipeMatPickerHtml(materialId, '11.5px')}
    <div style="display:flex; align-items:center; gap:4px; width:105px; flex-shrink:0;">
      <input type="number" class="form-input font-num recipe-amount-input" placeholder="المقدار" value="${amount}" step="any" min="0" style="padding:4px 6px; font-size:11.5px; flex:1;">
      <span class="recipe-unit-label text-muted" style="font-size:10.5px; font-weight:700; min-width:24px;">${initialUnit}</span>
    </div>
    <button type="button" class="btn btn-ghost btn-sm" style="color:var(--danger); padding:2px 6px;" onclick="this.parentElement.remove()">
      <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
    </button>
  `;

  wrap.appendChild(div);
};

function findMenuProductWithOwnRecipe(addonName) {
  const key = String(addonName || '').trim().toLowerCase();
  if (!key || typeof Store === 'undefined' || !Store.getProducts) return null;
  const allProds = Store.getProducts() || [];
  return allProds.find(p => {
    if (!p || p.id === currentEditingProductId) return false;
    const pKey = String(p.name || '').trim().toLowerCase();
    return pKey === key && p.recipe && Array.isArray(p.recipe.base) && p.recipe.base.length > 0;
  }) || null;
}

function syncRecipeAddonsUI(savedAddonsRecipe = null) {
  const container = document.getElementById('prod-recipe-addons-list');
  if (!container) return;

  const addonRows = document.querySelectorAll('#prod-addons-list .addon-row-item');
  if (addonRows.length === 0) {
    container.innerHTML = `<div style="font-size:11px; color:var(--text-muted); font-style:italic;">لم يتم تحديد إضافات لهذا الصنف.</div>`;
    return;
  }

  const currentValues = savedAddonsRecipe || {};
  if (!savedAddonsRecipe) {
    container.querySelectorAll('.recipe-addon-block').forEach(block => {
      const aName = block.getAttribute('data-addon-name');
      if (aName) {
        currentValues[aName] = [];
        block.querySelectorAll('.recipe-addon-item-row').forEach(row => {
          const mId = row.querySelector('.recipe-mat-select')?.value;
          const amt = row.querySelector('.recipe-amount-input')?.value;
          if (mId && amt) {
            currentValues[aName].push({ materialId: mId, amount: parseFloat(amt) || 0 });
          }
        });
      }
    });
  }

  container.innerHTML = '';
  const inheritedNames = [];
  let manualBlockCount = 0;

  addonRows.forEach(ar => {
    const name = (ar.querySelector('.addon-name-input')?.value || '').trim();
    if (!name) return;

    const existing = currentValues[name] || [];
    const linkedProdWithRecipe = findMenuProductWithOwnRecipe(name);
    // If this addon is already a menu product with its own recipe/ingredients saved,
    // hide it here so the restaurant doesn't have to re-enter the same ingredients again.
    if (linkedProdWithRecipe && existing.length === 0) {
      inheritedNames.push(name);
      return;
    }

    manualBlockCount++;
    const block = document.createElement('div');
    block.className = 'recipe-addon-block';
    block.setAttribute('data-addon-name', name);
    block.style.background = 'var(--surface)';
    block.style.border = '1px solid var(--border)';
    block.style.borderRadius = '8px';
    block.style.padding = '8px 10px';

    block.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
        <span style="font-size:11.5px; font-weight:800; color:var(--text-main);">إضافة: <strong>${Store.escapeHtml(name)}</strong></span>
        <button type="button" class="btn btn-ghost btn-sm" onclick="addRecipeAddonRow(decodeURIComponent('${encodeURIComponent(name)}'))" style="font-size:11px; padding:2px 8px; border:1px solid var(--border);">إضافة مكوّن</button>
      </div>
      <div class="recipe-addon-items-wrap" id="recipe-addon-wrap-${encodeURIComponent(name)}" style="display:flex; flex-direction:column; gap:6px;"></div>
    `;

    container.appendChild(block);

    if (existing.length > 0) {
      existing.forEach(r => addRecipeAddonRow(name, r.materialId, r.amount));
    }
  });

  if (inheritedNames.length > 0) {
    const note = document.createElement('div');
    note.style.cssText = 'font-size:11px; color:var(--success); background:var(--success-subtle); border:1px solid rgba(22,163,74,0.25); border-radius:8px; padding:7px 10px; font-weight:700; line-height:1.45;';
    note.textContent = `✓ ${inheritedNames.length} إضافة لها مقادير محفوظة مسبقاً عند صنفها الأصلي (${inheritedNames.join('، ')}) ولن تحتاج لإضافتها هنا.`;
    container.appendChild(note);
  } else if (manualBlockCount === 0) {
    container.innerHTML = `<div style="font-size:11px; color:var(--text-muted); font-style:italic;">لم يتم تحديد إضافات لهذا الصنف.</div>`;
  }
}

window.addRecipeAddonRow = function(addonName, materialId = '', amount = '') {
  const wrap = document.getElementById(`recipe-addon-wrap-${encodeURIComponent(addonName)}`);
  if (!wrap) return;

  const mats = (Store.getRawMaterials ? Store.getRawMaterials() : []) || [];
  const found = mats.find(m => m.id === materialId);
  const initialUnit = found ? (found.unit || '') : '';

  const div = document.createElement('div');
  div.className = 'recipe-addon-item-row';
  div.style.display = 'flex';
  div.style.gap = '6px';
  div.style.alignItems = 'center';
  div.innerHTML = `
    ${renderRecipeMatPickerHtml(materialId, '11.5px')}
    <div style="display:flex; align-items:center; gap:4px; width:105px; flex-shrink:0;">
      <input type="number" class="form-input font-num recipe-amount-input" placeholder="المقدار" value="${amount}" step="any" min="0" style="padding:4px 6px; font-size:11.5px; flex:1;">
      <span class="recipe-unit-label text-muted" style="font-size:10.5px; font-weight:700; min-width:24px;">${initialUnit}</span>
    </div>
    <button type="button" class="btn btn-ghost btn-sm" style="color:var(--danger); padding:2px 6px;" onclick="this.parentElement.remove()">
      <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
    </button>
  `;

  wrap.appendChild(div);
};

// ═══════════════════════════════════════════════════════════
// PRODUCT MODAL OPERATIONS
// ═══════════════════════════════════════════════════════════

window.openCategoryPickerSheet = function() {
  const cats = Store.getCategories ? Store.getCategories() : [];
  const currentVal = document.getElementById('prod-category')?.value || (cats.length > 0 ? cats[0] : 'عام');
  const items = (cats.length > 0 ? cats : ['عام']).map(c => ({
    id: c,
    label: c,
    icon: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="var(--primary)" stroke-width="2.2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`
  }));

  window.openOptionPickerSheet({
    title: 'اختيار قسم الصنف',
    iconSvg: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`,
    items: items,
    selectedValue: currentVal,
    onSelect: (item) => {
      const input = document.getElementById('prod-category');
      const disp = document.getElementById('prod-category-display');
      if (input) {
        input.value = item.id;
        input.dispatchEvent(new Event('change', { bubbles: true }));
      }
      if (disp) disp.textContent = item.label;
    }
  });
};

function openProductModal(productId) {
  currentEditingProductId = productId;
  const cats = Store.getCategories();
  let editingProd = null;
  if (productId) {
    editingProd = Store.getProducts().find(i => i.id === productId);
  }

  if (adminElements.prodSizesList) adminElements.prodSizesList.innerHTML = '';
  if (adminElements.prodAddonsList) adminElements.prodAddonsList.innerHTML = '';
  
  const recipeBaseList = document.getElementById('prod-recipe-base-list');
  if (recipeBaseList) recipeBaseList.innerHTML = '';

  if (productId) {
    const p = editingProd;
    if (!p) return;
    if (adminElements.productModalTitle) adminElements.productModalTitle.textContent = "تعديل الصنف";
    if (adminElements.prodId) adminElements.prodId.value = p.id;
    if (adminElements.prodName) adminElements.prodName.value = p.name || '';
    
    const catVal = p.category || (cats.length > 0 ? cats[0] : 'عام');
    if (adminElements.prodCategory) adminElements.prodCategory.value = catVal;
    const catDisp = document.getElementById('prod-category-display');
    if (catDisp) catDisp.textContent = catVal;

    if (adminElements.prodPrice) adminElements.prodPrice.value = p.price || 0;
    if (adminElements.prodOriginalPrice) adminElements.prodOriginalPrice.value = p.originalPrice || '';
    if (adminElements.prodPrepTime) adminElements.prodPrepTime.value = p.prepTime || '';
    if (adminElements.prodBadge) adminElements.prodBadge.value = p.badge || '';
    if (adminElements.prodFeatured) adminElements.prodFeatured.checked = !!p.isFeatured;
    if (adminElements.prodVisible) adminElements.prodVisible.checked = (p.visible !== false);
    if (adminElements.prodDesc) adminElements.prodDesc.value = p.desc || '';
    if (adminElements.prodImgUrl) adminElements.prodImgUrl.value = p.image || '';

    const stockInput = document.getElementById('prod-stock-qty');
    const brandInput = document.getElementById('prod-brand');
    const galleryInput = document.getElementById('prod-gallery-urls');
    const timedChk = document.getElementById('prod-timed-offer-enabled');
    const endsAtInput = document.getElementById('prod-offer-ends-at');
    const offerLblInput = document.getElementById('prod-offer-label');

    if (stockInput) stockInput.value = (p.stockQty !== undefined && p.stockQty !== null && p.stockQty !== '') ? p.stockQty : '';
    if (brandInput) brandInput.value = p.brand || '';
    if (galleryInput) galleryInput.value = Array.isArray(p.images) ? p.images.join('\n') : '';
    if (typeof window.renderProdGalleryPreview === 'function') window.renderProdGalleryPreview();

    const hasFutureOffer = Number(p.offerEndsAt || 0) > Date.now();
    if (timedChk) timedChk.checked = hasFutureOffer;
    if (endsAtInput) endsAtInput.value = hasFutureOffer ? toLocalDatetimeInputValue(Number(p.offerEndsAt)) : '';
    if (offerLblInput) offerLblInput.value = p.offerLabel || '';
    toggleSingleProductOfferUI();

    if (p.sizes && p.sizes.length > 0) {
      p.sizes.forEach(s => addSizeRow(s.name, s.price));
    }
    if (p.addons && p.addons.length > 0) {
      p.addons.forEach(a => addAddonRow(a.name, a.price));
    }
    populateAddonSourceCategories();

    // Populate Recipe
    if (p.recipe) {
      if (Array.isArray(p.recipe.base)) {
        p.recipe.base.forEach(r => addRecipeBaseRow(r.materialId, r.amount));
      }
      syncRecipeSizesUI(p.recipe.sizes || null);
      syncRecipeAddonsUI(p.recipe.addons || null);
    } else {
      syncRecipeSizesUI(null);
      syncRecipeAddonsUI(null);
    }

    if (prodImageUploader) {
      if (p.image) prodImageUploader.showPreview(p.image);
      else prodImageUploader.clearPreview();
    }
  } else {
    if (adminElements.productModalTitle) adminElements.productModalTitle.textContent = "إضافة صنف جديد";
    if (adminElements.productForm) adminElements.productForm.reset();
    if (adminElements.prodId) adminElements.prodId.value = '';
    
    const defaultCat = cats.length > 0 ? cats[0] : 'عام';
    if (adminElements.prodCategory) adminElements.prodCategory.value = defaultCat;
    const catDisp = document.getElementById('prod-category-display');
    if (catDisp) catDisp.textContent = defaultCat;

    if (adminElements.prodFeatured) adminElements.prodFeatured.checked = false;
    if (adminElements.prodVisible) adminElements.prodVisible.checked = true;
    if (prodImageUploader) prodImageUploader.clearPreview();

    const stockInput = document.getElementById('prod-stock-qty');
    const brandInput = document.getElementById('prod-brand');
    const galleryInput = document.getElementById('prod-gallery-urls');
    const timedChk = document.getElementById('prod-timed-offer-enabled');
    const endsAtInput = document.getElementById('prod-offer-ends-at');
    const offerLblInput = document.getElementById('prod-offer-label');
    if (stockInput) stockInput.value = '';
    if (brandInput) brandInput.value = '';
    if (galleryInput) galleryInput.value = '';
    if (typeof window.renderProdGalleryPreview === 'function') window.renderProdGalleryPreview();
    if (timedChk) timedChk.checked = false;
    if (endsAtInput) endsAtInput.value = '';
    if (offerLblInput) offerLblInput.value = '';
    toggleSingleProductOfferUI();

    syncRecipeSizesUI(null);
    syncRecipeAddonsUI(null);
    populateAddonSourceCategories();
  }

  const prodRecipeSection = document.getElementById('product-recipe-section');
  if (prodRecipeSection) {
    const invOff = !!(window.ModuleEnforcer && window.ModuleEnforcer.modules && window.ModuleEnforcer.modules.inventory === false);
    if (invOff) {
      prodRecipeSection.style.setProperty('display', 'none', 'important');
    } else {
      prodRecipeSection.style.removeProperty('display');
    }
  }

  if (typeof updateRecipeProfitCockpit === 'function') {
    updateRecipeProfitCockpit();
  }

  if (adminElements.productModal) adminElements.productModal.classList.add('open');
  if (adminElements.productModalBackdrop) adminElements.productModalBackdrop.classList.add('open');
  pushAdminNavState('admin_product');
}

let isProductModalDirty = false;

function closeProductModal(triggerHistoryBack = true, force = false) {
  if (isProductModalDirty && !force) {
    const confirmDiscard = window.confirm('لديك تعديلات غير محفوظة على هذا الصنف، هل أنت متأكد من الإلغاء؟');
    if (!confirmDiscard) return;
  }
  const wasOpen = !!(adminElements.productModal && adminElements.productModal.classList.contains('open'));
  isProductModalDirty = false;
  currentEditingProductId = null;
  if (adminElements.productModal) adminElements.productModal.classList.remove('open');
  if (adminElements.productModalBackdrop) adminElements.productModalBackdrop.classList.remove('open');
  if (wasOpen && triggerHistoryBack && window.history.state && window.history.state.adminNav === 'admin_product') {
    try { history.back(); } catch(e) {}
  }
}

function addSizeRow(name = '', price = '') {
  if (!adminElements.prodSizesList) return;
  const div = document.createElement('div');
  div.className = 'size-row-item prod-dynamic-row';
  const safeVal = (price === '' || price === null || price === undefined) ? '' : price;
  div.innerHTML = `
    <input type="text" class="form-input size-name-input" placeholder="حجم إضافي (مثال: دبل / تريبل)" value="${Store.escapeHtml ? Store.escapeHtml(name) : name}">
    <input type="number" class="form-input font-num size-price-input" placeholder="+فرق السعر" value="${safeVal}" step="0.5">
    <button type="button" class="btn btn-ghost btn-sm prod-row-remove-btn" onclick="this.parentElement.remove(); syncRecipeSizesUI();" title="حذف الحجم"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></button>
  `;

  div.querySelector('.size-name-input').addEventListener('input', () => syncRecipeSizesUI());
  adminElements.prodSizesList.appendChild(div);
}

function addAddonRow(name = '', price = 10) {
  if (!adminElements.prodAddonsList) return;
  const div = document.createElement('div');
  div.className = 'addon-row-item prod-dynamic-row';
  div.innerHTML = `
    <input type="text" class="form-input addon-name-input" placeholder="اسم الإضافة (مثال: جبنة زيادة)" value="${Store.escapeHtml ? Store.escapeHtml(name) : name}">
    <input type="number" class="form-input font-num addon-price-input" placeholder="السعر" value="${price}" step="0.5">
    <button type="button" class="btn btn-ghost btn-sm prod-row-remove-btn" onclick="this.parentElement.remove(); syncRecipeAddonsUI(); syncAddonCategoryPickerBadges();" title="حذف الإضافة"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></button>
  `;

  div.querySelector('.addon-name-input').addEventListener('input', () => {
    syncRecipeAddonsUI();
    syncAddonCategoryPickerBadges();
  });
  adminElements.prodAddonsList.appendChild(div);
}

function populateAddonSourceCategories() {
  const select = document.getElementById('addon-source-category-select');
  const grid = document.getElementById('addon-category-items-picker');
  const importBtn = document.getElementById('btn-addon-import-all');
  if (!select) return;

  const cats = (typeof Store !== 'undefined' && Store.getCategories) ? (Store.getCategories() || []) : [];
  const options = ['<option value="">اختر قسماً لجلب أصنافه كإضافات (مثل: الإضافات / المشروبات)</option>'];
  cats.forEach(c => {
    const safe = Store.escapeHtml ? Store.escapeHtml(c) : c;
    options.push(`<option value="${safe}">${safe}</option>`);
  });
  select.innerHTML = options.join('');
  select.value = '';
  if (grid) {
    grid.innerHTML = '';
    grid.style.display = 'none';
  }
  if (importBtn) importBtn.style.display = 'none';
}

function getCurrentAddonNamesSet() {
  const names = new Set();
  document.querySelectorAll('#prod-addons-list .addon-name-input').forEach(inp => {
    const v = (inp.value || '').trim().toLowerCase();
    if (v) names.add(v);
  });
  return names;
}

window.renderAddonCategoryPickerItems = function(categoryName) {
  const grid = document.getElementById('addon-category-items-picker');
  const importBtn = document.getElementById('btn-addon-import-all');
  if (!grid) return;

  const cat = (categoryName || '').trim();
  if (!cat) {
    grid.innerHTML = '';
    grid.style.display = 'none';
    if (importBtn) importBtn.style.display = 'none';
    syncAddonCategoryPickerBadges();
    return;
  }

  const allProds = (typeof Store !== 'undefined' && Store.getProducts) ? (Store.getProducts() || []) : [];
  const items = allProds.filter(p => p && p.category === cat && p.id !== currentEditingProductId);
  if (items.length === 0) {
    grid.innerHTML = '<div style="grid-column:1/-1; text-align:center; font-size:11.5px; color:var(--text-muted); padding:8px;">لا توجد أصناف أخرى داخل هذا القسم.</div>';
    grid.style.display = 'grid';
    if (importBtn) importBtn.style.display = 'none';
    syncAddonCategoryPickerBadges();
    return;
  }

  const currency = (Store.getSettings && Store.getSettings().currency) || 'ج.م';
  const existingNames = getCurrentAddonNamesSet();
  grid.innerHTML = items.map(p => {
    const effPrice = (Store.getEffectiveProductPrice ? Store.getEffectiveProductPrice(p) : parseFloat(p.price)) || 0;
    const isAdded = existingNames.has(String(p.name || '').trim().toLowerCase());
    const safeName = Store.escapeHtml ? Store.escapeHtml(p.name || '') : (p.name || '');
    return `
      <button type="button" class="addon-cat-chip ${isAdded ? 'added' : ''}" data-addon-prod-name="${safeName}" onclick="toggleAddonFromCategoryItem('${String(p.id).replace(/'/g, "\\'")}')">
        <span class="addon-cat-chip-name">${isAdded ? '✓ ' : '+ '}${safeName}</span>
        <span class="addon-cat-chip-price font-num">${effPrice} ${currency}</span>
      </button>
    `;
  }).join('');
  grid.style.display = 'grid';
  if (importBtn) importBtn.style.display = 'inline-flex';
  syncAddonCategoryPickerBadges();
};

window.syncAddonCategoryPickerBadges = function() {
  const existingNames = getCurrentAddonNamesSet();
  const visiblePickerNames = new Set();
  const grid = document.getElementById('addon-category-items-picker');
  const isPickerOpen = grid && grid.style.display !== 'none';

  document.querySelectorAll('#addon-category-items-picker .addon-cat-chip').forEach(btn => {
    const rawName = btn.getAttribute('data-addon-prod-name') || '';
    const key = rawName.trim().toLowerCase();
    if (isPickerOpen && key) visiblePickerNames.add(key);
    const isAdded = existingNames.has(key);
    btn.classList.toggle('added', isAdded);
    const nameEl = btn.querySelector('.addon-cat-chip-name');
    if (nameEl) nameEl.textContent = (isAdded ? '✓ ' : '+ ') + rawName;
  });

  // Hide rows underneath that are already visibly checked in the open category picker above (avoids duplicate display)
  document.querySelectorAll('#prod-addons-list .addon-row-item').forEach(row => {
    const rowKey = (row.querySelector('.addon-name-input')?.value || '').trim().toLowerCase();
    const shouldHideDup = isPickerOpen && rowKey && visiblePickerNames.has(rowKey);
    row.classList.toggle('addon-row-synced-hidden', Boolean(shouldHideDup));
  });
};

window.toggleAddonFromCategoryItem = function(productId) {
  const allProds = (typeof Store !== 'undefined' && Store.getProducts) ? (Store.getProducts() || []) : [];
  const p = allProds.find(item => item.id === productId);
  if (!p) return;

  const targetName = String(p.name || '').trim();
  const targetKey = targetName.toLowerCase();
  const rows = Array.from(document.querySelectorAll('#prod-addons-list .addon-row-item'));
  const existingRow = rows.find(row => (row.querySelector('.addon-name-input')?.value || '').trim().toLowerCase() === targetKey);

  if (existingRow) {
    existingRow.remove();
  } else {
    const effPrice = (Store.getEffectiveProductPrice ? Store.getEffectiveProductPrice(p) : parseFloat(p.price)) || 0;
    addAddonRow(targetName, effPrice);
  }
  syncRecipeAddonsUI();
  syncAddonCategoryPickerBadges();
};

window.importAllAddonsFromCategory = function() {
  const select = document.getElementById('addon-source-category-select');
  const cat = (select?.value || '').trim();
  if (!cat) return;

  const allProds = (typeof Store !== 'undefined' && Store.getProducts) ? (Store.getProducts() || []) : [];
  const items = allProds.filter(p => p && p.category === cat && p.id !== currentEditingProductId);
  const existingNames = getCurrentAddonNamesSet();
  let addedCount = 0;

  items.forEach(p => {
    const name = String(p.name || '').trim();
    const key = name.toLowerCase();
    if (!name || existingNames.has(key)) return;
    const effPrice = (Store.getEffectiveProductPrice ? Store.getEffectiveProductPrice(p) : parseFloat(p.price)) || 0;
    addAddonRow(name, effPrice);
    existingNames.add(key);
    addedCount++;
  });

  syncRecipeAddonsUI();
  syncAddonCategoryPickerBadges();
  if (typeof showToastNotification === 'function') {
    showToastNotification(addedCount > 0 ? `تمت إضافة ${addedCount} خيار من قسم "${cat}"` : 'جميع أصناف هذا القسم مضافة بالفعل', addedCount > 0 ? 'success' : 'info');
  }
};

async function saveProductForm() {
  const submitBtn = adminElements.productForm ? adminElements.productForm.querySelector('button[type="submit"]') : null;
  const originalBtnText = submitBtn ? submitBtn.innerHTML : '';

  const id = adminElements.prodId?.value || ('p_' + Date.now());
  const name = (adminElements.prodName?.value || '').trim();
  const category = adminElements.prodCategory?.value || 'عام';
  const price = parseFloat(adminElements.prodPrice?.value) || 0;
  const originalPrice = parseFloat(adminElements.prodOriginalPrice?.value) || 0;
  const prepTime = (adminElements.prodPrepTime?.value || '').trim();
  const badge = (adminElements.prodBadge?.value || '').trim();
  const isFeatured = adminElements.prodFeatured?.checked === true;
  let isVisible = true;
  if (adminElements.prodVisible) {
    isVisible = adminElements.prodVisible.checked === true;
  } else if (currentEditingProductId) {
    const existing = Store.getProducts().find(p => p.id === currentEditingProductId);
    isVisible = existing ? (existing.visible !== false) : true;
  }
  const desc = (adminElements.prodDesc?.value || '').trim();
  const image = (adminElements.prodImgUrl?.value || '').trim() || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80";

  if (!name) {
    showToastNotification("يرجى كتابة اسم الصنف أولاً", "error");
    if (adminElements.prodName) adminElements.prodName.focus();
    return;
  }

  // Auto-translate fields to English for permanent bilingual record
  const nameEn = (typeof window.tr === 'function') ? window.tr(name) : name;
  const descEn = (typeof window.tr === 'function' && desc) ? window.tr(desc) : desc;
  const categoryEn = (typeof window.tr === 'function') ? window.tr(category) : category;
  const badgeEn = (typeof window.tr === 'function' && badge) ? window.tr(badge) : badge;

  // Collect sizes with auto-translation
  const sizes = [];
  document.querySelectorAll('.size-row-item').forEach((row, idx) => {
    const sName = (row.querySelector('.size-name-input')?.value || '').trim();
    const sPrice = parseFloat(row.querySelector('.size-price-input')?.value) || 0;
    if (sName) {
      const sNameEn = (typeof window.tr === 'function') ? window.tr(sName) : sName;
      sizes.push({ id: 's_' + idx, name: sName, name_en: sNameEn, price: sPrice });
    }
  });

  // Collect addons with auto-translation
  const addons = [];
  document.querySelectorAll('.addon-row-item').forEach((row, idx) => {
    const aName = (row.querySelector('.addon-name-input')?.value || '').trim();
    const aPrice = parseFloat(row.querySelector('.addon-price-input')?.value) || 0;
    if (aName) {
      const aNameEn = (typeof window.tr === 'function') ? window.tr(aName) : aName;
      addons.push({ id: 'a_' + idx, name: aName, name_en: aNameEn, price: aPrice });
    }
  });

  const parseCleanAmt = (val) => {
    if (val === null || val === undefined) return 0;
    const str = String(val).replace(/,/g, '').trim();
    const num = parseFloat(str);
    return isNaN(num) ? 0 : num;
  };

  // Collect Recipe: Base items
  const recipeBase = [];
  document.querySelectorAll('#prod-recipe-base-list .recipe-base-row').forEach(row => {
    const matId = row.querySelector('.recipe-mat-select')?.value;
    const amt = parseCleanAmt(row.querySelector('.recipe-amount-input')?.value);
    if (matId && amt > 0) {
      recipeBase.push({ materialId: String(matId), amount: amt });
    }
  });

  // Collect Recipe: Sizes items
  const recipeSizes = {};
  document.querySelectorAll('#prod-recipe-sizes-list .recipe-size-block').forEach(block => {
    const sName = block.getAttribute('data-size-name');
    if (sName) {
      const items = [];
      block.querySelectorAll('.recipe-size-item-row').forEach(row => {
        const matId = row.querySelector('.recipe-mat-select')?.value;
        const amt = parseCleanAmt(row.querySelector('.recipe-amount-input')?.value);
        if (matId && amt > 0) {
          items.push({ materialId: String(matId), amount: amt });
        }
      });
      if (items.length > 0) {
        recipeSizes[sName] = items;
      }
    }
  });

  // Collect Recipe: Addons items
  const recipeAddons = {};
  document.querySelectorAll('#prod-recipe-addons-list .recipe-addon-block').forEach(block => {
    const aName = block.getAttribute('data-addon-name');
    if (aName) {
      const items = [];
      block.querySelectorAll('.recipe-addon-item-row').forEach(row => {
        const matId = row.querySelector('.recipe-mat-select')?.value;
        const amt = parseCleanAmt(row.querySelector('.recipe-amount-input')?.value);
        if (matId && amt > 0) {
          items.push({ materialId: String(matId), amount: amt });
        }
      });
      if (items.length > 0) {
        recipeAddons[aName] = items;
      }
    }
  });

  const isInventoryDisabled = !!(window.ModuleEnforcer && window.ModuleEnforcer.modules && window.ModuleEnforcer.modules.inventory === false);
  const existingProdForRecipe = (isInventoryDisabled && currentEditingProductId && Store.getProducts)
    ? (Store.getProducts() || []).find(p => p.id === currentEditingProductId)
    : null;

  const recipe = (isInventoryDisabled && existingProdForRecipe && existingProdForRecipe.recipe)
    ? existingProdForRecipe.recipe
    : {
        base: recipeBase,
        sizes: recipeSizes,
        addons: recipeAddons
      };

  const stockQtyRaw = document.getElementById('prod-stock-qty')?.value;
  const stockQty = (stockQtyRaw !== undefined && stockQtyRaw !== null && String(stockQtyRaw).trim() !== '')
    ? Math.max(0, parseInt(stockQtyRaw, 10) || 0)
    : null;
  const brand = (document.getElementById('prod-brand')?.value || '').trim();
  const galleryRaw = (document.getElementById('prod-gallery-urls')?.value || '').trim();
  const images = galleryRaw
    ? galleryRaw.split(/\r?\n/).map(s => s.trim()).filter(Boolean)
    : [];

  const timedEnabled = !!document.getElementById('prod-timed-offer-enabled')?.checked;
  const endsAtStr = document.getElementById('prod-offer-ends-at')?.value || '';
  const offerEndsAt = (timedEnabled && endsAtStr) ? new Date(endsAtStr).getTime() : 0;
  const offerLabel = timedEnabled ? (document.getElementById('prod-offer-label')?.value || '').trim() : '';

  if (timedEnabled) {
    if (!offerEndsAt || isNaN(offerEndsAt) || offerEndsAt <= Date.now()) {
      showToastNotification("يرجى تحديد تاريخ ووقت مستقبلي لانتهاء العرض المؤقت", "warning");
      return;
    }
    if (!originalPrice || originalPrice <= price) {
      showToastNotification("لإظهار خصم العرض المؤقت، أدخل «السعر الأصلي / قبل الخصم» أكبر من السعر الحالي", "warning");
      return;
    }
  }

  if (image && image.startsWith('data:')) {
    showToastNotification("تعذر حفظ الصنف: الصورة لم يتم رفعها للسحابة بنجاح بعد. يرجى الضغط على «إعادة المحاولة» أو اختيار رابط سحابي.", "error");
    return;
  }
  if (images && images.some(img => typeof img === 'string' && img.startsWith('data:'))) {
    showToastNotification("تعذر حفظ الصنف: معرض الصور يحتوي على نص صورة محلي Base64 غير مسموح به.", "error");
    return;
  }

  const productData = {
    id,
    name,
    name_en: nameEn,
    category,
    category_en: categoryEn,
    price,
    originalPrice,
    offerEndsAt: timedEnabled ? offerEndsAt : 0,
    offerLabel: timedEnabled ? offerLabel : '',
    stockQty,
    brand,
    images,
    prepTime,
    badge,
    badge_en: badgeEn,
    isFeatured,
    desc,
    desc_en: descEn,
    image,
    sizes,
    addons,
    recipe,
    visible: isVisible
  };

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = 'جاري الحفظ';
  }

  try {
    if (currentEditingProductId) {
      const oldProd = Store.getProducts().find(p => p.id === currentEditingProductId);
      await Store.updateProduct(currentEditingProductId, productData);
      if (navigator.serviceWorker && navigator.serviceWorker.controller) {
        if (oldProd && oldProd.image && oldProd.image !== productData.image) {
          navigator.serviceWorker.controller.postMessage({ type: 'PURGE_IMAGE_URL', url: oldProd.image });
        }
        if (productData.image) {
          navigator.serviceWorker.controller.postMessage({ type: 'PURGE_IMAGE_URL', url: productData.image });
        }
      }
      showToastNotification("تم حفظ وتحديث بيانات الصنف بنجاح!", "success");
    } else {
      await Store.addProduct(productData);
      showToastNotification("تمت إضافة الصنف الجديد بنجاح!", "success");
    }
    closeProductModal();
    renderCatalog();
  } catch (err) {
    console.error("[Admin] Product save error:", err);
    showToastNotification("حدث خطأ أثناء حفظ الصنف: " + err.message, "error");
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;
    }
  }
}

window.setupProductManagement = setupProductManagement;
window.renderCatalog = renderCatalog;
window.handleCatalogSearch = handleCatalogSearch;
window.setCatalogCategoryFilter = setCatalogCategoryFilter;
window.openProductModal = openProductModal;
window.closeProductModal = closeProductModal;
window.addSizeRow = addSizeRow;
window.addAddonRow = addAddonRow;
window.saveProductForm = saveProductForm;
window.renderCatalogCategoryActionsBar = renderCatalogCategoryActionsBar;
window.openReorderProductsModal = openReorderProductsModal;
window.closeReorderProductsModal = closeReorderProductsModal;
window.switchReorderCategory = switchReorderCategory;
window.moveProductInReorderModal = moveProductInReorderModal;
window.moveProductInCatalog = moveProductInCatalog;
window.renderReorderProductsModalList = renderReorderProductsModalList;

// ═══════════════════════════════════════════════════════════════════
// LUXURY PRODUCT REORDERING IN CATEGORY CONTROLLER
// ═══════════════════════════════════════════════════════════════════
let currentReorderCategory = null;

function openReorderProductsModal(catName) {
  const cats = Store.getCategories();
  if (cats.length === 0) {
    showToastNotification("يرجى إضافة قسم أولاً", "warning");
    return;
  }

  currentReorderCategory = catName || cats[0];
  const modal = document.getElementById('modal-reorder-products');
  const backdrop = document.getElementById('reorder-products-modal-backdrop');
  const title = document.getElementById('reorder-products-modal-title');
  const select = document.getElementById('reorder-cat-select');

  if (title) {
    title.textContent = `ترتيب أصناف قسم: ${currentReorderCategory}`;
  }

  if (select) {
    select.innerHTML = cats.map(c => `
      <option value="${Store.escapeHtml(c)}" ${c === currentReorderCategory ? 'selected' : ''}>${Store.escapeHtml(c)}</option>
    `).join('');
  }

  renderReorderProductsModalList(currentReorderCategory);

  if (modal) modal.classList.add('open', 'show');
  if (backdrop) backdrop.classList.add('open', 'show');
  pushAdminNavState('admin_reorder_products');
}

function closeReorderProductsModal(triggerHistoryBack = true) {
  const modal = document.getElementById('modal-reorder-products');
  const backdrop = document.getElementById('reorder-products-modal-backdrop');
  const wasOpen = !!(modal && (modal.classList.contains('open') || modal.classList.contains('show')));
  if (modal) modal.classList.remove('open', 'show');
  if (backdrop) backdrop.classList.remove('open', 'show');
  currentReorderCategory = null;
  renderCatalog();
  if (wasOpen && triggerHistoryBack && window.history.state && window.history.state.adminNav === 'admin_reorder_products') {
    try { history.back(); } catch(e) {}
  }
}

function switchReorderCategory(newCat) {
  currentReorderCategory = newCat;
  const title = document.getElementById('reorder-products-modal-title');
  if (title) title.textContent = `ترتيب أصناف قسم: ${newCat}`;
  renderReorderProductsModalList(newCat);
}

async function moveProductInReorderModal(productId, direction) {
  if (!currentReorderCategory) return;
  await Store.moveProductInCategory(productId, direction);
  renderReorderProductsModalList(currentReorderCategory);
  renderCatalogItemsOnly();
  if (navigator.vibrate) {
    try { navigator.vibrate(25); } catch(e) {}
  }
}

async function moveProductInCatalog(productId, direction) {
  await Store.moveProductInCategory(productId, direction);
  renderCatalogItemsOnly();
  if (typeof renderReorderProductsModalList === 'function' && currentReorderCategory) {
    renderReorderProductsModalList(currentReorderCategory);
  }
  showToastNotification("تم تحديث ترتيب الصنف بنجاح!", "success");
}

function renderReorderProductsModalList(catName) {
  const container = document.getElementById('reorder-products-modal-list');
  if (!container) return;

  const allProds = Store.getProducts();
  const catProds = allProds.filter(p => p && p.category === catName);
  const currency = Store.getSettings().currency || "ج.م";

  if (catProds.length === 0) {
    container.innerHTML = `
      <div style="text-align:center; padding:36px 16px; color:var(--text-muted); font-size:12.5px; background:var(--surface-raised); border:1px dashed var(--border); border-radius:var(--radius-sm);">
        <div style="margin-bottom:6px;"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" opacity="0.4"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg></div>
        لا توجد أصناف مضافة في قسم "<strong>${Store.escapeHtml(catName)}</strong>" حتى الآن.
      </div>
    `;
    return;
  }

  container.innerHTML = catProds.map((p, idx) => {
    const isFirst = (idx === 0);
    const isLast = (idx === catProds.length - 1);
    const imgHtml = p.image 
      ? `<img src="${p.image}" alt="" style="width:36px; height:36px; border-radius:6px; object-fit:cover; flex-shrink:0;">`
      : `<span style="width:36px; height:36px; border-radius:6px; background:var(--surface); display:flex; align-items:center; justify-content:center; flex-shrink:0; color:var(--text-muted); font-size:10px;">🍽</span>`;

    return `
      <div class="reorder-prod-row" data-prod-id="${p.id}" data-prod-idx="${idx}" draggable="true" style="display:flex; justify-content:space-between; align-items:center; background:var(--surface-raised); border:1px solid var(--border); border-radius:var(--radius-sm); padding:8px 12px; gap:8px;">
        <div style="display:flex; align-items:center; gap:8px; min-width:0;">
          <span class="prod-drag-handle" style="cursor:grab; padding:4px; display:inline-flex; align-items:center; color:var(--text-muted);" title="اضغط واسحب لتغيير الترتيب">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><circle cx="9" cy="6" r="1.5"></circle><circle cx="15" cy="6" r="1.5"></circle><circle cx="9" cy="12" r="1.5"></circle><circle cx="15" cy="12" r="1.5"></circle><circle cx="9" cy="18" r="1.5"></circle><circle cx="15" cy="18" r="1.5"></circle></svg>
          </span>
          <span class="font-num" style="font-size:11px; font-weight:800; background:var(--primary-subtle); color:var(--primary); padding:2px 7px; border-radius:8px;">#${idx + 1}</span>
          ${imgHtml}
          <div style="min-width:0;">
            <div style="font-weight:800; font-size:13px; color:var(--text-main); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${Store.escapeHtml(p.name)}</div>
            <div class="font-num" style="font-size:11px; color:var(--primary); font-weight:700;">${p.price} ${currency}</div>
          </div>
        </div>

        <div style="display:flex; align-items:center; gap:4px; flex-shrink:0;">
          <button type="button" class="btn-prod-reorder" onclick="moveProductInReorderModal('${p.id}', 'up')" ${isFirst ? 'disabled' : ''} style="width:28px; height:28px; border-radius:6px; border:1px solid var(--border); background:var(--surface); display:inline-flex; align-items:center; justify-content:center; cursor:pointer;" title="تحريك للأمام">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="18 15 12 9 6 15"></polyline></svg>
          </button>
          <button type="button" class="btn-prod-reorder" onclick="moveProductInReorderModal('${p.id}', 'down')" ${isLast ? 'disabled' : ''} style="width:28px; height:28px; border-radius:6px; border:1px solid var(--border); background:var(--surface); display:inline-flex; align-items:center; justify-content:center; cursor:pointer;" title="تحريك للخلف">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
        </div>
      </div>
    `;
  }).join('');

  bindProductRowsDragAndDrop(container, catName);
}

function bindProductRowsDragAndDrop(container, catName) {
  if (!container) return;
  const rows = container.querySelectorAll('.reorder-prod-row');
  let fromIdx = null;
  let activeRow = null;

  rows.forEach(row => {
    // Desktop drag
    row.addEventListener('dragstart', (e) => {
      fromIdx = parseInt(row.dataset.prodIdx, 10);
      activeRow = row;
      row.classList.add('dragging');
      if (e.dataTransfer) {
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', String(fromIdx));
      }
    });

    row.addEventListener('dragover', (e) => {
      e.preventDefault();
      if (row !== activeRow) row.classList.add('drag-over');
    });

    row.addEventListener('dragleave', () => {
      row.classList.remove('drag-over');
    });

    row.addEventListener('drop', async (e) => {
      e.preventDefault();
      row.classList.remove('drag-over');
      const toIdx = parseInt(row.dataset.prodIdx, 10);
      if (fromIdx !== null && !isNaN(fromIdx) && !isNaN(toIdx) && fromIdx !== toIdx) {
        const catProds = Store.getProducts().filter(p => p && p.category === catName);
        const orderedIds = catProds.map(p => p.id);
        const [movedId] = orderedIds.splice(fromIdx, 1);
        orderedIds.splice(toIdx, 0, movedId);
        await Store.reorderProductsInCategory(catName, orderedIds);
        renderReorderProductsModalList(catName);
        renderCatalogItemsOnly();
        showToastNotification("تم تحديث ترتيب الأصناف بنجاح!", "success");
      }
      fromIdx = null;
      activeRow = null;
    });

    row.addEventListener('dragend', () => {
      row.classList.remove('dragging');
      container.querySelectorAll('.drag-over').forEach(r => r.classList.remove('drag-over'));
      fromIdx = null;
      activeRow = null;
    });

    // Touch drag on mobile handle
    const handle = row.querySelector('.prod-drag-handle');
    if (handle) {
      handle.addEventListener('touchstart', (e) => {
        fromIdx = parseInt(row.dataset.prodIdx, 10);
        activeRow = row;
        row.classList.add('dragging');
        if (navigator.vibrate) {
          try { navigator.vibrate(25); } catch(ex) {}
        }
      }, { passive: true });

      handle.addEventListener('touchmove', (e) => {
        const touch = e.touches[0];
        const el = document.elementFromPoint(touch.clientX, touch.clientY);
        const target = el ? el.closest('.reorder-prod-row') : null;
        container.querySelectorAll('.drag-over').forEach(r => r.classList.remove('drag-over'));
        if (target && target !== activeRow) {
          target.classList.add('drag-over');
        }
      }, { passive: true });

      handle.addEventListener('touchend', async (e) => {
        const touch = e.changedTouches[0];
        const el = document.elementFromPoint(touch.clientX, touch.clientY);
        const target = el ? el.closest('.reorder-prod-row') : null;
        row.classList.remove('dragging');
        container.querySelectorAll('.drag-over').forEach(r => r.classList.remove('drag-over'));

        if (target && target !== row) {
          const toIdx = parseInt(target.dataset.prodIdx, 10);
          if (fromIdx !== null && !isNaN(fromIdx) && !isNaN(toIdx) && fromIdx !== toIdx) {
            const catProds = Store.getProducts().filter(p => p && p.category === catName);
            const orderedIds = catProds.map(p => p.id);
            const [movedId] = orderedIds.splice(fromIdx, 1);
            orderedIds.splice(toIdx, 0, movedId);
            await Store.reorderProductsInCategory(catName, orderedIds);
            renderReorderProductsModalList(catName);
            renderCatalogItemsOnly();
            if (navigator.vibrate) {
              try { navigator.vibrate(35); } catch(ex) {}
            }
            showToastNotification("تم تحديث ترتيب الأصناف بنجاح!", "success");
          }
        }
        fromIdx = null;
        activeRow = null;
      }, { passive: true });
    }
  });
}

function bindCatalogCardsDragAndDrop(container, catName) {
  if (!container) return;
  const cards = container.querySelectorAll('.admin-product-card');
  let fromIdx = null;
  let activeCard = null;

  cards.forEach(card => {
    card.addEventListener('dragstart', (e) => {
      fromIdx = parseInt(card.dataset.prodIdx, 10);
      activeCard = card;
      card.classList.add('dragging');
      if (e.dataTransfer) {
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', String(fromIdx));
      }
    });

    card.addEventListener('dragover', (e) => {
      e.preventDefault();
      if (card !== activeCard) card.classList.add('drag-over');
    });

    card.addEventListener('dragleave', () => {
      card.classList.remove('drag-over');
    });

    card.addEventListener('drop', async (e) => {
      e.preventDefault();
      card.classList.remove('drag-over');
      const toIdx = parseInt(card.dataset.prodIdx, 10);
      if (fromIdx !== null && !isNaN(fromIdx) && !isNaN(toIdx) && fromIdx !== toIdx) {
        const catProds = Store.getProducts().filter(p => p && p.category === catName);
        const orderedIds = catProds.map(p => p.id);
        const [movedId] = orderedIds.splice(fromIdx, 1);
        orderedIds.splice(toIdx, 0, movedId);
        await Store.reorderProductsInCategory(catName, orderedIds);
        renderCatalogItemsOnly();
        showToastNotification("تم تحديث ترتيب الأصناف بنجاح!", "success");
      }
      fromIdx = null;
      activeCard = null;
    });

    card.addEventListener('dragend', () => {
      card.classList.remove('dragging');
      container.querySelectorAll('.drag-over').forEach(c => c.classList.remove('drag-over'));
      fromIdx = null;
      activeCard = null;
    });
  });
}

window.addEventListener('beforeunload', (e) => {
  if (isProductModalDirty) {
    e.preventDefault();
    e.returnValue = '';
  }
});

// ═══════════════════════════════════════════════════════════════════
// TIMED OFFER HELPERS, BULK PRICE ADJUSTMENT, UNDO & BULK CSV IMPORT
// ═══════════════════════════════════════════════════════════════════
function toLocalDatetimeInputValue(ms) {
  const d = new Date(ms);
  if (isNaN(d.getTime())) return '';
  const pad = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

window.toggleSingleProductOfferUI = function() {
  const chk = document.getElementById('prod-timed-offer-enabled');
  const fields = document.getElementById('prod-timed-offer-fields');
  if (!chk || !fields) return;
  fields.style.display = chk.checked ? 'block' : 'none';
  if (chk.checked) {
    const endsInput = document.getElementById('prod-offer-ends-at');
    if (endsInput && !endsInput.value) {
      endsInput.value = toLocalDatetimeInputValue(Date.now() + 24 * 3600 * 1000);
    }
  }
};

window.setSingleProductOfferPresetHours = function(hours) {
  const chk = document.getElementById('prod-timed-offer-enabled');
  if (chk && !chk.checked) {
    chk.checked = true;
    toggleSingleProductOfferUI();
  }
  const endsInput = document.getElementById('prod-offer-ends-at');
  if (endsInput) {
    endsInput.value = toLocalDatetimeInputValue(Date.now() + (Number(hours) || 24) * 3600 * 1000);
  }
};

// ── Bulk Price State ──
let _bulkScope = 'all';
let _bulkMode = 'permanent';
let _bulkSelectedCats = new Set();
let _bulkSelectedProductIds = new Set();
let _bulkLastPlan = null;

window.syncBulkUndoButtonVisibility = function() {
  const btn = document.getElementById('btn-undo-bulk-price');
  if (!btn || !Store.getBulkPriceUndoSnapshot) return;
  const snap = Store.getBulkPriceUndoSnapshot();
  btn.style.display = (snap && Array.isArray(snap.items) && snap.items.length > 0) ? 'inline-flex' : 'none';
};

window.openBulkPriceModal = function() {
  const prods = Store.getProducts() || [];
  if (prods.length === 0) {
    showToastNotification("أضف أصنافاً أولاً قبل استخدام التعديل الجماعي للأسعار", "warning");
    return;
  }
  _bulkScope = 'all';
  _bulkMode = 'permanent';
  _bulkSelectedCats = new Set();
  _bulkSelectedProductIds = new Set();

  const endsInput = document.getElementById('bulk-offer-ends-at');
  if (endsInput) endsInput.value = toLocalDatetimeInputValue(Date.now() + 24 * 3600 * 1000);
  const labelInput = document.getElementById('bulk-offer-label');
  if (labelInput) labelInput.value = '';
  const amtInput = document.getElementById('bulk-amount');
  if (amtInput && !amtInput.value) amtInput.value = '10';

  renderBulkCategoriesPicker();
  renderBulkProductsPicker();
  setBulkScope('all');
  setBulkDurationMode('permanent');

  document.getElementById('bulk-price-modal')?.classList.add('open', 'show');
  document.getElementById('bulk-price-modal-backdrop')?.classList.add('open', 'show');
  refreshBulkPricePreview();
};

window.closeBulkPriceModal = function() {
  document.getElementById('bulk-price-modal')?.classList.remove('open', 'show');
  document.getElementById('bulk-price-modal-backdrop')?.classList.remove('open', 'show');
};

function renderBulkCategoriesPicker() {
  const wrap = document.getElementById('bulk-categories-picker');
  if (!wrap) return;
  const cats = Store.getCategories() || [];
  wrap.innerHTML = cats.map(c => {
    const active = _bulkSelectedCats.has(c);
    return `<button type="button" class="btn btn-sm" onclick="toggleBulkCategory('${Store.escapeHtml(c).replace(/'/g, "\\'")}', this)" style="border:1.5px solid ${active ? 'var(--primary)' : 'var(--border)'}; background:${active ? 'var(--primary-subtle)' : 'transparent'}; color:var(--text-main); font-size:11.5px; font-weight:700;">${Store.escapeHtml(c)}</button>`;
  }).join('');
}

function renderBulkProductsPicker() {
  const wrap = document.getElementById('bulk-products-picker');
  if (!wrap) return;
  const prods = Store.getProducts() || [];
  const currency = Store.getSettings().currency || 'ج.م';
  wrap.innerHTML = prods.map(p => {
    const checked = _bulkSelectedProductIds.has(p.id);
    const eff = window.NicheEngine ? NicheEngine.getEffectiveProductPrice(p) : p.price;
    return `
      <label style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:5px 6px; border-bottom:1px solid var(--border); cursor:pointer; font-size:11.5px;">
        <span style="display:flex; align-items:center; gap:6px;">
          <input type="checkbox" ${checked ? 'checked' : ''} onchange="toggleBulkProduct('${p.id}', this.checked)" style="accent-color:var(--primary);">
          <strong>${Store.escapeHtml(p.name)}</strong>
          <span style="color:var(--text-muted);">(${Store.escapeHtml(p.category || '')})</span>
        </span>
        <span class="font-num" style="color:var(--primary); font-weight:800;">${eff} ${currency}</span>
      </label>
    `;
  }).join('');
}

window.toggleBulkCategory = function(catName, btnEl) {
  if (_bulkSelectedCats.has(catName)) {
    _bulkSelectedCats.delete(catName);
  } else {
    _bulkSelectedCats.add(catName);
  }
  renderBulkCategoriesPicker();
  refreshBulkPricePreview();
};

window.toggleBulkProduct = function(prodId, isChecked) {
  if (isChecked) _bulkSelectedProductIds.add(prodId);
  else _bulkSelectedProductIds.delete(prodId);
  const cnt = document.getElementById('bulk-selected-count');
  if (cnt) cnt.textContent = String(_bulkSelectedProductIds.size);
  refreshBulkPricePreview();
};

window.setBulkScope = function(scope) {
  _bulkScope = scope || 'all';
  document.querySelectorAll('.bulk-scope-btn').forEach(btn => {
    const isAct = btn.getAttribute('data-scope') === _bulkScope;
    btn.classList.toggle('active', isAct);
  });
  const catWrap = document.getElementById('bulk-categories-picker');
  const prodWrap = document.getElementById('bulk-products-picker');
  if (catWrap) catWrap.style.display = (_bulkScope === 'categories') ? 'flex' : 'none';
  if (prodWrap) prodWrap.style.display = (_bulkScope === 'selected') ? 'block' : 'none';
  refreshBulkPricePreview();
};

window.setBulkDurationMode = function(mode) {
  _bulkMode = (mode === 'timed') ? 'timed' : 'permanent';
  const dirEl = document.getElementById('bulk-direction');
  if (_bulkMode === 'timed' && dirEl && dirEl.value === 'increase') {
    dirEl.value = 'decrease';
    showToastNotification("العروض المؤقتة للخصومات فقط — تم تحويل العملية لخصم (-)", "info");
  }
  document.querySelectorAll('.bulk-mode-btn').forEach(btn => {
    const isAct = btn.getAttribute('data-mode') === _bulkMode;
    btn.classList.toggle('active', isAct);
  });
  const timedWrap = document.getElementById('bulk-timed-fields');
  if (timedWrap) timedWrap.style.display = (_bulkMode === 'timed') ? 'block' : 'none';
  refreshBulkPricePreview();
};

window.onBulkPriceOptionChange = function() {
  const dirEl = document.getElementById('bulk-direction');
  if (_bulkMode === 'timed' && dirEl && dirEl.value === 'increase') {
    setBulkDurationMode('permanent');
    return;
  }
  refreshBulkPricePreview();
};

window.setBulkOfferPresetHours = function(hours) {
  setBulkDurationMode('timed');
  const endsInput = document.getElementById('bulk-offer-ends-at');
  if (endsInput) endsInput.value = toLocalDatetimeInputValue(Date.now() + (Number(hours) || 24) * 3600 * 1000);
  refreshBulkPricePreview();
};

window.refreshBulkPricePreview = function() {
  if (!window.NicheEngine || !Store.getProducts) return;
  const direction = document.getElementById('bulk-direction')?.value || 'decrease';
  const valueType = document.getElementById('bulk-value-type')?.value || 'percent';
  const amount = parseFloat(document.getElementById('bulk-amount')?.value || '0') || 0;
  const includeVariants = !!document.getElementById('bulk-include-variants')?.checked;
  const rounding = document.getElementById('bulk-rounding')?.value || 'round1';
  const endsStr = document.getElementById('bulk-offer-ends-at')?.value || '';
  const offerEndsAt = (_bulkMode === 'timed' && endsStr) ? new Date(endsStr).getTime() : 0;
  const offerLabel = document.getElementById('bulk-offer-label')?.value || '';

  const plan = NicheEngine.buildBulkPricePlan(Store.getProducts(), {
    scope: _bulkScope,
    categoryNames: Array.from(_bulkSelectedCats),
    productIds: Array.from(_bulkSelectedProductIds),
    direction,
    valueType,
    amount,
    rounding,
    includeVariants,
    mode: _bulkMode,
    offerEndsAt,
    offerLabel
  });
  _bulkLastPlan = plan;

  const summary = document.getElementById('bulk-preview-summary');
  const listEl = document.getElementById('bulk-preview-list');
  const currency = Store.getSettings().currency || 'ج.م';

  if (summary) summary.textContent = `${plan.changes.length} منتج متأثر`;
  if (!listEl) return;

  if (plan.changes.length === 0) {
    listEl.innerHTML = `<div style="color:var(--text-muted); text-align:center; padding:12px;">اختر منتجات أو قسماً للمعاينة</div>`;
    return;
  }

  listEl.innerHTML = plan.changes.slice(0, 40).map(ch => `
    <div style="display:flex; justify-content:space-between; align-items:center; padding:4px 6px; border-radius:6px; background:var(--surface);">
      <span style="font-weight:700; color:var(--text-main);">${Store.escapeHtml(ch.name)}${ch.changedVariants ? ` <small style="color:var(--text-muted);">(${ch.changedVariants} أحجام)</small>` : ''}</span>
      <span class="font-num" style="display:inline-flex; gap:6px; align-items:center;">
        <span style="text-decoration:line-through; color:var(--text-muted);">${ch.oldPrice}</span>
        <span style="color:var(--primary); font-weight:900;">← ${ch.newPrice} ${currency}</span>
      </span>
    </div>
  `).join('') + (plan.changes.length > 40 ? `<div style="text-align:center; color:var(--text-muted);">+ ${plan.changes.length - 40} صنف آخر</div>` : '');
};

window.executeBulkPriceAdjustment = async function() {
  refreshBulkPricePreview();
  if (!_bulkLastPlan || _bulkLastPlan.changes.length === 0) {
    showToastNotification("لا توجد منتجات مختارة لتعديل أسعارها", "warning");
    return;
  }
  const amount = parseFloat(document.getElementById('bulk-amount')?.value || '0');
  if (!amount || amount <= 0) {
    showToastNotification("أدخل نسبة أو مبلغاً أكبر من صفر", "warning");
    return;
  }
  if (_bulkMode === 'timed') {
    const endsStr = document.getElementById('bulk-offer-ends-at')?.value || '';
    const offerEndsAt = endsStr ? new Date(endsStr).getTime() : 0;
    if (!offerEndsAt || isNaN(offerEndsAt) || offerEndsAt <= Date.now()) {
      showToastNotification("اختر وقت انتهاء مستقبلي للعرض المؤقت", "warning");
      return;
    }
  }

  try {
    await Store.saveProducts(_bulkLastPlan.updatedProducts);
    if (Store.saveBulkPriceUndoSnapshot) {
      Store.saveBulkPriceUndoSnapshot(_bulkLastPlan.snapshot);
    }
    syncBulkUndoButtonVisibility();
    closeBulkPriceModal();
    renderCatalog();
    showToastNotification(`تم تحديث أسعار ${_bulkLastPlan.changes.length} منتج بنجاح! يمكنك التراجع بضغطة واحدة.`, "success");
  } catch (e) {
    console.error("[Admin] Bulk price save error:", e);
    showToastNotification("تعذر حفظ تعديل الأسعار: " + e.message, "error");
  }
};

window.renderProdGalleryPreview = function() {
  const txt = document.getElementById('prod-gallery-urls');
  const wrap = document.getElementById('prod-gallery-preview');
  if (!txt || !wrap) return;
  const urls = txt.value.split(/\r?\n/).map(s => s.trim()).filter(u => /^https?:\/\//i.test(u));
  if (urls.length === 0) {
    wrap.style.display = 'none';
    wrap.innerHTML = '';
    return;
  }
  wrap.style.display = 'flex';
  wrap.innerHTML = urls.slice(0, 8).map((u, idx) => `
    <div class="admin-gallery-thumb" title="${Store.escapeHtml(u)}">
      <img src="${Store.escapeHtml(u)}" alt="" onerror="this.style.opacity='0.25'">
      <span class="admin-gallery-num font-num">${idx + 1}</span>
    </div>
  `).join('');
};

window.undoLastBulkPriceAdjustment = async function() {
  if (!window.NicheEngine || !Store.getBulkPriceUndoSnapshot) return;
  const snap = Store.getBulkPriceUndoSnapshot();
  if (!snap || !Array.isArray(snap.items) || snap.items.length === 0) {
    showToastNotification("لا يوجد تعديل جماعي سابق للتراجع عنه", "info");
    return;
  }
  const ok = await showCustomConfirm({
    title: "التراجع عن آخر تعديل جماعي",
    message: `هل تريد استرجاع الأسعار السابقة لـ <strong>${snap.items.length}</strong> منتج قبل آخر تعديل جماعي؟`,
    confirmText: "استرجاع الأسعار",
    cancelText: "إلغاء",
    isDanger: false
  });
  if (!ok) return;
  try {
    const restored = NicheEngine.applyUndoSnapshot(Store.getProducts(), snap);
    await Store.saveProducts(restored);
    Store.saveBulkPriceUndoSnapshot(null);
    syncBulkUndoButtonVisibility();
    renderCatalog();
    showToastNotification("تم استرجاع الأسعار السابقة بنجاح!", "success");
  } catch (e) {
    showToastNotification("خطأ أثناء التراجع عن الأسعار: " + e.message, "error");
  }
};

// ── Bulk CSV Import Engine ──
let _pendingCSVRows = [];

window.openBulkImportModal = function() {
  _pendingCSVRows = [];
  const fileEl = document.getElementById('bulk-csv-file-input');
  if (fileEl) fileEl.value = '';
  const prevEl = document.getElementById('bulk-import-preview');
  if (prevEl) prevEl.innerHTML = 'لم يتم اختيار ملف بعد.';
  const btn = document.getElementById('btn-confirm-bulk-import');
  if (btn) btn.disabled = true;
  document.getElementById('bulk-import-modal')?.classList.add('open', 'show');
  document.getElementById('bulk-import-modal-backdrop')?.classList.add('open', 'show');
};

window.closeBulkImportModal = function() {
  document.getElementById('bulk-import-modal')?.classList.remove('open', 'show');
  document.getElementById('bulk-import-modal-backdrop')?.classList.remove('open', 'show');
};

window.downloadSampleCSVTemplate = function() {
  const bom = '\uFEFF';
  const rows = [
    'name,category,price,originalPrice,stockQty,brand,desc,image',
    '"فوزول ستار 20000 - عنب نعناع","أجهزة ديسبوزابل",650,750,25,"Vozol","20000 سحبة شاشة سمارت","https://placehold.co/600x450/png?text=Vozol"',
    '"جوسي تيك ليكويد 60 مل","نكهات وإي-ليكويد",420,,15,"JusyTech","نكهة توت أزرق مثلج 3 مج نيكوتين","https://placehold.co/600x450/png?text=Liquid"'
  ];
  const blob = new Blob([bom + rows.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'harpy-products-template.csv';
  a.click();
  URL.revokeObjectURL(a.href);
};

function parseCSVLine(line) {
  const res = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (c === ',' && !inQuotes) {
      res.push(cur.trim());
      cur = '';
    } else {
      cur += c;
    }
  }
  res.push(cur.trim());
  return res;
}

window.handleBulkCSVFile = function(event) {
  const file = event && event.target && event.target.files ? event.target.files[0] : null;
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const raw = String(reader.result || '').replace(/^\uFEFF/, '');
    const lines = raw.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    if (lines.length < 2) {
      showToastNotification("الملف فارغ أو لا يحتوي على صفوف بيانات", "warning");
      return;
    }
    const headers = parseCSVLine(lines[0]).map(h => h.toLowerCase());
    const idxName = headers.indexOf('name');
    const idxCat = headers.indexOf('category');
    const idxPrice = headers.indexOf('price');
    const idxOrig = headers.indexOf('originalprice');
    const idxStock = headers.indexOf('stockqty');
    const idxBrand = headers.indexOf('brand');
    const idxDesc = headers.indexOf('desc');
    const idxImg = headers.indexOf('image');

    if (idxName === -1 || idxPrice === -1) {
      showToastNotification("الملف يجب أن يحتوي على عمودي name و price على الأقل", "error");
      return;
    }

    _pendingCSVRows = [];
    for (let i = 1; i < lines.length; i++) {
      const cols = parseCSVLine(lines[i]);
      const name = (cols[idxName] || '').trim();
      const price = parseFloat(cols[idxPrice] || '0');
      if (!name || isNaN(price) || price <= 0) continue;
      const stockRaw = idxStock >= 0 ? (cols[idxStock] || '').trim() : '';
      _pendingCSVRows.push({
        name,
        category: idxCat >= 0 && cols[idxCat] ? cols[idxCat].trim() : 'عام',
        price,
        originalPrice: idxOrig >= 0 ? (parseFloat(cols[idxOrig]) || 0) : 0,
        stockQty: stockRaw !== '' ? Math.max(0, parseInt(stockRaw, 10) || 0) : null,
        brand: idxBrand >= 0 ? (cols[idxBrand] || '').trim() : '',
        desc: idxDesc >= 0 ? (cols[idxDesc] || '').trim() : '',
        image: idxImg >= 0 && cols[idxImg] ? cols[idxImg].trim() : 'https://placehold.co/600x450/1e293b/ffffff?text=Product'
      });
    }

    const prevEl = document.getElementById('bulk-import-preview');
    const btn = document.getElementById('btn-confirm-bulk-import');
    if (prevEl) {
      if (_pendingCSVRows.length > 0) {
        const previewRowsHtml = _pendingCSVRows.slice(0, 6).map(r => `
          <tr>
            <td>${Store.escapeHtml(r.name)}</td>
            <td>${Store.escapeHtml(r.category)}</td>
            <td class="font-num">${r.price}</td>
            <td class="font-num">${r.stockQty !== null ? r.stockQty : '∞'}</td>
          </tr>
        `).join('');
        prevEl.innerHTML = `
          <div class="bulk-import-status-ok">تمت قراءة <strong class="font-num">${_pendingCSVRows.length}</strong> منتج بنجاح وجاهز للاستيراد/التحديث</div>
          <div class="bulk-import-table-wrap">
            <table class="bulk-import-table">
              <thead><tr><th>المنتج</th><th>القسم</th><th>السعر</th><th>المخزون</th></tr></thead>
              <tbody>${previewRowsHtml}</tbody>
            </table>
            ${_pendingCSVRows.length > 6 ? `<div class="bulk-import-more">+ ${_pendingCSVRows.length - 6} منتج إضافي سيتم استيرادها</div>` : ''}
          </div>
        `;
      } else {
        prevEl.innerHTML = `<div style="color:var(--danger); font-weight:800; padding:8px;">لم يتم العثور على صفوف صالحة في الملف.</div>`;
      }
    }
    if (btn) btn.disabled = (_pendingCSVRows.length === 0);
  };
  reader.readAsText(file, 'UTF-8');
};

window.executeBulkCSVImport = async function() {
  if (!_pendingCSVRows || _pendingCSVRows.length === 0) return;
  const existing = (Store.getProducts() || []).slice();
  const cats = (Store.getCategories() || []).slice();
  const catSet = new Set(cats);
  const byName = new Map(existing.map((p, idx) => [String(p.name || '').trim().toLowerCase(), idx]));

  let added = 0;
  let updated = 0;
  _pendingCSVRows.forEach(row => {
    if (row.category && !catSet.has(row.category)) {
      catSet.add(row.category);
      cats.push(row.category);
    }
    const key = row.name.toLowerCase();
    if (byName.has(key)) {
      const idx = byName.get(key);
      existing[idx] = Object.assign({}, existing[idx], {
        category: row.category || existing[idx].category,
        price: row.price,
        originalPrice: row.originalPrice,
        stockQty: row.stockQty,
        brand: row.brand || existing[idx].brand || '',
        desc: row.desc || existing[idx].desc || '',
        image: row.image || existing[idx].image
      });
      updated++;
    } else {
      existing.push({
        id: 'prod-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
        name: row.name,
        category: row.category,
        price: row.price,
        originalPrice: row.originalPrice,
        stockQty: row.stockQty,
        brand: row.brand,
        desc: row.desc,
        image: row.image,
        sizes: [],
        addons: [],
        visible: true
      });
      added++;
    }
  });

  try {
    await Store.saveCategories(cats);
    await Store.saveProducts(existing);
    closeBulkImportModal();
    renderCatalog();
    showToastNotification(`تم الاستيراد بنجاح: ${added} منتج جديد، ${updated} تم تحديثه!`, "success");
  } catch (e) {
    showToastNotification("خطأ أثناء استيراد الملف: " + e.message, "error");
  }
};
