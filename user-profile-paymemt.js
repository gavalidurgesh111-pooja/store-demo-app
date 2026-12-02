console.log("USER_PROFILE_PAYMENT_MODULE_LOADED");

var againSendOtpCount = 0;
var isOtpTimerRunning = false;
var hasSentOtpOnce = false;
var isProfileEditUnlocked = false;
var isUserPhoneLocked = false;

var forgotOtpTimerInterval = null;
var isForgotTimerRunning = false;
var forgotRealResendCount = 0;
var forgotTargetPhone = "";
var forgotPendingNewPassword = "";
var forgotOtpVerifiedFlag = false;

var popupHistoryDepth = 0;
var isClosingFromPopstate = false;
var isCleaningHistoryManually = false;

var activeOrderItem = null;
var draftPhoto = "";
var tempManagerPhoto = "";
var otpCountdownInterval = null;

function safeStore() {
  if (typeof storeData !== "undefined" && storeData && typeof storeData === "object") {
    return storeData;
  }
  return {
    userProfile: {},
    activeUsers: [],
    orders: [],
    mediaPermissionGranted: false,
    addressConfig: {},
    deliveryConfig: {},
    authServices: {}
  };
}

function safeWorkingStore() {
  if (typeof getWorkingStoreData === "function") {
    return getWorkingStoreData() || safeStore();
  }
  return safeStore();
}

function safeSaveData() {
  if (typeof saveData === "function") {
    saveData();
  } else {
    try {
      localStorage.setItem("storeOwnerModularV3", JSON.stringify(safeStore()));
    } catch (e) {}
  }
}

function attachLockToNumberBox() {
  const phoneEl = document.getElementById("userPhone");
  if (!phoneEl) return;

  let holder = phoneEl.parentElement;
  if (!holder) return;

  if (!holder.classList.contains("phone-input-lock-wrap")) {
    const wrap = document.createElement("div");
    wrap.className = "phone-input-lock-wrap";
    wrap.style.cssText = "position:relative;display:flex;align-items:center;flex:1;";
    phoneEl.parentNode.insertBefore(wrap, phoneEl);
    wrap.appendChild(phoneEl);
    holder = wrap;
  }

  phoneEl.style.width = "100%";
  phoneEl.style.paddingRight = "36px";
  phoneEl.style.boxSizing = "border-box";

  let lockBtn = document.getElementById("toggleUserPhoneLockBtn");
  if (!lockBtn) {
    lockBtn = document.createElement("button");
    lockBtn.type = "button";
    lockBtn.id = "toggleUserPhoneLockBtn";
    lockBtn.className = "plain-pass-toggle";
    lockBtn.title = "Lock/Unlock Number";
    lockBtn.textContent = "🔒";
    lockBtn.onclick = () => {
      isUserPhoneLocked = !isUserPhoneLocked;
      syncNumberBoxLockState();
    };
    holder.appendChild(lockBtn);
  }

  syncNumberBoxLockState();
}

function syncNumberBoxLockState() {
  const phoneEl = document.getElementById("userPhone");
  const lockBtn = document.getElementById("toggleUserPhoneLockBtn");
  const up = safeStore().userProfile || {};
  const isLoggedInAccount = Boolean(up.isLoggedIn && up.otpVerified && up.phone);

  if (phoneEl) {
    phoneEl.readOnly = Boolean(isUserPhoneLocked || isLoggedInAccount);
    phoneEl.style.background = (isUserPhoneLocked || isLoggedInAccount) ? "#F8FAFC" : "#FFFFFF";
  }
  if (lockBtn) {
    lockBtn.textContent = isUserPhoneLocked ? "🔒" : "🔓";
    lockBtn.classList.toggle("is-open", !isUserPhoneLocked);
  }
}

function formatAvatarForStoreBox(src) {
  if (!src) return "";
  const str = String(src);
  if (str.startsWith("data:image/svg+xml")) {
    return str.replace(/rx='60'/g, "rx='0'").replace(/rx="60"/g, 'rx="0"');
  }
  return str;
}

function normalizeAddressConfig(raw) {
  const src = raw && typeof raw === "object" ? raw : {};
  const mode = src.mode === "external_api" ? "external_api" : "manual_gps";
  return {
    mode,
    allowUserEdit: src.allowUserEdit !== undefined ? Boolean(src.allowUserEdit) : true,
    providerName: typeof src.providerName === "string" && src.providerName.trim() ? src.providerName.trim() : "external",
    apiKey: typeof src.apiKey === "string" ? src.apiKey.trim() : ""
  };
}

function normalizeDeliveryConfig(raw) {
  const src = raw && typeof raw === "object" ? raw : {};
  const fallbackCfg = typeof DEFAULT_DELIVERY_CONFIG !== "undefined"
    ? DEFAULT_DELIVERY_CONFIG
    : {
        chargeType: "fixed",
        fixedCharge: 40,
        freeAboveAmount: 499,
        deliveryDays: "2-3 Days",
        deliveryTime: "Before 8 PM",
        paymentCOD: true,
        paymentOnline: true,
        upiId: ""
      };
  const chargeType = ["free", "fixed", "free_above"].includes(src.chargeType) ? src.chargeType : fallbackCfg.chargeType;
  const fixedCharge = Math.max(0, Number(src.fixedCharge ?? fallbackCfg.fixedCharge) || 0);
  const freeAboveAmount = Math.max(0, Number(src.freeAboveAmount ?? fallbackCfg.freeAboveAmount) || 0);
  const deliveryDays = String(src.deliveryDays ?? fallbackCfg.deliveryDays).trim() || "2-3 Days";
  const deliveryTime = String(src.deliveryTime ?? fallbackCfg.deliveryTime).trim() || "Anytime";
  const paymentCOD = src.paymentCOD !== undefined ? Boolean(src.paymentCOD) : fallbackCfg.paymentCOD;
  const paymentOnline = src.paymentOnline !== undefined ? Boolean(src.paymentOnline) : fallbackCfg.paymentOnline;
  const upiId = typeof src.upiId === "string" ? src.upiId.trim() : "";

  return {
    chargeType,
    fixedCharge,
    freeAboveAmount,
    deliveryDays,
    deliveryTime,
    paymentCOD: !paymentCOD && !paymentOnline ? true : paymentCOD,
    paymentOnline,
    upiId
  };
}

function normalizeAuthServicesConfig(raw) {
  const src = raw && typeof raw === "object" ? raw : {};
  return {
    registrationEnabled: src.registrationEnabled !== undefined ? Boolean(src.registrationEnabled) : true,
    loginEnabled: src.loginEnabled !== undefined ? Boolean(src.loginEnabled) : true,
    forgotPasswordEnabled: src.forgotPasswordEnabled !== undefined ? Boolean(src.forgotPasswordEnabled) : true,
    otpVerificationEnabled: src.otpVerificationEnabled !== undefined ? Boolean(src.otpVerificationEnabled) : true,
    googleLoginEnabled: src.googleLoginEnabled !== undefined ? Boolean(src.googleLoginEnabled) : true,
    facebookLoginEnabled: src.facebookLoginEnabled !== undefined ? Boolean(src.facebookLoginEnabled) : true,
    photoUploadEnabled: src.photoUploadEnabled !== undefined ? Boolean(src.photoUploadEnabled) : true
  };
}

function calculateDeliveryCharge(subtotal, cfg) {
  const d = normalizeDeliveryConfig(cfg);
  const sub = Math.max(0, Number(subtotal) || 0);
  if (sub === 0) return 0;
  if (d.chargeType === "free") return 0;
  if (d.chargeType === "fixed") return d.fixedCharge;
  if (d.chargeType === "free_above") {
    return sub >= d.freeAboveAmount ? 0 : d.fixedCharge;
  }
  return 0;
}

function pushPopupBackState() {
  if (isClosingFromPopstate || isCleaningHistoryManually) return;
  try {
    history.pushState({ modalDepth: popupHistoryDepth + 1 }, "");
    popupHistoryDepth += 1;
  } catch (err) {}
}

function clearPopupBackStateOnManualClose() {
  if (isClosingFromPopstate || popupHistoryDepth <= 0) return;
  popupHistoryDepth -= 1;
  isCleaningHistoryManually = true;
  try {
    if (history.state && history.state.modalDepth) {
      history.back();
    }
  } catch (err) {}
  setTimeout(() => {
    isCleaningHistoryManually = false;
  }, 60);
}

function getTopActivePopupCloseFn() {
  const sendConfirm = document.getElementById("sendOtpConfirmPopupOverlay");
  if (sendConfirm) return () => sendConfirm.remove();

  const flashPopup = document.getElementById("flashAutoNoticePopupOverlay");
  if (flashPopup) return () => flashPopup.remove();

  const alertPopup = document.getElementById("demoCleanNoticePopupOverlay");
  if (alertPopup) return () => alertPopup.remove();

  const cancelConfirm = document.getElementById("cancelConfirmDecisionPopupOverlay");
  if (cancelConfirm) return () => cancelConfirm.remove();

  const regPrompt = document.getElementById("alreadyRegisteredLoginPopupOverlay");
  if (regPrompt) return () => regPrompt.remove();

  const editorModal = document.getElementById("userStylishPhotoEditorModal");
  if (editorModal) {
    return () => {
      editorModal.remove();
      syncUserPopupBackdropScrollLock();
    };
  }

  const pinPopup = document.getElementById("usersManagePinPopupOverlay");
  if (pinPopup && pinPopup.style.display === "flex") {
    return () => {
      pinPopup.style.display = "none";
    };
  }

  if (document.getElementById("photoManagerModal")?.classList.contains("active")) {
    return closePhotoManagerModal;
  }
  if (document.getElementById("permissionModal")?.classList.contains("active")) {
    return () => {
      document.getElementById("permissionModal")?.classList.remove("active");
      const profileModal = document.getElementById("userProfileModal");
      if (profileModal) profileModal.classList.add("active");
      syncUserPopupBackdropScrollLock();
    };
  }
  if (document.getElementById("userLoginModal")?.classList.contains("active")) {
    return closeUserLoginPopup;
  }
  if (document.getElementById("orderModal")?.classList.contains("active")) {
    return closeOrderModal;
  }
  if (document.getElementById("userProfileModal")?.classList.contains("active")) {
    return finishWithoutSavingRegistration;
  }
  return null;
}

window.addEventListener("popstate", () => {
  if (isCleaningHistoryManually) {
    isCleaningHistoryManually = false;
    return;
  }
  const closeFn = getTopActivePopupCloseFn();
  if (closeFn) {
    isClosingFromPopstate = true;
    if (popupHistoryDepth > 0) popupHistoryDepth -= 1;
    try {
      closeFn();
    } finally {
      isClosingFromPopstate = false;
    }
  }
});

function placeAvatarCircleAtTop() {
  const avatarTrigger = document.getElementById("avatarCircleTrigger");
  if (!avatarTrigger) return;

  if (avatarTrigger.parentElement) {
    avatarTrigger.parentElement.style.setProperty("display", "flex", "important");
    avatarTrigger.parentElement.style.setProperty("flex-direction", "column", "important");
  }
  avatarTrigger.style.setProperty("order", "-1", "important");
  avatarTrigger.style.setProperty("align-self", "center", "important");
  avatarTrigger.style.setProperty("margin-top", "2px", "important");
  avatarTrigger.style.setProperty("margin-bottom", "10px", "important");
}

