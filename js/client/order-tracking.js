// ═══════════════════════════════════════════════════════════
// HarpyOrder — Order Tracking, Direct Submission & Live Stepper
// ═══════════════════════════════════════════════════════════

var uploadedReceiptUrl = window.uploadedReceiptUrl || null;
var roundCurrency = (val) => {
  const n = Number(val || 0);
  return Math.sign(n) * (Math.round(Math.abs(n) * 100 + 1e-6) / 100);
};

// ── Direct In-App Ordering & Live Tracker Engine ────────────

async function handleDirectOrderSubmit(openWhatsApp = false) {
  if (checkOrderingPaused()) return;
  if (Store.isSubscriptionSuspended()) {
    showToastNotification("عفواً، الخدمة متوقفة مؤقتاً لهذا المطعم.", "error");
    const backdrop = document.getElementById('subscription-suspended-backdrop');
    const overlay = document.getElementById('subscription-suspended-overlay');
    if (backdrop) backdrop.classList.add('active');
    if (overlay) overlay.classList.add('active');
    return;
  }

  const cartCheck = Store.getCart();
  if (cartCheck.length === 0) {
    showToastNotification("السلة فارغة، تصفح المنيو واختر منتجاتك المفضلة", "warning");
    return;
  }

  // Synchronize live timed-offer expirations before computing checkout total
  if (Store.syncCartWithLivePricing) {
    const syncRes = Store.syncCartWithLivePricing();
    if (syncRes && syncRes.changed) {
      if (typeof updateLedgerUI === 'function') updateLedgerUI();
      if (typeof renderProducts === 'function') renderProducts(true);
      showToastNotification("انتهت صلاحية عرض مؤقت لبعض المنتجات وتم تحديث الأسعار بالسلة، يرجى المراجعة قبل التأكيد", "warning");
      return;
    }
  }
  const cart = Store.getCart();

  const profileFallback = (typeof window.getCustomerProfile === 'function') ? window.getCustomerProfile() : null;
  const normDigits = (v) => (typeof window.normalizeCustomerDigits === 'function'
    ? window.normalizeCustomerDigits(v)
    : String(v || '').replace(/[٠-٩]/g, d => '0123456789'['٠١٢٣٤٥٦٧٨٩'.indexOf(d)]).replace(/[۰-۹]/g, d => '0123456789'['۰۱۲۳۴۵۶۷۸۹'.indexOf(d)]));

  const fType = window.currentFulfillmentType || 'delivery';
  const tableNum = (document.getElementById('cust-table-number')?.value || '').trim();
  const nameEl = elements.custName || document.getElementById('cust-name');
  const phoneEl = elements.custPhone || document.getElementById('cust-phone');
  const addrEl = elements.custAddress || document.getElementById('cust-address');
  const name = (nameEl?.value || profileFallback?.name || '').trim();
  const phone = normDigits(phoneEl?.value || profileFallback?.phone || '').trim();
  const address = (addrEl?.value || profileFallback?.address || '').trim();
  const notes = (elements.custNotes?.value || '').trim();
  if (nameEl && !nameEl.value && name) nameEl.value = name;
  if (phoneEl && !phoneEl.value && phone) phoneEl.value = phone;
  if (addrEl && !addrEl.value && address) addrEl.value = address;

  // 1. Validate Table Number for Dine-In
  if (fType === 'dinein' && !tableNum) {
    if (typeof window.toggleCustomerProfileEdit === 'function') window.toggleCustomerProfileEdit(true);
    showToastNotification("يرجى إدخال رقم الطاولة في الصالة للمتابعة", "warning");
    const tInput = document.getElementById('cust-table-number');
    if (tInput) {
      tInput.focus();
      tInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    return;
  }

  // 2. Validate Name
  if (!name || name.length < 2) {
    if (typeof window.toggleCustomerProfileEdit === 'function') window.toggleCustomerProfileEdit(true);
    showToastNotification("يرجى كتابة الاسم لتسهيل التواصل ومتابعة الطلب", "warning");
    if (nameEl) {
      nameEl.focus();
      nameEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    return;
  }

  // 3. Validate Phone
  if (!phone) {
    if (typeof window.toggleCustomerProfileEdit === 'function') window.toggleCustomerProfileEdit(true);
    showToastNotification("يرجى كتابة رقم الهاتف للتواصل بخصوص الطلب", "warning");
    if (phoneEl) {
      phoneEl.focus();
      phoneEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    return;
  }

  const phoneDigits = phone.replace(/[\s\-\+]/g, '');
  const egyptianMobile = /^(01[0-9]{9})$/.test(phoneDigits);
  const internationalMobile = /^(20[0-9]{10}|[0-9]{10,15})$/.test(phoneDigits);
  if (!egyptianMobile && !internationalMobile) {
    if (typeof window.toggleCustomerProfileEdit === 'function') window.toggleCustomerProfileEdit(true);
    showToastNotification("يرجى التأكد من صحة رقم الهاتف للتواصل", "warning");
    if (phoneEl) {
      phoneEl.focus();
      phoneEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    return;
  }

  // 4. Validate Detailed Address for Delivery
  if (fType === 'delivery' && (!address || address.length < 5)) {
    if (typeof window.toggleCustomerProfileEdit === 'function') window.toggleCustomerProfileEdit(true);
    showToastNotification("يرجى كتابة عنوان التوصيل بالتفصيل لضمان سرعة الوصول", "warning");
    if (addrEl) {
      addrEl.focus();
      addrEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    return;
  }

  // Automatically remember customer profile for instant future orders
  if (typeof window.saveCustomerProfile === 'function') {
    window.saveCustomerProfile(name, phone, address);
  }

  const settings = Store.getSettings();
  const currency = (typeof window.t === 'function' ? window.t('currency', settings.currency || "ج.م") : (settings.currency || "ج.م"));
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  if (settings.minOrder > 0 && subtotal < settings.minOrder) {
    if (typeof window.goToCheckoutStep === 'function') window.goToCheckoutStep(1);
    showToastNotification(`الحد الأدنى للطلب هو ${settings.minOrder} ${currency}`, "error");
    return;
  }

  let spendTierDiscountAmount = 0;
  if (settings.enableSpendTierDiscount && settings.spendTierMinAmount > 0 && subtotal >= settings.spendTierMinAmount) {
    const tierValue = settings.spendTierDiscountValue || 15;
    spendTierDiscountAmount = roundCurrency(settings.spendTierDiscountType !== 'fixed' ? (subtotal * (tierValue / 100)) : tierValue);
  }

  const appliedCoupon = Store.getAppliedCoupon();
  let couponDiscountAmount = 0;
  if (appliedCoupon && subtotal > 0) {
    couponDiscountAmount = roundCurrency(appliedCoupon.type === 'percent' ? (subtotal * (appliedCoupon.value / 100)) : appliedCoupon.value);
  }

  const subtotalAfterBase = Math.max(0, subtotal - spendTierDiscountAmount - couponDiscountAmount);
  const isWallet = selectedPaymentMethod === 'wallet';

  // ── Mandatory Receipt Validation for Digital Wallet Payments ──
  if (isWallet) {
    if (!window.uploadedReceiptUrl && elements.receiptInput?.files?.length > 0) {
      const file = elements.receiptInput.files[0];
      if (file) {
        showToastNotification("جاري رفع وتأمين صورة الإيصال", "info");
        try {
          const uploadedUrl = await Store.uploadImage(file);
          if (uploadedUrl) {
            window.uploadedReceiptUrl = uploadedUrl;
            uploadedReceiptUrl = uploadedUrl;
          }
        } catch (e) {
          console.warn("[Checkout] Receipt upload fallback:", e);
          window.uploadedReceiptUrl = null;
          uploadedReceiptUrl = null;
          if (typeof showToastNotification === 'function') {
            showToastNotification("تعذر رفع صورة الإيصال إلى السحابة، يرجى إعادة المحاولة والتأكد من الاتصال", "error");
          }
        }
      }
    }

    const currentReceipt = window.uploadedReceiptUrl || uploadedReceiptUrl;
    if (!currentReceipt) {
      showToastNotification("يرجى إرفاق إيصال التحويل لتأكيد الطلب", "warning");
      const dropzone = document.querySelector('.receipt-luxury-dropzone') || elements.dropzonePrompt;
      if (dropzone) {
        dropzone.classList.add('dropzone-highlight-required');
        dropzone.scrollIntoView({ behavior: 'smooth', block: 'center' });
        const existingAlert = document.getElementById('receipt-required-alert');
        if (existingAlert) existingAlert.remove();
        const errBanner = document.createElement('div');
        errBanner.id = 'receipt-required-alert';
        errBanner.style.cssText = 'color:#ef4444; font-size:12px; font-weight:800; display:flex; align-items:center; justify-content:center; gap:5px; margin-top:8px; animation:shakeDropzone 0.4s ease;';
        errBanner.innerHTML = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg><span>مطلوب إرفاق صورة إيصال التحويل</span>`;
        dropzone.appendChild(errBanner);
        setTimeout(() => {
          dropzone.classList.remove('dropzone-highlight-required');
          if (errBanner && errBanner.parentNode) errBanner.remove();
        }, 3500);
      }
      return;
    }
  }

  let walletDiscountAmount = 0;
  if (isWallet && settings.enableWalletDiscount !== false && subtotalAfterBase > 0) {
    const isPercent = settings.walletDiscountType !== 'fixed';
    const val = settings.walletDiscountValue !== undefined ? settings.walletDiscountValue : 10;
    walletDiscountAmount = roundCurrency(isPercent ? (subtotalAfterBase * (val / 100)) : val);
  }

  const totalDiscounts = roundCurrency(spendTierDiscountAmount + couponDiscountAmount + walletDiscountAmount);

  // Fulfillment-aware delivery fee & zone calculation
  let deliveryFee = 0;
  let deliveryZone = 'توصيل دليفري';
  let formattedAddress = address;

  if (fType === 'delivery') {
    const deliveryInfo = detectDeliveryZone(address, settings);
    deliveryFee = roundCurrency(deliveryInfo.fee);
    deliveryZone = deliveryInfo.zoneName;
  } else if (fType === 'dinein') {
    deliveryFee = 0;
    deliveryZone = `داخل المطعم (طاولة ${tableNum})`;
    formattedAddress = `صالة - طاولة رقم ${tableNum}`;
  } else {
    deliveryFee = 0;
    deliveryZone = 'استلام من الفرع (تيك أواي)';
    formattedAddress = 'استلام من الفرع';
  }

  const finalTotal = roundCurrency(Math.max(0, subtotal - totalDiscounts) + deliveryFee);
  const randAlpha = Math.random().toString(36).substring(2, 6).toUpperCase();
  const timeSuffix = Date.now().toString().slice(-4);
  const orderId = `#ORD-${timeSuffix}${randAlpha}`;

  const orderData = {
    orderId,
    fulfillmentType: fType,
    orderType: (fType === 'dinein' ? 'dine_in' : fType),
    tableNumber: fType === 'dinein' ? tableNum : null,
    items: cart.map(item => {
      const clean = { ...item };
      // Strictly prevent Base64 images from entering the order database
      if (clean.image) {
        if (typeof clean.image === 'string' && (clean.image.startsWith('https://') || clean.image.startsWith('http://'))) {
          // retain clean lightweight URL
        } else {
          delete clean.image;
        }
      }
      return clean;
    }),
    customer: (() => {
      const custObj = { name, phone, address: formattedAddress, notes };
      try {
        const prof = (typeof window.getCustomerProfile === 'function') ? window.getCustomerProfile() : null;
        if (prof && typeof prof.avatar === 'string' && prof.avatar.length <= 32000 && /^data:image\/(webp|jpeg|png);base64,/.test(prof.avatar)) {
          custObj.avatar = prof.avatar;
        }
      } catch (e) {}
      return custObj;
    })(),
    subtotal,
    discount: totalDiscounts,
    discounts: {
      spendTier: spendTierDiscountAmount,
      promo: couponDiscountAmount,
      promoCode: appliedCoupon ? appliedCoupon.code : null,
      wallet: walletDiscountAmount
    },
    deliveryFee: deliveryFee,
    deliveryZone: deliveryZone,
    finalTotal,
    paymentMethod: selectedPaymentMethod,
    receiptUrl: (window.uploadedReceiptUrl && typeof window.uploadedReceiptUrl === 'string' && window.uploadedReceiptUrl.startsWith('http')) 
      ? window.uploadedReceiptUrl 
      : ((uploadedReceiptUrl && typeof uploadedReceiptUrl === 'string' && uploadedReceiptUrl.startsWith('http')) ? uploadedReceiptUrl : null),
    status: 'pending',
    createdAt: new Date().toISOString(),
    timestamp: Date.now()
  };

  // 0. Live Menu Product Availability, Piece Stock & Stale Cart Check
  const liveMenu = (typeof Store !== 'undefined' && typeof Store.getMenu === 'function') ? Store.getMenu() : [];
  if (liveMenu && liveMenu.length > 0) {
    const unavailableItems = [];
    const insufficientStock = [];
    cart.forEach(item => {
      const prod = liveMenu.find(p => p.id === (item.productId || item.id));
      if (prod && (prod.soldOut === true || prod.available === false)) {
        unavailableItems.push(item.name || 'صنف غير متاح');
      } else if (prod && Store.getAvailableStockQty) {
        const avail = Store.getAvailableStockQty(prod);
        if (avail !== null) {
          if (avail <= 0) unavailableItems.push(item.name || 'نفدت الكمية');
          else if ((item.qty || 1) > avail) insufficientStock.push(`${item.name} (متوفر ${avail})`);
        }
      }
    });
    if (unavailableItems.length > 0 || insufficientStock.length > 0) {
      const msg = unavailableItems.length > 0
        ? `عذراً، الأصناف التالية لم تعد متوفرة حالياً: ${unavailableItems.join('، ')}. يرجى تعديل السلة.`
        : `الكمية المطلوبة أكبر من المتاح بالمخزون: ${insufficientStock.join('، ')}`;
      if (typeof showToastNotification === 'function') {
        showToastNotification(msg, 'warning');
      } else {
        alert(msg);
      }
      return;
    }
  }

  // 1. Show transient loading state on submit buttons
  const submitBtns = document.querySelectorAll('#btn-confirm-order, #btn-confirm-order-whatsapp, .btn-confirm-checkout, #btn-confirm-order-direct');
  submitBtns.forEach(b => {
    b.dataset.origText = b.innerHTML;
    b.disabled = true;
    b.innerHTML = 'جارٍ تأكيد وإرسال الطلب';
  });

  // 2. Await verified cloud push
  let isDelivered = false;
  try {
    isDelivered = await Store.pushOrderToCloud(orderData);
  } catch (pushErr) {
    console.warn("[Checkout] Cloud delivery error:", pushErr);
  }

  // Restore button states
  submitBtns.forEach(b => {
    if (b.dataset.origText) b.innerHTML = b.dataset.origText;
    b.disabled = false;
  });

  // 3. Save order to Store (active order + persistent history)
  Store.saveLastOrder(orderData);
  if (typeof Store.addOrderToHistory === 'function') {
    Store.addOrderToHistory(orderData);
  }
  if (typeof window.saveCustomerProfile === 'function') {
    window.saveCustomerProfile(name, phone, address, notes);
  }

  if (isDelivered) {
    if (Store.deductPieceStockForOrder) {
      Store.deductPieceStockForOrder(cart).catch(() => {});
    }
    SoundFX.playCash();
    const isStoreMode = !!(window.NicheEngine && NicheEngine.isStoreMode(settings));
    showToastNotification(isStoreMode ? "تم استلام طلبك بنجاح! جاري التجهيز" : "تم استلام طلبك بنجاح! بدأ التجهيز", "success");
    Store.clearCart();
    closeCartDrawer();
    goToCheckoutStep(1);
    updateLedgerUI();
    renderProducts();
  } else {
    // Offline Queue
    Store.addToOutbox(orderData);
    showToastNotification("تم حفظ طلبك بنجاح وسيتأكد تلقائياً فور عودة الاتصال بالإنترنت", "warning");
    closeCartDrawer();
  }

  // 4. Open WhatsApp if requested
  if (openWhatsApp) {
    const itemsText = cart.map(item => {
      let line = `• ${item.qty}x ${item.name}`;
      if (item.selectedSize) line += ` [${item.selectedSize.name}]`;
      if (item.selectedAddons && item.selectedAddons.length > 0) {
        line += ` (+ ${item.selectedAddons.map(a => a.name).join(', ')})`;
      }
      if (item.notes) line += ` (ملاحظة: ${item.notes})`;
      line += ` = ${(item.price * item.qty).toFixed(2)} ${currency}`;
      return line;
    }).join('\n');

    const paymentText = isWallet 
      ? `تحويل محفظة إلكترونية (${settings.walletName || 'كاش'})`
      : `دفع نقدي عند الاستلام (COD)`;

    const isStoreWa = !!(window.NicheEngine && typeof window.NicheEngine.isStoreMode === 'function' && window.NicheEngine.isStoreMode());
    let fulfillmentLabel = isStoreWa ? 'شحن وتوصيل للعنوان' : 'توصيل دليفري';
    if (fType === 'takeaway') fulfillmentLabel = isStoreWa ? 'استلام من المتجر' : 'استلام من الفرع (تيك أواي)';
    else if (fType === 'dinein') fulfillmentLabel = `طلب صالة (داخل المطعم)`;

    let message = `*طلب جديد من موقع ${settings.storeName}*\n`;
    message += `━━━━━━━━━━━━━━━━━━━\n`;
    message += `*رقم الطلب:* ${orderId}\n`;
    message += `*نوع الطلب:* ${fulfillmentLabel}\n`;
    message += `*العميل:* ${name}\n`;
    message += `*الهاتف:* ${phone}\n`;
    if (fType === 'delivery') {
      message += `*عنوان التوصيل:* ${address}\n`;
    } else if (fType === 'dinein') {
      message += `*رقم الطاولة:* ${tableNum}\n`;
    }
    if (notes) message += `*ملاحظات:* ${notes}\n`;
    message += `━━━━━━━━━━━━━━━━━━━\n`;
    message += `*تفاصيل الأصناف:*\n${itemsText}\n`;
    message += `━━━━━━━━━━━━━━━━━━━\n`;
    if (deliveryFee > 0) {
      message += `*خدمة التوصيل:* ${deliveryFee.toFixed(2)} ${currency}\n`;
    }
    message += `*المبلغ الإجمالي المطلوب:* ${finalTotal.toFixed(2)} ${currency}\n`;
    message += `*طريقة الدفع:* ${paymentText}\n`;
    const activeReceipt = window.uploadedReceiptUrl || uploadedReceiptUrl;
    if (isWallet && activeReceipt) {
      if (activeReceipt.startsWith('http')) {
        message += `*رابط إيصال التحويل:* ${activeReceipt}\n`;
      } else {
        message += `*إيصال التحويل:* تم إرفاق صورة الإيصال ومحفوظة بلوحة إدارة ${isStoreWa ? 'المتجر' : 'المطعم'} (طلب رقم ${orderId})\n`;
      }
    }

    const cleanWhatsApp = (settings.whatsappNumber || '').replace(/\D/g, '');
    if (cleanWhatsApp) {
      const encodedUrl = `https://wa.me/${cleanWhatsApp}?text=${encodeURIComponent(message)}`;
      window.open(encodedUrl, '_blank');
    }
  }

  // 5. Trigger professional pulsing glow on bottom bar "طلباتي" tab
  if (typeof window.triggerOrdersTabPulse === 'function') {
    window.triggerOrdersTabPulse();
  }

  // 6. Update #view-orders and start background tracking
  if (typeof window.renderOrdersView === 'function') {
    window.renderOrdersView();
  }
  initBackgroundOrderTracking();
}

// ── Multi-Order Real-Time Background Tracking & Audio Alerts Engine ──
const activeOrderWatchers = new Map(); // orderId -> { unsub, getStatus }
let backgroundOrderWatcherUnsub = () => {
  activeOrderWatchers.forEach(w => { if (w && typeof w.unsub === 'function') w.unsub(); });
  activeOrderWatchers.clear();
};

function getActiveCustomerOrders() {
  const list = [];
  const seen = new Set();
  const lastOrder = (typeof Store !== 'undefined' && Store.getLastOrder) ? Store.getLastOrder() : null;
  if (lastOrder && lastOrder.orderId && !lastOrder.archived) {
    list.push(lastOrder);
    seen.add(lastOrder.orderId);
  }
  const history = (typeof Store !== 'undefined' && Store.getOrderHistory) ? Store.getOrderHistory() : [];
  if (Array.isArray(history)) {
    history.forEach(o => {
      if (o && o.orderId && !seen.has(o.orderId)) {
        const st = o.status || 'pending';
        if (st === 'pending' || st === 'preparing' || st === 'out_for_delivery') {
          list.push(o);
          seen.add(o.orderId);
        }
      }
    });
  }
  return list;
}

function initBackgroundOrderTracking() {
  const slug = (typeof Store !== 'undefined' && Store.getRestaurantSlug) ? Store.getRestaurantSlug() : null;
  if (!slug) {
    activeOrderWatchers.forEach(w => { if (w && typeof w.unsub === 'function') w.unsub(); });
    activeOrderWatchers.clear();
    return;
  }

  const activeOrders = getActiveCustomerOrders();
  const activeIds = new Set(activeOrders.map(o => o.orderId));

  // 1. Clean up watchers for orders that are no longer active or have been deleted
  for (const [orderId, watcher] of activeOrderWatchers.entries()) {
    if (!activeIds.has(orderId)) {
      if (watcher && typeof watcher.unsub === 'function') watcher.unsub();
      activeOrderWatchers.delete(orderId);
    }
  }

  // 2. Establish resilient parallel watchers for every active customer order
  activeOrders.forEach(order => {
    if (activeOrderWatchers.has(order.orderId)) return; // Already watching

    const orderId = order.orderId;
    let lastKnownStatus = order.status || 'pending';

    const unsub = Store.subscribeToOrder(slug, orderId, (updatedOrder) => {
      if (!updatedOrder) return;

      // Handle remote deletion from cloud
      if (updatedOrder.deleted || updatedOrder.status === 'deleted') {
        const curLast = Store.getLastOrder();
        if (curLast && (curLast.orderId === orderId || curLast.id === orderId)) {
          Store.saveLastOrder(null);
        }
        if (typeof Store.removeOrderFromHistory === 'function') {
          Store.removeOrderFromHistory(orderId);
        }
        if (activeOrderWatchers.has(orderId)) {
          const w = activeOrderWatchers.get(orderId);
          if (w && typeof w.unsub === 'function') w.unsub();
          activeOrderWatchers.delete(orderId);
        }
        if (typeof window.renderOrdersView === 'function') window.renderOrdersView();
        if (elements.trackerModal && elements.trackerModal.classList.contains('open')) {
          if (typeof closeOrderTracker === 'function') closeOrderTracker();
        }
        return;
      }

      const statusRank = { pending: 1, preparing: 2, out_for_delivery: 3, delivered: 4, cancelled: 5 };
      const curStored = Store.getLastOrder();
      const isCurLastOrder = curStored && (curStored.orderId === orderId || curStored.id === orderId);

      if (isCurLastOrder && (statusRank[curStored.status] || 1) > (statusRank[updatedOrder.status] || 1)) {
        updatedOrder.status = curStored.status;
      }

      const newStatus = updatedOrder.status || 'pending';
      const prevStatus = lastKnownStatus;
      lastKnownStatus = newStatus;

      // Keep order history persistently in sync
      if (typeof Store.addOrderToHistory === 'function') {
        Store.addOrderToHistory(updatedOrder);
      }

      // If this order is the active/last order, update lastOrder state, steppers & modal
      if (isCurLastOrder) {
        const merged = { ...curStored, ...updatedOrder };
        Store.saveLastOrder(merged);
        renderLastOrderRecall();

        if (typeof window.updateOrdersStepperUI === 'function') {
          window.updateOrdersStepperUI(newStatus, merged);
        }

        if (elements.trackerModal && elements.trackerModal.classList.contains('open')) {
          const settings = Store.getSettings();
          const currency = (typeof window.t === 'function' ? window.t('currency', settings.currency || "ج.م") : (settings.currency || "ج.م"));
          renderTrackerOrderData(merged, currency);
          updateTrackerStepper(newStatus);
        }
      }

      // Instantly update live tracking board & history badges in #view-orders
      if (typeof window.renderOrdersView === 'function') {
        window.renderOrdersView();
      }

      // Audio chime and toast notification on status transition
      if (prevStatus && prevStatus !== newStatus) {
        const isDineIn = updatedOrder.fulfillmentType === 'dinein' || updatedOrder.orderType === 'dine_in' || String(updatedOrder.customer?.address || '').includes('صالة');
        const isTakeaway = updatedOrder.fulfillmentType === 'takeaway' || String(updatedOrder.customer?.address || '').includes('استلام');
        
        const isStoreTrack = !!(window.NicheEngine && typeof window.NicheEngine.isStoreMode === 'function' && window.NicheEngine.isStoreMode());
        let alertText = (activeOrders.length > 1 ? `طلب ${orderId}: ` : "");
        if (isStoreTrack) {
          if (newStatus === 'pending') alertText += "تم استلام طلبك ومراجعته في المتجر";
          else if (newStatus === 'preparing') alertText += "جاري فحص وتغليف طلبك للشحن الآن";
          else if (newStatus === 'out_for_delivery') alertText += isTakeaway ? "طلبك جاهز للاستلام من المتجر الآن" : "المندوب استلم طلبك وهو في الطريق إليك الآن";
          else if (newStatus === 'delivered') alertText += "تم تسليم طلبك بنجاح! شكراً لتسوقك معنا";
          else if (newStatus === 'cancelled') alertText += "تم إلغاء الطلب من قِبل إدارة المتجر";
        } else {
          if (newStatus === 'pending') alertText += "تم استلام طلبك ومراجعته في المطعم";
          else if (newStatus === 'preparing') alertText += isDineIn ? "بدأ طهاة المطعم في تحضير وجباتك الآن" : (isTakeaway ? "جاري تحضير وتغليف طلبك للاستلام من الفرع" : "بدأ طهاة المطعم في تحضير وجباتك الآن");
          else if (newStatus === 'out_for_delivery') alertText += isDineIn ? "وجبتك جاهزة ويتم تقديمها لطاولتك الآن" : (isTakeaway ? "طلبك جاهز للاستلام على كاونتر الفرع" : "طلبك مع الكابتن وفي الطريق إليك الآن");
          else if (newStatus === 'delivered') alertText += isDineIn ? "بالهناء والشفاء! نتمنى لك تجربة طعام مميزة" : (isTakeaway ? "تم استلام الطلب بالفرع بنجاح، بالهناء والشفاء" : "تم تسليم الطلب بنجاح، بالهناء والشفاء");
          else if (newStatus === 'cancelled') alertText += "تم إلغاء الطلب من قِبل إدارة المطعم";
        }

        if (newStatus === 'delivered') SoundFX.playCash();
        else SoundFX.playChime();

        if (typeof window.triggerOrdersTabPulse === 'function') {
          const viewOrders = document.getElementById('view-orders');
          if (!viewOrders || viewOrders.style.display === 'none') {
            window.triggerOrdersTabPulse();
          }
        }

        showToastNotification(alertText, newStatus === 'delivered' ? 'success' : 'info');
        notifyCustomerOrderStatus(newStatus);
      }

      // Terminal state watcher cleanup with gentle grace period
      if (newStatus === 'delivered' || newStatus === 'cancelled') {
        setTimeout(() => {
          if (activeOrderWatchers.has(orderId)) {
            const w = activeOrderWatchers.get(orderId);
            if (w && typeof w.unsub === 'function') w.unsub();
            activeOrderWatchers.delete(orderId);
          }
        }, 8000);
      }
    });

    activeOrderWatchers.set(orderId, {
      unsub,
      getStatus: () => lastKnownStatus
    });
  });
}

function openLiveOrderTracker(orderOrId, initialData = null) {
  let orderId = '';
  let currentOrder = null;

  if (typeof orderOrId === 'object' && orderOrId !== null) {
    currentOrder = orderOrId;
    orderId = orderOrId.orderId || orderOrId.id || 'ORD-NEW';
  } else {
    orderId = orderOrId;
    currentOrder = initialData || Store.getLastOrder();
  }

  const settings = Store.getSettings();
  const currency = (typeof window.t === 'function' ? window.t('currency', settings.currency || "ج.م") : (settings.currency || "ج.م"));

  if (elements.trackOrderId) elements.trackOrderId.textContent = orderId;
  if (elements.trackOrderEta) elements.trackOrderEta.textContent = settings.deliveryTime || "30-45 دقيقة";

  if (elements.btnTrackerWhatsapp) {
    const cleanWa = (settings.whatsappNumber || '').replace(/\D/g, '');
    elements.btnTrackerWhatsapp.href = `https://wa.me/${cleanWa}?text=${encodeURIComponent(`مرحباً، أستفسر عن طلبي رقم ${orderId}`)}`;
  }

  if (currentOrder) {
    renderTrackerOrderData(currentOrder, currency);
    updateTrackerStepper(currentOrder.status || 'pending');
  }

  if (elements.trackerModal) elements.trackerModal.classList.add('open');
  if (elements.trackerModalBackdrop) elements.trackerModalBackdrop.classList.add('open');

  pushNavState('tracker', { orderId });
  initBackgroundOrderTracking();
}

function renderTrackerOrderData(order, currency) {
  if (elements.trackOrderTotal) {
    elements.trackOrderTotal.textContent = `${(parseFloat(order.finalTotal) || 0).toFixed(2)} ${currency}`;
  }

  if (elements.trackerItemsList && order.items) {
    elements.trackerItemsList.innerHTML = order.items.map(it => `
      <div style="display:flex; justify-content:space-between; font-size:11.5px; padding:2px 0;">
        <span><b style="color:var(--primary);">${it.qty}x</b> ${typeof window.tr === 'function' ? window.tr(it.name) : it.name} ${it.selectedSize ? `[${typeof window.tr === 'function' ? window.tr(it.selectedSize.name) : it.selectedSize.name}]` : ''}</span>
        <span class="font-num" style="font-weight:700;">${((it.price || 0) * it.qty).toFixed(2)} ${currency}</span>
      </div>
    `).join('');
  }
}

function notifyCustomerOrderStatus(status) {
  if (!('Notification' in window)) return;
  if (Notification.permission === 'default') {
    Notification.requestPermission();
    return;
  }
  if (Notification.permission === 'granted') {
    const isStorePush = !!(window.NicheEngine && typeof window.NicheEngine.isStoreMode === 'function' && window.NicheEngine.isStoreMode());
    const statusMessages = isStorePush ? {
      pending: { title: 'تم استلام طلبك بنجاح', body: 'طلبك وصل المتجر وهو قيد المراجعة والتأكيد الآن.' },
      preparing: { title: 'جاري تجهيز وتغليف طلبك الآن', body: 'فريق المتجر يقوم بتجهيز وتغليف منتجاتك للشحن.' },
      out_for_delivery: { title: 'تم شحن الطلب وهو في الطريق إليك', body: 'مندوب الشحن استلم الطلب وهو في طريقه إليك الآن.' },
      delivered: { title: 'تم تسليم طلبك بنجاح', body: 'شكراً لتسوقك من متجرنا ونتمنى لك تجربة ممتازة.' }
    } : {
      pending: { title: 'تم استلام طلبك بنجاح', body: 'طلبك وصل المطعم وهو قيد المراجعة والتأكيد الآن.' },
      preparing: { title: 'المطبخ يجهز طلبك الآن', body: 'بدأ طهاة المطعم في تجهيز وطهي وجباتك الطازجة.' },
      out_for_delivery: { title: 'الطلب في الطريق إليك', body: 'الكابتن استلم الطلب وهو في طريقه إليك الآن.' },
      delivered: { title: 'تم تسليم الطلب بالهناء والشفاء', body: 'شكراً لطلبك من مطعمنا ونرجو لك وجبة شهية.' }
    };
    const info = statusMessages[status];
    if (info) {
      try {
        const _iconUrl = (typeof Store !== 'undefined' && Store.getSettings) ? (Store.getSettings().logo || './assets/portfolio/logo.png') : './assets/portfolio/logo.png';
        new Notification(info.title, { body: info.body, icon: _iconUrl });
      } catch (e) {}
    }
  }
}

function updateTrackerStepper(status = 'pending') {
  const nodePending = document.getElementById('step-node-pending');
  const nodePrep = document.getElementById('step-node-preparing');
  const nodeDelivery = document.getElementById('step-node-out_for_delivery');
  const nodeDelivered = document.getElementById('step-node-delivered');

  const line1 = document.getElementById('step-line-1');
  const line2 = document.getElementById('step-line-2');
  const line3 = document.getElementById('step-line-3');

  // Reset classes
  [nodePending, nodePrep, nodeDelivery, nodeDelivered].forEach(n => {
    if (n) { n.classList.remove('active', 'completed'); }
  });
  [line1, line2, line3].forEach(l => {
    if (l) { l.classList.remove('active'); }
  });

  if (status === 'pending') {
    if (nodePending) nodePending.classList.add('active');
  } else if (status === 'preparing') {
    if (nodePending) { nodePending.classList.add('completed'); }
    if (line1) line1.classList.add('active');
    if (nodePrep) nodePrep.classList.add('active');
  } else if (status === 'out_for_delivery') {
    if (nodePending) nodePending.classList.add('completed');
    if (nodePrep) nodePrep.classList.add('completed');
    if (line1) line1.classList.add('active');
    if (line2) line2.classList.add('active');
    if (nodeDelivery) nodeDelivery.classList.add('active');
  } else if (status === 'delivered') {
    if (nodePending) nodePending.classList.add('completed');
    if (nodePrep) nodePrep.classList.add('completed');
    if (nodeDelivery) nodeDelivery.classList.add('completed');
    if (nodeDelivered) nodeDelivered.classList.add('completed', 'active');
    if (line1) line1.classList.add('active');
    if (line2) line2.classList.add('active');
    if (line3) line3.classList.add('active');
  }
}

function closeLiveOrderTracker(triggerHistoryBack = true) {
  if (elements.trackerModal) elements.trackerModal.classList.remove('open');
  if (elements.trackerModalBackdrop) elements.trackerModalBackdrop.classList.remove('open');
  if (triggerHistoryBack && window.history.state && window.history.state.harpyNav === 'tracker') {
    try { history.back(); } catch(e) {}
  }

  const lastOrder = Store.getLastOrder();
  // If order is delivered or cancelled, dismissing/closing modal archives the tracking badge so header is clean!
  if (lastOrder && (lastOrder.status === 'delivered' || lastOrder.status === 'cancelled')) {
    lastOrder.archived = true;
    Store.saveLastOrder(lastOrder);
    if (activeOrderWatchers.has(lastOrder.orderId)) {
      const w = activeOrderWatchers.get(lastOrder.orderId);
      if (w && typeof w.unsub === 'function') w.unsub();
      activeOrderWatchers.delete(lastOrder.orderId);
    }
    renderLastOrderRecall();
  }
}


window.handleDirectOrderSubmit = handleDirectOrderSubmit;
window.initBackgroundOrderTracking = initBackgroundOrderTracking;
window.openLiveOrderTracker = openLiveOrderTracker;
window.renderTrackerOrderData = renderTrackerOrderData;
window.notifyCustomerOrderStatus = notifyCustomerOrderStatus;
window.updateTrackerStepper = updateTrackerStepper;
window.closeLiveOrderTracker = closeLiveOrderTracker;