function requestLiveLocationForInput(targetInputId) {
  const inputEl = document.getElementById(targetInputId);
  if (!inputEl) return;

  if (!navigator.geolocation) {
    showDemoAlertPopup("Location is not supported on this device/browser");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const lat = Number(pos.coords.latitude).toFixed(5);
      const lng = Number(pos.coords.longitude).toFixed(5);
      const addrCfg = normalizeAddressConfig(safeWorkingStore().addressConfig);

      const applyFill = (textVal) => {
        inputEl.value = textVal;
        inputEl.dispatchEvent(new Event("input", { bubbles: true }));
      };

      if (addrCfg.mode === "external_api" && addrCfg.apiKey) {
        fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`)
          .then((r) => r.json())
          .then((d) => {
            if (d && d.display_name) {
              applyFill(d.display_name);
            } else {
              applyFill(`GPS: ${lat}, ${lng}`);
            }
          })
          .catch(() => {
            applyFill(`GPS: ${lat}, ${lng}`);
          });
      } else {
        applyFill(`GPS: ${lat}, ${lng}`);
      }
    },
    () => {
      showDemoAlertPopup("Location permission denied or unavailable");
    },
    { enableHighAccuracy: true, timeout: 10000 }
  );
}

function attachAddressToolsToContainer(hostParent, anchorEl, inputId, allowEdit = true) {
  if (!hostParent || !anchorEl || !anchorEl.parentElement) return;
  const wrapId = `${inputId}AddressToolsWrap`;
  let wrap = document.getElementById(wrapId);
  if (!wrap) {
    wrap = document.createElement("div");
    wrap.id = wrapId;
    wrap.style.cssText =
      "display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;margin-top:6px;width:100%;";

    const gpsBtn = document.createElement("button");
    gpsBtn.type = "button";
    gpsBtn.id = `${inputId}LiveLocationBtn`;
    gpsBtn.textContent = "Live Location";
    gpsBtn.style.cssText =
      `padding:5px 10px;border-radius:8px;border:1px solid #FDBA74;background:${DEFAULT_STRIP_BG_COLOR};color:${DEFAULT_STRIP_TEXT_COLOR};font-size:0.76rem;font-weight:700;cursor:pointer;`;
    gpsBtn.onclick = () => requestLiveLocationForInput(inputId);

    const hintSpan = document.createElement("span");
    hintSpan.id = `${inputId}AddressModeHint`;
    hintSpan.style.cssText = "font-size:0.73rem;color:#64748b;font-weight:600;";

    wrap.appendChild(gpsBtn);
    wrap.appendChild(hintSpan);
    anchorEl.parentElement.insertBefore(wrap, anchorEl.nextSibling);
  }

  const addrCfg = normalizeAddressConfig(safeWorkingStore().addressConfig);
  const inputEl = document.getElementById(inputId);
  const hintSpan = document.getElementById(`${inputId}AddressModeHint`);
  const gpsBtn = document.getElementById(`${inputId}LiveLocationBtn`);

  if (inputEl) {
    const canEdit = Boolean(allowEdit && addrCfg.allowUserEdit);
    inputEl.readOnly = !canEdit;
    inputEl.style.background = canEdit ? "#FFFFFF" : "#F8FAFC";
  }
  if (gpsBtn) {
    gpsBtn.style.display = addrCfg.allowUserEdit ? "inline-flex" : "none";
  }
  if (hintSpan) {
    if (addrCfg.mode === "external_api") {
      hintSpan.textContent = addrCfg.apiKey
        ? `Auto Address (${addrCfg.providerName || "API"})`
        : "Auto Address (No API Key - Manual/GPS)";
    } else {
      hintSpan.textContent = addrCfg.allowUserEdit ? "Manual / GPS (Editable)" : "GPS Locked";
    }
  }
}

function ensureUserAddressInputInForm() {
  const regModal = document.getElementById("userProfileModal");
  if (!regModal) return;

  let addrInput = document.getElementById("userAddress");
  if (!addrInput) {
    const phoneEl = document.getElementById("userPhone");
    const genderEl = document.getElementById("userGender");
    const anchorEl = (phoneEl && phoneEl.closest(".field-group, .form-group, .input-box, .row, div:not(.modal-card)"))
      || phoneEl
      || (genderEl && genderEl.closest(".field-group, .form-group, .input-box, .row, div:not(.modal-card)"))
      || genderEl;

    addrInput = document.createElement("input");
    addrInput.type = "text";
    addrInput.id = "userAddress";
    addrInput.placeholder = "Address";
    addrInput.style.cssText =
      "width:100%;padding:9px 11px;border-radius:10px;border:1px solid #CBD5E1;background:#FFFFFF;color:#111827;font-size:0.88rem;box-sizing:border-box;margin-top:8px;";

    if (anchorEl && anchorEl.parentElement) {
      anchorEl.parentElement.insertBefore(addrInput, anchorEl.nextSibling);
    } else {
      const card = regModal.querySelector(".modal-card") || regModal;
      card.appendChild(addrInput);
    }
  }

  const up = safeStore().userProfile || {};
  const isLoggedInAccount = Boolean(up.isLoggedIn && up.otpVerified && up.phone);
  const canEditFields = !isLoggedInAccount || isProfileEditUnlocked;
  attachAddressToolsToContainer(regModal, addrInput, "userAddress", canEditFields);
}

function ensureOrderPopupEnhancements(item) {
  const orderModal = document.getElementById("orderModal");
  if (!orderModal) return;

  const data = safeWorkingStore();
  const delCfg = normalizeDeliveryConfig(data.deliveryConfig);
  const up = data.userProfile || {};
  const isLoggedIn = Boolean(up.isLoggedIn && up.otpVerified);

  const qtyInput = document.getElementById("orderQty");
  const customerInput = document.getElementById("orderCustomer");
  const anchorEl = (qtyInput && qtyInput.closest(".field-group, .form-group, .input-box, .row, div:not(.modal-card)"))
    || qtyInput
    || (customerInput && customerInput.closest(".field-group, .form-group, .input-box, .row, div:not(.modal-card)"))
    || customerInput;

  let panel = document.getElementById("orderCheckoutDetailsPanel");
  if (!panel) {
    panel = document.createElement("div");
    panel.id = "orderCheckoutDetailsPanel";
    panel.style.cssText =
      "margin-top:10px;padding:10px 12px;border:1px solid #E2E8F0;border-radius:12px;background:#F8FAFC;display:flex;flex-direction:column;gap:8px;color:#111827;font-size:0.84rem;";

    panel.innerHTML = `
      <div>
        <div style="font-weight:700;margin-bottom:4px;">Delivery Address</div>
        <input id="orderAddressInput" type="text" placeholder="Enter Delivery Address" style="width:100%;padding:8px 10px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#111827;font-size:0.85rem;box-sizing:border-box;" />
      </div>
      <div id="orderDeliveryEtaRow" style="display:flex;justify-content:space-between;gap:8px;font-weight:600;color:#334155;"></div>
      <div id="orderDeliveryChargeRow" style="display:flex;justify-content:space-between;gap:8px;font-weight:600;color:#334155;"></div>
      <div>
        <div style="font-weight:700;margin-bottom:4px;">Payment Method</div>
        <select id="orderPaymentMethodSelect" style="width:100%;padding:8px 10px;border-radius:8px;border:1px solid #CBD5E1;background:#FFFFFF;color:#111827;font-size:0.85rem;box-sizing:border-box;"></select>
      </div>
      <div id="orderTotalSummaryRow" style="display:flex;justify-content:space-between;align-items:center;padding-top:6px;border-top:1px dashed #CBD5E1;font-size:0.92rem;font-weight:800;color:#111827;"></div>
    `;

    if (anchorEl && anchorEl.parentElement) {
      anchorEl.parentElement.insertBefore(panel, anchorEl.nextSibling);
    } else {
      const card = orderModal.querySelector(".modal-card") || orderModal;
      card.appendChild(panel);
    }
  }

  const orderAddrInput = document.getElementById("orderAddressInput");
  if (orderAddrInput) {
    const savedAddr = isLoggedIn ? (up.address || "") : "";
    orderAddrInput.value = savedAddr;
    attachAddressToolsToContainer(panel, orderAddrInput, "orderAddressInput", true);
  }

  const paySelect = document.getElementById("orderPaymentMethodSelect");
  if (paySelect) {
    paySelect.innerHTML = "";
    if (delCfg.paymentCOD) {
      const optCod = document.createElement("option");
      optCod.value = "Cash on Delivery (COD)";
      optCod.textContent = "Cash on Delivery (COD)";
      paySelect.appendChild(optCod);
    }
    if (delCfg.paymentOnline) {
      const optOnline = document.createElement("option");
      optOnline.value = delCfg.upiId ? `Online / UPI (${delCfg.upiId})` : "Online / UPI";
      optOnline.textContent = delCfg.upiId ? `Online / UPI (${delCfg.upiId})` : "Online / UPI";
      paySelect.appendChild(optOnline);
    }
  }

  const recalculateOrderSummary = () => {
    const activeIt = item || activeOrderItem;
    const unitPrice = activeIt && typeof getNumericItemPrice === "function" ? getNumericItemPrice(activeIt) : 0;
    const qtyVal = Math.max(1, parseInt(document.getElementById("orderQty")?.value || "1", 10) || 1);
    const subtotal = Number((unitPrice * qtyVal).toFixed(2));
    const charge = calculateDeliveryCharge(subtotal, delCfg);
    const grandTotal = Number((subtotal + charge).toFixed(2));

    const etaRow = document.getElementById("orderDeliveryEtaRow");
    if (etaRow) {
      etaRow.innerHTML = `<span>Delivery In: ${delCfg.deliveryDays}</span><span>Time: ${delCfg.deliveryTime}</span>`;
    }

    const chargeRow = document.getElementById("orderDeliveryChargeRow");
    if (chargeRow) {
      const chargeLabel = charge === 0 ? "Free" : `₹${charge}`;
      const ruleNote = delCfg.chargeType === "free_above" ? ` (Free above ₹${delCfg.freeAboveAmount})` : "";
      chargeRow.innerHTML = `<span>Delivery Charge${ruleNote}</span><span>${chargeLabel}</span>`;
    }

    const totalRow = document.getElementById("orderTotalSummaryRow");
    if (totalRow) {
      totalRow.innerHTML = `<span>Total Payable</span><span>₹${grandTotal}</span>`;
    }
  };

  if (qtyInput) {
    qtyInput.oninput = recalculateOrderSummary;
    qtyInput.onchange = recalculateOrderSummary;
  }
  recalculateOrderSummary();
}

function applyAuthServicesRestrictions() {
  const authCfg = normalizeAuthServicesConfig(safeWorkingStore().authServices);
  const sData = safeStore();

  const regModal = document.getElementById("userProfileModal");
  if (regModal) {
    const up = sData.userProfile || {};
    const isLoggedInAccount = Boolean(up.isLoggedIn && up.otpVerified && up.phone);

    if (!authCfg.registrationEnabled && !isLoggedInAccount) {
      const regTitle = regModal.querySelector("#registrationPopupTitle, .modal-title, h2, h3");
      if (regTitle) regTitle.textContent = "Login";
      ["userFirstName", "userSurname", "userAge", "userGender", "userAddress", "userPhone", "passwordPopupBox", "sendOtpBtn", "otpStripPopup"].forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        const wrap = el.closest(".field-group, .form-group, .input-box, div:not(.modal-card)") || el;
        if (wrap && wrap !== regModal && !wrap.classList.contains("modal-card")) {
          wrap.style.display = "none";
        } else {
          el.style.display = "none";
        }
      });
      const saveBtn = regModal.querySelector("#saveProfileBtn, [onclick*='saveUserProfile']");
      if (saveBtn) saveBtn.style.display = "none";
    }

    const loginBtn = document.getElementById("openLoginPopupBtn");
    if (loginBtn && !isLoggedInAccount) {
      loginBtn.style.display = authCfg.loginEnabled ? "inline-flex" : "none";
    }

    const gBtn = document.querySelector("#googleLoginBtn, [onclick*='Google'], #linkGoogleBtn");
    if (gBtn) gBtn.style.display = authCfg.googleLoginEnabled ? "" : "none";

    const fBtn = document.querySelector("#facebookLoginBtn, [onclick*='Facebook'], #linkFacebookBtn");
    if (fBtn) fBtn.style.display = authCfg.facebookLoginEnabled ? "" : "none";

    const avatarTrigger = document.getElementById("avatarCircleTrigger");
    if (avatarTrigger && !authCfg.photoUploadEnabled) {
      avatarTrigger.style.pointerEvents = "none";
      avatarTrigger.style.opacity = "0.6";
    }
  }

  const loginModal = document.getElementById("userLoginModal");
  if (loginModal) {
    const forgotBtn = loginModal.querySelector("#forgotPasswordBtn, [onclick*='startForgotPasswordFlow']");
    if (forgotBtn) {
      forgotBtn.style.display = authCfg.forgotPasswordEnabled ? "" : "none";
    }
  }
}

function cleanPopupLabelsAndTitles() {
  placeAvatarCircleAtTop();
  ensureUserAddressInputInForm();
  attachLockToNumberBox();

  const up = safeStore().userProfile || {};
  const isLoggedInAccount = Boolean(up.isLoggedIn && up.otpVerified && up.phone);
  const isEditMode = Boolean(isLoggedInAccount && isProfileEditUnlocked);

  const regModal = document.getElementById("userProfileModal");
  if (regModal) {
    const titleEl = regModal.querySelector("#registrationPopupTitle, .modal-title, h2, h3");
    if (titleEl) {
      if (isEditMode || isLoggedInAccount) {
        titleEl.textContent = "";
        titleEl.style.display = "none";
      } else {
        titleEl.textContent = "Registration & Login";
        titleEl.style.display = "";
      }
    }

    const firstInp = document.getElementById("userFirstName");
    const surInp = document.getElementById("userSurname");
    [firstInp, surInp].forEach((inp) => {
      if (!inp) return;
      const wrap = inp.closest(".field-group, .form-group, .input-box, label, div");
      if (wrap) {
        wrap.querySelectorAll("label, span, small").forEach((lbl) => {
          if (lbl.contains(inp) || lbl.id === "toggleUserPasswordEyeBtn" || lbl.id === "toggleUserPhoneLockBtn") return;
          const t = (lbl.textContent || "").trim().toLowerCase();
          if (t === "first name" || t === "surname") {
            lbl.textContent = "";
            lbl.style.display = "none";
          }
        });
      }
      const prev = inp.previousElementSibling;
      if (prev && prev.tagName !== "INPUT" && prev.tagName !== "SELECT") {
        const pt = (prev.textContent || "").trim().toLowerCase();
        if (pt === "first name" || pt === "surname") {
          prev.textContent = "";
          prev.style.display = "none";
        }
      }
    });
  }

  const loginModal = document.getElementById("userLoginModal");
  if (loginModal) {
    const loginPassInp = document.getElementById("loginPasswordInput");
    if (loginPassInp) {
      const ph = loginPassInp.getAttribute("placeholder") || "";
      if (/\(\s*max\s*8\s*\)/i.test(ph)) {
        loginPassInp.setAttribute("placeholder", ph.replace(/\(\s*max\s*8\s*\)/gi, "").trim() || "Enter Password");
      }
    }

    const forgotView = document.getElementById("forgotRecoveryView");
    const isForgotOpen = forgotView && forgotView.style.display !== "none";
    const loginTitle = loginModal.querySelector("#loginPopupTitle, .modal-title, h2, h3");
    if (loginTitle) {
      if (isForgotOpen) {
        loginTitle.textContent = "";
        loginTitle.style.display = "none";
      } else {
        loginTitle.textContent = "Login";
        loginTitle.style.display = "";
      }
    }

    loginModal.querySelectorAll("label, span, small, div").forEach((el) => {
      if (el.children.length === 0) {
        const raw = el.textContent || "";
        if (/\(\s*max\s*8\s*\)/i.test(raw)) {
          el.textContent = raw.replace(/\(\s*max\s*8\s*\)/gi, "").trim();
        }
        if (isForgotOpen) {
          const low = raw.trim().toLowerCase();
          if (low === "new password" || low === "login") {
            el.textContent = "";
            el.style.display = "none";
          }
        }
      }
    });

    const forgotPassInp = document.getElementById("forgotNewPasswordInput");
    if (forgotPassInp) {
      const fWrap = forgotPassInp.closest(".field-group, .form-group, .input-box, label, div");
      if (fWrap) {
        fWrap.querySelectorAll("label, span, small").forEach((lbl) => {
          if (lbl.contains(forgotPassInp) || lbl.id === "toggleForgotPasswordEyeBtn") return;
          const lt = (lbl.textContent || "").trim().toLowerCase();
          if (lt === "new password" || lt.includes("new password")) {
            lbl.textContent = "";
            lbl.style.display = "none";
          }
        });
      }
      const fPrev = forgotPassInp.previousElementSibling;
      if (fPrev && fPrev.tagName !== "INPUT") {
        const fpt = (fPrev.textContent || "").trim().toLowerCase();
        if (fpt === "new password" || fpt.includes("new password")) {
          fPrev.textContent = "";
          fPrev.style.display = "none";
        }
      }
    }
  }

  applyAuthServicesRestrictions();
}

function populateAgeDropdownList() {
  const ageSelect = document.getElementById("userAge");
  if (!ageSelect) return;
  const minA = typeof MIN_USER_AGE !== "undefined" ? MIN_USER_AGE : 10;
  const maxA = typeof MAX_USER_AGE !== "undefined" ? MAX_USER_AGE : 99;
  const currentVal = ageSelect.value;
  ageSelect.innerHTML = `<option value="">Select</option>`;
  for (let a = minA; a <= maxA; a++) {
    const opt = document.createElement("option");
    opt.value = String(a);
    opt.textContent = String(a);
    ageSelect.appendChild(opt);
  }
  if (currentVal) {
    ageSelect.value = normalizeValidAgeValue(currentVal);
  }
}

function normalizeValidAgeValue(rawAge) {
  const minA = typeof MIN_USER_AGE !== "undefined" ? MIN_USER_AGE : 10;
  const maxA = typeof MAX_USER_AGE !== "undefined" ? MAX_USER_AGE : 99;
  const num = parseInt(String(rawAge || "").trim(), 10);
  if (!Number.isFinite(num)) return "";
  if (num < minA || num > maxA) return "";
  return String(num);
}

function normalizePasswordValue(rawPass) {
  const maxP = typeof MAX_PASSWORD_CHARS !== "undefined" ? MAX_PASSWORD_CHARS : 8;
  return String(rawPass ?? "").slice(0, maxP);
}

function enforceEightCharPasswordCap(inputEl) {
  if (!inputEl) return;
  const maxP = typeof MAX_PASSWORD_CHARS !== "undefined" ? MAX_PASSWORD_CHARS : 8;
  inputEl.setAttribute("maxlength", String(maxP));
  const capped = normalizePasswordValue(inputEl.value);
  if (inputEl.value !== capped) {
    inputEl.value = capped;
  }
}

function syncSendOtpVisibilityOnPassword() {
  const sendBtn = document.getElementById("sendOtpBtn");
  const passEl = document.getElementById("userPassword");
  const phoneEl = document.getElementById("userPhone");
  if (!sendBtn) return;

  const authCfg = normalizeAuthServicesConfig(safeWorkingStore().authServices);
  if (!authCfg.otpVerificationEnabled) {
    sendBtn.style.display = "none";
    return;
  }

  const up = safeStore().userProfile || {};
  const activeSession = Boolean(up.isLoggedIn && up.otpVerified && up.phone && !isProfileEditUnlocked);
  if (activeSession || isProfileEditUnlocked) {
    sendBtn.style.display = "none";
    return;
  }

  const maxP = typeof MAX_PASSWORD_CHARS !== "undefined" ? MAX_PASSWORD_CHARS : 8;
  const hasValidPhone = Boolean(phoneEl && isValidIndianMobileNumber(phoneEl.value));
  const passLen = passEl ? normalizePasswordValue(passEl.value).trim().length : 0;
  const hasFullEightPass = passLen === maxP;
  sendBtn.style.display = (hasValidPhone && hasFullEightPass) ? "inline-block" : "none";
}

function initPasswordEightCharGuards() {
  const maxP = typeof MAX_PASSWORD_CHARS !== "undefined" ? MAX_PASSWORD_CHARS : 8;
  const passIds = ["userPassword", "loginPasswordInput", "forgotNewPasswordInput"];
  passIds.forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.setAttribute("maxlength", String(maxP));
    el.addEventListener("input", () => {
      enforceEightCharPasswordCap(el);
      if (id === "userPassword") {
        syncSendOtpVisibilityOnPassword();
      }
      if (id === "loginPasswordInput" && typeof syncLoginButtonState === "function") {
        syncLoginButtonState();
      }
    });
  });
}

function keepKeyboardOpenOnPasswordLockPress() {
  if (window.__keepKeyboardOpenOnLockBound) return;
  window.__keepKeyboardOpenOnLockBound = true;

  const preventBlurOnPointerDown = (e) => {
    const btn = e.target && typeof e.target.closest === "function"
      ? e.target.closest(".plain-pass-toggle")
      : null;
    if (!btn) return;
    e.preventDefault();
  };

  document.addEventListener("pointerdown", preventBlurOnPointerDown, true);
  document.addEventListener("mousedown", preventBlurOnPointerDown, true);
}

keepKeyboardOpenOnPasswordLockPress();

function togglePasswordVisibility(inputId, btnId) {
  const inputEl = document.getElementById(inputId);
  const btnEl = document.getElementById(btnId);
  if (!inputEl) return;
  enforceEightCharPasswordCap(inputEl);
  const nextIsText = inputEl.type === "password";
  inputEl.type = nextIsText ? "text" : "password";
  if (btnEl) {
    btnEl.textContent = nextIsText ? "🔓" : "🔒";
    btnEl.classList.toggle("is-open", nextIsText);
  }
  if (!inputEl.disabled) {
    try {
      inputEl.focus({ preventScroll: true });
    } catch (err) {
      inputEl.focus();
    }
  }
}

function resetEyeButtonToHidden(inputId, btnId) {
  const inputEl = document.getElementById(inputId);
  const btnEl = document.getElementById(btnId);
  if (inputEl) inputEl.type = "password";
  if (btnEl) {
    btnEl.textContent = "🔒";
    btnEl.classList.remove("is-open");
  }
}

function setPasswordPopupVisibility(isVisible) {
  const passBox = document.getElementById("passwordPopupBox");
  if (!passBox) return;
  const phoneEl = document.getElementById("userPhone");
  const hasValidPhone = Boolean(phoneEl && isValidIndianMobileNumber(phoneEl.value));
  const shouldShow = Boolean(isVisible && hasValidPhone && !isProfileEditUnlocked);
  passBox.style.display = shouldShow ? "" : "none";
  syncSendOtpVisibilityOnPassword();
}

function extractIndianTenDigits(rawPhone) {
  const trimmed = String(rawPhone || "").trim();
  if (/^\+0(\D|$)/.test(trimmed)) return "";
  let digits = trimmed.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    digits = digits.slice(2);
  }
  return digits;
}

function isValidIndianMobileNumber(rawPhone) {
  const digits = extractIndianTenDigits(rawPhone);
  if (digits.length !== 10) return false;
  if (/^0+$/.test(digits)) return false;
  return true;
}

function formatIndianPhoneWithPrefix(rawPhone) {
  const digits = extractIndianTenDigits(rawPhone);
  return digits.length === 10 ? `+91 ${digits}` : "";
}

function getForgotQuotaKey(phoneRaw) {
  const digits = extractIndianTenDigits(phoneRaw);
  return `forgotQuota_${digits || "unknown"}`;
}

function readForgotQuotaRecord(phoneRaw) {
  const key = getForgotQuotaKey(phoneRaw);
  const cooldown = typeof FORGOT_COOLDOWN_MS !== "undefined" ? FORGOT_COOLDOWN_MS : 24 * 60 * 60 * 1000;
  const now = Date.now();
  try {
    const raw = JSON.parse(localStorage.getItem(key) || "null");
    if (!raw || typeof raw !== "object") {
      return { count: 0, windowStart: now };
    }
    const start = Number(raw.windowStart) || now;
    if (now - start >= cooldown) {
      const fresh = { count: 0, windowStart: now };
      localStorage.setItem(key, JSON.stringify(fresh));
      return fresh;
    }
    return { count: Number(raw.count) || 0, windowStart: start };
  } catch (err) {
    return { count: 0, windowStart: now };
  }
}

function consumeForgotAttempt(phoneRaw) {
  const key = getForgotQuotaKey(phoneRaw);
  const rec = readForgotQuotaRecord(phoneRaw);
  const next = {
    count: rec.count + 1,
    windowStart: rec.windowStart || Date.now()
  };
  try {
    localStorage.setItem(key, JSON.stringify(next));
  } catch (err) {}
  return next;
}

function formatRemainingCooldown(windowStart) {
  const cooldown = typeof FORGOT_COOLDOWN_MS !== "undefined" ? FORGOT_COOLDOWN_MS : 24 * 60 * 60 * 1000;
  const elapsed = Date.now() - (Number(windowStart) || Date.now());
  const leftMs = Math.max(1000, cooldown - elapsed);
  const totalMins = Math.ceil(leftMs / (60 * 1000));
  const hrs = Math.floor(totalMins / 60);
  const mins = totalMins % 60;
  if (hrs > 0 && mins > 0) return `${hrs}h ${mins}m`;
  if (hrs > 0) return `${hrs}h`;
  return `${mins}m`;
}

function showDemoAlertPopup(messageText) {
  const popupId = "demoCleanNoticePopupOverlay";
  const existing = document.getElementById(popupId);
  if (existing) existing.remove();

  const overlay = document.createElement("div");
  overlay.id = popupId;
  overlay.style.cssText =
    "position:fixed;inset:0;z-index:99999;background:rgba(15,23,42,0.52);display:flex;align-items:center;justify-content:center;padding:16px;";

  const box = document.createElement("div");
  box.className = "fresh-popup-surface";
  box.style.cssText =
    "width:100%;max-width:320px;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:18px 16px;box-shadow:0 16px 36px rgba(15,23,42,0.22);display:flex;flex-direction:column;gap:14px;text-align:center;";

  const msg = document.createElement("div");
  msg.textContent = String(messageText || "");
  msg.style.cssText = "font-size:0.94rem;font-weight:700;color:#111827;line-height:1.4;";

  const okBtn = document.createElement("button");
  okBtn.type = "button";
  okBtn.textContent = "OK";
  okBtn.style.cssText =
    `align-self:center;min-width:96px;padding:8px 18px;border-radius:10px;border:1px solid #FDBA74;background:${DEFAULT_STRIP_BG_COLOR};color:${DEFAULT_STRIP_TEXT_COLOR};font-size:0.86rem;font-weight:800;cursor:pointer;`;
  okBtn.onclick = () => {
    overlay.remove();
    clearPopupBackStateOnManualClose();
  };

  box.appendChild(msg);
  box.appendChild(okBtn);
  overlay.appendChild(box);
  document.body.appendChild(overlay);
  pushPopupBackState();
}

function showFlashNoticePopup(messageText, durationMs = 1200) {
  const popupId = "flashAutoNoticePopupOverlay";
  const existing = document.getElementById(popupId);
  if (existing) existing.remove();

  const overlay = document.createElement("div");
  overlay.id = popupId;
  overlay.style.cssText =
    "position:fixed;inset:0;z-index:99999;background:rgba(15,23,42,0.25);display:flex;align-items:center;justify-content:center;padding:16px;pointer-events:none;";

  const box = document.createElement("div");
  box.style.cssText =
    "max-width:300px;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:14px;padding:14px 18px;box-shadow:0 14px 32px rgba(15,23,42,0.24);font-size:0.92rem;font-weight:800;color:#111827;text-align:center;";
  box.textContent = String(messageText || "");

  overlay.appendChild(box);
  document.body.appendChild(overlay);

  setTimeout(() => {
    const el = document.getElementById(popupId);
    if (el) el.remove();
  }, durationMs);
}

function showSendOtpConfirmPopup(formattedPhone, passwordText, onConfirmSend) {
  const popupId = "sendOtpConfirmPopupOverlay";
  const existing = document.getElementById(popupId);
  if (existing) existing.remove();

  const overlay = document.createElement("div");
  overlay.id = popupId;
  overlay.style.cssText =
    "position:fixed;inset:0;z-index:99999;background:rgba(15,23,42,0.52);display:flex;align-items:center;justify-content:center;padding:16px;";

  const box = document.createElement("div");
  box.style.cssText =
    "width:100%;max-width:310px;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:18px 16px;box-shadow:0 16px 36px rgba(15,23,42,0.22);display:flex;flex-direction:column;gap:12px;text-align:center;color:#111827;";

  const title = document.createElement("div");
  title.textContent = "Confirm Number & Password";
  title.style.cssText = "font-size:0.95rem;font-weight:800;color:#111827;";

  const details = document.createElement("div");
  details.style.cssText =
    "background:#F8FAFC;border:1px solid #E2E8F0;border-radius:10px;padding:10px 12px;font-size:0.88rem;font-weight:700;color:#111827;line-height:1.5;";
  details.innerHTML = `<div>Number: ${formattedPhone}</div><div>Password: ${passwordText}</div>`;

  const btnRow = document.createElement("div");
  btnRow.style.cssText = "display:flex;justify-content:center;gap:10px;margin-top:2px;";

  const editBtn = document.createElement("button");
  editBtn.type = "button";
  editBtn.textContent = "Edit";
  editBtn.style.cssText =
    "min-width:88px;padding:8px 14px;border-radius:10px;border:1px solid #CBD5E1;background:#F8FAFC;color:#111827;font-size:0.85rem;font-weight:700;cursor:pointer;";
  editBtn.onclick = () => {
    overlay.remove();
    clearPopupBackStateOnManualClose();
  };

  const confirmBtn = document.createElement("button");
  confirmBtn.type = "button";
  confirmBtn.textContent = "Send OTP";
  confirmBtn.style.cssText =
    "min-width:96px;padding:8px 16px;border-radius:10px;border:1px solid #15803D;background:#16A34A;color:#FFFFFF;font-size:0.85rem;font-weight:800;cursor:pointer;";
  confirmBtn.onclick = () => {
    overlay.remove();
    clearPopupBackStateOnManualClose();
    if (typeof onConfirmSend === "function") onConfirmSend();
  };

  btnRow.appendChild(editBtn);
  btnRow.appendChild(confirmBtn);
  box.appendChild(title);
  box.appendChild(details);
  box.appendChild(btnRow);
  overlay.appendChild(box);
  document.body.appendChild(overlay);
  pushPopupBackState();
}

function showCancelConfirmPopup(onYesSaveAndClose, onNoDiscardAndClose) {
  const popupId = "cancelConfirmDecisionPopupOverlay";
  const existing = document.getElementById(popupId);
  if (existing) existing.remove();

  const overlay = document.createElement("div");
  overlay.id = popupId;
  overlay.style.cssText =
    "position:fixed;inset:0;z-index:99999;background:rgba(15,23,42,0.52);display:flex;align-items:center;justify-content:center;padding:16px;";

  const box = document.createElement("div");
  box.className = "fresh-popup-surface";
  box.style.cssText =
    "width:100%;max-width:320px;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:18px 16px;box-shadow:0 16px 36px rgba(15,23,42,0.22);display:flex;flex-direction:column;gap:14px;text-align:center;";

  const msg = document.createElement("div");
  msg.textContent = "If you cancel, details will not be saved. Save before closing?";
  msg.style.cssText = "font-size:0.92rem;font-weight:700;color:#111827;line-height:1.45;";

  const btnRow = document.createElement("div");
  btnRow.style.cssText = "display:flex;justify-content:center;gap:10px;";

  const noBtn = document.createElement("button");
  noBtn.type = "button";
  noBtn.textContent = "No";
  noBtn.style.cssText =
    "min-width:84px;padding:8px 16px;border-radius:10px;border:1px solid #CBD5E1;background:#F8FAFC;color:#334155;font-size:0.86rem;font-weight:800;cursor:pointer;";
  noBtn.onclick = () => {
    overlay.remove();
    clearPopupBackStateOnManualClose();
    if (typeof onNoDiscardAndClose === "function") onNoDiscardAndClose();
  };

  const yesBtn = document.createElement("button");
  yesBtn.type = "button";
  yesBtn.textContent = "Yes";
  yesBtn.style.cssText =
    `min-width:84px;padding:8px 16px;border-radius:10px;border:1px solid #FDBA74;background:${DEFAULT_STRIP_BG_COLOR};color:${DEFAULT_STRIP_TEXT_COLOR};font-size:0.86rem;font-weight:800;cursor:pointer;`;
  yesBtn.onclick = () => {
    overlay.remove();
    clearPopupBackStateOnManualClose();
    if (typeof onYesSaveAndClose === "function") onYesSaveAndClose();
  };

  btnRow.appendChild(noBtn);
  btnRow.appendChild(yesBtn);
  box.appendChild(msg);
  box.appendChild(btnRow);
  overlay.appendChild(box);
  document.body.appendChild(overlay);
  pushPopupBackState();
}

function showRegisteredNumberLoginPromptPopup() {
  const popupId = "alreadyRegisteredLoginPopupOverlay";
  const existing = document.getElementById(popupId);
  if (existing) existing.remove();

  const overlay = document.createElement("div");
  overlay.id = popupId;
  overlay.style.cssText =
    "position:fixed;inset:0;z-index:99999;background:rgba(15,23,42,0.52);display:flex;align-items:center;justify-content:center;padding:16px;";

  const box = document.createElement("div");
  box.style.cssText =
    "width:100%;max-width:300px;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:18px 16px;box-shadow:0 16px 36px rgba(15,23,42,0.22);display:flex;flex-direction:column;gap:14px;text-align:center;";

  const msg = document.createElement("div");
  msg.textContent = "Number already registered. Login?";
  msg.style.cssText = "font-size:0.92rem;font-weight:700;color:#111827;line-height:1.4;";

  const btnRow = document.createElement("div");
  btnRow.style.cssText = "display:flex;justify-content:center;gap:10px;";

  const cancelBtn = document.createElement("button");
  cancelBtn.type = "button";
  cancelBtn.textContent = "Cancel";
  cancelBtn.style.cssText =
    "padding:8px 14px;border-radius:10px;border:1px solid #CBD5E1;background:#F8FAFC;color:#334155;font-size:0.84rem;font-weight:700;cursor:pointer;";
  cancelBtn.onclick = () => {
    overlay.remove();
    clearPopupBackStateOnManualClose();
  };

  const loginBtn = document.createElement("button");
  loginBtn.type = "button";
  loginBtn.textContent = "Login";
  loginBtn.style.cssText =
    "padding:8px 18px;border-radius:10px;border:1px solid #B91C1C;background:#DC2626;color:#FFFFFF;font-size:0.84rem;font-weight:800;cursor:pointer;";
  loginBtn.onclick = () => {
    overlay.remove();
    clearPopupBackStateOnManualClose();
    openUserLoginPopup();
  };

  btnRow.appendChild(cancelBtn);
  btnRow.appendChild(loginBtn);
  box.appendChild(msg);
  box.appendChild(btnRow);
  overlay.appendChild(box);
  document.body.appendChild(overlay);
  pushPopupBackState();
}

function applyFreshPopupSurfaceTheme() {
  const styleId = "freshProfessionalPopupsSurfaceStyle";
  if (document.getElementById(styleId)) return;

  const st = document.createElement("style");
  st.id = styleId;
  st.textContent = `
    #userProfileModal .modal-card,
    #userLoginModal .modal-card,
    #permissionModal .modal-card,
    #photoManagerModal .modal-card,
    #usersManagePinPopupOverlay > div,
    #demoCleanNoticePopupOverlay > div,
    #userStylishPhotoEditorModal > div,
    #userStylishPhotoEditorModal .editor-bottom-bar {
      background: #FFFFFF !important;
      background-color: #FFFFFF !important;
      background-image: none !important;
      color: #111827 !important;
    }
    #userProfileModal .btn-primary:not(#otpStripPopup .btn-primary):not(#sendOtpBtn),
    #userLoginModal .btn-primary:not(#loginSubmitBtn),
    #permissionModal .btn-primary,
    #photoManagerModal .btn-primary,
    #userStylishPhotoEditorModal button[title="Save"],
    #photoManagerUploadDeleteRow button:first-child,
    #usersManagePinSubmitBtn,
    #demoCleanNoticePopupOverlay button {
      background: ${DEFAULT_STRIP_BG_COLOR} !important;
      background-color: ${DEFAULT_STRIP_BG_COLOR} !important;
      color: ${DEFAULT_STRIP_TEXT_COLOR} !important;
      border: 1px solid #FDBA74 !important;
    }
    #openLoginPopupBtn,
    #logoutAccountBtn {
      background: #DC2626 !important;
      background-color: #DC2626 !important;
      color: #FFFFFF !important;
      border: 1px solid #B91C1C !important;
    }
    #sendOtpBtn,
    #otpStripPopup .btn-primary {
      background: #DCFCE7 !important;
      background-color: #DCFCE7 !important;
      color: #166534 !important;
      border: 1px solid #86EFAC !important;
    }
    #photoManagerUploadDeleteRow button:last-child {
      background: #FFF5F5 !important;
      background-color: #FFF5F5 !important;
      color: #B91C1C !important;
      border: 1px solid #FECACA !important;
    }
    #userProfileModal input,
    #userProfileModal select,
    #userProfileModal textarea,
    #userLoginModal input,
    #usersManagePinPopupOverlay input {
      background: #FFFFFF !important;
      border: 1px solid #CBD5E1 !important;
      color: #111827 !important;
    }
    #userProfileModal input:focus,
    #userProfileModal select:focus,
    #userProfileModal textarea:focus,
    #userLoginModal input:focus,
    #usersManagePinPopupOverlay input:focus {
      border-color: ${DEFAULT_THEME_COLOR} !important;
      box-shadow: 0 0 0 3px rgba(255, 99, 28, 0.14) !important;
      outline: none !important;
    }
    .plain-pass-toggle {
      position: absolute;
      right: 8px;
      top: 50%;
      transform: translateY(-50%);
      border: none;
      background: transparent !important;
      color: #475569 !important;
      font-size: 0.9rem;
      line-height: 1;
      padding: 2px;
      cursor: pointer;
    }
    .plain-pass-toggle.is-open {
      color: #0F172A !important;
      font-weight: 700;
    }
  `;
  (document.head || document.documentElement).appendChild(st);
}

function applyProfilePopupSaveButtonsTheme() {
  const styleId = "profilePopupSaveButtonsSoftThemeStyle";
  if (document.getElementById(styleId)) return;

  const st = document.createElement("style");
  st.id = styleId;
  st.textContent = `
    #userProfileModal .btn-primary:not(#otpStripPopup .btn-primary):not(#sendOtpBtn),
    #userLoginModal .btn-primary:not(#loginSubmitBtn),
    #permissionModal .btn-primary,
    #photoManagerModal .btn-primary,
    #userStylishPhotoEditorModal button[title="Save"] {
      background: ${DEFAULT_STRIP_BG_COLOR} !important;
      background-color: ${DEFAULT_STRIP_BG_COLOR} !important;
      color: ${DEFAULT_STRIP_TEXT_COLOR} !important;
      border: 1px solid #FDBA74 !important;
    }
    #userProfileModal .btn-primary:not(#otpStripPopup .btn-primary):not(#sendOtpBtn):active,
    #userLoginModal .btn-primary:not(#loginSubmitBtn):active,
    #permissionModal .btn-primary:active,
    #photoManagerModal .btn-primary:active,
    #userStylishPhotoEditorModal button[title="Save"]:active {
      background: ${DEFAULT_THEME_COLOR} !important;
      background-color: ${DEFAULT_THEME_COLOR} !important;
      color: #ffffff !important;
      border: 1px solid ${DEFAULT_THEME_COLOR} !important;
    }
  `;
  (document.head || document.documentElement).appendChild(st);
}

function bindProfileButtonsGlowOnPress() {
  if (window.__profileButtonsGlowBound) return;
  window.__profileButtonsGlowBound = true;

  const popupSelectors = [
    "#userProfileModal",
    "#userLoginModal",
    "#permissionModal",
    "#photoManagerModal",
    "#userStylishPhotoEditorModal",
    "#usersManagePinPopupOverlay",
    "#demoCleanNoticePopupOverlay"
  ];

  const glowStateMap = new WeakMap();

  function activateButtonGlow(btn) {
    if (!btn || glowStateMap.has(btn)) return;
    if (
      btn.id === "sendOtpBtn" ||
      btn.id === "verifyOtpBtn" ||
      btn.id === "againSendOtpBtn" ||
      btn.classList.contains("plain-pass-toggle")
    ) {
      return;
    }
    const cs = window.getComputedStyle(btn);
    const prev = {
      background: btn.style.background,
      backgroundColor: btn.style.backgroundColor,
      computedBg: cs.backgroundColor,
      transform: btn.style.transform,
      transition: btn.style.transition
    };
    glowStateMap.set(btn, prev);

    if (prev.computedBg && prev.computedBg !== "rgba(0, 0, 0, 0)" && prev.computedBg !== "transparent") {
      btn.style.backgroundColor = prev.computedBg;
    }
    btn.style.transition = "transform 90ms ease";
    btn.style.transform = "scale(0.98)";
  }

  function releaseButtonGlow(btn) {
    if (!btn || !glowStateMap.has(btn)) return;
    const prev = glowStateMap.get(btn);
    glowStateMap.delete(btn);

    btn.style.transform = prev.transform;
    btn.style.background = prev.background;
    btn.style.backgroundColor = prev.backgroundColor;
    setTimeout(() => {
      if (!glowStateMap.has(btn)) {
        btn.style.transition = prev.transition;
      }
    }, 100);
  }

  function findProfilePopupButton(target) {
    if (!target || typeof target.closest !== "function") return null;
    const inPopup = popupSelectors.some((sel) => Boolean(target.closest(sel)));
    if (!inPopup) return null;
    return target.closest("button, .social-round-btn, .btn-primary, .btn-secondary, .btn-danger");
  }

  document.addEventListener("pointerdown", (e) => {
    const btn = findProfilePopupButton(e.target);
    if (btn) activateButtonGlow(btn);
  }, true);

  const releaseAll = () => {
    document.querySelectorAll("button, .social-round-btn, .btn-primary, .btn-secondary, .btn-danger").forEach((b) => {
      if (glowStateMap.has(b)) releaseButtonGlow(b);
    });
  };

  document.addEventListener("pointerup", releaseAll, true);
  document.addEventListener("pointercancel", releaseAll, true);
  window.addEventListener("blur", releaseAll);
}

function syncUserPopupBackdropScrollLock() {
  const profileActive = Boolean(document.getElementById("userProfileModal")?.classList.contains("active"));
  const loginActive = Boolean(document.getElementById("userLoginModal")?.classList.contains("active"));
  const permActive = Boolean(document.getElementById("permissionModal")?.classList.contains("active"));
  const photoActive = Boolean(document.getElementById("photoManagerModal")?.classList.contains("active"));
  const editorActive = Boolean(document.getElementById("userStylishPhotoEditorModal"));

  const shouldLock = profileActive || loginActive || permActive || photoActive || editorActive;
  document.documentElement.style.overflow = shouldLock ? "hidden" : "";
  document.body.style.overflow = shouldLock ? "hidden" : "";
  document.body.style.touchAction = shouldLock ? "none" : "pan-x pan-y";
}

function bindUserPopupsScrollPrevent() {
  if (window.__userPopupsScrollPreventBound) return;
  window.__userPopupsScrollPreventBound = true;

  const popupIds = ["#userProfileModal", "#userLoginModal", "#permissionModal", "#photoManagerModal", "#userStylishPhotoEditorModal"];

  document.addEventListener(
    "touchmove",
    (e) => {
      const hitPopup = popupIds.some((sel) => e.target && typeof e.target.closest === "function" && e.target.closest(sel));
      if (!hitPopup) return;
      e.preventDefault();
    },
    { passive: false }
  );

  document.addEventListener(
    "wheel",
    (e) => {
      const hitPopup = popupIds.some((sel) => e.target && typeof e.target.closest === "function" && e.target.closest(sel));
      if (!hitPopup) return;
      e.preventDefault();
    },
    { passive: false }
  );
}

function arrangePhotoManagerButtonsAndLabels() {
  const modal = document.getElementById("photoManagerModal");
  if (!modal) return;

  const uploadButtons = Array.from(modal.querySelectorAll("button, label")).filter((el) => {
    if (el.closest("#cartoonAvatarsGrid") || el.closest("#photoManagerPreview")) return false;
    const txt = (el.textContent || "").trim().toLowerCase();
    const onclickAttr = (el.getAttribute("onclick") || "").toLowerCase();
    return (
      txt === "upload photo" ||
      txt === "change photo" ||
      /upload\s*photo|change\s*photo/.test(txt) ||
      onclickAttr.includes("userphotoinput")
    );
  });

  const keepUploadBtn = uploadButtons[0] || null;
  if (keepUploadBtn) {
    keepUploadBtn.textContent = "Upload Photo";
    uploadButtons.slice(1).forEach((dupBtn) => {
      dupBtn.remove();
    });
  }

  const deleteControl = Array.from(modal.querySelectorAll("button")).find(
    (btn) =>
      /delete/i.test(btn.textContent || "") ||
      (btn.getAttribute("onclick") || "").includes("deleteTempPhoto")
  );

  if (keepUploadBtn && deleteControl) {
    let rowWrap = document.getElementById("photoManagerUploadDeleteRow");
    if (!rowWrap) {
      rowWrap = document.createElement("div");
      rowWrap.id = "photoManagerUploadDeleteRow";
      const parent = keepUploadBtn.parentElement;
      if (parent) {
        parent.insertBefore(rowWrap, keepUploadBtn);
      }
    }

    rowWrap.style.cssText =
      "display:flex;flex-direction:row;align-items:stretch;justify-content:space-between;gap:10px;width:100%;margin:8px 0;";

    if (keepUploadBtn.parentElement !== rowWrap) rowWrap.appendChild(keepUploadBtn);
    if (deleteControl.parentElement !== rowWrap) rowWrap.appendChild(deleteControl);

    keepUploadBtn.style.cssText =
      `flex:1;min-height:42px;padding:10px;border-radius:10px;border:1px solid #fdba74;background:${DEFAULT_STRIP_BG_COLOR};color:${DEFAULT_STRIP_TEXT_COLOR};font-size:0.84rem;font-weight:700;display:inline-flex;align-items:center;justify-content:center;text-align:center;cursor:pointer;box-sizing:border-box;margin:0;`;

    deleteControl.textContent = "Delete Photo";
    deleteControl.style.cssText =
      "flex:1;min-height:42px;padding:10px;border-radius:10px;border:1px solid #fecaca;background:#fff5f5;color:#b91c1c;font-size:0.84rem;font-weight:700;display:inline-flex;align-items:center;justify-content:center;text-align:center;cursor:pointer;box-sizing:border-box;margin:0;";
  }
}

function openOrderModal(sectionIdx, itemId) {
  const data = safeWorkingStore();
  const item = data.sections?.[sectionIdx]?.items?.find((i) => i.id === itemId);
  if (!item) return;
  activeOrderItem = item;
  const priceDisplay = typeof formatItemPriceDisplay === "function" ? formatItemPriceDisplay(item) : `₹${item.price || 0}`;
  const titleEl = document.getElementById("modalItemTitle");
  const priceEl = document.getElementById("modalItemPrice");
  if (titleEl) {
    titleEl.textContent = item.name !== undefined && item.name !== null && String(item.name).length > 0
      ? String(item.name)
      : "Item";
  }
  if (priceEl) priceEl.textContent = `Price: ${priceDisplay}`;

  const up = data.userProfile || {};
  const fullName = up.isLoggedIn ? [up.firstName, up.surname].filter(Boolean).join(" ") : "";
  const custEl = document.getElementById("orderCustomer");
  const qtyEl = document.getElementById("orderQty");
  if (custEl) custEl.value = fullName;
  if (qtyEl) qtyEl.value = "1";
  ensureOrderPopupEnhancements(item);
  const orderModal = document.getElementById("orderModal");
  if (orderModal) {
    orderModal.classList.add("active");
    pushPopupBackState();
  }
}

function closeOrderModal() {
  const orderModal = document.getElementById("orderModal");
  if (orderModal) orderModal.classList.remove("active");
  activeOrderItem = null;
  clearPopupBackStateOnManualClose();
}

function confirmOrder() {
  if (!activeOrderItem) return;
  const sData = safeStore();
  if (!Array.isArray(sData.orders)) sData.orders = [];
  if (!sData.userProfile) sData.userProfile = {};

  const delCfg = normalizeDeliveryConfig(safeWorkingStore().deliveryConfig);
  const up = sData.userProfile;
  const loggedInUser = Boolean(up.isLoggedIn && up.otpVerified);
  const defaultName = loggedInUser ? ([up.firstName, up.surname].filter(Boolean).join(" ") || "Customer") : "Customer";
  const customer = (document.getElementById("orderCustomer")?.value || "").trim() || defaultName;
  const qty = Math.max(1, parseInt(document.getElementById("orderQty")?.value || "1", 10) || 1);
  const unitPrice = typeof getNumericItemPrice === "function" ? getNumericItemPrice(activeOrderItem) : (Number(activeOrderItem.price) || 0);
  const subtotal = Number((unitPrice * qty).toFixed(2));
  const deliveryCharge = calculateDeliveryCharge(subtotal, delCfg);
  const amount = Number((subtotal + deliveryCharge).toFixed(2));
  const deliveryAddress = (document.getElementById("orderAddressInput")?.value || (loggedInUser ? up.address : "") || "").trim();
  const paymentMethod = document.getElementById("orderPaymentMethodSelect")?.value || (delCfg.paymentCOD ? "Cash on Delivery (COD)" : "Online / UPI");

  const cleanItemName = activeOrderItem.name !== undefined && activeOrderItem.name !== null && String(activeOrderItem.name).length > 0
    ? String(activeOrderItem.name)
    : "Item";

  sData.orders.push({
    customer,
    customerPhone: loggedInUser ? (up.phone || "") : "",
    customerAddress: deliveryAddress,
    otpVerified: loggedInUser,
    customerPhoto: loggedInUser ? (up.photo || "") : "",
    itemId: activeOrderItem.id,
    itemName: cleanItemName,
    itemPrice: unitPrice,
    itemPriceText: typeof formatItemPriceDisplay === "function" ? formatItemPriceDisplay(activeOrderItem) : `₹${unitPrice}`,
    itemImg: activeOrderItem.img || "",
    qty,
    subtotal,
    deliveryCharge,
    amount,
    paymentMethod,
    deliveryDays: delCfg.deliveryDays,
    deliveryTime: delCfg.deliveryTime
  });

  if (loggedInUser && deliveryAddress) {
    sData.userProfile.address = deliveryAddress;
  }

  safeSaveData();
  closeOrderModal();
  alert(`Order Placed: ${cleanItemName} | Total: ₹${amount} | ${paymentMethod}`);
}

function updateMainAvatarCircleUI() {
  placeAvatarCircleAtTop();
  const trigger = document.getElementById("avatarCircleTrigger");
  if (!trigger) return;
  if (draftPhoto) {
    trigger.classList.add("has-img");
    trigger.innerHTML = `<img src="${draftPhoto}" alt="" style="width:100%;height:100%;object-fit:cover;object-position:center;transform:none;" />`;
  } else {
    trigger.classList.remove("has-img");
    trigger.innerHTML = `<span class="plus-sign-icon">+</span>`;
  }
}

function syncSendOtpButtonState() {
  const sendBtn = document.getElementById("sendOtpBtn");
  if (!sendBtn) return;
  const shouldDisable = Boolean(isOtpTimerRunning || hasSentOtpOnce);
  sendBtn.disabled = shouldDisable;
  sendBtn.style.opacity = shouldDisable ? "0.6" : "1";
  sendBtn.style.cursor = shouldDisable ? "not-allowed" : "pointer";
  syncSendOtpVisibilityOnPassword();
}

function setSendOtpButtonGlowState(isActiveGreen) {
  const sendBtn = document.getElementById("sendOtpBtn");
  if (!sendBtn) return;

  if (isActiveGreen && !hasSentOtpOnce) {
    sendBtn.classList.add("otp-ready-on");
    sendBtn.style.setProperty("background", "#16A34A", "important");
    sendBtn.style.setProperty("background-color", "#16A34A", "important");
    sendBtn.style.setProperty("color", "#FFFFFF", "important");
    sendBtn.style.setProperty("border", "1px solid #15803D", "important");
    sendBtn.style.setProperty("box-shadow", "none", "important");
    sendBtn.style.setProperty("filter", "none", "important");
  } else {
    sendBtn.classList.remove("otp-ready-on");
    sendBtn.style.setProperty("background", "#DCFCE7", "important");
    sendBtn.style.setProperty("background-color", "#DCFCE7", "important");
    sendBtn.style.setProperty("color", "#166534", "important");
    sendBtn.style.setProperty("border", "1px solid #86EFAC", "important");
    sendBtn.style.removeProperty("box-shadow");
    sendBtn.style.removeProperty("filter");
  }
  syncSendOtpButtonState();
}

function syncSendOtpButtonGlowOnNumber() {
  const phoneEl = document.getElementById("userPhone");
  if (!phoneEl) return;
  setSendOtpButtonGlowState(isValidIndianMobileNumber(phoneEl.value) && !hasSentOtpOnce);
}

function setVerifyOtpButtonOnState(isOn) {
  const btn = document.getElementById("verifyOtpBtn");
  if (!btn) return;
  btn.disabled = !isOn;
  btn.style.cursor = isOn ? "pointer" : "not-allowed";
  btn.style.opacity = isOn ? "1" : "0.65";

  if (isOn) {
    btn.classList.add("otp-verify-on");
    btn.style.setProperty("background", "#16A34A", "important");
    btn.style.setProperty("background-color", "#16A34A", "important");
    btn.style.setProperty("color", "#FFFFFF", "important");
    btn.style.setProperty("border", "1px solid #15803D", "important");
    btn.style.setProperty("box-shadow", "none", "important");
    btn.style.setProperty("filter", "none", "important");
  } else {
    resetVerifyOtpButtonStyle();
    btn.disabled = true;
    btn.style.cursor = "not-allowed";
    btn.style.opacity = "0.65";
  }
}

function syncVerifyOtpButtonOnInput() {
  const otpEl = document.getElementById("userOtpInput");
  if (!otpEl) return;
  const code = otpEl.value.trim();
  setVerifyOtpButtonOnState(code.length >= 4);
}

function setAgainSendOtpVisibility(isVisible) {
  const btn = document.getElementById("againSendOtpBtn");
  if (!btn) return;
  btn.style.display = isVisible ? "inline-flex" : "none";
  if (isVisible) {
    resetAgainSendOtpButtonStyle();
  }
  syncSendOtpButtonState();
}

function flashOtpButtonGreenOn(btn) {
  if (!btn) return;
  btn.style.setProperty("background", "#16A34A", "important");
  btn.style.setProperty("background-color", "#16A34A", "important");
  btn.style.setProperty("color", "#FFFFFF", "important");
  btn.style.setProperty("border", "1px solid #15803D", "important");
  btn.style.setProperty("box-shadow", "none", "important");
  btn.style.setProperty("filter", "none", "important");
  btn.style.setProperty("transform", "scale(0.97)", "important");
}

function resetVerifyOtpButtonStyle() {
  const btn = document.getElementById("verifyOtpBtn");
  if (!btn) return;
  btn.classList.remove("otp-verify-on");
  btn.style.setProperty("background", "#DCFCE7", "important");
  btn.style.setProperty("background-color", "#DCFCE7", "important");
  btn.style.setProperty("color", "#166534", "important");
  btn.style.setProperty("border", "1px solid #86EFAC", "important");
  btn.style.removeProperty("box-shadow");
  btn.style.removeProperty("filter");
  btn.style.removeProperty("transform");
}

function resetAgainSendOtpButtonStyle() {
  const btn = document.getElementById("againSendOtpBtn");
  if (!btn) return;
  btn.style.setProperty("padding", "6px 10px", "important");
  btn.style.setProperty("border-radius", "8px", "important");
  btn.style.setProperty("font-size", "0.76rem", "important");
  btn.style.setProperty("font-weight", "700", "important");
  btn.style.setProperty("cursor", "pointer", "important");
  btn.style.setProperty("align-items", "center", "important");
  btn.style.setProperty("justify-content", "center", "important");
  btn.style.setProperty("background", "#DCFCE7", "important");
  btn.style.setProperty("background-color", "#DCFCE7", "important");
  btn.style.setProperty("color", "#166534", "important");
  btn.style.setProperty("border", "1px solid #86EFAC", "important");
  btn.style.removeProperty("box-shadow");
  btn.style.removeProperty("filter");
  btn.style.removeProperty("transform");
}

function setOtpStripVisibility(isVisible) {
  const strip = document.getElementById("otpStripPopup");
  if (!strip) return;
  if (isVisible) {
    strip.classList.add("active");
    strip.style.display = "flex";
    syncVerifyOtpButtonOnInput();
    setAgainSendOtpVisibility(false);
  } else {
    strip.classList.remove("active");
    strip.style.display = "none";
    setAgainSendOtpVisibility(false);
  }
}

function syncLinkedAccountLabels() {
  const gLbl = document.getElementById("linkGoogleLabel");
  const fLbl = document.getElementById("linkFacebookLabel");
  if (gLbl) gLbl.textContent = "Google";
  if (fLbl) fLbl.textContent = "Facebook";
}

function syncRegistrationViewMode() {
  ensureUserAddressInputInForm();
  attachLockToNumberBox();
  const up = safeStore().userProfile || {};
  const isLoggedInAccount = Boolean(up.isLoggedIn && up.otpVerified && up.phone);
  const isVerifiedNumber = Boolean(up.otpVerified && up.phone);
  const isEditMode = Boolean(isLoggedInAccount && isProfileEditUnlocked);
  const canEditFields = !isLoggedInAccount || isEditMode;

  const firstEl = document.getElementById("userFirstName");
  const surEl = document.getElementById("userSurname");
  const ageEl = document.getElementById("userAge");
  const genEl = document.getElementById("userGender");
  const addrEl = document.getElementById("userAddress");
  const phoneEl = document.getElementById("userPhone");
  const avatarTrigger = document.getElementById("avatarCircleTrigger");

  if (firstEl) firstEl.disabled = !canEditFields;
  if (surEl) surEl.disabled = !canEditFields;
  if (ageEl) ageEl.disabled = !canEditFields;
  if (genEl) genEl.disabled = !canEditFields;
  if (addrEl) addrEl.disabled = !canEditFields;
  if (phoneEl) phoneEl.disabled = isLoggedInAccount ? true : !canEditFields;
  if (avatarTrigger) {
    avatarTrigger.style.pointerEvents = canEditFields ? "auto" : "none";
  }

  const editBtn = document.getElementById("editProfileModeBtn");
  const formActions = document.getElementById("registrationFormActions");
  const loggedActions = document.getElementById("loggedInProfileActions");
  const loginBtn = document.getElementById("openLoginPopupBtn");
  const logoutBtn = document.getElementById("logoutAccountBtn");
  const linkedRow = document.getElementById("linkedAccountsRow");

  if (editBtn) {
    editBtn.style.display = isLoggedInAccount && !isProfileEditUnlocked ? "inline-flex" : "none";
  }
  if (formActions) {
    formActions.style.display = canEditFields ? "flex" : "none";
  }
  if (loggedActions) {
    loggedActions.style.display = isLoggedInAccount && !isProfileEditUnlocked ? "flex" : "none";
  }
  if (loginBtn) {
    loginBtn.style.display = (isEditMode || isLoggedInAccount || isVerifiedNumber) ? "none" : "inline-flex";
  }
  if (logoutBtn) {
    logoutBtn.style.display = isLoggedInAccount ? "inline-flex" : "none";
  }
  if (linkedRow) {
    linkedRow.style.display = isEditMode ? "none" : "flex";
  }

  if (isEditMode || isLoggedInAccount) {
    setPasswordPopupVisibility(false);
    const sendBtn = document.getElementById("sendOtpBtn");
    if (sendBtn) sendBtn.style.display = "none";
  } else {
    setPasswordPopupVisibility(!isVerifiedNumber);
  }

  syncNumberBoxLockState();
  cleanPopupLabelsAndTitles();
  syncLinkedAccountLabels();
}

function enableProfileEditMode() {
  isProfileEditUnlocked = true;
  hasSentOtpOnce = false;
  syncRegistrationViewMode();
}

function populateRegistrationFieldsFromProfile(profileObj) {
  populateAgeDropdownList();
  ensureUserAddressInputInForm();
  attachLockToNumberBox();
  const up = profileObj || {};
  const activeSession = Boolean(up.isLoggedIn && up.otpVerified && up.phone);

  draftPhoto = activeSession ? (up.photo || "") : "";
  updateMainAvatarCircleUI();

  const firstEl = document.getElementById("userFirstName");
  const surEl = document.getElementById("userSurname");
  const ageEl = document.getElementById("userAge");
  const genEl = document.getElementById("userGender");
  const addrEl = document.getElementById("userAddress");
  const phoneEl = document.getElementById("userPhone");
  const passEl = document.getElementById("userPassword");

  if (firstEl) firstEl.value = activeSession ? (up.firstName || "") : "";
  if (surEl) surEl.value = activeSession ? (up.surname || "") : "";
  if (ageEl) ageEl.value = activeSession ? normalizeValidAgeValue(up.age || "") : "";
  if (genEl) genEl.value = activeSession ? (up.gender || "") : "";
  if (addrEl) addrEl.value = activeSession ? (up.address || "") : "";
  if (phoneEl) phoneEl.value = activeSession ? extractIndianTenDigits(up.phone || "") : "";
  if (passEl) {
    passEl.value = activeSession ? normalizePasswordValue(up.password || "") : "";
  }
  resetEyeButtonToHidden("userPassword", "toggleUserPasswordEyeBtn");

  syncSendOtpButtonGlowOnNumber();

  const sendBtn = document.getElementById("sendOtpBtn");
  const badge = document.getElementById("phoneVerifiedBadge");
  if (sendBtn && badge) {
    if (activeSession) {
      sendBtn.style.display = "none";
      badge.textContent = "Number Verified";
    } else {
      badge.textContent = "";
      syncSendOtpVisibilityOnPassword();
    }
  }
  syncSendOtpButtonState();
  syncRegistrationViewMode();
}

function openRegistrationPopup() {
  populateAgeDropdownList();
  ensureUserAddressInputInForm();
  attachLockToNumberBox();
  const modal = document.getElementById("userProfileModal");
  if (!modal) return;
  const wasActive = modal.classList.contains("active");
  const up = safeStore().userProfile || {};
  againSendOtpCount = 0;
  isOtpTimerRunning = false;
  hasSentOtpOnce = false;
  isProfileEditUnlocked = false;
  isUserPhoneLocked = false;

  populateRegistrationFieldsFromProfile(up);

  const otpInput = document.getElementById("userOtpInput");
  if (otpInput) {
    otpInput.value = "";
    otpInput.oninput = syncVerifyOtpButtonOnInput;
  }
  syncVerifyOtpButtonOnInput();

  const statusEl = document.getElementById("otpStatusMsg");
  if (statusEl) statusEl.textContent = "";
  setOtpStripVisibility(false);
  clearInterval(otpCountdownInterval);

  modal.classList.add("active");
  cleanPopupLabelsAndTitles();
  syncUserPopupBackdropScrollLock();
  if (!wasActive) pushPopupBackState();
}

function closeLoggedInProfilePopup() {
  clearInterval(otpCountdownInterval);
  isOtpTimerRunning = false;
  isProfileEditUnlocked = false;
  const modal = document.getElementById("userProfileModal");
  if (modal) modal.classList.remove("active");
  syncUserPopupBackdropScrollLock();
  clearPopupBackStateOnManualClose();
  if (document.body?.getAttribute("data-page") !== "store") {
    window.location.href = "index.html";
  }
}

function finishWithoutSavingRegistration() {
  clearInterval(otpCountdownInterval);
  isOtpTimerRunning = false;
  isProfileEditUnlocked = false;
  const up = safeStore().userProfile || {};
  draftPhoto = up.isLoggedIn && up.photo ? up.photo : "";
  const modal = document.getElementById("userProfileModal");
  if (modal) modal.classList.remove("active");
  syncUserPopupBackdropScrollLock();
  clearPopupBackStateOnManualClose();
  if (document.body?.getAttribute("data-page") !== "store") {
    window.location.href = "index.html";
  }
}

function isNumberOtpVerifiedForCancelConfirm() {
  const up = safeStore().userProfile || {};
  const enteredPhone = (document.getElementById("userPhone")?.value || "").trim();
  const formattedEntered = formatIndianPhoneWithPrefix(enteredPhone);
  const savedPhone = formatIndianPhoneWithPrefix(up.phone || "");
  return Boolean(up.otpVerified && formattedEntered && formattedEntered === savedPhone);
}

function cancelRegistrationPopup() {
  if (!isNumberOtpVerifiedForCancelConfirm()) {
    finishWithoutSavingRegistration();
    return;
  }

  showCancelConfirmPopup(
    () => {
      saveUserProfile();
    },
    () => {
      finishWithoutSavingRegistration();
    }
  );
}

function logoutUserAccount() {
  clearInterval(otpCountdownInterval);
  isOtpTimerRunning = false;
  hasSentOtpOnce = false;
  isProfileEditUnlocked = false;
  isUserPhoneLocked = false;
  draftPhoto = "";

  const sData = safeStore();
  if (!Array.isArray(sData.activeUsers)) sData.activeUsers = [];

  const prev = sData.userProfile || {};
  if (prev.otpVerified && prev.phone) {
    const accKey = `user-${prev.phone}`;
    const existingIdx = sData.activeUsers.findIndex(
      (u) => u.key === accKey || formatIndianPhoneWithPrefix(u.phone || "") === prev.phone
    );
    const savedCopy = { ...prev, key: accKey, isLoggedIn: false };
    if (existingIdx >= 0) {
      sData.activeUsers[existingIdx] = savedCopy;
    } else {
      sData.activeUsers.unshift(savedCopy);
    }
  }

  sData.userProfile = {
    fixedRegistration: true,
    isLoggedIn: false,
    photo: "",
    firstName: "",
    surname: "",
    age: "",
    gender: "",
    address: "",
    phone: "",
    password: "",
    otpVerified: false,
    provider: "",
    linkedProviders: []
  };
  safeSaveData();

  populateRegistrationFieldsFromProfile(sData.userProfile);
  const otpInput = document.getElementById("userOtpInput");
  if (otpInput) otpInput.value = "";
  const statusEl = document.getElementById("otpStatusMsg");
  if (statusEl) statusEl.textContent = "";
  setOtpStripVisibility(false);

  ["userProfileModal", "userLoginModal", "permissionModal", "photoManagerModal", "orderModal"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.classList.remove("active");
  });
  const editorEl = document.getElementById("userStylishPhotoEditorModal");
  if (editorEl) editorEl.remove();

  syncUserPopupBackdropScrollLock();
  clearPopupBackStateOnManualClose();

  if (typeof renderSections === "function") renderSections();
  if (typeof applyBoxSizeStyles === "function") applyBoxSizeStyles();

  if (document.body?.getAttribute("data-page") !== "store") {
    window.location.href = "index.html";
  }
}

function syncLoginButtonState() {
  const phoneEl = document.getElementById("loginPhoneInput");
  const passEl = document.getElementById("loginPasswordInput");
  const loginBtn = document.getElementById("loginSubmitBtn");
  if (!loginBtn) return;

  if (passEl) enforceEightCharPasswordCap(passEl);

  const phoneOk = phoneEl ? isValidIndianMobileNumber(phoneEl.value.trim()) : false;
  const passOk = passEl ? normalizePasswordValue(passEl.value).trim().length > 0 : false;
  const isReady = Boolean(phoneOk && passOk);

  loginBtn.disabled = !isReady;
  if (isReady) {
    loginBtn.style.setProperty("background", "#DC2626", "important");
    loginBtn.style.setProperty("background-color", "#DC2626", "important");
    loginBtn.style.setProperty("color", "#FFFFFF", "important");
    loginBtn.style.setProperty("border", "1px solid #B91C1C", "important");
    loginBtn.style.setProperty("opacity", "1", "important");
    loginBtn.style.setProperty("cursor", "pointer", "important");
  } else {
    loginBtn.style.setProperty("background", "#E2E8F0", "important");
    loginBtn.style.setProperty("background-color", "#E2E8F0", "important");
    loginBtn.style.setProperty("color", "#64748B", "important");
    loginBtn.style.setProperty("border", "1px solid #CBD5E1", "important");
    loginBtn.style.setProperty("opacity", "0.75", "important");
    loginBtn.style.setProperty("cursor", "not-allowed", "important");
  }
}

function resetForgotPasswordSubViews() {
  clearInterval(forgotOtpTimerInterval);
  isForgotTimerRunning = false;
  forgotTargetPhone = "";
  forgotPendingNewPassword = "";
  forgotOtpVerifiedFlag = false;

  const mainView = document.getElementById("loginMainView");
  const recView = document.getElementById("forgotRecoveryView");
  const sendOtpBtn = document.getElementById("forgotSendOtpBtn");
  const otpBox = document.getElementById("forgotOtpBox");
  const againBtn = document.getElementById("forgotAgainSendOtpBtn");
  const otpInput = document.getElementById("forgotOtpInput");
  const newPassInput = document.getElementById("forgotNewPasswordInput");
  const numDispInput = document.getElementById("forgotNumberDisplayInput");
  const statusEl = document.getElementById("forgotOtpStatusMsg");

  if (mainView) mainView.style.display = "block";
  if (recView) recView.style.display = "none";
  if (sendOtpBtn) sendOtpBtn.style.display = "";
  if (otpBox) otpBox.style.display = "none";
  if (againBtn) againBtn.style.display = "none";
  if (otpInput) otpInput.value = "";
  if (newPassInput) newPassInput.value = "";
  if (numDispInput) numDispInput.value = "";
  if (statusEl) statusEl.textContent = "";
  resetEyeButtonToHidden("forgotNewPasswordInput", "toggleForgotPasswordEyeBtn");
  cleanPopupLabelsAndTitles();
}

function backToLoginMainFromForgot() {
  resetForgotPasswordSubViews();
  syncLoginButtonState();
}

function openUserLoginPopup() {
  const authCfg = normalizeAuthServicesConfig(safeWorkingStore().authServices);
  if (!authCfg.loginEnabled) {
    showDemoAlertPopup("Login is currently disabled by store owner");
    return;
  }

  const regModal = document.getElementById("userProfileModal");
  if (regModal) regModal.classList.remove("active");

  resetForgotPasswordSubViews();

  const loginModal = document.getElementById("userLoginModal");
  if (!loginModal) return;

  const loginPhoneEl = document.getElementById("loginPhoneInput");
  const loginPassEl = document.getElementById("loginPasswordInput");

  if (loginPhoneEl) {
    loginPhoneEl.value = "";
  }
  if (loginPassEl) {
    loginPassEl.value = "";
  }
  resetEyeButtonToHidden("loginPasswordInput", "toggleLoginPasswordEyeBtn");
  syncLoginButtonState();

  loginModal.classList.add("active");
  cleanPopupLabelsAndTitles();
  syncUserPopupBackdropScrollLock();
  pushPopupBackState();
}

function closeUserLoginPopup() {
  resetForgotPasswordSubViews();

  const loginModal = document.getElementById("userLoginModal");
  if (loginModal) loginModal.classList.remove("active");

  const regModal = document.getElementById("userProfileModal");
  if (regModal) regModal.classList.add("active");
  cleanPopupLabelsAndTitles();
  syncUserPopupBackdropScrollLock();
}

function getRegisteredAccountsByPhone(phoneRaw) {
  const targetPhone = formatIndianPhoneWithPrefix(phoneRaw);
  if (!targetPhone) return [];

  const sData = safeStore();
  const users = Array.isArray(sData.activeUsers) ? sData.activeUsers : [];
  const matches = [];

  users.forEach((u) => {
    if (u && formatIndianPhoneWithPrefix(u.phone || "") === targetPhone && u.otpVerified) {
      matches.push(u);
    }
  });

  const cur = sData.userProfile || {};
  if (cur && formatIndianPhoneWithPrefix(cur.phone || "") === targetPhone && cur.otpVerified) {
    matches.push(cur);
  }

  return matches;
}

function startForgotOtpTimer(seconds = 30) {
  clearInterval(forgotOtpTimerInterval);
  isForgotTimerRunning = true;
  let left = seconds;

  const timerEl = document.getElementById("forgotOtpTimerText");
  const againBtn = document.getElementById("forgotAgainSendOtpBtn");
  if (timerEl) timerEl.textContent = `${left}s`;
  if (againBtn) againBtn.style.display = "none";

  forgotOtpTimerInterval = setInterval(() => {
    left -= 1;
    if (left <= 0) {
      clearInterval(forgotOtpTimerInterval);
      isForgotTimerRunning = false;
      if (timerEl) timerEl.textContent = "0s";
      const statusEl = document.getElementById("forgotOtpStatusMsg");
      if (statusEl) statusEl.textContent = "Time expired.";
      if (againBtn) {
        againBtn.style.display = "inline-flex";
        againBtn.style.padding = "6px 10px";
        againBtn.style.borderRadius = "8px";
        againBtn.style.fontSize = "0.76rem";
        againBtn.style.fontWeight = "700";
        againBtn.style.cursor = "pointer";
        againBtn.style.background = "#DCFCE7";
        againBtn.style.color = "#166534";
        againBtn.style.border = "1px solid #86EFAC";
      }
    } else if (timerEl) {
      timerEl.textContent = `${left}s`;
    }
  }, 1000);
}

function startForgotPasswordFlow() {
  const authCfg = normalizeAuthServicesConfig(safeWorkingStore().authServices);
  if (!authCfg.forgotPasswordEnabled) {
    showDemoAlertPopup("Forgot password is currently disabled by store owner");
    return;
  }

  const phoneEl = document.getElementById("loginPhoneInput");
  const rawPhone = phoneEl ? phoneEl.value.trim() : "";

  if (!rawPhone) {
    showFlashNoticePopup("Enter number", 1200);
    return;
  }

  if (!isValidIndianMobileNumber(rawPhone)) {
    showFlashNoticePopup("Not Registration number", 1200);
    return;
  }

  const matches = getRegisteredAccountsByPhone(rawPhone);
  if (matches.length === 0) {
    showFlashNoticePopup("Not Registration number", 1200);
    return;
  }

  const maxAttempts = typeof MAX_FORGOT_ATTEMPTS_PER_DAY !== "undefined" ? MAX_FORGOT_ATTEMPTS_PER_DAY : 3;
  const quota = readForgotQuotaRecord(rawPhone);
  if (quota.count >= maxAttempts) {
    const leftText = formatRemainingCooldown(quota.windowStart);
    showDemoAlertPopup(`Daily limit of 3 Forgot Password attempts reached. Try again after 24 hours (${leftText} left).`);
    return;
  }

  forgotTargetPhone = formatIndianPhoneWithPrefix(rawPhone);
  forgotRealResendCount = 0;
  forgotPendingNewPassword = "";
  forgotOtpVerifiedFlag = false;

  const mainView = document.getElementById("loginMainView");
  const recView = document.getElementById("forgotRecoveryView");
  const sendOtpBtn = document.getElementById("forgotSendOtpBtn");
  const numDispInput = document.getElementById("forgotNumberDisplayInput");
  const newPassInput = document.getElementById("forgotNewPasswordInput");
  const otpBox = document.getElementById("forgotOtpBox");
  const otpInput = document.getElementById("forgotOtpInput");
  const statusEl = document.getElementById("forgotOtpStatusMsg");

  if (mainView) mainView.style.display = "none";
  if (recView) recView.style.display = "flex";
  if (sendOtpBtn) sendOtpBtn.style.display = "";
  if (numDispInput) numDispInput.value = extractIndianTenDigits(forgotTargetPhone);
  if (newPassInput) newPassInput.value = "";
  resetEyeButtonToHidden("forgotNewPasswordInput", "toggleForgotPasswordEyeBtn");
  if (otpBox) otpBox.style.display = "none";
  if (otpInput) otpInput.value = "";
  if (statusEl) statusEl.textContent = "";
  cleanPopupLabelsAndTitles();
}

function sendOtpForForgotNewPassword() {
  if (!forgotTargetPhone) return;
  const maxAttempts = typeof MAX_FORGOT_ATTEMPTS_PER_DAY !== "undefined" ? MAX_FORGOT_ATTEMPTS_PER_DAY : 3;
  const quota = readForgotQuotaRecord(forgotTargetPhone);
  if (quota.count >= maxAttempts) {
    const leftText = formatRemainingCooldown(quota.windowStart);
    showDemoAlertPopup(`Daily limit of 3 Forgot Password attempts reached. Try again after 24 hours (${leftText} left).`);
    return;
  }

  const newPassInput = document.getElementById("forgotNewPasswordInput");
  if (newPassInput) enforceEightCharPasswordCap(newPassInput);
  const newPass = newPassInput ? normalizePasswordValue(newPassInput.value).trim() : "";

  if (!newPass) {
    showDemoAlertPopup("Please enter a new password");
    return;
  }

  consumeForgotAttempt(forgotTargetPhone);
  forgotPendingNewPassword = normalizePasswordValue(newPass);
  forgotRealResendCount = 0;

  const sendOtpBtn = document.getElementById("forgotSendOtpBtn");
  const otpBox = document.getElementById("forgotOtpBox");
  const otpInput = document.getElementById("forgotOtpInput");
  const statusEl = document.getElementById("forgotOtpStatusMsg");

  if (sendOtpBtn) sendOtpBtn.style.display = "none";
  if (otpBox) otpBox.style.display = "flex";
  if (otpInput) otpInput.value = "";
  if (statusEl) statusEl.textContent = "OTP sent (Demo OTP: 1234)";

  startForgotOtpTimer(30);
}

function againSendForgotOtp() {
  if (isForgotTimerRunning) return;
  if (!forgotTargetPhone) return;

  if (forgotRealResendCount < 3) {
    forgotRealResendCount += 1;
  }

  const againBtn = document.getElementById("forgotAgainSendOtpBtn");
  const otpInput = document.getElementById("forgotOtpInput");
  const statusEl = document.getElementById("forgotOtpStatusMsg");

  if (againBtn) againBtn.style.display = "none";
  if (otpInput) otpInput.value = "";
  if (statusEl) statusEl.textContent = "OTP sent (Demo OTP: 1234)";

  startForgotOtpTimer(30);
}

function verifyForgotPasswordOtp() {
  const otpInput = document.getElementById("forgotOtpInput");
  const code = otpInput ? otpInput.value.trim() : "";
  if (code.length < 4) return;

  clearInterval(forgotOtpTimerInterval);
  isForgotTimerRunning = false;
  forgotOtpVerifiedFlag = true;
  isProfileEditUnlocked = false;

  const sData = safeStore();
  const matches = getRegisteredAccountsByPhone(forgotTargetPhone);
  const acc = matches[0] || sData.userProfile || {};
  const finalPass = normalizePasswordValue(forgotPendingNewPassword || acc.password || "");
  const linkedList = Array.isArray(acc.linkedProviders) ? [...acc.linkedProviders] : (acc.provider ? [acc.provider] : []);

  const users = Array.isArray(sData.activeUsers) ? sData.activeUsers : [];
  users.forEach((u) => {
    if (u && formatIndianPhoneWithPrefix(u.phone || "") === forgotTargetPhone) {
      if (finalPass) u.password = finalPass;
      u.otpVerified = true;
      u.isLoggedIn = true;
    }
  });

  const restoredProfile = {
    fixedRegistration: true,
    isLoggedIn: true,
    photo: acc.photo || "",
    firstName: acc.firstName || "",
    surname: acc.surname || "",
    age: normalizeValidAgeValue(acc.age || ""),
    gender: acc.gender || "",
    address: acc.address || "",
    phone: forgotTargetPhone,
    password: finalPass,
    otpVerified: true,
    provider: acc.provider || linkedList[0] || "",
    linkedProviders: linkedList
  };

  sData.userProfile = restoredProfile;
  safeSaveData();

  resetForgotPasswordSubViews();
  const loginModal = document.getElementById("userLoginModal");
  if (loginModal) loginModal.classList.remove("active");
  clearPopupBackStateOnManualClose();

  populateRegistrationFieldsFromProfile(restoredProfile);
  const regModal = document.getElementById("userProfileModal");
  if (regModal) regModal.classList.add("active");
  cleanPopupLabelsAndTitles();
  syncUserPopupBackdropScrollLock();

  if (typeof renderSections === "function") renderSections();
  if (typeof applyBoxSizeStyles === "function") applyBoxSizeStyles();
}

function findRegisteredUserAccount(phoneRaw, passwordRaw) {
  const targetPhone = formatIndianPhoneWithPrefix(phoneRaw);
  const enteredPass = normalizePasswordValue(passwordRaw);
  if (!targetPhone) {
    return { status: "invalid_phone" };
  }
  if (!enteredPass) {
    return { status: "missing_password" };
  }

  const candidates = getRegisteredAccountsByPhone(phoneRaw);
  if (candidates.length === 0) {
    return { status: "not_registered" };
  }

  const matched = candidates.find((acc) => normalizePasswordValue(acc.password || "") === enteredPass);
  if (!matched) {
    return { status: "wrong_password" };
  }

  return { status: "ok", account: matched };
}

function submitUserLogin() {
  const phoneEl = document.getElementById("loginPhoneInput");
  const passEl = document.getElementById("loginPasswordInput");
  if (passEl) enforceEightCharPasswordCap(passEl);

  const phoneVal = phoneEl ? phoneEl.value.trim() : "";
  const passVal = passEl ? normalizePasswordValue(passEl.value) : "";

  const result = findRegisteredUserAccount(phoneVal, passVal);
  if (result.status === "invalid_phone") {
    showDemoAlertPopup("Enter valid 10-digit mobile number");
    return;
  }
  if (result.status === "missing_password") {
    showDemoAlertPopup("Enter password");
    return;
  }
  if (result.status === "not_registered") {
    showDemoAlertPopup("Number is not registered");
    return;
  }
  if (result.status === "wrong_password") {
    showDemoAlertPopup("Incorrect password");
    return;
  }

  isProfileEditUnlocked = false;
  const sData = safeStore();
  const acc = result.account || {};
  const linkedList = Array.isArray(acc.linkedProviders) ? [...acc.linkedProviders] : (acc.provider ? [acc.provider] : []);
  const restoredProfile = {
    fixedRegistration: true,
    isLoggedIn: true,
    photo: acc.photo || "",
    firstName: acc.firstName || "",
    surname: acc.surname || "",
    age: normalizeValidAgeValue(acc.age || ""),
    gender: acc.gender || "",
    address: acc.address || "",
    phone: formatIndianPhoneWithPrefix(acc.phone || phoneVal),
    password: normalizePasswordValue(acc.password || passVal),
    otpVerified: true,
    provider: acc.provider || linkedList[0] || "",
    linkedProviders: linkedList
  };

  sData.userProfile = restoredProfile;
  safeSaveData();

  resetForgotPasswordSubViews();
  const loginModal = document.getElementById("userLoginModal");
  if (loginModal) loginModal.classList.remove("active");
  clearPopupBackStateOnManualClose();

  populateRegistrationFieldsFromProfile(restoredProfile);
  const regModal = document.getElementById("userProfileModal");
  if (regModal) regModal.classList.add("active");
  cleanPopupLabelsAndTitles();
  syncUserPopupBackdropScrollLock();

  if (typeof renderSections === "function") renderSections();
  if (typeof applyBoxSizeStyles === "function") applyBoxSizeStyles();
}

function handleAvatarCircleClick() {
  const authCfg = normalizeAuthServicesConfig(safeWorkingStore().authServices);
  if (!authCfg.photoUploadEnabled) {
    showDemoAlertPopup("Photo upload is currently disabled by store owner");
    return;
  }

  if (safeStore().mediaPermissionGranted) {
    openPhotoManagerModal();
  } else {
    const profileModal = document.getElementById("userProfileModal");
    if (profileModal) profileModal.classList.remove("active");
    const permModal = document.getElementById("permissionModal");
    if (permModal) {
      const wasActive = permModal.classList.contains("active");
      permModal.classList.add("active");
      syncUserPopupBackdropScrollLock();
      if (!wasActive) pushPopupBackState();
    }
  }
}

function denyMediaPermission() {
  const permModal = document.getElementById("permissionModal");
  if (permModal) permModal.classList.remove("active");

  const profileModal = document.getElementById("userProfileModal");
  if (profileModal) profileModal.classList.add("active");
  cleanPopupLabelsAndTitles();

  syncUserPopupBackdropScrollLock();
  clearPopupBackStateOnManualClose();
}

function allowMediaPermission() {
  const sData = safeStore();
  sData.mediaPermissionGranted = true;
  safeSaveData();
  const permModal = document.getElementById("permissionModal");
  if (permModal) permModal.classList.remove("active");
  clearPopupBackStateOnManualClose();
  openPhotoManagerModal();
}

function openPhotoManagerModal() {
  const profileModal = document.getElementById("userProfileModal");
  if (profileModal) profileModal.classList.remove("active");

  tempManagerPhoto = draftPhoto;
  renderPhotoManagerPreview();
  buildCartoonAvatarsGrid();
  arrangePhotoManagerButtonsAndLabels();
  const managerModal = document.getElementById("photoManagerModal");
  if (managerModal) {
    const wasActive = managerModal.classList.contains("active");
    managerModal.classList.add("active");
    syncUserPopupBackdropScrollLock();
    if (!wasActive) pushPopupBackState();
  }
}

function closePhotoManagerModal() {
  const managerModal = document.getElementById("photoManagerModal");
  if (managerModal) managerModal.classList.remove("active");

  const profileModal = document.getElementById("userProfileModal");
  if (profileModal) profileModal.classList.add("active");
  cleanPopupLabelsAndTitles();
  syncUserPopupBackdropScrollLock();
  clearPopupBackStateOnManualClose();
}

function renderPhotoManagerPreview() {
  const preview = document.getElementById("photoManagerPreview");
  if (!preview) return;
  if (tempManagerPhoto) {
    preview.classList.add("has-img");
    preview.innerHTML = `<img src="${tempManagerPhoto}" alt="" style="width:100%;height:100%;object-fit:cover;object-position:center;transform:none;" />`;
  } else {
    preview.classList.remove("has-img");
    preview.innerHTML = `<span class="plus-sign-icon">+</span>`;
  }
  arrangePhotoManagerButtonsAndLabels();
}

function buildCartoonAvatarsGrid() {
  const grid = document.getElementById("cartoonAvatarsGrid");
  if (!grid || typeof CARTOON_AVATARS === "undefined") return;
  grid.innerHTML = "";
  CARTOON_AVATARS.forEach((url) => {
    const img = document.createElement("img");
    img.src = url;
    img.alt = "";
    img.className = "avatar-choice" + (tempManagerPhoto === url ? " selected" : "");
    img.style.transform = "none";
    img.onclick = () => {
      tempManagerPhoto = url;
      renderPhotoManagerPreview();
      buildCartoonAvatarsGrid();
    };
    grid.appendChild(img);
  });
  arrangePhotoManagerButtonsAndLabels();
}

function openStylishUserPhotoCropEditor(dataUrl, outSize = 400) {
  return new Promise((resolve) => {
    if (!dataUrl) return resolve(null);

    const existing = document.getElementById("userStylishPhotoEditorModal");
    if (existing) existing.remove();

    const modal = document.createElement("div");
    modal.id = "userStylishPhotoEditorModal";
    modal.style.cssText =
      "position:fixed;inset:0;z-index:99999;background:rgba(15,23,42,0.72);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:14px;touch-action:none;";

    const card = document.createElement("div");
    card.style.cssText =
      "width:100%;max-width:356px;background:#FFFFFF;border-radius:20px;overflow:hidden;box-shadow:0 20px 44px rgba(15,23,42,0.38);border:1px solid #e2e8f0;display:flex;flex-direction:column;touch-action:none;";

    const canvasArea = document.createElement("div");
    canvasArea.style.cssText =
      "width:100%;height:264px;position:relative;overflow:hidden;touch-action:none;background:radial-gradient(circle at center,#334155 0%,#0f172a 100%);display:flex;align-items:center;justify-content:center;";

    const imgEl = document.createElement("img");
    imgEl.alt = "";
    imgEl.draggable = false;
    imgEl.style.cssText =
      "position:absolute;transform-origin:0 0;cursor:grab;user-select:none;-webkit-user-select:none;max-width:none;max-height:none;will-change:transform;z-index:5;display:block;";

    const frameSize = 196;

    const frameBox = document.createElement("div");
    frameBox.style.cssText =
      `width:${frameSize}px;height:${frameSize}px;border-radius:50%;border:2.5px solid #ffffff;box-shadow:0 0 0 9999px rgba(2,6,23,0.62),0 0 0 1px rgba(255,255,255,0.28);position:relative;pointer-events:none;z-index:10;`;

    canvasArea.appendChild(imgEl);
    canvasArea.appendChild(frameBox);

    const bottomBar = document.createElement("div");
    bottomBar.className = "editor-bottom-bar";
    bottomBar.style.cssText =
      "padding:12px 16px;background:#ffffff;border-top:1px solid #e2e8f0;display:flex;justify-content:space-between;align-items:center;gap:10px;";

    let loadedImg = null;
    let curScale = 1;
    let minS = 1;
    let maxS = 3;
    let offX = 0;
    let offY = 0;
    let bLeft = 0;
    let bTop = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let pinchDist = 0;
    let pinchScale = 1;

    const cleanup = (resultVal) => {
      modal.remove();
      syncUserPopupBackdropScrollLock();
      clearPopupBackStateOnManualClose();
      resolve(resultVal);
    };

    const clampImagePosition = () => {
      if (!loadedImg) return;
      const areaRect = canvasArea.getBoundingClientRect();
      const boxRect = frameBox.getBoundingClientRect();

      const boxLeftRel = boxRect.left - areaRect.left;
      const boxTopRel = boxRect.top - areaRect.top;
      const boxRightRel = boxRect.right - areaRect.left;
      const boxBottomRel = boxRect.bottom - areaRect.top;

      const natW = loadedImg.naturalWidth || loadedImg.width || 1;
      const natH = loadedImg.naturalHeight || loadedImg.height || 1;
      const rw = natW * curScale;
      const rh = natH * curScale;

      let nextLeftRel = bLeft + offX;
      let nextTopRel = bTop + offY;

      if (rw >= boxRect.width) {
        nextLeftRel = Math.max(boxRightRel - rw, Math.min(boxLeftRel, nextLeftRel));
      } else {
        nextLeftRel = boxLeftRel + (boxRect.width - rw) / 2;
      }

      if (rh >= boxRect.height) {
        nextTopRel = Math.max(boxBottomRel - rh, Math.min(boxTopRel, nextTopRel));
      } else {
        nextTopRel = boxTopRel + (boxRect.height - rh) / 2;
      }

      offX = nextLeftRel - bLeft;
      offY = nextTopRel - bTop;
      imgEl.style.transition = "none";
      imgEl.style.transform = `translate3d(${offX}px, ${offY}px, 0px)`;
    };

    const applyZoomAtCenter = (targetScale) => {
      if (!loadedImg) return;
      const clamped = Math.max(minS, Math.min(maxS, targetScale));
      if (clamped === curScale) return;

      const areaRect = canvasArea.getBoundingClientRect();
      const boxRect = frameBox.getBoundingClientRect();
      const cx = (boxRect.left + boxRect.right) / 2 - areaRect.left;
      const cy = (boxRect.top + boxRect.bottom) / 2 - areaRect.top;

      const natW = loadedImg.naturalWidth || loadedImg.width || 1;
      const natH = loadedImg.naturalHeight || loadedImg.height || 1;
      const oldW = natW * curScale;
      const oldH = natH * curScale;
      const oldL = bLeft + offX;
      const oldT = bTop + offY;

      const rx = oldW ? (cx - oldL) / oldW : 0.5;
      const ry = oldH ? (cy - oldT) / oldH : 0.5;

      curScale = clamped;
      const newW = natW * curScale;
      const newH = natH * curScale;

      imgEl.style.width = `${newW}px`;
      imgEl.style.height = `${newH}px`;

      offX = cx - rx * newW - bLeft;
      offY = cy - ry * newH - bTop;
      clampImagePosition();
    };

    const getDist = (t1, t2) => Math.hypot(t1.clientX - t2.clientX, t1.clientY - t2.clientY);

    canvasArea.addEventListener("pointerdown", (e) => {
      if (!loadedImg) return;
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      imgEl.style.cursor = "grabbing";
      imgEl.style.transition = "none";
      try {
        canvasArea.setPointerCapture(e.pointerId);
      } catch (err) {}
      e.preventDefault();
    });

    canvasArea.addEventListener("pointermove", (e) => {
      if (!dragging || !loadedImg) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      offX += dx;
      offY += dy;
      imgEl.style.transform = `translate3d(${offX}px, ${offY}px, 0px)`;
      e.preventDefault();
    });

    const endDrag = (e) => {
      if (!dragging) return;
      dragging = false;
      imgEl.style.cursor = "grab";
      if (e && typeof e.pointerId === "number") {
        try {
          canvasArea.releasePointerCapture(e.pointerId);
        } catch (err) {}
      }
      clampImagePosition();
    };

    canvasArea.addEventListener("pointerup", endDrag);
    canvasArea.addEventListener("pointercancel", endDrag);

    canvasArea.addEventListener("touchstart", (e) => {
      if (!loadedImg) return;
      if (e.touches.length === 2) {
        dragging = false;
        pinchDist = getDist(e.touches[0], e.touches[1]);
        pinchScale = curScale;
      }
    }, { passive: false });

    canvasArea.addEventListener("touchmove", (e) => {
      if (!loadedImg) return;
      if (e.touches.length === 2 && pinchDist > 0) {
        e.preventDefault();
        applyZoomAtCenter(pinchScale * (getDist(e.touches[0], e.touches[1]) / pinchDist));
      }
    }, { passive: false });

    canvasArea.addEventListener("touchend", (e) => {
      if (e.touches.length < 2) pinchDist = 0;
    });

    canvasArea.addEventListener("wheel", (e) => {
      if (!loadedImg) return;
      e.preventDefault();
      applyZoomAtCenter(curScale * (e.deltaY < 0 ? 1.08 : 0.92));
    }, { passive: false });

    const cancelBtn = document.createElement("button");
    cancelBtn.type = "button";
    cancelBtn.textContent = "Cancel";
    cancelBtn.style.cssText =
      "flex:1;height:40px;border-radius:11px;border:1px solid #cbd5e1;background:#f8fafc;color:#334155;font-size:0.86rem;font-weight:700;cursor:pointer;";
    cancelBtn.onclick = () => cleanup(null);

    const saveBtn = document.createElement("button");
    saveBtn.type = "button";
    saveBtn.title = "Save";
    saveBtn.textContent = "Save";
    saveBtn.style.cssText =
      `flex:1.35;height:40px;border-radius:11px;border:1px solid #fdba74;background:${DEFAULT_STRIP_BG_COLOR};color:${DEFAULT_STRIP_TEXT_COLOR};font-size:0.88rem;font-weight:800;cursor:pointer;box-shadow:0 4px 12px rgba(255,99,28,0.16);`;
    saveBtn.onclick = () => {
      if (!loadedImg) return cleanup(null);
      try {
        const finalSize = Math.max(240, Number(outSize) || 400);
        const canvas = document.createElement("canvas");
        canvas.width = finalSize;
        canvas.height = finalSize;
        const ctx = canvas.getContext("2d");

        const pRect = imgEl.getBoundingClientRect();
        const bRect = frameBox.getBoundingClientRect();
        const natW = loadedImg.naturalWidth || loadedImg.width || 1;
        const natH = loadedImg.naturalHeight || loadedImg.height || 1;
        const rw = pRect.width || (natW * curScale) || 1;
        const rh = pRect.height || (natH * curScale) || 1;

        const sx = Math.max(0, ((bRect.left - pRect.left) / rw) * natW);
        const sy = Math.max(0, ((bRect.top - pRect.top) / rh) * natH);
        const sw = Math.max(1, Math.min(natW - sx, (bRect.width / rw) * natW));
        const sh = Math.max(1, Math.min(natH - sy, (bRect.height / rh) * natH));

        ctx.drawImage(loadedImg, sx, sy, sw, sh, 0, 0, finalSize, finalSize);
        cleanup(canvas.toDataURL("image/jpeg", 0.88));
      } catch (err) {
        cleanup(dataUrl);
      }
    };

    bottomBar.appendChild(cancelBtn);
    bottomBar.appendChild(saveBtn);

    card.appendChild(canvasArea);
    card.appendChild(bottomBar);
    modal.appendChild(card);
    document.body.appendChild(modal);
    syncUserPopupBackdropScrollLock();
    pushPopupBackState();

    const img = new Image();
    img.onerror = () => cleanup(null);
    img.onload = () => {
      loadedImg = img;
      imgEl.src = dataUrl;
      setTimeout(() => {
        const areaRect = canvasArea.getBoundingClientRect();
        const boxRect = frameBox.getBoundingClientRect();
        const natW = loadedImg.naturalWidth || loadedImg.width || 1;
        const natH = loadedImg.naturalHeight || loadedImg.height || 1;
        const bw = boxRect.width || frameSize;
        const bh = boxRect.height || frameSize;

        minS = Math.max(bw / natW, bh / natH) || 1;
        maxS = minS * 3.0;
        curScale = minS;

        const rw = natW * curScale;
        const rh = natH * curScale;
        imgEl.style.width = `${rw}px`;
        imgEl.style.height = `${rh}px`;

        const cx = ((boxRect.left + boxRect.right) / 2 || areaRect.width / 2) - (areaRect.left || 0);
        const cy = ((boxRect.top + boxRect.bottom) / 2 || areaRect.height / 2) - (areaRect.top || 0);

        bLeft = cx - rw / 2;
        bTop = cy - rh / 2;
        offX = 0;
        offY = 0;

        imgEl.style.left = `${bLeft}px`;
        imgEl.style.top = `${bTop}px`;
        imgEl.style.transform = "translate3d(0px, 0px, 0px)";
      }, 25);
    };
    img.src = dataUrl;
  });
}

window.openStylishUserPhotoCropEditor = openStylishUserPhotoCropEditor;

async function handleUserPhotoUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const rawData = typeof readImageAsDataURL === "function" ? await readImageAsDataURL(file, 900) : null;
  if (rawData) {
    const adjusted = await openStylishUserPhotoCropEditor(rawData, 400);
    if (adjusted) {
      tempManagerPhoto = adjusted;
      draftPhoto = adjusted;
      renderPhotoManagerPreview();
      buildCartoonAvatarsGrid();
      updateMainAvatarCircleUI();
      if (typeof applyBoxSizeStyles === "function") applyBoxSizeStyles();
    }
  }
  event.target.value = "";
}

function deleteTempPhoto() {
  tempManagerPhoto = "";
  renderPhotoManagerPreview();
  buildCartoonAvatarsGrid();
}

function applyPhotoSelection() {
  draftPhoto = tempManagerPhoto;
  updateMainAvatarCircleUI();
  closePhotoManagerModal();
  if (typeof applyBoxSizeStyles === "function") applyBoxSizeStyles();
}

function resetOtpOnPhoneChange() {
  if (isOtpTimerRunning) return;
  const phoneEl = document.getElementById("userPhone");
  if (phoneEl) {
    const cleaned = extractIndianTenDigits(phoneEl.value).slice(0, 10);
    if (phoneEl.value !== cleaned) {
      phoneEl.value = cleaned;
    }
  }
  againSendOtpCount = 0;
  hasSentOtpOnce = false;
  const sData = safeStore();
  if (sData.userProfile) sData.userProfile.otpVerified = false;
  setPasswordPopupVisibility(true);
  const authCfg = normalizeAuthServicesConfig(safeWorkingStore().authServices);
  const loginBtn = document.getElementById("openLoginPopupBtn");
  if (loginBtn && authCfg.loginEnabled && !(sData.userProfile && sData.userProfile.isLoggedIn)) {
    loginBtn.style.display = "inline-flex";
  }
  const badge = document.getElementById("phoneVerifiedBadge");
  if (badge) badge.textContent = "";
  syncSendOtpButtonGlowOnNumber();
}

function startOtpTimer(seconds = 30) {
  clearInterval(otpCountdownInterval);
  isOtpTimerRunning = true;
  syncSendOtpButtonState();
  let left = seconds;
  const timerEl = document.getElementById("otpTimerText");
  if (timerEl) timerEl.textContent = `${left}s`;
  setAgainSendOtpVisibility(false);

  otpCountdownInterval = setInterval(() => {
    left -= 1;
    if (left <= 0) {
      clearInterval(otpCountdownInterval);
      isOtpTimerRunning = false;
      if (timerEl) timerEl.textContent = "0s";
      const stEl = document.getElementById("otpStatusMsg");
      if (stEl) stEl.textContent = "Time expired.";
      setAgainSendOtpVisibility(true);
    } else if (timerEl) {
      timerEl.textContent = `${left}s`;
    }
  }, 1000);
}

function sendOtpForNumber() {
  const authCfg = normalizeAuthServicesConfig(safeWorkingStore().authServices);
  if (!authCfg.otpVerificationEnabled) {
    showDemoAlertPopup("OTP verification is currently disabled by store owner");
    return;
  }

  if (isOtpTimerRunning || hasSentOtpOnce || isProfileEditUnlocked) return;
  const rawPhone = document.getElementById("userPhone")?.value || "";
  if (!isValidIndianMobileNumber(rawPhone)) {
    showDemoAlertPopup("Please enter a valid 10-digit mobile number (+91)");
    return;
  }

  const sData = safeStore();
  if (!sData.userProfile) sData.userProfile = {};

  const existingMatches = getRegisteredAccountsByPhone(rawPhone);
  const currentSessionPhone = sData.userProfile?.isLoggedIn
    ? formatIndianPhoneWithPrefix(sData.userProfile.phone || "")
    : "";
  const formattedTarget = formatIndianPhoneWithPrefix(rawPhone);
  if (existingMatches.length > 0 && formattedTarget !== currentSessionPhone) {
    showRegisteredNumberLoginPromptPopup();
    return;
  }

  const maxP = typeof MAX_PASSWORD_CHARS !== "undefined" ? MAX_PASSWORD_CHARS : 8;
  const passEl = document.getElementById("userPassword");
  if (passEl) enforceEightCharPasswordCap(passEl);
  const enteredPass = passEl ? normalizePasswordValue(passEl.value) : "";
  if (enteredPass.length !== maxP) {
    showDemoAlertPopup("Please enter an 8-character password");
    return;
  }

  showSendOtpConfirmPopup(formattedTarget, enteredPass, () => {
    sData.userProfile.password = enteredPass;
    hasSentOtpOnce = true;
    setSendOtpButtonGlowState(false);

    againSendOtpCount = 0;
    const otpInp = document.getElementById("userOtpInput");
    if (otpInp) otpInp.value = "";
    syncVerifyOtpButtonOnInput();
    const stEl = document.getElementById("otpStatusMsg");
    if (stEl) stEl.textContent = "OTP sent (Demo OTP: 1234)";
    setOtpStripVisibility(true);
    startOtpTimer(30);
  });
}

function againSendOtpForNumber() {
  if (isOtpTimerRunning) return;
  const rawPhone = document.getElementById("userPhone")?.value || "";
  if (!isValidIndianMobileNumber(rawPhone)) {
    showDemoAlertPopup("Please enter a valid 10-digit mobile number (+91)");
    return;
  }

  const maxP = typeof MAX_PASSWORD_CHARS !== "undefined" ? MAX_PASSWORD_CHARS : 8;
  const passEl = document.getElementById("userPassword");
  if (passEl) enforceEightCharPasswordCap(passEl);
  const enteredPass = passEl ? normalizePasswordValue(passEl.value) : "";
  if (enteredPass.length !== maxP) {
    showDemoAlertPopup("Please enter an 8-character password");
    return;
  }

  const sData = safeStore();
  if (!sData.userProfile) sData.userProfile = {};
  sData.userProfile.password = enteredPass;

  const againBtn = document.getElementById("againSendOtpBtn");
  flashOtpButtonGreenOn(againBtn);

  setTimeout(() => {
    if (againSendOtpCount < 3) {
      againSendOtpCount += 1;
    }
    setAgainSendOtpVisibility(false);
    const otpInp = document.getElementById("userOtpInput");
    if (otpInp) otpInp.value = "";
    syncVerifyOtpButtonOnInput();
    const stEl = document.getElementById("otpStatusMsg");
    if (stEl) stEl.textContent = "OTP sent (Demo OTP: 1234)";
    startOtpTimer(30);
  }, 180);
}

function verifyUserOtp() {
  const code = (document.getElementById("userOtpInput")?.value || "").trim();
  if (code.length < 4) return;
  const verifyBtn = document.getElementById("verifyOtpBtn");

  flashOtpButtonGreenOn(verifyBtn);
  clearInterval(otpCountdownInterval);
  isOtpTimerRunning = false;
  syncSendOtpButtonState();

  setTimeout(() => {
    const sData = safeStore();
    if (!sData.userProfile) sData.userProfile = {};
    const rawPhone = (document.getElementById("userPhone")?.value || "").trim();
    const passEl = document.getElementById("userPassword");
    if (passEl) enforceEightCharPasswordCap(passEl);
    const passVal = passEl ? normalizePasswordValue(passEl.value) : normalizePasswordValue(sData.userProfile.password || "");
    const formattedPhone = formatIndianPhoneWithPrefix(rawPhone);

    sData.userProfile.otpVerified = Boolean(formattedPhone);
    if (formattedPhone) sData.userProfile.phone = formattedPhone;
    if (passVal) sData.userProfile.password = passVal;

    setOtpStripVisibility(false);
    setPasswordPopupVisibility(false);
    const loginBtn = document.getElementById("openLoginPopupBtn");
    if (loginBtn && formattedPhone) loginBtn.style.display = "none";
    const badge = document.getElementById("phoneVerifiedBadge");
    if (badge) badge.textContent = "Number Verified";
  }, 180);
}

function socialRegister(provider) {
  const authCfg = normalizeAuthServicesConfig(safeWorkingStore().authServices);
  if (provider === "Google" && !authCfg.googleLoginEnabled) {
    showDemoAlertPopup("Google login is currently disabled by store owner");
    return;
  }
  if (provider === "Facebook" && !authCfg.facebookLoginEnabled) {
    showDemoAlertPopup("Facebook login is currently disabled by store owner");
    return;
  }

  const sData = safeStore();
  if (!Array.isArray(sData.activeUsers)) sData.activeUsers = [];
  const up = sData.userProfile || {};
  const linked = Array.isArray(up.linkedProviders) ? [...up.linkedProviders] : [];
  if (!linked.includes(provider)) {
    linked.push(provider);
  }
  up.provider = provider;
  up.linkedProviders = linked;
  sData.userProfile = up;

  if (up.isLoggedIn && up.otpVerified && up.phone) {
    const accKey = `user-${up.phone}`;
    const existingIdx = sData.activeUsers.findIndex(
      (u) => u.key === accKey || formatIndianPhoneWithPrefix(u.phone || "") === up.phone
    );
    if (existingIdx >= 0) {
      sData.activeUsers[existingIdx] = { ...sData.activeUsers[existingIdx], ...up };
    }
    safeSaveData();
    syncLinkedAccountLabels();
    showDemoAlertPopup(`${provider} linked with ${up.phone}`);
    return;
  }

  safeSaveData();
  showDemoAlertPopup("Demo Account");
}

function saveUserProfile() {
  ensureUserAddressInputInForm();
  const authCfg = normalizeAuthServicesConfig(safeWorkingStore().authServices);
  const sData = safeStore();
  if (!Array.isArray(sData.activeUsers)) sData.activeUsers = [];
  const prevProfile = sData.userProfile || {};
  const enteredPhone = (document.getElementById("userPhone")?.value || "").trim();
  const isPhoneVerified = authCfg.otpVerificationEnabled
    ? (Boolean(prevProfile.otpVerified) && isValidIndianMobileNumber(enteredPhone))
    : isValidIndianMobileNumber(enteredPhone);

  if (!isPhoneVerified) {
    showDemoAlertPopup("Please verify mobile number with OTP first");
    return;
  }

  const minA = typeof MIN_USER_AGE !== "undefined" ? MIN_USER_AGE : 10;
  const maxA = typeof MAX_USER_AGE !== "undefined" ? MAX_USER_AGE : 99;
  const rawAge = (document.getElementById("userAge")?.value || "").trim();
  const validAge = normalizeValidAgeValue(rawAge);
  if (rawAge && !validAge) {
    showDemoAlertPopup(`Age must be between ${minA} and ${maxA}`);
    return;
  }

  const addrEl = document.getElementById("userAddress");
  const addrVal = addrEl ? addrEl.value.trim() : (prevProfile.address || "");

  const passEl = document.getElementById("userPassword");
  if (passEl) enforceEightCharPasswordCap(passEl);
  const enteredPassword = passEl ? normalizePasswordValue(passEl.value) : normalizePasswordValue(prevProfile.password || "");
  const phoneToSave = formatIndianPhoneWithPrefix(enteredPhone);
  const linkedList = Array.isArray(prevProfile.linkedProviders) ? [...prevProfile.linkedProviders] : (prevProfile.provider ? [prevProfile.provider] : []);

  const updatedProfile = {
    ...prevProfile,
    fixedRegistration: true,
    isLoggedIn: true,
    photo: draftPhoto,
    firstName: (document.getElementById("userFirstName")?.value || "").trim(),
    surname: (document.getElementById("userSurname")?.value || "").trim(),
    age: validAge,
    gender: document.getElementById("userGender")?.value || "",
    address: addrVal,
    phone: phoneToSave,
    password: enteredPassword || normalizePasswordValue(prevProfile.password || ""),
    otpVerified: true,
    provider: prevProfile.provider || linkedList[0] || "",
    linkedProviders: linkedList
  };

  sData.userProfile = updatedProfile;
  isProfileEditUnlocked = false;
  isUserPhoneLocked = false;

  const accKey = `user-${updatedProfile.phone}`;
  const existingIdx = sData.activeUsers.findIndex(
    (u) => u.key === accKey || formatIndianPhoneWithPrefix(u.phone || "") === updatedProfile.phone
  );
  const entry = { key: accKey, ...updatedProfile };
  if (existingIdx >= 0) {
    sData.activeUsers[existingIdx] = entry;
  } else {
    sData.activeUsers.unshift(entry);
  }

  safeSaveData();
  if (document.body?.getAttribute("data-page") === "store") {
    const modal = document.getElementById("userProfileModal");
    if (modal) modal.classList.remove("active");
    syncUserPopupBackdropScrollLock();
    clearPopupBackStateOnManualClose();
    if (typeof renderSections === "function") renderSections();
    if (typeof applyBoxSizeStyles === "function") applyBoxSizeStyles();
  } else {
    window.location.href = "index.html";
  }
}

let userProfilePaymentInitialized = false;

function initUserProfilePaymentModule() {
  if (userProfilePaymentInitialized) {
    attachLockToNumberBox();
    populateAgeDropdownList();
    syncSendOtpVisibilityOnPassword();
    cleanPopupLabelsAndTitles();
    return;
  }
  userProfilePaymentInitialized = true;

  applyFreshPopupSurfaceTheme();
  applyProfilePopupSaveButtonsTheme();
  bindProfileButtonsGlowOnPress();
  bindUserPopupsScrollPrevent();
  attachLockToNumberBox();
  populateAgeDropdownList();
  initPasswordEightCharGuards();
  syncSendOtpVisibilityOnPassword();
  cleanPopupLabelsAndTitles();
  if (document.body && document.body.getAttribute("data-page") === "profile") {
    openRegistrationPopup();
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initUserProfilePaymentModule, { once: true });
} else {
  initUserProfilePaymentModule();
}
