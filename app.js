const STORAGE_KEY = "storeOwnerModularV3";
const OWNER_PIN = "1234";

const MAX_OWNER_BOXES = 50;
const MAX_INDEX_BOXES = 50;
const MAX_COVER_SLOTS = 10;
const MAX_TOP_ROW_BOXES = 30;
const USER_VISIBLE_ITEMS_BEFORE_PROFILE = 3;
const MAX_PASSWORD_CHARS = 8;
const MIN_USER_AGE = 10;
const MAX_USER_AGE = 99;
const MAX_FORGOT_ATTEMPTS_PER_DAY = 3;
const FORGOT_COOLDOWN_MS = 24 * 60 * 60 * 1000;

const DEFAULT_THEME_COLOR = "#FF631C";
const DEFAULT_STRIP_BG_COLOR = "#FFEDE5";
const DEFAULT_STRIP_TEXT_COLOR = "#9A3412";

const DEFAULT_ADDRESS_CONFIG = {
  mode: "manual_gps",
  allowUserEdit: true,
  providerName: "external",
  apiKey: "",
  gpsRequiredOnRegister: false,
  saveGpsInAccount: true,
  showGpsBelowAddressBox: true,
  addressFields: {
    houseNo: true,
    streetLandmark: true,
    city: true,
    state: true,
    pinCode: true
  }
};

const DEFAULT_DELIVERY_CONFIG = {
  chargeType: "fixed",
  fixedCharge: 40,
  freeAboveAmount: 499,
  deliveryDays: "2-3 Days",
  deliveryTime: "Before 8 PM",
  paymentCOD: true,
  paymentOnline: true,
  upiId: ""
};

const DEFAULT_AUTH_SERVICES_CONFIG = {
  registrationEnabled: true,
  loginEnabled: true,
  forgotPasswordEnabled: true,
  otpVerificationEnabled: true,
  googleLoginEnabled: true,
  facebookLoginEnabled: true,
  photoUploadEnabled: true,
  avatarSelectionEnabled: true
};

const DEFAULT_BOX_SIZES = {
  miniBox: {
    width: 92,
    height: 122,
    imgHeight: 74,
    fontSize: 12,
    bgColor: "#ffffff",
    priceFontSize: 11,
    priceColor: "#111827",
    textBgTransparent: false
  },
  productBox: {
    width: 118,
    height: 168,
    imgHeight: 96,
    fontSize: 13,
    bgColor: "#ffffff",
    priceFontSize: 12,
    priceColor: "#111827",
    textBgTransparent: false
  }
};

const BASE_FONT_FAMILIES = [
  "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
  "'Trebuchet MS', 'Segoe UI', sans-serif",
  "Georgia, 'Times New Roman', serif",
  "'Rockwell', 'Courier New', Georgia, serif",
  "'Arial Narrow', 'Impact', sans-serif",
  "'Segoe UI', Roboto, sans-serif",
  "'Brush Script MT', 'Segoe Script', cursive",
  "'Courier New', monospace",
  "Verdana, Geneva, sans-serif",
  "Tahoma, Geneva, sans-serif",
  "'Palatino Linotype', 'Book Antiqua', Palatino, serif",
  "'Lucida Sans Unicode', 'Lucida Grande', sans-serif",
  "Garamond, Baskerville, 'Times New Roman', serif",
  "'Gill Sans', 'Gill Sans MT', Calibri, sans-serif",
  "'Century Gothic', 'AppleGothic', sans-serif",
  "Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif",
  "'Lucida Console', Monaco, monospace",
  "Cambria, Cochin, Georgia, Times, 'Times New Roman', serif",
  "Candara, Calibri, Segoe, 'Segoe UI', Optima, sans-serif",
  "Consolas, 'Andale Mono', 'Lucida Console', monospace"
];

const STYLE_TAG_WORDS = [
  "Classic",
  "Modern",
  "Bold",
  "Soft",
  "Crisp",
  "Retro",
  "Tall",
  "Wide",
  "Script",
  "Mono"
];

const STORE_FONT_OPTIONS = Array.from({ length: 100 }, (_, idx) => {
  const num = idx + 1;
  const family = BASE_FONT_FAMILIES[idx % BASE_FONT_FAMILIES.length];
  const isItalic = idx % 3 === 1;
  const weight = 300 + ((idx * 73) % 650);
  const letterSpacing = Number((((idx % 7) - 2) * 0.35).toFixed(2));
  const textTransform = idx % 5 === 0 ? "uppercase" : idx % 5 === 2 ? "capitalize" : "none";
  const tagWord = STYLE_TAG_WORDS[idx % STYLE_TAG_WORDS.length];
  return {
    label: `${num}. ${tagWord} ${family.split(",")[0].replace(/['"]/g, "")}`,
    value: family,
    italic: isItalic,
    weight,
    letterSpacing,
    textTransform
  };
});

const STORE_NAME_COLORS = [
  "#ffffff",
  "#fde047",
  "#67e8f9",
  "#86efac",
  "#fda4af",
  "#fdba74",
  "#111827"
];

const CARTOON_AVATARS = [
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'><rect width='120' height='120' rx='60' fill='%23dbeafe'/><circle cx='60' cy='46' r='22' fill='%23f59e0b'/><path d='M36 44c0-15 11-26 24-26s24 11 24 26c-6-6-14-9-24-9s-18 3-24 9z' fill='%231e293b'/><circle cx='52' cy='46' r='3' fill='%23111827'/><circle cx='68' cy='46' r='3' fill='%23111827'/><path d='M52 56q8 7 16 0' stroke='%23111827' stroke-width='3' fill='none' stroke-linecap='round'/><path d='M26 110c4-22 18-32 34-32s30 10 34 32' fill='%230f766e'/></svg>",
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'><rect width='120' height='120' rx='60' fill='%23fce7f3'/><circle cx='60' cy='48' r='21' fill='%23fed7aa'/><path d='M34 52c0-20 12-32 26-32s26 12 26 32c-4-12-12-18-26-18s-22 6-26 18z' fill='%237c2d12'/><circle cx='52' cy='48' r='3' fill='%23111827'/><circle cx='68' cy='48' r='3' fill='%23111827'/><path d='M53 57q7 6 14 0' stroke='%23be123c' stroke-width='3' fill='none' stroke-linecap='round'/><path d='M28 110c4-21 17-31 32-31s28 10 32 31' fill='%23db2777'/></svg>",
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'><rect width='120' height='120' rx='60' fill='%23fef3c7'/><circle cx='60' cy='48' r='22' fill='%23fdba74'/><rect x='43' y='42' width='14' height='10' rx='3' fill='none' stroke='%23111827' stroke-width='2.5'/><rect x='63' y='42' width='14' height='10' rx='3' fill='none' stroke='%23111827' stroke-width='2.5'/><line x1='57' y1='47' x2='63' y2='47' stroke='%23111827' stroke-width='2.5'/><path d='M52 59q8 6 16 0' stroke='%23111827' stroke-width='3' fill='none' stroke-linecap='round'/><path d='M26 110c5-22 18-32 34-32s29 10 34 32' fill='%232563eb'/></svg>",
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'><rect width='120' height='120' rx='60' fill='%23dcfce7'/><circle cx='60' cy='52' r='24' fill='%23fb923c'/><polygon points='38,36 46,18 56,32' fill='%23fb923c'/><polygon points='82,36 74,18 64,32' fill='%23fb923c'/><circle cx='51' cy='49' r='3.5' fill='%23111827'/><circle cx='69' cy='49' r='3.5' fill='%23111827'/><polygon points='60,54 56,59 64,59' fill='%23111827'/><path d='M51 64q9 7 18 0' stroke='%23111827' stroke-width='2.5' fill='none' stroke-linecap='round'/><path d='M30 110c5-20 16-28 30-28s25 8 30 28' fill='%2315803d'/></svg>",
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'><rect width='120' height='120' rx='60' fill='%23e0e7ff'/><rect x='36' y='28' width='48' height='42' rx='12' fill='%2364748b'/><line x1='60' y1='16' x2='60' y2='28' stroke='%23475569' stroke-width='4'/><circle cx='60' cy='14' r='5' fill='%23ef4444'/><circle cx='50' cy='47' r='5' fill='%2338bdf8'/><circle cx='70' cy='47' r='5' fill='%2338bdf8'/><rect x='47' y='58' width='26' height='5' rx='2.5' fill='%23e2e8f0'/><path d='M30 110c4-22 16-32 30-32s26 10 30 32' fill='%234f46e5'/></svg>",
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'><rect width='120' height='120' rx='60' fill='%23ffedd5'/><circle cx='60' cy='48' r='22' fill='%23d97706'/><path d='M38 38c4-14 40-14 44 0' fill='%23111827'/><circle cx='52' cy='48' r='3' fill='%23111827'/><circle cx='68' cy='48' r='3' fill='%23111827'/><path d='M50 58c4 6 16 6 20 0' stroke='%23ffffff' stroke-width='3' fill='none' stroke-linecap='round'/><path d='M26 110c4-22 18-32 34-32s30 10 34 32' fill='%23ea580c'/></svg>",
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'><rect width='120' height='120' rx='60' fill='%23f3e8ff'/><circle cx='60' cy='49' r='21' fill='%23fed7aa'/><circle cx='60' cy='23' r='9' fill='%23312e81'/><path d='M39 45c0-14 9-23 21-23s21 9 21 23' fill='%23312e81'/><circle cx='52' cy='49' r='3' fill='%23111827'/><circle cx='68' cy='49' r='3' fill='%23111827'/><path d='M53 58q7 6 14 0' stroke='%237e22ce' stroke-width='3' fill='none' stroke-linecap='round'/><path d='M28 110c4-21 17-31 32-31s28 10 32 31' fill='%239333ea'/></svg>",
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'><rect width='120' height='120' rx='60' fill='%23ccfbf1'/><circle cx='40' cy='34' r='10' fill='%2378350f'/><circle cx='80' cy='34' r='10' fill='%2378350f'/><circle cx='60' cy='52' r='23' fill='%2392400e'/><circle cx='60' cy='57' r='10' fill='%23fde68a'/><circle cx='51' cy='47' r='3' fill='%23111827'/><circle cx='69' cy='47' r='3' fill='%23111827'/><circle cx='60' cy='54' r='3' fill='%23111827'/><path d='M30 110c5-20 16-28 30-28s25 8 30 28' fill='%230d9488'/></svg>",
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'><rect width='120' height='120' rx='60' fill='%23fee2e2'/><circle cx='60' cy='48' r='22' fill='%23fdba74'/><path d='M36 40h48l-6-16H42z' fill='%23dc2626'/><circle cx='52' cy='49' r='3' fill='%23111827'/><circle cx='68' cy='49' r='3' fill='%23111827'/><path d='M52 59q8 6 16 0' stroke='%23111827' stroke-width='3' fill='none' stroke-linecap='round'/><path d='M26 110c4-22 18-32 34-32s30 10 34 32' fill='%231f2937'/></svg>",
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'><rect width='120' height='120' rx='60' fill='%23e0f2fe'/><ellipse cx='46' cy='24' rx='6' ry='16' fill='%23ffffff'/><ellipse cx='74' cy='24' rx='6' ry='16' fill='%23ffffff'/><circle cx='60' cy='54' r='23' fill='%23ffffff'/><circle cx='51' cy='51' r='3' fill='%23111827'/><circle cx='69' cy='51' r='3' fill='%23111827'/><circle cx='60' cy='57' r='3' fill='%23f43f5e'/><path d='M52 64q8 6 16 0' stroke='%23111827' stroke-width='2.5' fill='none' stroke-linecap='round'/><path d='M30 110c5-20 16-28 30-28s25 8 30 28' fill='%230284c7'/></svg>"
];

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
  const fSrc = src.addressFields && typeof src.addressFields === "object" ? src.addressFields : {};
  return {
    mode: src.mode === "external_api" ? "external_api" : "manual_gps",
    allowUserEdit: src.allowUserEdit !== undefined ? Boolean(src.allowUserEdit) : true,
    providerName: typeof src.providerName === "string" && src.providerName.trim() ? src.providerName.trim() : "external",
    apiKey: typeof src.apiKey === "string" ? src.apiKey.trim() : "",
    gpsRequiredOnRegister: src.gpsRequiredOnRegister !== undefined ? Boolean(src.gpsRequiredOnRegister) : false,
    saveGpsInAccount: src.saveGpsInAccount !== undefined ? Boolean(src.saveGpsInAccount) : true,
    showGpsBelowAddressBox: src.showGpsBelowAddressBox !== undefined ? Boolean(src.showGpsBelowAddressBox) : true,
    addressFields: {
      houseNo: fSrc.houseNo !== undefined ? Boolean(fSrc.houseNo) : true,
      streetLandmark: fSrc.streetLandmark !== undefined ? Boolean(fSrc.streetLandmark) : true,
      city: fSrc.city !== undefined ? Boolean(fSrc.city) : true,
      state: fSrc.state !== undefined ? Boolean(fSrc.state) : true,
      pinCode: fSrc.pinCode !== undefined ? Boolean(fSrc.pinCode) : true
    }
  };
}

function normalizeDeliveryConfig(raw) {
  const src = raw && typeof raw === "object" ? raw : {};
  const chargeType = ["free", "fixed", "free_above"].includes(src.chargeType) ? src.chargeType : "fixed";
  const fixedCharge = Math.max(0, Number(src.fixedCharge ?? DEFAULT_DELIVERY_CONFIG.fixedCharge) || 0);
  const freeAboveAmount = Math.max(0, Number(src.freeAboveAmount ?? DEFAULT_DELIVERY_CONFIG.freeAboveAmount) || 0);
  const deliveryDays = String(src.deliveryDays ?? DEFAULT_DELIVERY_CONFIG.deliveryDays).trim() || "2-3 Days";
  const deliveryTime = String(src.deliveryTime ?? DEFAULT_DELIVERY_CONFIG.deliveryTime).trim() || "Anytime";
  const paymentCOD = src.paymentCOD !== undefined ? Boolean(src.paymentCOD) : true;
  const paymentOnline = src.paymentOnline !== undefined ? Boolean(src.paymentOnline) : true;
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
  const photoOn = src.photoUploadEnabled !== undefined ? Boolean(src.photoUploadEnabled) : true;
  return {
    registrationEnabled: src.registrationEnabled !== undefined ? Boolean(src.registrationEnabled) : true,
    loginEnabled: src.loginEnabled !== undefined ? Boolean(src.loginEnabled) : true,
    forgotPasswordEnabled: src.forgotPasswordEnabled !== undefined ? Boolean(src.forgotPasswordEnabled) : true,
    otpVerificationEnabled: src.otpVerificationEnabled !== undefined ? Boolean(src.otpVerificationEnabled) : true,
    googleLoginEnabled: src.googleLoginEnabled !== undefined ? Boolean(src.googleLoginEnabled) : true,
    facebookLoginEnabled: src.facebookLoginEnabled !== undefined ? Boolean(src.facebookLoginEnabled) : true,
    photoUploadEnabled: photoOn,
    avatarSelectionEnabled: src.avatarSelectionEnabled !== undefined ? Boolean(src.avatarSelectionEnabled) : photoOn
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

const DEFAULT_SECTION_TITLES = Array.from({ length: 15 }, () => "Name");

let againSendOtpCount = 0;
let isOtpTimerRunning = false;
let hasSentOtpOnce = false;
let isProfileEditUnlocked = false;

let forgotOtpTimerInterval = null;
let isForgotTimerRunning = false;
let forgotRealResendCount = 0;
let forgotTargetPhone = "";
let forgotPendingNewPassword = "";
let forgotOtpVerifiedFlag = false;

let popupHistoryDepth = 0;
let isClosingFromPopstate = false;
let isCleaningHistoryManually = false;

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
      document.getElementById("permissionModal").classList.remove("active");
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
      const data = getWorkingStoreData();
      const addrCfg = normalizeAddressConfig(data.addressConfig);

      const applyFill = (textVal) => {
        inputEl.value = textVal;
        inputEl.dispatchEvent(new Event("input", { bubbles: true }));
      };

      if (addrCfg.saveGpsInAccount && data.userProfile) {
        data.userProfile.gpsLat = lat;
        data.userProfile.gpsLng = lng;
      }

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

  const addrCfg = normalizeAddressConfig(getWorkingStoreData().addressConfig);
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
    addrInput.placeholder = "House No., Street/Landmark, City, State, PIN Code";
    addrInput.style.cssText =
      "width:100%;padding:9px 11px;border-radius:10px;border:1px solid #CBD5E1;background:#FFFFFF;color:#111827;font-size:0.88rem;box-sizing:border-box;margin-top:8px;";

    if (anchorEl && anchorEl.parentElement) {
      anchorEl.parentElement.insertBefore(addrInput, anchorEl.nextSibling);
    } else {
      const card = regModal.querySelector(".modal-card") || regModal;
      card.appendChild(addrInput);
    }
  }

  const up = (typeof storeData !== "undefined" && storeData && storeData.userProfile) ? storeData.userProfile : {};
  const isLoggedInAccount = Boolean(up.isLoggedIn && up.otpVerified && up.phone);
  const canEditFields = !isLoggedInAccount || isProfileEditUnlocked;
  attachAddressToolsToContainer(regModal, addrInput, "userAddress", canEditFields);
}

function ensureOrderPopupEnhancements(item) {
  const orderModal = document.getElementById("orderModal");
  if (!orderModal) return;

  const data = getWorkingStoreData();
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
    const unitPrice = activeIt ? getNumericItemPrice(activeIt) : 0;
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
  const authCfg = normalizeAuthServicesConfig(getWorkingStoreData().authServices);

  const regModal = document.getElementById("userProfileModal");
  if (regModal) {
    const up = storeData.userProfile || {};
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
    if (avatarTrigger && !authCfg.photoUploadEnabled && !authCfg.avatarSelectionEnabled) {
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

  const up = (typeof storeData !== "undefined" && storeData && storeData.userProfile) ? storeData.userProfile : {};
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
          if (lbl.contains(inp) || lbl.id === "toggleUserPasswordEyeBtn") return;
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
  const currentVal = ageSelect.value;
  ageSelect.innerHTML = `<option value="">Select</option>`;
  for (let a = MIN_USER_AGE; a <= MAX_USER_AGE; a++) {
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
  const num = parseInt(String(rawAge || "").trim(), 10);
  if (!Number.isFinite(num)) return "";
  if (num < MIN_USER_AGE || num > MAX_USER_AGE) return "";
  return String(num);
}

function normalizePasswordValue(rawPass) {
  return String(rawPass ?? "").slice(0, MAX_PASSWORD_CHARS);
}

function enforceEightCharPasswordCap(inputEl) {
  if (!inputEl) return;
  inputEl.setAttribute("maxlength", String(MAX_PASSWORD_CHARS));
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

  const authCfg = normalizeAuthServicesConfig(getWorkingStoreData().authServices);
  if (!authCfg.otpVerificationEnabled) {
    sendBtn.style.display = "none";
    return;
  }

  const up = storeData.userProfile || {};
  const activeSession = Boolean(up.isLoggedIn && up.otpVerified && up.phone && !isProfileEditUnlocked);
  if (activeSession || isProfileEditUnlocked) {
    sendBtn.style.display = "none";
    return;
  }

  const hasValidPhone = Boolean(phoneEl && isValidIndianMobileNumber(phoneEl.value));
  const passLen = passEl ? normalizePasswordValue(passEl.value).trim().length : 0;
  const hasFullEightPass = passLen === MAX_PASSWORD_CHARS;
  sendBtn.style.display = (hasValidPhone && hasFullEightPass) ? "inline-block" : "none";
}

function initPasswordEightCharGuards() {
  const passIds = ["userPassword", "loginPasswordInput", "forgotNewPasswordInput"];
  passIds.forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.setAttribute("maxlength", String(MAX_PASSWORD_CHARS));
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
  const now = Date.now();
  try {
    const raw = JSON.parse(localStorage.getItem(key) || "null");
    if (!raw || typeof raw !== "object") {
      return { count: 0, windowStart: now };
    }
    const start = Number(raw.windowStart) || now;
    if (now - start >= FORGOT_COOLDOWN_MS) {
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
  const elapsed = Date.now() - (Number(windowStart) || Date.now());
  const leftMs = Math.max(1000, FORGOT_COOLDOWN_MS - elapsed);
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

applyFreshPopupSurfaceTheme();

function applyNoTapHighlightRule() {
  const styleId = "storeNoTapHighlightGlobalStyle";
  if (document.getElementById(styleId)) return;

  const styleEl = document.createElement("style");
  styleEl.id = styleId;
  styleEl.textContent = `
    *, *::before, *::after {
      -webkit-tap-highlight-color: transparent !important;
      -webkit-touch-callout: none !important;
      -webkit-user-select: none !important;
      user-select: none !important;
    }
    input, textarea, select, [contenteditable="true"] {
      -webkit-user-select: text !important;
      user-select: text !important;
      -webkit-touch-callout: default !important;
    }
    @keyframes storeAdFloatAnim {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-6px); }
    }
    @keyframes storeAdMarqueeAnim {
      0% { transform: translateX(65%); }
      100% { transform: translateX(-65%); }
    }
  `;
  (document.head || document.documentElement).appendChild(styleEl);
}

applyNoTapHighlightRule();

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

applyProfilePopupSaveButtonsTheme();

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

bindProfileButtonsGlowOnPress();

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
      const hitPopup = popupIds.some((sel) => e.target && e.target.closest(sel));
      if (!hitPopup) return;
      e.preventDefault();
    },
    { passive: false }
  );

  document.addEventListener(
    "wheel",
    (e) => {
      const hitPopup = popupIds.some((sel) => e.target && e.target.closest(sel));
      if (!hitPopup) return;
      e.preventDefault();
    },
    { passive: false }
  );
}

bindUserPopupsScrollPrevent();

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

function getEffectiveBoxSizesForSection(data, sIdx) {
  const globalSizes = normalizeBoxSizes(data && data.boxSizes);
  const sec = data && Array.isArray(data.sections) ? data.sections[sIdx] : null;
  if (!sec || !sec.customBoxSizes || typeof sec.customBoxSizes !== "object") {
    return globalSizes;
  }
  const cMini = sec.customBoxSizes.miniBox || {};
  const cProd = sec.customBoxSizes.productBox || {};
  return normalizeBoxSizes({
    miniBox: { ...globalSizes.miniBox, ...cMini },
    productBox: { ...globalSizes.productBox, ...cProd }
  });
}

function syncNoBgCleanStyleTag(miniNoBg, prodNoBg) {
  const tagId = "storeBoxNoBgCleanOverrideStyle";
  let tagEl = document.getElementById(tagId);
  if (!miniNoBg && !prodNoBg) {
    if (tagEl) tagEl.remove();
    return;
  }
  if (!tagEl) {
    tagEl = document.createElement("style");
    tagEl.id = tagId;
    (document.head || document.documentElement).appendChild(tagEl);
  }

  const rules = [];
  if (miniNoBg) {
    rules.push(`
      .mini-box:not(.user-photo-only-box),
      .mini-box:not(.user-photo-only-box) .mini-box-body,
      .mini-box:not(.user-photo-only-box) .mini-box-name,
      .mini-box:not(.user-photo-only-box) .mini-box-price,
      .mini-box:not(.user-photo-only-box) .owner-item-inline-group {
        background: transparent !important;
        background-color: transparent !important;
        border: none !important;
        border-color: transparent !important;
        box-shadow: none !important;
        outline: none !important;
      }
      .mini-box:not(.user-photo-only-box) {
        padding: 0 !important;
        min-height: 0 !important;
        height: auto !important;
      }
      .mini-box:not(.user-photo-only-box) .mini-box-body {
        padding: 4px 0 0 0 !important;
      }
    `);
  }
  if (prodNoBg) {
    rules.push(`
      .item-box,
      .item-box .item-info,
      .item-box .item-name,
      .item-box .item-price,
      .item-box .owner-item-inline-group {
        background: transparent !important;
        background-color: transparent !important;
        border: none !important;
        border-color: transparent !important;
        box-shadow: none !important;
        outline: none !important;
      }
      .item-box {
        padding: 0 !important;
        min-height: 0 !important;
        height: auto !important;
      }
      .item-box .item-info {
        padding: 4px 0 0 0 !important;
      }
    `);
  }
  tagEl.textContent = rules.join("\n");
}

function formatItemPriceDisplay(item) {
  if (!item) return "₹0";
  if (item.priceText !== undefined && item.priceText !== null && String(item.priceText).trim() !== "") {
    const raw = String(item.priceText).trim();
    return raw.startsWith("$") || raw.startsWith("₹") ? raw : `₹${raw}`;
  }
  const numVal = Number(item.price || 0);
  return `₹${Number.isFinite(numVal) ? numVal : 0}`;
}

function getNumericItemPrice(item) {
  if (!item) return 0;
  if (typeof item.price === "number" && Number.isFinite(item.price)) return item.price;
  const source = item.priceText !== undefined && item.priceText !== null ? String(item.priceText) : String(item.price || "0");
  const match = source.match(/(\d+(?:\.\d+)?)/);
  return match ? Number(match[1]) : 0;
}

function clampNum(val, min, max, fallback) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, Math.round(n)));
}

function normalizeHexColor(val, fallback) {
  if (typeof val === "string" && /^#[0-9a-fA-F]{6}$/.test(val.trim())) {
    return val.trim();
  }
  return fallback;
}

function normalizeBoxSizes(raw) {
  const src = raw && typeof raw === "object" ? raw : {};
  const mini = src.miniBox && typeof src.miniBox === "object" ? src.miniBox : {};
  const prod = src.productBox && typeof src.productBox === "object" ? src.productBox : {};

  return {
    miniBox: {
      width: clampNum(mini.width, 64, 180, DEFAULT_BOX_SIZES.miniBox.width),
      height: clampNum(mini.height, 90, 240, DEFAULT_BOX_SIZES.miniBox.height),
      imgHeight: clampNum(mini.imgHeight, 44, 160, DEFAULT_BOX_SIZES.miniBox.imgHeight),
      fontSize: clampNum(mini.fontSize, 9, 26, DEFAULT_BOX_SIZES.miniBox.fontSize),
      bgColor: normalizeHexColor(mini.bgColor, DEFAULT_BOX_SIZES.miniBox.bgColor),
      priceFontSize: clampNum(mini.priceFontSize, 9, 26, DEFAULT_BOX_SIZES.miniBox.priceFontSize),
      priceColor: normalizeHexColor(mini.priceColor, DEFAULT_BOX_SIZES.miniBox.priceColor),
      textBgTransparent: Boolean(mini.textBgTransparent)
    },
    productBox: {
      width: clampNum(prod.width, 110, 320, DEFAULT_BOX_SIZES.productBox.width),
      height: clampNum(prod.height, 165, 420, DEFAULT_BOX_SIZES.productBox.height),
      imgHeight: clampNum(prod.imgHeight, 80, 260, DEFAULT_BOX_SIZES.productBox.imgHeight),
      fontSize: clampNum(prod.fontSize, 10, 30, DEFAULT_BOX_SIZES.productBox.fontSize),
      bgColor: normalizeHexColor(prod.bgColor, DEFAULT_BOX_SIZES.productBox.bgColor),
      priceFontSize: clampNum(prod.priceFontSize, 10, 28, DEFAULT_BOX_SIZES.productBox.priceFontSize),
      priceColor: normalizeHexColor(prod.priceColor, DEFAULT_BOX_SIZES.productBox.priceColor),
      textBgTransparent: Boolean(prod.textBgTransparent)
    }
  };
}

function renderItemNameLines(containerEl, rawText, alignMode = "left") {
  if (!containerEl) return;
  const textStr = String(rawText ?? "");
  const lines = textStr.split(/\r?\n/);

  containerEl.innerHTML = "";
  containerEl.style.setProperty("display", "block", "important");
  containerEl.style.setProperty("width", "100%", "important");
  containerEl.style.setProperty("max-width", "100%", "important");
  containerEl.style.setProperty("min-width", "0", "important");
  containerEl.style.setProperty("overflow", "hidden", "important");
  containerEl.style.setProperty("text-align", alignMode, "important");

  lines.forEach((lineStr) => {
    const lineDiv = document.createElement("div");
    lineDiv.textContent = lineStr.length > 0 ? lineStr : "\u00A0";
    lineDiv.style.setProperty("display", "block", "important");
    lineDiv.style.setProperty("width", "100%", "important");
    lineDiv.style.setProperty("max-width", "100%", "important");
    lineDiv.style.setProperty("white-space", "pre", "important");
    lineDiv.style.setProperty("overflow", "hidden", "important");
    lineDiv.style.setProperty("text-overflow", "clip", "important");
    lineDiv.style.setProperty("word-break", "normal", "important");
    lineDiv.style.setProperty("overflow-wrap", "normal", "important");
    lineDiv.style.setProperty("text-align", alignMode, "important");
    containerEl.appendChild(lineDiv);
  });
}

function applyPriceVisualStyle(priceEl, item, defaultBoxPriceStyle) {
  if (!priceEl) return;
  const customSize = item && Number.isFinite(Number(item.priceFontSize)) && Number(item.priceFontSize) > 0
    ? Number(item.priceFontSize)
    : defaultBoxPriceStyle.priceFontSize;
  const customColor = item && item.priceColor
    ? normalizeHexColor(item.priceColor, defaultBoxPriceStyle.priceColor)
    : defaultBoxPriceStyle.priceColor;

  priceEl.style.setProperty("font-size", `${customSize}px`, "important");
  priceEl.style.setProperty("color", customColor, "important");
  priceEl.style.setProperty("font-weight", "700", "important");
  if (defaultBoxPriceStyle && defaultBoxPriceStyle.textBgTransparent) {
    priceEl.style.setProperty("background", "transparent", "important");
    priceEl.style.setProperty("background-color", "transparent", "important");
    priceEl.style.setProperty("border", "none", "important");
    priceEl.style.setProperty("box-shadow", "none", "important");
  }
}

function getActiveThemeColor(data) {
  if (data && typeof data.themeColor === "string" && /^#[0-9a-fA-F]{6}$/.test(data.themeColor.trim())) {
    return data.themeColor.trim();
  }
  const cssVar = getComputedStyle(document.documentElement).getPropertyValue("--primary").trim();
  if (/^#[0-9a-fA-F]{6}$/.test(cssVar)) {
    return cssVar;
  }
  return DEFAULT_THEME_COLOR;
}

function applyStripBarStyle(stripEl, sec) {
  if (!stripEl) return;

  const data = getWorkingStoreData();
  const edgeColor = getActiveThemeColor(data);
  const topCol = sec && sec.barGradTop ? normalizeHexColor(sec.barGradTop, "") : "";
  const botCol = sec && sec.barGradBottom ? normalizeHexColor(sec.barGradBottom, "") : "";
  const customBg = sec && sec.barBgColor ? normalizeHexColor(sec.barBgColor, "") : "";

  const innerFillBg = (topCol && botCol)
    ? `linear-gradient(to bottom, ${topCol} 0%, ${botCol} 100%)`
    : (customBg || "transparent");

  stripEl.style.setProperty("background", innerFillBg, "important");
  stripEl.style.setProperty("background-color", topCol || customBg || "transparent", "important");

  if (sec && Number.isFinite(Number(sec.barHeight)) && Number(sec.barHeight) > 0) {
    const h = clampNum(sec.barHeight, 24, 80, 36);
    stripEl.style.setProperty("min-height", `${h}px`, "important");
    stripEl.style.setProperty("height", `${h}px`, "important");
  }
  stripEl.style.setProperty("display", "flex", "important");
  stripEl.style.setProperty("align-items", "center", "important");
  stripEl.style.setProperty("position", "relative", "important");
  stripEl.style.setProperty("overflow", "visible", "important");
  stripEl.style.setProperty("box-sizing", "border-box", "important");

  stripEl.querySelectorAll(".strip-title, .owner-inline-edit-btn").forEach((child) => {
    child.style.setProperty("position", "relative", "important");
    child.style.setProperty("z-index", "2", "important");
  });

  const sp = sec && sec.barSpacing && typeof sec.barSpacing === "object" ? sec.barSpacing : null;
  const padTop = sp && Number.isFinite(Number(sp.top)) ? clampNum(sp.top, 0, 30, 6) : null;
  const padBot = sp && Number.isFinite(Number(sp.bottom)) ? clampNum(sp.bottom, 0, 30, 6) : null;
  const padLeft = sp && Number.isFinite(Number(sp.left)) ? clampNum(sp.left, 0, 36, 12) : null;
  const padRight = sp && Number.isFinite(Number(sp.right)) ? clampNum(sp.right, 0, 36, 12) : null;

  if (padTop !== null) stripEl.style.setProperty("padding-top", `${padTop}px`, "important");
  if (padBot !== null) stripEl.style.setProperty("padding-bottom", `${padBot}px`, "important");

  stripEl.querySelectorAll(".strip-side-edge-cap, .owner-square-side-mark").forEach((el) => el.remove());
  stripEl.style.removeProperty("clip-path");

  const shapeMode = (sec && sec.barShape) || "default";

  if (shapeMode === "square") {
    const sz = clampNum(
      (sec && sec.barShapeSizes && sec.barShapeSizes.square) ?? (sec && sec.barShapeSize) ?? 16,
      8,
      36,
      16
    );
    const bracketArmW = Math.max(8, Math.min(26, Math.round(sz * 0.7)));
    const strokeW = Math.max(2, Math.min(4, Math.round(sz / 8)));

    stripEl.style.setProperty("border-radius", "0px", "important");
    stripEl.style.setProperty("border", "none", "important");
    stripEl.style.setProperty("box-shadow", "none", "important");
    stripEl.style.setProperty("overflow", "visible", "important");
    stripEl.style.setProperty(
      "padding-left",
      `${Math.max(padLeft !== null ? padLeft : 12, bracketArmW + 4)}px`,
      "important"
    );
    stripEl.style.setProperty(
      "padding-right",
      `${Math.max(padRight !== null ? padRight : 12, bracketArmW + 4)}px`,
      "important"
    );

    const leftBracket = document.createElement("span");
    leftBracket.className = "owner-square-side-mark";
    leftBracket.style.cssText = `position:absolute;left:0px;top:0;bottom:0;width:${bracketArmW}px;background:transparent !important;background-color:transparent !important;background-image:none !important;box-shadow:none !important;border-left:${strokeW}px solid ${edgeColor};border-top:${strokeW}px solid ${edgeColor};border-bottom:${strokeW}px solid ${edgeColor};pointer-events:none;z-index:5;`;

    const rightBracket = document.createElement("span");
    rightBracket.className = "owner-square-side-mark";
    rightBracket.style.cssText = `position:absolute;right:0px;top:0;bottom:0;width:${bracketArmW}px;background:transparent !important;background-color:transparent !important;background-image:none !important;box-shadow:none !important;border-right:${strokeW}px solid ${edgeColor};border-top:${strokeW}px solid ${edgeColor};border-bottom:${strokeW}px solid ${edgeColor};pointer-events:none;z-index:5;`;

    stripEl.appendChild(leftBracket);
    stripEl.appendChild(rightBracket);
  } else if (shapeMode === "round") {
    stripEl.style.setProperty("border-radius", "999px", "important");
    stripEl.style.setProperty("border-top", "none", "important");
    stripEl.style.setProperty("border-bottom", "none", "important");
    stripEl.style.setProperty("border-left", `10px solid ${edgeColor}`, "important");
    stripEl.style.setProperty("border-right", `10px solid ${edgeColor}`, "important");
    stripEl.style.setProperty("padding-left", `${padLeft !== null ? padLeft : 16}px`, "important");
    stripEl.style.setProperty("padding-right", `${padRight !== null ? padRight : 16}px`, "important");
  } else if (shapeMode === "triangle") {
    stripEl.style.setProperty("border-radius", "0px", "important");
    stripEl.style.setProperty("border", "none", "important");
    stripEl.style.setProperty("padding-left", `${(padLeft !== null ? padLeft : 10) + 18}px`, "important");
    stripEl.style.setProperty("padding-right", `${(padRight !== null ? padRight : 10) + 18}px`, "important");

    const leftCap = document.createElement("span");
    leftCap.className = "strip-side-edge-cap";
    leftCap.style.cssText =
      `position:absolute;left:0;top:0;bottom:0;width:18px;background:${edgeColor};clip-path:polygon(100% 0%, 0% 50%, 100% 100%);pointer-events:none;z-index:1;`;

    const rightCap = document.createElement("span");
    rightCap.className = "strip-side-edge-cap";
    rightCap.style.cssText =
      `position:absolute;right:0;top:0;bottom:0;width:18px;background:${edgeColor};clip-path:polygon(0% 0%, 100% 50%, 0% 100%);pointer-events:none;z-index:1;`;

    stripEl.appendChild(leftCap);
    stripEl.appendChild(rightCap);
  } else {
    stripEl.style.removeProperty("border-top");
    stripEl.style.removeProperty("border-bottom");
    stripEl.style.removeProperty("border-left");
    stripEl.style.removeProperty("border-right");
    stripEl.style.removeProperty("border-radius");

    const cs = window.getComputedStyle(stripEl);
    const tl = cs.borderTopLeftRadius;
    const bl = cs.borderBottomLeftRadius;
    const bwLeft = parseFloat(cs.borderLeftWidth) || 0;
    const sideW = bwLeft > 0 ? `${bwLeft}px` : "5px";
    const sideStyle = cs.borderLeftStyle && cs.borderLeftStyle !== "none" ? cs.borderLeftStyle : "solid";

    if (tl && tl !== "0px") {
      stripEl.style.setProperty("border-top-right-radius", tl, "important");
    }
    if (bl && bl !== "0px") {
      stripEl.style.setProperty("border-bottom-right-radius", bl, "important");
    }
    stripEl.style.setProperty("border-left", `${sideW} ${sideStyle} ${edgeColor}`, "important");
    stripEl.style.setProperty("border-right", `${sideW} ${sideStyle} ${edgeColor}`, "important");

    if (padLeft !== null) {
      stripEl.style.setProperty("padding-left", `${padLeft}px`, "important");
    }
    if (padRight !== null) {
      stripEl.style.setProperty("padding-right", `${padRight}px`, "important");
    } else if (cs.paddingLeft && cs.paddingLeft !== "0px") {
      stripEl.style.setProperty("padding-right", cs.paddingLeft, "important");
    }
  }
}

function syncStripBarCornerDesign() {
  const data = getWorkingStoreData();
  const stripEls = document.querySelectorAll("#sectionsContainer .strip-bar");
  if (stripEls.length > 0) {
    stripEls.forEach((stripEl, idx) => {
      const sec = data.sections && data.sections[idx] ? data.sections[idx] : null;
      applyStripBarStyle(stripEl, sec);
    });
  } else {
    document.querySelectorAll(".strip-bar").forEach((stripEl) => {
      applyStripBarStyle(stripEl, null);
    });
  }
}

function applyInnerBoxColor(boxEl, innerSelector, boxCfg) {
  const safeColor = normalizeHexColor(boxCfg && boxCfg.bgColor, "#ffffff");
  const isNoBg = Boolean(boxCfg && boxCfg.textBgTransparent);
  const innerEl = boxEl.querySelector(innerSelector);

  if (isNoBg) {
    boxEl.style.setProperty("background", "transparent", "important");
    boxEl.style.setProperty("background-color", "transparent", "important");
    boxEl.style.setProperty("border", "none", "important");
    boxEl.style.setProperty("box-shadow", "none", "important");
    boxEl.style.setProperty("padding", "0px", "important");
    boxEl.style.setProperty("min-height", "0px", "important");
    boxEl.style.setProperty("height", "auto", "important");
    boxEl.style.setProperty("overflow", "visible", "important");
    if (innerEl) {
      innerEl.style.setProperty("background", "transparent", "important");
      innerEl.style.setProperty("background-color", "transparent", "important");
      innerEl.style.setProperty("border", "none", "important");
      innerEl.style.setProperty("box-shadow", "none", "important");
      innerEl.style.setProperty("padding", "4px 0 0 0", "important");
      innerEl.style.setProperty("margin", "0", "important");
    }
  } else {
    boxEl.style.setProperty("background", safeColor, "important");
    boxEl.style.setProperty("background-color", safeColor, "important");
    boxEl.style.removeProperty("border");
    boxEl.style.removeProperty("box-shadow");
    boxEl.style.removeProperty("padding");
    boxEl.style.setProperty("overflow", "hidden", "important");
    if (innerEl) {
      innerEl.style.setProperty("background", safeColor, "important");
      innerEl.style.setProperty("background-color", safeColor, "important");
      innerEl.style.removeProperty("border");
      innerEl.style.removeProperty("box-shadow");
      innerEl.style.removeProperty("padding");
      innerEl.style.removeProperty("margin");
    }
  }
}

function applyBoxSizeStyles() {
  const data = getWorkingStoreData();
  const baseSizes = normalizeBoxSizes(data.boxSizes);
  data.boxSizes = baseSizes;

  const anyMiniNoBg = Boolean(
    baseSizes.miniBox.textBgTransparent ||
    (data.sections || []).some((s) => s && s.customBoxSizes && s.customBoxSizes.miniBox && s.customBoxSizes.miniBox.textBgTransparent)
  );
  const anyProdNoBg = Boolean(
    baseSizes.productBox.textBgTransparent ||
    (data.sections || []).some((s) => s && s.customBoxSizes && s.customBoxSizes.productBox && s.customBoxSizes.productBox.textBgTransparent)
  );
  syncNoBgCleanStyleTag(anyMiniNoBg, anyProdNoBg);

  const root = document.documentElement;
  root.style.setProperty("--mini-box-w", `${baseSizes.miniBox.width}px`);
  root.style.setProperty("--mini-box-h", `${baseSizes.miniBox.height}px`);
  root.style.setProperty("--mini-box-img-h", `${baseSizes.miniBox.imgHeight}px`);
  root.style.setProperty("--mini-box-font-sz", `${baseSizes.miniBox.fontSize}px`);
  root.style.setProperty("--mini-box-bg", baseSizes.miniBox.textBgTransparent ? "transparent" : baseSizes.miniBox.bgColor);
  root.style.setProperty("--mini-price-sz", `${baseSizes.miniBox.priceFontSize}px`);
  root.style.setProperty("--mini-price-color", baseSizes.miniBox.priceColor);

  root.style.setProperty("--product-box-w", `${baseSizes.productBox.width}px`);
  root.style.setProperty("--product-box-h", `${baseSizes.productBox.height}px`);
  root.style.setProperty("--product-box-img-h", `${baseSizes.productBox.imgHeight}px`);
  root.style.setProperty("--product-box-font-sz", `${baseSizes.productBox.fontSize}px`);
  root.style.setProperty("--product-box-bg", baseSizes.productBox.textBgTransparent ? "transparent" : baseSizes.productBox.bgColor);
  root.style.setProperty("--product-price-sz", `${baseSizes.productBox.priceFontSize}px`);
  root.style.setProperty("--product-price-color", baseSizes.productBox.priceColor);

  const sectionEls = document.querySelectorAll("#sectionsContainer .row-section");
  sectionEls.forEach((secEl, sIdx) => {
    const sec = (data.sections && data.sections[sIdx]) || null;
    const sizes = getEffectiveBoxSizesForSection(data, sIdx);
    const secItems = (sec && Array.isArray(sec.items)) ? sec.items : [];

    if (sIdx === 0) {
      const fiveRow = secEl.querySelector(".five-boxes-row");
      if (fiveRow) {
        fiveRow.style.setProperty("overflow-x", "auto", "important");
        fiveRow.style.setProperty("flex-wrap", "nowrap", "important");
        fiveRow.style.setProperty("position", "relative", "important");
      }

      secEl.querySelectorAll(".mini-box:not(.user-photo-only-box)").forEach((box, idx) => {
        const item = secItems[idx] || null;
        const w = sizes.miniBox.width;
        const h = sizes.miniBox.height;

        box.style.setProperty("box-sizing", "border-box", "important");
        box.style.setProperty("flex", `0 0 ${w}px`, "important");
        box.style.setProperty("width", `${w}px`, "important");
        box.style.setProperty("min-width", `${w}px`, "important");
        box.style.setProperty("max-width", `${w}px`, "important");
        box.style.setProperty("position", "relative", "important");
        box.style.setProperty("z-index", "1", "important");

        if (sizes.miniBox.textBgTransparent) {
          box.style.setProperty("height", "auto", "important");
          box.style.setProperty("min-height", "0px", "important");
        } else {
          box.style.setProperty("height", `${h}px`, "important");
          box.style.setProperty("min-height", `${h}px`, "important");
        }

        applyInnerBoxColor(box, ".mini-box-body", sizes.miniBox);
        const bodyEl = box.querySelector(".mini-box-body");
        if (bodyEl) {
          bodyEl.style.width = "100%";
          bodyEl.style.maxWidth = "100%";
          bodyEl.style.minWidth = "0";
          bodyEl.style.overflow = "hidden";
          bodyEl.style.boxSizing = "border-box";
        }

        const img = box.querySelector("img");
        if (img) {
          img.style.width = "100%";
          img.style.height = `${sizes.miniBox.imgHeight}px`;
          img.style.objectFit = "cover";
          img.style.borderRadius = sizes.miniBox.textBgTransparent ? "10px" : "0px";
        }
        const placeholder = box.querySelector("[data-box-placeholder='mini']");
        if (placeholder) {
          placeholder.style.width = "100%";
          placeholder.style.height = `${sizes.miniBox.imgHeight}px`;
          placeholder.style.borderRadius = sizes.miniBox.textBgTransparent ? "10px" : "0px";
        }

        const nameEl = box.querySelector(".mini-box-name");
        if (nameEl) {
          if (!item || !item.nameStyle) {
            nameEl.style.fontSize = `${sizes.miniBox.fontSize}px`;
          }
          nameEl.style.display = "block";
          nameEl.style.width = "100%";
          nameEl.style.maxWidth = "100%";
          nameEl.style.minWidth = "0";
          nameEl.style.overflow = "hidden";
          if (sizes.miniBox.textBgTransparent) {
            nameEl.style.setProperty("background", "transparent", "important");
            nameEl.style.setProperty("background-color", "transparent", "important");
            nameEl.style.setProperty("border", "none", "important");
            nameEl.style.setProperty("box-shadow", "none", "important");
          }
        }
        const priceEl = box.querySelector(".mini-box-price");
        if (priceEl) {
          applyPriceVisualStyle(priceEl, item, sizes.miniBox);
        }
      });

      const userProfileBox = secEl.querySelector(".mini-box.user-photo-only-box");
      const topRowWrapper = secEl.querySelector(".top-row-pinned-layout");
      if (userProfileBox) {
        const w = sizes.miniBox.width;
        const h = sizes.miniBox.height;
        const stickyBg = sizes.miniBox.textBgTransparent
          ? "#ffffff"
          : normalizeHexColor(sizes.miniBox.bgColor, "#ffffff");

        userProfileBox.style.setProperty("box-sizing", "border-box", "important");
        userProfileBox.style.setProperty("flex", `0 0 ${w}px`, "important");
        userProfileBox.style.setProperty("flex-shrink", "0", "important");
        userProfileBox.style.setProperty("width", `${w}px`, "important");
        userProfileBox.style.setProperty("min-width", `${w}px`, "important");
        userProfileBox.style.setProperty("max-width", `${w}px`, "important");
        userProfileBox.style.setProperty("height", `${h}px`, "important");
        userProfileBox.style.setProperty("min-height", `${h}px`, "important");
        userProfileBox.style.setProperty("align-self", "flex-start", "important");
        userProfileBox.style.setProperty("position", "relative", "important");
        userProfileBox.style.setProperty("z-index", "30", "important");
        userProfileBox.style.setProperty("background", stickyBg, "important");
        userProfileBox.style.setProperty("background-color", stickyBg, "important");
        userProfileBox.style.setProperty("overflow", "hidden", "important");
        userProfileBox.style.setProperty("transform", "none", "important");

        const pImg = userProfileBox.querySelector("img");
        if (pImg) {
          pImg.style.width = "100%";
          pImg.style.height = "100%";
          pImg.style.maxWidth = "100%";
          pImg.style.maxHeight = "100%";
          pImg.style.objectFit = "cover";
          pImg.style.objectPosition = "center";
          pImg.style.display = "block";
          pImg.style.borderRadius = "0px";
          pImg.style.transform = "none";
        }

        if (topRowWrapper && fiveRow) {
          const rowStyle = window.getComputedStyle(fiveRow);
          const gapPx = parseFloat(rowStyle.columnGap || rowStyle.gap) || 8;
          const threeBoxesWidth = (w * USER_VISIBLE_ITEMS_BEFORE_PROFILE) + (gapPx * (USER_VISIBLE_ITEMS_BEFORE_PROFILE - 1));

          topRowWrapper.style.setProperty("display", "flex", "important");
          topRowWrapper.style.setProperty("flex-direction", "row", "important");
          topRowWrapper.style.setProperty("flex-wrap", "nowrap", "important");
          topRowWrapper.style.setProperty("align-items", "flex-start", "important");
          topRowWrapper.style.setProperty("justify-content", "space-between", "important");
          topRowWrapper.style.setProperty("gap", `${gapPx}px`, "important");
          topRowWrapper.style.setProperty("width", "100%", "important");
          topRowWrapper.style.setProperty("overflow", "hidden", "important");

          fiveRow.style.setProperty("display", "flex", "important");
          fiveRow.style.setProperty("flex-direction", "row", "important");
          fiveRow.style.setProperty("flex-wrap", "nowrap", "important");
          fiveRow.style.setProperty("align-items", "flex-start", "important");
          fiveRow.style.setProperty("flex", `0 1 ${threeBoxesWidth}px`, "important");
          fiveRow.style.setProperty("max-width", `${threeBoxesWidth}px`, "important");
          fiveRow.style.setProperty("min-width", "0", "important");
          fiveRow.style.setProperty("overflow-x", "auto", "important");
          fiveRow.style.setProperty("overflow-y", "hidden", "important");
          fiveRow.style.setProperty("-webkit-overflow-scrolling", "touch", "important");
          fiveRow.style.setProperty("scrollbar-width", "none", "important");
        }
      }
      return;
    }

    secEl.querySelectorAll(".item-box").forEach((box, idx) => {
      const item = secItems[idx] || null;
      const w = sizes.productBox.width;
      const h = sizes.productBox.height;

      box.style.setProperty("box-sizing", "border-box", "important");
      box.style.setProperty("flex", `0 0 ${w}px`, "important");
      box.style.setProperty("width", `${w}px`, "important");
      box.style.setProperty("min-width", `${w}px`, "important");
      box.style.setProperty("max-width", `${w}px`, "important");

      if (sizes.productBox.textBgTransparent) {
        box.style.setProperty("height", "auto", "important");
        box.style.setProperty("min-height", "0px", "important");
      } else {
        box.style.setProperty("height", `${h}px`, "important");
        box.style.setProperty("min-height", `${h}px`, "important");
      }

      applyInnerBoxColor(box, ".item-info", sizes.productBox);
      const infoEl = box.querySelector(".item-info");
      if (infoEl) {
        infoEl.style.width = "100%";
        infoEl.style.maxWidth = "100%";
        infoEl.style.minWidth = "0";
        infoEl.style.overflow = "hidden";
        infoEl.style.boxSizing = "border-box";
      }

      const img = box.querySelector("img");
      if (img) {
        img.style.width = "100%";
        img.style.height = `${sizes.productBox.imgHeight}px`;
        img.style.objectFit = "cover";
        img.style.borderRadius = sizes.productBox.textBgTransparent ? "10px" : "0px";
      }
      const placeholder = box.querySelector("[data-box-placeholder='product']");
      if (placeholder) {
        placeholder.style.width = "100%";
        placeholder.style.height = `${sizes.productBox.imgHeight}px`;
        placeholder.style.borderRadius = sizes.productBox.textBgTransparent ? "10px" : "0px";
      }

      const nameEl = box.querySelector(".item-name");
      if (nameEl) {
        if (!item || !item.nameStyle) {
          nameEl.style.fontSize = `${sizes.productBox.fontSize}px`;
        }
        nameEl.style.display = "block";
        nameEl.style.width = "100%";
        nameEl.style.maxWidth = "100%";
        nameEl.style.minWidth = "0";
        nameEl.style.overflow = "hidden";
        if (sizes.productBox.textBgTransparent) {
          nameEl.style.setProperty("background", "transparent", "important");
          nameEl.style.setProperty("background-color", "transparent", "important");
          nameEl.style.setProperty("border", "none", "important");
          nameEl.style.setProperty("box-shadow", "none", "important");
        }
      }
      const priceEl = box.querySelector(".item-price");
      if (priceEl) {
        applyPriceVisualStyle(priceEl, item, sizes.productBox);
      }
    });
  });

  syncStripBarCornerDesign();
}

function updateBoxSizeSetting(boxType, prop, value, { persist = false, sIdx = null } = {}) {
  const targetData = persist ? storeData : getWorkingStoreData();
  targetData.boxSizes = normalizeBoxSizes(targetData.boxSizes);

  let targetObj;
  if (typeof sIdx === "number" && targetData.sections && targetData.sections[sIdx]) {
    const sec = targetData.sections[sIdx];
    const effective = getEffectiveBoxSizesForSection(targetData, sIdx);
    sec.customBoxSizes = {
      miniBox: { ...effective.miniBox },
      productBox: { ...effective.productBox }
    };
    targetObj = boxType === "mini" ? sec.customBoxSizes.miniBox : sec.customBoxSizes.productBox;
  } else {
    targetObj = boxType === "mini" ? targetData.boxSizes.miniBox : targetData.boxSizes.productBox;
  }

  if (boxType === "mini") {
    if (prop === "width") {
      targetObj.width = clampNum(value, 64, 180, DEFAULT_BOX_SIZES.miniBox.width);
    } else if (prop === "height") {
      targetObj.height = clampNum(value, 90, 240, DEFAULT_BOX_SIZES.miniBox.height);
      const maxImg = Math.max(44, targetObj.height - 42);
      if (targetObj.imgHeight > maxImg) {
        targetObj.imgHeight = maxImg;
      }
    } else if (prop === "imgHeight") {
      targetObj.imgHeight = clampNum(value, 44, 160, DEFAULT_BOX_SIZES.miniBox.imgHeight);
    } else if (prop === "fontSize") {
      targetObj.fontSize = clampNum(value, 9, 26, DEFAULT_BOX_SIZES.miniBox.fontSize);
    } else if (prop === "bgColor") {
      targetObj.bgColor = normalizeHexColor(value, DEFAULT_BOX_SIZES.miniBox.bgColor);
    } else if (prop === "priceFontSize") {
      targetObj.priceFontSize = clampNum(value, 9, 26, DEFAULT_BOX_SIZES.miniBox.priceFontSize);
    } else if (prop === "priceColor") {
      targetObj.priceColor = normalizeHexColor(value, DEFAULT_BOX_SIZES.miniBox.priceColor);
    } else if (prop === "textBgTransparent") {
      targetObj.textBgTransparent = Boolean(value);
    }
  } else if (boxType === "product") {
    if (prop === "width") {
      targetObj.width = clampNum(value, 110, 320, DEFAULT_BOX_SIZES.productBox.width);
    } else if (prop === "height") {
      targetObj.height = clampNum(value, 165, 420, DEFAULT_BOX_SIZES.productBox.height);
      const maxImg = Math.max(80, targetObj.height - 82);
      if (targetObj.imgHeight > maxImg) {
        targetObj.imgHeight = maxImg;
      }
    } else if (prop === "imgHeight") {
      targetObj.imgHeight = clampNum(value, 80, 260, DEFAULT_BOX_SIZES.productBox.imgHeight);
    } else if (prop === "fontSize") {
      targetObj.fontSize = clampNum(value, 10, 30, DEFAULT_BOX_SIZES.productBox.fontSize);
    } else if (prop === "bgColor") {
      targetObj.bgColor = normalizeHexColor(value, DEFAULT_BOX_SIZES.productBox.bgColor);
    } else if (prop === "priceFontSize") {
      targetObj.priceFontSize = clampNum(value, 10, 28, DEFAULT_BOX_SIZES.productBox.priceFontSize);
    } else if (prop === "priceColor") {
      targetObj.priceColor = normalizeHexColor(value, DEFAULT_BOX_SIZES.productBox.priceColor);
    } else if (prop === "textBgTransparent") {
      targetObj.textBgTransparent = Boolean(value);
    }
  }

  if (OWNER_EDIT_MODE && draftStoreData && !persist) {
    draftStoreData.boxSizes = normalizeBoxSizes(targetData.boxSizes);
  }
  if (persist) {
    storeData.boxSizes = normalizeBoxSizes(targetData.boxSizes);
    saveData();
  }

  applyBoxSizeStyles();
}

function resetBoxSizes({ persist = false, sIdx = null } = {}) {
  const fresh = normalizeBoxSizes(DEFAULT_BOX_SIZES);
  if (typeof sIdx === "number") {
    const targetData = persist ? storeData : getWorkingStoreData();
    if (targetData.sections && targetData.sections[sIdx]) {
      delete targetData.sections[sIdx].customBoxSizes;
    }
    if (persist) saveData();
    applyBoxSizeStyles();
    return;
  }

  if (persist) {
    storeData.boxSizes = JSON.parse(JSON.stringify(fresh));
    if (draftStoreData) draftStoreData.boxSizes = JSON.parse(JSON.stringify(fresh));
    saveData();
  } else if (OWNER_EDIT_MODE && draftStoreData) {
    draftStoreData.boxSizes = JSON.parse(JSON.stringify(fresh));
  } else {
    storeData.boxSizes = JSON.parse(JSON.stringify(fresh));
  }
  applyBoxSizeStyles();
}

window.updateBoxSizeSetting = updateBoxSizeSetting;
window.resetBoxSizes = resetBoxSizes;
window.applyBoxSizeStyles = applyBoxSizeStyles;
window.syncStripBarCornerDesign = syncStripBarCornerDesign;

function createDefaultTextStyle(overrides = {}) {
  return {
    fontFamily: STORE_FONT_OPTIONS[0].value,
    fontStyle: "normal",
    fontSize: 30,
    fontWeight: 700,
    letterSpacing: 0,
    textTransform: "none",
    color: "#ffffff",
    glowEnabled: false,
    glowColor: "#38bdf8",
    glowSize: 12,
    borderEnabled: false,
    borderColor: "#0f172a",
    borderWidth: 1.2,
    bgEnabled: false,
    bgColor: DEFAULT_THEME_COLOR,
    bgOpacity: 0.65,
    bgRadius: 8,
    ...overrides
  };
}

function getSafeThinBorderWidth(fontSize, requestedWidth) {
  const size = Math.max(10, Number(fontSize) || 14);
  const maxClearAllowed = Math.max(1.0, Math.min(2.6, Number((size * 0.08).toFixed(1))));
  const req = Number(requestedWidth);
  if (!Number.isFinite(req) || req <= 0) return 1.2;
  return Number(Math.max(0.8, Math.min(maxClearAllowed, req)).toFixed(1));
}

function hexToRgba(hex, alpha = 1) {
  const clean = String(hex || "#000000").replace("#", "");
  const full = clean.length === 3
    ? clean.split("").map((c) => c + c).join("")
    : clean.padEnd(6, "0").slice(0, 6);
  const num = parseInt(full, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  const a = Math.max(0, Math.min(1, Number(alpha)));
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

function normalizeTextStyle(raw, defaults = {}) {
  const base = createDefaultTextStyle(defaults);
  const s = raw && typeof raw === "object" ? raw : {};
  const fontSize = Number.isFinite(Number(s.fontSize)) ? Number(s.fontSize) : base.fontSize;
  const rawBorder = Number.isFinite(Number(s.borderWidth)) ? Number(s.borderWidth) : base.borderWidth;
  return {
    ...base,
    ...s,
    fontSize,
    fontWeight: Number.isFinite(Number(s.fontWeight)) ? Number(s.fontWeight) : base.fontWeight,
    letterSpacing: Number.isFinite(Number(s.letterSpacing)) ? Number(s.letterSpacing) : base.letterSpacing,
    textTransform: s.textTransform || base.textTransform,
    glowSize: Number.isFinite(Number(s.glowSize)) ? Number(s.glowSize) : base.glowSize,
    borderWidth: getSafeThinBorderWidth(fontSize, rawBorder),
    bgOpacity: Number.isFinite(Number(s.bgOpacity)) ? Number(s.bgOpacity) : base.bgOpacity,
    bgRadius: Number.isFinite(Number(s.bgRadius)) ? Number(s.bgRadius) : base.bgRadius
  };
}

function applyTextStyleToElement(el, rawStyle, defaults = {}) {
  if (!el) return;
  const st = normalizeTextStyle(rawStyle, defaults);

  el.style.fontFamily = st.fontFamily;
  el.style.fontStyle = st.fontStyle;
  el.style.fontSize = `${st.fontSize}px`;
  el.style.fontWeight = String(st.fontWeight);
  el.style.letterSpacing = `${st.letterSpacing}px`;
  el.style.textTransform = st.textTransform;
  el.style.color = st.color;

  const hasExplicitLineBreak = String(el.textContent || "").includes("\n");
  el.style.setProperty("white-space", hasExplicitLineBreak ? "pre-line" : "pre", "important");
  el.style.setProperty("word-break", "normal", "important");
  el.style.setProperty("overflow-wrap", "normal", "important");
  el.style.setProperty("overflow", "hidden", "important");
  el.style.setProperty("text-overflow", "clip", "important");

  if (st.borderEnabled) {
    const clearWidth = getSafeThinBorderWidth(st.fontSize, st.borderWidth);
    el.style.webkitTextStroke = `${clearWidth}px ${st.borderColor}`;
    el.style.setProperty("paint-order", "stroke fill");
  } else {
    el.style.webkitTextStroke = "0px transparent";
    el.style.removeProperty("paint-order");
  }

  if (st.glowEnabled) {
    const gSize = Math.max(2, st.glowSize);
    el.style.textShadow = `0 0 ${Math.round(gSize * 0.45)}px ${st.glowColor}, 0 0 ${gSize}px ${st.glowColor}`;
  } else {
    el.style.textShadow = "none";
  }

  if (st.bgEnabled) {
    el.style.background = hexToRgba(st.bgColor, st.bgOpacity);
    el.style.padding = "3px 8px";
    el.style.borderRadius = `${st.bgRadius}px`;
    el.style.boxDecorationBreak = "clone";
    el.style.webkitBoxDecorationBreak = "clone";
  } else {
    el.style.background = "transparent";
    el.style.padding = "0px";
    el.style.borderRadius = "0px";
  }
}

let OWNER_EDIT_MODE = new URLSearchParams(window.location.search).get("ownerEdit") === "1";
window.OWNER_EDIT_MODE = OWNER_EDIT_MODE;

function setOwnerEditMode(active) {
  OWNER_EDIT_MODE = Boolean(active);
  window.OWNER_EDIT_MODE = OWNER_EDIT_MODE;
}

function getSectionTitleForView(rawTitle, index) {
  const baseName = rawTitle !== undefined && rawTitle !== null && String(rawTitle).length > 0
    ? String(rawTitle)
    : "Name";
  if (OWNER_EDIT_MODE) {
    return `${index + 1}. ${baseName}`;
  }
  return baseName;
}

function buildInitialData() {
  const sections = DEFAULT_SECTION_TITLES.map((title, idx) => {
    const count = idx === 0 ? 4 : 5;
    const items = [];
    for (let i = 1; i <= count; i++) {
      items.push({
        id: `${idx}-${i}`,
        name: "Item",
        price: 0,
        priceText: "0",
        priceFontSize: null,
        priceColor: null,
        img: "",
        nameStyle: null
      });
    }
    return {
      title,
      items,
      titleStyle: null,
      barBgColor: "",
      barGradTop: "",
      barGradBottom: "",
      barShape: "default",
      barSpacing: null,
      barHidden: false,
      barHeight: 36,
      customBoxSizes: null,
      customAd: null
    };
  });

  const ownerFolders = [
    { id: "store", name: "Name", isCustom: false, entries: [], bigLeftLabel: "Name", bigRightLabel: "Name", customName: "" },
    { id: "users", name: "Name", isCustom: false, entries: [], bigLeftLabel: "Name", bigRightLabel: "Name", customName: "" },
    { id: "sales", name: "Name", isCustom: false, entries: [], bigLeftLabel: "Name", bigRightLabel: "Name", customName: "" },
    { id: "buyers", name: "Name", isCustom: false, entries: [], bigLeftLabel: "Name", bigRightLabel: "Name", customName: "" }
  ];
  for (let i = 1; i <= 10; i++) {
    ownerFolders.push({
      id: `custom-${i}`,
      name: "Name",
      isCustom: true,
      entries: [],
      bigLeftLabel: "Name",
      bigRightLabel: "Name",
      customName: ""
    });
  }

  return {
    storeTitle: "Store Name",
    storeSubtitle: "",
    titlePos: { x: 0, y: 0 },
    titlePosNorm: { rx: 0, ry: 0 },
    titleFont: STORE_FONT_OPTIONS[0].value,
    titleFontStyle: "normal",
    titleSize: 30,
    titleColor: STORE_NAME_COLORS[0],
    titleStyle: createDefaultTextStyle({ fontSize: 30, fontWeight: 700, color: STORE_NAME_COLORS[0] }),
    boxSizes: normalizeBoxSizes(DEFAULT_BOX_SIZES),
    addressConfig: normalizeAddressConfig(DEFAULT_ADDRESS_CONFIG),
    deliveryConfig: normalizeDeliveryConfig(DEFAULT_DELIVERY_CONFIG),
    authServices: normalizeAuthServicesConfig(DEFAULT_AUTH_SERVICES_CONFIG),
    themeColor: DEFAULT_THEME_COLOR,
    coverImg: "",
    coverSlots: [""],
    coverHeight: null,
    coverSlotsLimit: MAX_COVER_SLOTS,
    ownerBoxLimit: MAX_OWNER_BOXES,
    indexBoxLimit: MAX_INDEX_BOXES,
    ownerExtraBoxes: [],
    ownerUserBoxes: [],
    ownerBuyerBoxes: [],
    sections,
    orders: [],
    activeUsers: [],
    ownerFolders,
    mediaPermissionGranted: false,
    userProfile: {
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
      linkedProviders: [],
      gpsLat: "",
      gpsLng: ""
    }
  };
}

function normalizeStoreData(raw) {
  const base = buildInitialData();
  const data = raw && typeof raw === "object" ? raw : base;

  data.userProfile =
    data.userProfile && typeof data.userProfile === "object"
      ? { ...base.userProfile, ...data.userProfile }
      : { ...base.userProfile };

  if (typeof data.userProfile.address !== "string") {
    data.userProfile.address = "";
  }
  if (!Array.isArray(data.userProfile.linkedProviders)) {
    data.userProfile.linkedProviders = data.userProfile.provider ? [data.userProfile.provider] : [];
  }
  if (typeof data.userProfile.isLoggedIn !== "boolean") {
    data.userProfile.isLoggedIn = Boolean(data.userProfile.otpVerified && data.userProfile.phone);
  }
  data.userProfile.age = normalizeValidAgeValue(data.userProfile.age || "");

  data.addressConfig = normalizeAddressConfig(data.addressConfig);
  data.deliveryConfig = normalizeDeliveryConfig(data.deliveryConfig);
  data.authServices = normalizeAuthServicesConfig(data.authServices);

  if (!Array.isArray(data.ownerFolders) || data.ownerFolders.length < 14) {
    data.ownerFolders = base.ownerFolders;
  }
  if (!Array.isArray(data.activeUsers)) data.activeUsers = [];
  if (!Array.isArray(data.orders)) data.orders = [];
  if (!Array.isArray(data.sections) || data.sections.length === 0) data.sections = base.sections;
  if (!data.themeColor) data.themeColor = DEFAULT_THEME_COLOR;
  if (!data.titlePos || typeof data.titlePos.x !== "number" || typeof data.titlePos.y !== "number") {
    data.titlePos = { x: 0, y: 0 };
  }
  if (!data.titlePosNorm || typeof data.titlePosNorm.rx !== "number" || typeof data.titlePosNorm.ry !== "number") {
    data.titlePosNorm = { rx: 0, ry: 0 };
  }
  if (!data.titleFont) data.titleFont = STORE_FONT_OPTIONS[0].value;
  if (!data.titleFontStyle) data.titleFontStyle = "normal";
  if (!data.titleSize || Number.isNaN(Number(data.titleSize))) data.titleSize = 30;
  if (!data.titleColor) data.titleColor = STORE_NAME_COLORS[0];

  data.boxSizes = normalizeBoxSizes(data.boxSizes);

  data.titleStyle = normalizeTextStyle(data.titleStyle, {
    fontFamily: data.titleFont,
    fontStyle: data.titleFontStyle,
    fontSize: data.titleSize,
    color: data.titleColor
  });
  data.titleFont = data.titleStyle.fontFamily;
  data.titleFontStyle = data.titleStyle.fontStyle;
  data.titleSize = data.titleStyle.fontSize;
  data.titleColor = data.titleStyle.color;

  if (!Array.isArray(data.coverSlots) || data.coverSlots.length === 0) {
    data.coverSlots = [data.coverImg || ""];
  }
  if (!data.coverSlotsLimit) data.coverSlotsLimit = MAX_COVER_SLOTS;
  if (!data.ownerBoxLimit) data.ownerBoxLimit = MAX_OWNER_BOXES;
  if (!data.indexBoxLimit) data.indexBoxLimit = MAX_INDEX_BOXES;
  if (!Array.isArray(data.ownerExtraBoxes)) data.ownerExtraBoxes = [];
  if (!Array.isArray(data.ownerUserBoxes)) data.ownerUserBoxes = [];
  if (!Array.isArray(data.ownerBuyerBoxes)) data.ownerBuyerBoxes = [];

  return data;
}

let storeData;
try {
  storeData = normalizeStoreData(JSON.parse(localStorage.getItem(STORAGE_KEY)));
} catch (err) {
  storeData = buildInitialData();
}

let activeOrderItem = null;
let draftPhoto = (storeData.userProfile && storeData.userProfile.isLoggedIn && storeData.userProfile.photo) || "";
let tempManagerPhoto = "";
let otpCountdownInterval = null;
let coverAutoScrollTimer = null;

let activeFolderIdx = 0;
let usersVisibleLimit = 10;

let draftStoreData = null;
let pendingOwnerEditSlot = null;

function getWorkingStoreData() {
  return OWNER_EDIT_MODE && draftStoreData ? draftStoreData : storeData;
}

function initDraftStoreData() {
  draftStoreData = JSON.parse(JSON.stringify(storeData));
}

function commitDraftStoreData() {
  if (!draftStoreData) return;
  storeData = normalizeStoreData(JSON.parse(JSON.stringify(draftStoreData)));
  saveData();
}

function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(storeData));
  } catch (err) {
    alert("Storage full. Remove some photos or items.");
  }
}

function readImageAsDataURL(file, maxWidth = 600) {
  return new Promise((resolve) => {
    if (!file) return resolve(null);
    const reader = new FileReader();
    reader.onerror = () => resolve(null);
    reader.onload = (e) => {
      const img = new Image();
      img.onerror = () => resolve(null);
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const scale = Math.min(1, maxWidth / (img.width || 1));
        canvas.width = Math.max(1, Math.round((img.width || 1) * scale));
        canvas.height = Math.max(1, Math.round((img.height || 1) * scale));
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.78));
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

function imgMarkup(src, altText, isMini = false) {
  const sizes = normalizeBoxSizes(getWorkingStoreData().boxSizes);
  const h = isMini ? sizes.miniBox.imgHeight : sizes.productBox.imgHeight;
  const kind = isMini ? "mini" : "product";
  const radius = isMini
    ? (sizes.miniBox.textBgTransparent ? "10px" : "0px")
    : (sizes.productBox.textBgTransparent ? "10px" : "0px");
  if (src) {
    return `<img src="${src}" alt="${altText}" style="width:100%;height:${h}px;object-fit:cover;display:block;border-radius:${radius};" />`;
  }
  return `<div data-box-placeholder="${kind}" style="width:100%;height:${h}px;background:#e5e7eb;border-radius:${radius};"></div>`;
}

function startCoverAutoScroll(track, slideCount) {
  clearInterval(coverAutoScrollTimer);
  if (OWNER_EDIT_MODE || !track || slideCount <= 1) {
    if (track) track.scrollLeft = 0;
    return;
  }

  let resetTimer = null;

  coverAutoScrollTimer = setInterval(() => {
    if (!document.body.contains(track)) {
      clearInterval(coverAutoScrollTimer);
      clearTimeout(resetTimer);
      return;
    }

    const slideWidth = track.clientWidth;
    if (!slideWidth) return;

    const currentIdx = Math.round(track.scrollLeft / slideWidth);
    const nextIdx = currentIdx + 1;

    track.style.scrollBehavior = "smooth";
    track.scrollTo({
      left: nextIdx * slideWidth,
      behavior: "smooth"
    });

    if (nextIdx >= slideCount) {
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        if (!document.body.contains(track)) return;
        track.style.scrollBehavior = "auto";
        track.scrollLeft = 0;
        track.style.scrollBehavior = "smooth";
      }, 550);
    }
  }, 3000);
}

function ensureCoverStoreTitleElements(coverWrap) {
  if (!coverWrap) return { overlayEl: null, titleEl: null, subEl: null };
  let overlayEl = coverWrap.querySelector(".cover-overlay");
  if (!overlayEl) {
    overlayEl = document.createElement("div");
    overlayEl.className = "cover-overlay";
    coverWrap.appendChild(overlayEl);
  }
  overlayEl.style.setProperty("display", "inline-flex", "important");
  overlayEl.style.setProperty("visibility", "visible", "important");
  overlayEl.style.setProperty("opacity", "1", "important");

  let titleEl = overlayEl.querySelector("#storeTitle") || document.getElementById("storeTitle");
  if (!titleEl) {
    titleEl = document.createElement("div");
    titleEl.id = "storeTitle";
    overlayEl.prepend(titleEl);
  } else if (titleEl.parentElement !== overlayEl) {
    overlayEl.prepend(titleEl);
  }
  titleEl.style.setProperty("display", "inline-block", "important");
  titleEl.style.setProperty("visibility", "visible", "important");
  titleEl.style.setProperty("opacity", "1", "important");

  const subEl = overlayEl.querySelector("#storeSubtitle") || document.getElementById("storeSubtitle");
  return { overlayEl, titleEl, subEl };
}

function resolveTitlePixelPos(data, coverWrap, overlayEl) {
  const pos = data && data.titlePos ? data.titlePos : { x: 0, y: 0 };
  const wrapRect = coverWrap ? coverWrap.getBoundingClientRect() : null;
  const wrapW = wrapRect && wrapRect.width > 0 ? wrapRect.width : 360;
  const wrapH = wrapRect && wrapRect.height > 0
    ? wrapRect.height
    : (Number.isFinite(Number(data && data.coverHeight)) && Number(data.coverHeight) > 0
      ? Number(data.coverHeight)
      : 170);

  const boxW = overlayEl ? (overlayEl.offsetWidth || 0) : 0;
  const boxH = overlayEl ? (overlayEl.offsetHeight || 0) : 0;
  const maxX = Math.max(0, wrapW - boxW);
  const maxY = Math.max(0, wrapH - boxH);

  const norm = data && data.titlePosNorm;
  if (norm && typeof norm.rx === "number" && typeof norm.ry === "number") {
    const x = Math.min(maxX, Math.max(0, Math.round(norm.rx * maxX)));
    const y = Math.min(maxY, Math.max(0, Math.round(norm.ry * maxY)));
    return { x, y };
  }

  const x = Math.min(maxX, Math.max(0, Math.round(Number(pos.x) || 0)));
  const y = Math.min(maxY, Math.max(0, Math.round(Number(pos.y) || 0)));
  return { x, y };
}

function syncTitleNormalizedPos(data, coverWrap, overlayEl) {
  if (!data || !coverWrap || !overlayEl) return;
  const wrapRect = coverWrap.getBoundingClientRect();
  if (!wrapRect.width || !wrapRect.height) return;

  const boxW = overlayEl.offsetWidth || 0;
  const boxH = overlayEl.offsetHeight || 0;
  const maxX = Math.max(1, wrapRect.width - boxW);
  const maxY = Math.max(1, wrapRect.height - boxH);

  const curX = Number(data.titlePos && data.titlePos.x) || 0;
  const curY = Number(data.titlePos && data.titlePos.y) || 0;

  data.titlePosNorm = {
    rx: Math.min(1, Math.max(0, curX / maxX)),
    ry: Math.min(1, Math.max(0, curY / maxY))
  };
}

function applyTitlePositionStyle() {
  const data = getWorkingStoreData();
  const coverWrap = document.querySelector(".cover-wrapper");
  if (!coverWrap) return;
  const { overlayEl, titleEl, subEl } = ensureCoverStoreTitleElements(coverWrap);
  if (!overlayEl) return;

  if (subEl && !subEl.textContent.trim()) {
    subEl.style.display = "none";
  }

  overlayEl.style.position = "absolute";
  overlayEl.style.left = "0px";
  overlayEl.style.top = "0px";
  overlayEl.style.right = "auto";
  overlayEl.style.bottom = "auto";
  overlayEl.style.width = "max-content";
  overlayEl.style.height = "max-content";
  overlayEl.style.maxWidth = "none";
  overlayEl.style.margin = "0";
  overlayEl.style.padding = "0";
  overlayEl.style.border = "none";
  overlayEl.style.borderRadius = "0px";
  overlayEl.style.background = "transparent";
  overlayEl.style.display = "inline-flex";
  overlayEl.style.alignItems = "center";
  overlayEl.style.gap = "6px";
  overlayEl.style.boxSizing = "border-box";
  overlayEl.style.zIndex = "22";

  if (titleEl) {
    titleEl.style.display = "inline-block";
    titleEl.style.margin = "0";
    titleEl.style.lineHeight = "1.05";
    titleEl.style.overflow = "visible";

    const st = normalizeTextStyle(data.titleStyle, {
      fontFamily: data.titleFont || STORE_FONT_OPTIONS[0].value,
      fontStyle: data.titleFontStyle || "normal",
      fontSize: Number(data.titleSize) || 30,
      color: data.titleColor || STORE_NAME_COLORS[0]
    });
    applyTextStyleToElement(titleEl, st);
    if (!st.bgEnabled) {
      titleEl.style.padding = "0px";
      titleEl.style.borderRadius = "0px";
    }
  }

  const resolved = resolveTitlePixelPos(data, coverWrap, overlayEl);
  data.titlePos = resolved;
  overlayEl.style.left = `${resolved.x}px`;
  overlayEl.style.top = `${resolved.y}px`;
  syncTitleNormalizedPos(data, coverWrap, overlayEl);
}

window.resolveTitlePixelPos = resolveTitlePixelPos;
window.syncTitleNormalizedPos = syncTitleNormalizedPos;
window.applyTitlePositionStyle = applyTitlePositionStyle;

function applyCoverHeightStyle(coverWrap, data) {
  if (!coverWrap || !data) return;
  if (Number.isFinite(Number(data.coverHeight)) && Number(data.coverHeight) > 0) {
    const ch = clampNum(data.coverHeight, 110, 380, 170);
    coverWrap.style.setProperty("height", `${ch}px`, "important");
    coverWrap.style.setProperty("min-height", `${ch}px`, "important");
    coverWrap.style.setProperty("max-height", `${ch}px`, "important");
  }
}

window.applyCoverHeightStyle = applyCoverHeightStyle;

function renderHeader() {
  const data = getWorkingStoreData();
  if (data.themeColor) {
    document.documentElement.style.setProperty("--primary", data.themeColor);
  }
  const coverWrap = document.querySelector(".cover-wrapper");
  if (!coverWrap) return;

  const { titleEl, subEl } = ensureCoverStoreTitleElements(coverWrap);
  if (titleEl) {
    titleEl.textContent = data.storeTitle !== undefined && data.storeTitle !== null && String(data.storeTitle).length > 0
      ? String(data.storeTitle)
      : "Store Name";
  }
  if (subEl) subEl.textContent = data.storeSubtitle || "";

  coverWrap.style.position = "relative";
  coverWrap.style.overflow = "hidden";
  applyCoverHeightStyle(coverWrap, data);
  applyTitlePositionStyle();

  const slots = Array.isArray(data.coverSlots) && data.coverSlots.length > 0 ? data.coverSlots : [""];
  const visibleSlots = OWNER_EDIT_MODE ? slots : slots.filter(Boolean);

  let track = document.getElementById("coverSliderTrack");
  if (!track) {
    track = document.createElement("div");
    track.id = "coverSliderTrack";
    track.style.cssText =
      "display:flex;width:100%;height:100%;overflow-x:auto;scroll-snap-type:x mandatory;scroll-behavior:smooth;-webkit-overflow-scrolling:touch;scrollbar-width:none;";
    const oldImg = document.getElementById("coverImage");
    if (oldImg) oldImg.style.display = "none";
    coverWrap.prepend(track);
  }

  track.innerHTML = "";
  track.scrollLeft = 0;

  if (visibleSlots.length === 0) {
    clearInterval(coverAutoScrollTimer);
    track.style.display = "none";
    return;
  }

  track.style.display = "flex";

  const slidesToRender = (!OWNER_EDIT_MODE && visibleSlots.length > 1)
    ? [...visibleSlots, visibleSlots[0]]
    : visibleSlots;

  slidesToRender.forEach((src, idx) => {
    const slide = document.createElement("div");
    slide.className = "cover-slide-item";
    slide.dataset.slotIdx = String(idx % visibleSlots.length);
    slide.style.cssText =
      "position:relative;flex:0 0 100%;width:100%;height:100%;scroll-snap-align:start;background:#e2e8f0;display:flex;align-items:center;justify-content:center;overflow:hidden;";

    if (src) {
      const img = document.createElement("img");
      img.src = src;
      img.alt = "Cover";
      img.style.cssText = "width:100%;height:100%;object-fit:cover;display:block;";
      slide.appendChild(img);
    } else if (OWNER_EDIT_MODE) {
      const emptyTxt = document.createElement("span");
      emptyTxt.textContent = `Cover ${idx + 1}`;
      emptyTxt.style.cssText = "font-size:0.85rem;font-weight:700;color:#64748b;";
      slide.appendChild(emptyTxt);
    }

    track.appendChild(slide);
  });

  startCoverAutoScroll(track, visibleSlots.length);
}

function renderCustomAdSlotElement(adCfg) {
  if (!adCfg || (!adCfg.code && !adCfg.label)) return null;

  const wVal = String(adCfg.width || "100%").trim();
  const hVal = String(adCfg.height || "64px").trim();
  const moveMode = adCfg.moveMode || "static";

  const outerBox = document.createElement("div");
  outerBox.className = "owner-custom-ad-slot";
  outerBox.style.cssText =
    `width:${wVal};max-width:100%;height:${hVal};margin:6px auto;border:1px dashed #94a3b8;border-radius:10px;background:#f8fafc;overflow:hidden;position:relative;display:flex;align-items:center;justify-content:center;box-sizing:border-box;`;

  const innerMover = document.createElement("div");
  innerMover.style.cssText =
    "width:100%;height:100%;display:flex;align-items:center;justify-content:center;box-sizing:border-box;";

  if (moveMode === "float") {
    innerMover.style.animation = "storeAdFloatAnim 2.4s ease-in-out infinite";
  } else if (moveMode === "marquee") {
    innerMover.style.animation = "storeAdMarqueeAnim 7s linear infinite";
    innerMover.style.whiteSpace = "nowrap";
  }

  const rawCode = String(adCfg.code || "").trim();
  if (/^https?:\/\//i.test(rawCode) && /\.(png|jpe?g|webp|gif)(\?.*)?$/i.test(rawCode)) {
    const img = document.createElement("img");
    img.src = rawCode;
    img.alt = adCfg.label || "Ad";
    img.style.cssText = "max-width:100%;max-height:100%;object-fit:contain;display:block;";
    innerMover.appendChild(img);
  } else if (rawCode) {
    const htmlHolder = document.createElement("div");
    htmlHolder.style.cssText = "width:100%;height:100%;display:flex;align-items:center;justify-content:center;";
    htmlHolder.innerHTML = rawCode;
    htmlHolder.querySelectorAll("script").forEach((oldScript) => {
      const s = document.createElement("script");
      Array.from(oldScript.attributes).forEach((attr) => s.setAttribute(attr.name, attr.value));
      s.textContent = oldScript.textContent || "";
      oldScript.replaceWith(s);
    });
    innerMover.appendChild(htmlHolder);
  } else {
    const badge = document.createElement("span");
    badge.textContent = adCfg.label || "Ad";
    badge.style.cssText = "font-size:0.82rem;font-weight:700;color:#334155;";
    innerMover.appendChild(badge);
  }

  outerBox.appendChild(innerMover);
  return outerBox;
}

function renderSections() {
  const data = getWorkingStoreData();
  const container = document.getElementById("sectionsContainer");
  if (!container) return;
  container.innerHTML = "";
  const up = data.userProfile || {};
  const savedPhoto = up.isLoggedIn && up.photo ? formatAvatarForStoreBox(up.photo) : "";
  const maxBoxes = Math.min(MAX_INDEX_BOXES, Math.max(0, Number(data.indexBoxLimit ?? MAX_INDEX_BOXES)));

  data.sections.forEach((sec, sIdx) => {
    const sectionEl = document.createElement("section");
    sectionEl.className = "row-section";
    sectionEl.dataset.sectionIndex = String(sIdx);
    sectionEl.style.overflow = "visible";

    const boxSizes = getEffectiveBoxSizesForSection(data, sIdx);
    const isBarHidden = Boolean(sec && sec.barHidden);

    if (!isBarHidden) {
      const displayTitle = getSectionTitleForView(sec.title || "", sIdx);
      const stripEl = document.createElement("div");
      stripEl.className = "strip-bar";
      const stripTitleEl = document.createElement("span");
      stripTitleEl.className = "strip-title";
      stripTitleEl.textContent = displayTitle;
      stripEl.appendChild(stripTitleEl);
      applyTextStyleToElement(stripTitleEl, sec.titleStyle, {
        fontSize: 16,
        fontWeight: 700,
        color: "#111827"
      });
      applyStripBarStyle(stripEl, sec);
      sectionEl.appendChild(stripEl);
    } else if (sec && sec.customAd) {
      const adEl = renderCustomAdSlotElement(sec.customAd);
      if (adEl) sectionEl.appendChild(adEl);
    }

    if (sIdx === 0) {
      const topRowWrapper = document.createElement("div");
      topRowWrapper.className = "top-row-pinned-layout";

      const fiveRow = document.createElement("div");
      fiveRow.className = "five-boxes-row";
      const topRowLimit = Math.min(MAX_TOP_ROW_BOXES, maxBoxes);

      const buildMiniCard = (item) => {
        const cleanItemName = item.name !== undefined && item.name !== null && String(item.name).length > 0
          ? String(item.name)
          : "Item";
        const priceDisplay = formatItemPriceDisplay(item);
        const box = document.createElement("div");
        box.className = "mini-box";
        box.style.cursor = OWNER_EDIT_MODE ? "default" : "pointer";
        box.onclick = () => {
          if (OWNER_EDIT_MODE) return;
          openOrderModal(0, item.id);
        };
        box.innerHTML = `
          ${imgMarkup(item.img, cleanItemName, true)}
          <div class="mini-box-body" style="text-align:left;width:100%;max-width:100%;min-width:0;overflow:hidden;box-sizing:border-box;">
            <div class="mini-box-name"></div>
            <div class="mini-box-price" style="text-align:left;">${priceDisplay}</div>
          </div>
        `;
        const miniNameEl = box.querySelector(".mini-box-name");
        renderItemNameLines(miniNameEl, cleanItemName, "left");
        applyTextStyleToElement(miniNameEl, item.nameStyle, {
          fontSize: boxSizes.miniBox.fontSize,
          fontWeight: 600,
          color: "#111827"
        });
        const miniPriceEl = box.querySelector(".mini-box-price");
        applyPriceVisualStyle(miniPriceEl, item, boxSizes.miniBox);
        return box;
      };

      const fifthBox = document.createElement("div");
      fifthBox.className = "mini-box user-photo-only-box" + (savedPhoto ? " has-photo" : "");
      fifthBox.onclick = () => {
        if (OWNER_EDIT_MODE) return;
        if (document.body.getAttribute("data-page") === "store" && document.getElementById("userProfileModal")) {
          openRegistrationPopup();
        } else {
          window.location.href = "profile.html";
        }
      };
      fifthBox.innerHTML = savedPhoto
        ? `<img src="${savedPhoto}" alt="User Photo" style="width:100%;height:100%;object-fit:cover;object-position:center;display:block;border-radius:0px;transform:none;" />`
        : `<div class="user-placeholder-label">Profile</div>`;

      sec.items.slice(0, topRowLimit).forEach((item) => {
        fiveRow.appendChild(buildMiniCard(item));
      });

      if (OWNER_EDIT_MODE) {
        fiveRow.appendChild(fifthBox);
        sectionEl.appendChild(fiveRow);
      } else {
        topRowWrapper.appendChild(fiveRow);
        topRowWrapper.appendChild(fifthBox);
        sectionEl.appendChild(topRowWrapper);
      }
    } else {
      const scrollEl = document.createElement("div");
      scrollEl.className = "scroll-row";

      sec.items.slice(0, maxBoxes).forEach((item) => {
        const cleanItemName = item.name !== undefined && item.name !== null && String(item.name).length > 0
          ? String(item.name)
          : "Item";
        const priceDisplay = formatItemPriceDisplay(item);
        const box = document.createElement("div");
        box.className = "item-box";
        box.style.cursor = OWNER_EDIT_MODE ? "default" : "pointer";
        box.onclick = () => {
          if (OWNER_EDIT_MODE) return;
          openOrderModal(sIdx, item.id);
        };
        box.innerHTML = `
          ${imgMarkup(item.img, cleanItemName, false)}
          <div class="item-info" style="text-align:left;width:100%;max-width:100%;min-width:0;overflow:hidden;box-sizing:border-box;">
            <div class="item-name" style="text-align:left;"></div>
            <div class="item-price" style="text-align:left;">${priceDisplay}</div>
          </div>
        `;
        const itemNameEl = box.querySelector(".item-name");
        itemNameEl.title = cleanItemName;
        renderItemNameLines(itemNameEl, cleanItemName, "left");
        applyTextStyleToElement(itemNameEl, item.nameStyle, {
          fontSize: boxSizes.productBox.fontSize,
          fontWeight: 600,
          color: "#111827"
        });
        const itemPriceEl = box.querySelector(".item-price");
        applyPriceVisualStyle(itemPriceEl, item, boxSizes.productBox);
        scrollEl.appendChild(box);
      });

      sectionEl.appendChild(scrollEl);
    }

    container.appendChild(sectionEl);
  });

  applyBoxSizeStyles();
}

function openOrderModal(sectionIdx, itemId) {
  const data = getWorkingStoreData();
  const item = data.sections[sectionIdx]?.items.find((i) => i.id === itemId);
  if (!item) return;
  activeOrderItem = item;
  const priceDisplay = formatItemPriceDisplay(item);
  document.getElementById("modalItemTitle").textContent = item.name !== undefined && item.name !== null && String(item.name).length > 0
    ? String(item.name)
    : "Item";
  document.getElementById("modalItemPrice").textContent = `Price: ${priceDisplay}`;

  const up = data.userProfile || {};
  const fullName = up.isLoggedIn ? [up.firstName, up.surname].filter(Boolean).join(" ") : "";
  document.getElementById("orderCustomer").value = fullName;
  document.getElementById("orderQty").value = "1";
  ensureOrderPopupEnhancements(item);
  document.getElementById("orderModal").classList.add("active");
  pushPopupBackState();
}

function closeOrderModal() {
  document.getElementById("orderModal").classList.remove("active");
  activeOrderItem = null;
  clearPopupBackStateOnManualClose();
}

function confirmOrder() {
  if (!activeOrderItem) return;
  const delCfg = normalizeDeliveryConfig(getWorkingStoreData().deliveryConfig);
  const up = storeData.userProfile || {};
  const loggedInUser = Boolean(up.isLoggedIn && up.otpVerified);
  const defaultName = loggedInUser ? ([up.firstName, up.surname].filter(Boolean).join(" ") || "Customer") : "Customer";
  const customer = document.getElementById("orderCustomer").value.trim() || defaultName;
  const qty = Math.max(1, parseInt(document.getElementById("orderQty").value, 10) || 1);
  const unitPrice = getNumericItemPrice(activeOrderItem);
  const subtotal = Number((unitPrice * qty).toFixed(2));
  const deliveryCharge = calculateDeliveryCharge(subtotal, delCfg);
  const amount = Number((subtotal + deliveryCharge).toFixed(2));
  const deliveryAddress = (document.getElementById("orderAddressInput")?.value || (loggedInUser ? up.address : "") || "").trim();
  const paymentMethod = document.getElementById("orderPaymentMethodSelect")?.value || (delCfg.paymentCOD ? "Cash on Delivery (COD)" : "Online / UPI");

  const cleanItemName = activeOrderItem.name !== undefined && activeOrderItem.name !== null && String(activeOrderItem.name).length > 0
    ? String(activeOrderItem.name)
    : "Item";

  storeData.orders.push({
    customer,
    customerPhone: loggedInUser ? (up.phone || "") : "",
    customerAddress: deliveryAddress,
    otpVerified: loggedInUser,
    customerPhoto: loggedInUser ? (up.photo || "") : "",
    itemId: activeOrderItem.id,
    itemName: cleanItemName,
    itemPrice: unitPrice,
    itemPriceText: formatItemPriceDisplay(activeOrderItem),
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
    storeData.userProfile.address = deliveryAddress;
  }

  saveData();
  closeOrderModal();
  alert(`Order Placed: ${cleanItemName} | Total: ₹${amount} | ${paymentMethod}`);
}

function openPinModal() {
  window.location.href = "owner.html";
}

function goToStoreFromPin() {
  setOwnerEditMode(false);
  draftStoreData = null;
  window.location.href = "index.html";
}

function verifyPin() {
  if (document.getElementById("ownerPinInput").value.trim() === OWNER_PIN) {
    document.getElementById("pinModal").classList.remove("active");
    const panel = document.getElementById("ownerPanel");
    if (panel) panel.classList.add("active");
    renderOwnerWorkspace();
  } else {
    alert("Incorrect PIN");
  }
}

function lockOwnerPage() {
  setOwnerEditMode(false);
  draftStoreData = null;
  pendingOwnerEditSlot = null;
  clearInterval(coverAutoScrollTimer);

  const panel = document.getElementById("ownerPanel");
  if (panel) panel.classList.remove("active");
  const pinInput = document.getElementById("ownerPinInput");
  if (pinInput) pinInput.value = "";
  const pinModal = document.getElementById("pinModal");
  if (pinModal) pinModal.classList.remove("active");

  if (typeof removeOwnerStoreEditUI === "function") {
    removeOwnerStoreEditUI();
  }

  window.location.href = "index.html";
}

function renderOwnerWorkspace() {
  updateLimitsBadge();
  renderFolderGrid();
}

function updateLimitsBadge() {
  const badge = document.getElementById("limitsSummaryBadge");
  if (badge) {
    badge.textContent = `${storeData.ownerBoxLimit} / ${storeData.coverSlotsLimit}`;
  }
}

function openExpandLimitsModal() {
  document.getElementById("ownerBoxLimitInput").value = storeData.ownerBoxLimit;
  document.getElementById("indexBoxLimitInput").value = storeData.indexBoxLimit;
  document.getElementById("coverSlotsLimitInput").value = storeData.coverSlotsLimit;
  document.getElementById("expandLimitsModal").classList.add("active");
}

function closeExpandLimitsModal() {
  document.getElementById("expandLimitsModal").classList.remove("active");
}

function saveExpandLimits() {
  const ownerLim = Math.min(MAX_OWNER_BOXES, Math.max(1, parseInt(document.getElementById("ownerBoxLimitInput").value, 10) || MAX_OWNER_BOXES));
  const indexLim = Math.min(MAX_INDEX_BOXES, Math.max(0, parseInt(document.getElementById("indexBoxLimitInput").value, 10) || MAX_INDEX_BOXES));
  const coverLim = Math.min(MAX_COVER_SLOTS, Math.max(1, parseInt(document.getElementById("coverSlotsLimitInput").value, 10) || 1));

  storeData.ownerBoxLimit = ownerLim;
  storeData.indexBoxLimit = indexLim;
  storeData.coverSlotsLimit = coverLim;

  while (storeData.coverSlots.length > coverLim) {
    storeData.coverSlots.pop();
  }

  saveData();
  closeExpandLimitsModal();
  updateLimitsBadge();
}

function renderFolderGrid() {
  const grid = document.getElementById("ownerFoldersGrid");
  if (!grid) return;
  grid.innerHTML = "";

  storeData.ownerFolders.forEach((folder, idx) => {
    const card = document.createElement("div");
    const isNamed = Boolean(folder.name && folder.name.trim());
    const label = isNamed ? folder.name : "Name";

    card.className =
      "folder-card" +
      (idx === activeFolderIdx ? " active" : "") +
      (folder.isCustom ? " empty-custom" : "") +
      (isNamed ? " named" : "");

    card.onclick = () => selectOwnerFolder(idx);

    const nameSpan = document.createElement("span");
    nameSpan.className = "folder-card-name";
    nameSpan.textContent = label;

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "icon-mini-btn";
    editBtn.title = "Edit Name";
    editBtn.textContent = "Edit";
    editBtn.onclick = (e) => {
      e.stopPropagation();
      renameFolderAt(idx);
    };

    card.appendChild(nameSpan);
    card.appendChild(editBtn);
    grid.appendChild(card);
  });
}

function renameFolderAt(idx) {
  const folder = storeData.ownerFolders[idx];
  const current = folder.name || "";
  const next = prompt("Enter Name:", current);
  if (next !== null) {
    folder.name = next.length > 0 ? next : "Name";
    saveData();
    renderFolderGrid();
    const heading = document.getElementById("activeFolderHeading");
    if (heading && idx === activeFolderIdx) {
      heading.textContent = folder.name || "Name";
    }
  }
}

function renameActiveFolder() {
  renameFolderAt(activeFolderIdx);
}

function selectOwnerFolder(idx) {
  activeFolderIdx = idx;
  renderFolderGrid();

  const folder = storeData.ownerFolders[idx];
  const heading = document.getElementById("activeFolderHeading");
  if (heading && folder) {
    heading.textContent = folder.name || "Name";
  }

  document.querySelectorAll(".folder-tab-pane").forEach((el) => {
    el.style.display = "none";
  });

  if (idx === 1) {
    const tab = document.getElementById("tabActiveUsers");
    if (tab) {
      tab.style.display = "block";
      renderActiveUsersTab();
    }
  } else if (idx === 2) {
    const tab = document.getElementById("tabSoldItems");
    if (tab) {
      tab.style.display = "block";
      renderSoldItemsTab();
    }
  } else if (idx === 3) {
    const tab = document.getElementById("tabBuyers");
    if (tab) {
      tab.style.display = "block";
      renderBuyersTab();
    }
  } else if (idx >= 4) {
    const tab = document.getElementById("tabCustomFolder");
    if (tab) {
      tab.style.display = "block";
      renderCustomFolderTab();
    }
  }
}

function renderActiveUsersTab() {
  const users = storeData.activeUsers || [];
  const countEl = document.getElementById("activeUsersCount") || document.getElementById("activeUsersTabCount");
  if (countEl) countEl.textContent = users.length;
  const boxesEl = document.getElementById("ownerUserBoxesCount");
  if (boxesEl) boxesEl.textContent = `${storeData.ownerUserBoxes.length} / ${storeData.ownerBoxLimit}`;
  const input = document.getElementById("usersTabNameInput");
  if (input) input.value = storeData.ownerFolders[1]?.customName || "";
  renderPaginatedUsers();
}

function toggleUsersList() {
  const wrap = document.getElementById("activeUsersListWrap");
  if (!wrap) return;
  const btn = document.getElementById("toggleUsersBtn");
  const isHidden = wrap.style.display === "none";
  wrap.style.display = isHidden ? "block" : "none";
  if (btn) btn.textContent = isHidden ? "Hide List" : "View List";
  if (isHidden) renderPaginatedUsers();
}

function renderPaginatedUsers() {
  const users = storeData.activeUsers || [];
  const list = document.getElementById("activeUsersList");
  const loadMoreBtn = document.getElementById("loadMoreUsersBtn");
  if (!list) return;
  list.innerHTML = "";

  const isOwnerPage = document.body.getAttribute("data-page") === "owner";
  const slice = users.slice(0, usersVisibleLimit);
  slice.forEach((u) => {
    const fullName = [u.firstName, u.surname].filter(Boolean).join(" ") || "User";
    const thumbHtml = u.photo
      ? `<img class="row-thumb round" src="${u.photo}" alt="${fullName}" />`
      : `<div class="row-thumb round">${fullName.charAt(0).toUpperCase()}</div>`;

    const formattedPhone = u.otpVerified && u.phone ? formatIndianPhoneWithPrefix(u.phone) || u.phone : "";
    const subText = isOwnerPage
      ? (formattedPhone || u.provider || "Active")
      : (u.provider || "");
    const row = document.createElement("div");
    row.className = "list-row-card";
    row.innerHTML = `
      <div class="list-row-left">
        ${thumbHtml}
        <div>
          <div class="row-main-text">${fullName}</div>
          ${subText ? `<div class="row-sub-text">${subText}</div>` : ""}
        </div>
      </div>
    `;
    list.appendChild(row);
  });

  if (loadMoreBtn) {
    loadMoreBtn.style.display = users.length > usersVisibleLimit ? "block" : "none";
  }
}

function loadMoreUsers() {
  usersVisibleLimit += 10;
  renderPaginatedUsers();
}

function renderSoldItemsTab() {
  const totalSold = storeData.orders.reduce((s, o) => s + o.qty, 0);
  const totalRev = storeData.orders.reduce((s, o) => s + o.amount, 0);

  const soldEl = document.getElementById("statSold") || document.getElementById("statSoldTab");
  if (soldEl) soldEl.textContent = totalSold;
  const revEl = document.getElementById("statRevenue");
  if (revEl) revEl.textContent = `₹${totalRev}`;
  const input = document.getElementById("salesTabNameInput");
  if (input) input.value = storeData.ownerFolders[2]?.customName || "";

  const grouped = {};
  storeData.orders.forEach((o) => {
    const key = String(o.itemName || "").trim() || "Item";
    if (!grouped[key]) {
      grouped[key] = { name: key, price: o.itemPrice || 0, img: o.itemImg || "", soldQty: 0 };
    }
    grouped[key].soldQty += o.qty;
  });

  const list = document.getElementById("soldItemsList");
  if (!list) return;
  list.innerHTML = "";
  Object.values(grouped).forEach((item) => {
    const thumbHtml = item.img
      ? `<img class="row-thumb" src="${item.img}" alt="${item.name}" />`
      : `<div class="row-thumb">Item</div>`;

    const row = document.createElement("div");
    row.className = "list-row-card";
    row.innerHTML = `
      <div class="list-row-left">
        ${thumbHtml}
        <div>
          <div class="row-main-text">${item.name}</div>
          <div class="row-sub-text">Price: ₹${item.price}</div>
        </div>
      </div>
      <div class="row-actions">
        <span style="font-size:0.85rem; font-weight:700; color:var(--primary-dark);">Sold: ${item.soldQty}</span>
      </div>
    `;
    list.appendChild(row);
  });
}

function addOwnerBuyerBox() {
  if (storeData.ownerBuyerBoxes.length >= storeData.ownerBoxLimit) {
    alert(`Box limit reached (Max ${storeData.ownerBoxLimit}).`);
    return;
  }
  storeData.ownerBuyerBoxes.push({ name: "Name" });
  saveData();
  renderBuyersTab();
}

function renderBuyersTab() {
  const ordEl = document.getElementById("statOrders") || document.getElementById("statOrdersTab");
  if (ordEl) ordEl.textContent = storeData.orders.length;
  const boxesEl = document.getElementById("ownerBuyerBoxesCount");
  if (boxesEl) boxesEl.textContent = `${storeData.ownerBuyerBoxes.length} / ${storeData.ownerBoxLimit}`;
  const input = document.getElementById("buyersTabNameInput");
  if (input) input.value = storeData.ownerFolders[3]?.customName || "";

  const list = document.getElementById("buyersList");
  if (!list) return;
  list.innerHTML = "";

  const savedPhone = storeData.userProfile?.isLoggedIn && storeData.userProfile?.otpVerified
    ? (formatIndianPhoneWithPrefix(storeData.userProfile?.phone) || storeData.userProfile?.phone || "")
    : "";
  storeData.orders.slice().reverse().forEach((o) => {
    const thumbHtml = o.customerPhoto
      ? `<img class="row-thumb round" src="${o.customerPhoto}" alt="${o.customer}" />`
      : `<div class="row-thumb round">${(o.customer || "C").charAt(0).toUpperCase()}</div>`;

    const orderPhone = o.otpVerified && o.customerPhone
      ? (formatIndianPhoneWithPrefix(o.customerPhone) || o.customerPhone)
      : "";
    const phoneLine = orderPhone || savedPhone;
    const cleanItem = String(o.itemName || "").trim() || "Item";
    const metaParts = [`${cleanItem} x ${o.qty}`];
    if (phoneLine) metaParts.push(phoneLine);
    if (o.paymentMethod) metaParts.push(o.paymentMethod);
    if (o.customerAddress) metaParts.push(o.customerAddress);

    const row = document.createElement("div");
    row.className = "list-row-card";
    row.innerHTML = `
      <div class="list-row-left">
        ${thumbHtml}
        <div>
          <div class="row-main-text">${o.customer}</div>
          <div class="row-sub-text">${metaParts.join(" - ")}</div>
        </div>
      </div>
      <div class="row-actions">
        <span style="font-size:0.85rem; font-weight:700; color:var(--primary);">₹${o.amount}</span>
      </div>
    `;
    list.appendChild(row);
  });
}

function saveTabName(inputId) {
  const el = document.getElementById(inputId);
  if (!el) return;
  const val = el.value.trim();
  storeData.ownerFolders[activeFolderIdx].customName = val;
  if (val) {
    storeData.ownerFolders[activeFolderIdx].name = val;
    renderFolderGrid();
    const heading = document.getElementById("activeFolderHeading");
    if (heading) heading.textContent = val;
  }
  saveData();
  alert("Saved!");
}

function renderCustomFolderTab() {
  const folder = storeData.ownerFolders[activeFolderIdx];
  const leftLbl = document.getElementById("customBigLeftLabel");
  const rightLbl = document.getElementById("customBigRightLabel");
  const leftCnt = document.getElementById("customBigLeftCount");
  const rightCnt = document.getElementById("customBigRightCount");
  if (leftLbl) leftLbl.textContent = folder.bigLeftLabel || "Name";
  if (rightLbl) rightLbl.textContent = folder.bigRightLabel || "Name";
  if (leftCnt) leftCnt.textContent = (folder.entries || []).length;
  if (rightCnt) rightCnt.textContent = `${(folder.entries || []).length} / ${storeData.ownerBoxLimit}`;

  const list = document.getElementById("customFolderEntriesList");
  if (!list) return;
  list.innerHTML = "";

  (folder.entries || []).forEach((text, eIdx) => {
    const row = document.createElement("div");
    row.className = "list-row-card";
    row.innerHTML = `
      <div class="row-main-text">${text}</div>
      <div class="row-actions">
        <button type="button" class="icon-mini-btn danger-tone" title="Remove" onclick="removeCustomFolderEntry(${eIdx})">X</button>
      </div>
    `;
    list.appendChild(row);
  });
}

function renameCustomSubLabel(side) {
  const folder = storeData.ownerFolders[activeFolderIdx];
  if (side === "left") {
    const next = prompt("Edit Name:", folder.bigLeftLabel || "Name");
    if (next && next.trim()) folder.bigLeftLabel = next.trim();
  } else {
    const next = prompt("Edit Name:", folder.bigRightLabel || "Name");
    if (next && next.trim()) folder.bigRightLabel = next.trim();
  }
  saveData();
  renderCustomFolderTab();
}

function addCustomFolderEntry() {
  const folder = storeData.ownerFolders[activeFolderIdx];
  if ((folder.entries || []).length >= storeData.ownerBoxLimit) {
    alert(`Box limit reached (Max ${storeData.ownerBoxLimit}).`);
    return;
  }
  const input = document.getElementById("customEntryInput");
  const val = input.value.length > 0 ? input.value : "Item";
  folder.entries.unshift(val);
  saveData();
  input.value = "";
  renderCustomFolderTab();
}

function removeCustomFolderEntry(eIdx) {
  const folder = storeData.ownerFolders[activeFolderIdx];
  folder.entries.splice(eIdx, 1);
  saveData();
  renderCustomFolderTab();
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
  const up = storeData.userProfile || {};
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
  const modal = document.getElementById("userProfileModal");
  if (!modal) return;
  const wasActive = modal.classList.contains("active");
  const up = storeData.userProfile || {};
  againSendOtpCount = 0;
  isOtpTimerRunning = false;
  hasSentOtpOnce = false;
  isProfileEditUnlocked = false;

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
  if (document.body.getAttribute("data-page") !== "store") {
    window.location.href = "index.html";
  }
}

function finishWithoutSavingRegistration() {
  clearInterval(otpCountdownInterval);
  isOtpTimerRunning = false;
  isProfileEditUnlocked = false;
  const up = storeData.userProfile || {};
  draftPhoto = up.isLoggedIn && up.photo ? up.photo : "";
  const modal = document.getElementById("userProfileModal");
  if (modal) modal.classList.remove("active");
  syncUserPopupBackdropScrollLock();
  clearPopupBackStateOnManualClose();
  if (document.body.getAttribute("data-page") !== "store") {
    window.location.href = "index.html";
  }
}

function isNumberOtpVerifiedForCancelConfirm() {
  const up = storeData.userProfile || {};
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
  draftPhoto = "";

  const prev = storeData.userProfile || {};
  if (prev.otpVerified && prev.phone) {
    const accKey = `user-${prev.phone}`;
    const existingIdx = storeData.activeUsers.findIndex(
      (u) => u.key === accKey || formatIndianPhoneWithPrefix(u.phone || "") === prev.phone
    );
    const savedCopy = { ...prev, key: accKey, isLoggedIn: false };
    if (existingIdx >= 0) {
      storeData.activeUsers[existingIdx] = savedCopy;
    } else {
      storeData.activeUsers.unshift(savedCopy);
    }
  }

  storeData.userProfile = {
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
    linkedProviders: [],
    gpsLat: "",
    gpsLng: ""
  };
  saveData();

  populateRegistrationFieldsFromProfile(storeData.userProfile);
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

  renderSections();
  applyBoxSizeStyles();

  if (document.body.getAttribute("data-page") !== "store") {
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
  const authCfg = normalizeAuthServicesConfig(getWorkingStoreData().authServices);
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

  const users = Array.isArray(storeData.activeUsers) ? storeData.activeUsers : [];
  const matches = [];

  users.forEach((u) => {
    if (u && formatIndianPhoneWithPrefix(u.phone || "") === targetPhone && u.otpVerified) {
      matches.push(u);
    }
  });

  const cur = storeData.userProfile || {};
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
  const authCfg = normalizeAuthServicesConfig(getWorkingStoreData().authServices);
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

  const quota = readForgotQuotaRecord(rawPhone);
  if (quota.count >= MAX_FORGOT_ATTEMPTS_PER_DAY) {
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
  const quota = readForgotQuotaRecord(forgotTargetPhone);
  if (quota.count >= MAX_FORGOT_ATTEMPTS_PER_DAY) {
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

  const matches = getRegisteredAccountsByPhone(forgotTargetPhone);
  const acc = matches[0] || storeData.userProfile || {};
  const finalPass = normalizePasswordValue(forgotPendingNewPassword || acc.password || "");
  const linkedList = Array.isArray(acc.linkedProviders) ? [...acc.linkedProviders] : (acc.provider ? [acc.provider] : []);

  const users = Array.isArray(storeData.activeUsers) ? storeData.activeUsers : [];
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
    linkedProviders: linkedList,
    gpsLat: acc.gpsLat || "",
    gpsLng: acc.gpsLng || ""
  };

  storeData.userProfile = restoredProfile;
  saveData();

  resetForgotPasswordSubViews();
  const loginModal = document.getElementById("userLoginModal");
  if (loginModal) loginModal.classList.remove("active");
  clearPopupBackStateOnManualClose();

  populateRegistrationFieldsFromProfile(restoredProfile);
  const regModal = document.getElementById("userProfileModal");
  if (regModal) regModal.classList.add("active");
  cleanPopupLabelsAndTitles();
  syncUserPopupBackdropScrollLock();

  renderSections();
  applyBoxSizeStyles();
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
    linkedProviders: linkedList,
    gpsLat: acc.gpsLat || "",
    gpsLng: acc.gpsLng || ""
  };

  storeData.userProfile = restoredProfile;
  saveData();

  resetForgotPasswordSubViews();
  const loginModal = document.getElementById("userLoginModal");
  if (loginModal) loginModal.classList.remove("active");
  clearPopupBackStateOnManualClose();

  populateRegistrationFieldsFromProfile(restoredProfile);
  const regModal = document.getElementById("userProfileModal");
  if (regModal) regModal.classList.add("active");
  cleanPopupLabelsAndTitles();
  syncUserPopupBackdropScrollLock();

  renderSections();
  applyBoxSizeStyles();
}

function handleAvatarCircleClick() {
  const authCfg = normalizeAuthServicesConfig(getWorkingStoreData().authServices);
  if (!authCfg.photoUploadEnabled && !authCfg.avatarSelectionEnabled) {
    showDemoAlertPopup("Photo and avatar selection are currently disabled by store owner");
    return;
  }

  if (storeData.mediaPermissionGranted) {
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
  storeData.mediaPermissionGranted = true;
  saveData();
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
  if (!grid) return;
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
  const file = event.target.files[0];
  if (!file) return;
  const rawData = await readImageAsDataURL(file, 900);
  if (rawData) {
    const adjusted = await openStylishUserPhotoCropEditor(rawData, 400);
    if (adjusted) {
      tempManagerPhoto = adjusted;
      draftPhoto = adjusted;
      renderPhotoManagerPreview();
      buildCartoonAvatarsGrid();
      updateMainAvatarCircleUI();
      applyBoxSizeStyles();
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
  applyBoxSizeStyles();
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
  storeData.userProfile.otpVerified = false;
  setPasswordPopupVisibility(true);
  const authCfg = normalizeAuthServicesConfig(getWorkingStoreData().authServices);
  const loginBtn = document.getElementById("openLoginPopupBtn");
  if (loginBtn && authCfg.loginEnabled && !(storeData.userProfile && storeData.userProfile.isLoggedIn)) {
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
      const statusEl = document.getElementById("otpStatusMsg");
      if (statusEl) statusEl.textContent = "Time expired.";
      setAgainSendOtpVisibility(true);
    } else if (timerEl) {
      timerEl.textContent = `${left}s`;
    }
  }, 1000);
}

function sendOtpForNumber() {
  const authCfg = normalizeAuthServicesConfig(getWorkingStoreData().authServices);
  if (!authCfg.otpVerificationEnabled) {
    showDemoAlertPopup("OTP verification is currently disabled by store owner");
    return;
  }

  if (isOtpTimerRunning || hasSentOtpOnce || isProfileEditUnlocked) return;
  const rawPhone = document.getElementById("userPhone").value;
  if (!isValidIndianMobileNumber(rawPhone)) {
    showDemoAlertPopup("Please enter a valid 10-digit mobile number (+91)");
    return;
  }

  const existingMatches = getRegisteredAccountsByPhone(rawPhone);
  const currentSessionPhone = storeData.userProfile?.isLoggedIn
    ? formatIndianPhoneWithPrefix(storeData.userProfile.phone || "")
    : "";
  const formattedTarget = formatIndianPhoneWithPrefix(rawPhone);
  if (existingMatches.length > 0 && formattedTarget !== currentSessionPhone) {
    showRegisteredNumberLoginPromptPopup();
    return;
  }

  const passEl = document.getElementById("userPassword");
  if (passEl) enforceEightCharPasswordCap(passEl);
  const enteredPass = passEl ? normalizePasswordValue(passEl.value) : "";
  if (enteredPass.length !== MAX_PASSWORD_CHARS) {
    showDemoAlertPopup("Please enter an 8-character password");
    return;
  }

  showSendOtpConfirmPopup(formattedTarget, enteredPass, () => {
    storeData.userProfile.password = enteredPass;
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
  const rawPhone = document.getElementById("userPhone").value;
  if (!isValidIndianMobileNumber(rawPhone)) {
    showDemoAlertPopup("Please enter a valid 10-digit mobile number (+91)");
    return;
  }

  const passEl = document.getElementById("userPassword");
  if (passEl) enforceEightCharPasswordCap(passEl);
  const enteredPass = passEl ? normalizePasswordValue(passEl.value) : "";
  if (enteredPass.length !== MAX_PASSWORD_CHARS) {
    showDemoAlertPopup("Please enter an 8-character password");
    return;
  }

  storeData.userProfile.password = enteredPass;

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
    const rawPhone = (document.getElementById("userPhone")?.value || "").trim();
    const passEl = document.getElementById("userPassword");
    if (passEl) enforceEightCharPasswordCap(passEl);
    const passVal = passEl ? normalizePasswordValue(passEl.value) : normalizePasswordValue(storeData.userProfile.password || "");
    const formattedPhone = formatIndianPhoneWithPrefix(rawPhone);

    storeData.userProfile.otpVerified = Boolean(formattedPhone);
    if (formattedPhone) storeData.userProfile.phone = formattedPhone;
    if (passVal) storeData.userProfile.password = passVal;

    setOtpStripVisibility(false);
    setPasswordPopupVisibility(false);
    const loginBtn = document.getElementById("openLoginPopupBtn");
    if (loginBtn && formattedPhone) loginBtn.style.display = "none";
    const badge = document.getElementById("phoneVerifiedBadge");
    if (badge) badge.textContent = "Number Verified";
  }, 180);
}

function socialRegister(provider) {
  const authCfg = normalizeAuthServicesConfig(getWorkingStoreData().authServices);
  if (provider === "Google" && !authCfg.googleLoginEnabled) {
    showDemoAlertPopup("Google login is currently disabled by store owner");
    return;
  }
  if (provider === "Facebook" && !authCfg.facebookLoginEnabled) {
    showDemoAlertPopup("Facebook login is currently disabled by store owner");
    return;
  }

  const up = storeData.userProfile || {};
  const linked = Array.isArray(up.linkedProviders) ? [...up.linkedProviders] : [];
  if (!linked.includes(provider)) {
    linked.push(provider);
  }
  up.provider = provider;
  up.linkedProviders = linked;
  storeData.userProfile = up;

  if (up.isLoggedIn && up.otpVerified && up.phone) {
    const accKey = `user-${up.phone}`;
    const existingIdx = storeData.activeUsers.findIndex(
      (u) => u.key === accKey || formatIndianPhoneWithPrefix(u.phone || "") === up.phone
    );
    if (existingIdx >= 0) {
      storeData.activeUsers[existingIdx] = { ...storeData.activeUsers[existingIdx], ...up };
    }
    saveData();
    syncLinkedAccountLabels();
    showDemoAlertPopup(`${provider} linked with ${up.phone}`);
    return;
  }

  saveData();
  showDemoAlertPopup("Demo Account");
}

function saveUserProfile() {
  ensureUserAddressInputInForm();
  const authCfg = normalizeAuthServicesConfig(getWorkingStoreData().authServices);
  const prevProfile = storeData.userProfile || {};
  const enteredPhone = (document.getElementById("userPhone")?.value || "").trim();
  const isPhoneVerified = authCfg.otpVerificationEnabled
    ? (Boolean(prevProfile.otpVerified) && isValidIndianMobileNumber(enteredPhone))
    : isValidIndianMobileNumber(enteredPhone);

  if (!isPhoneVerified) {
    showDemoAlertPopup("Please verify mobile number with OTP first");
    return;
  }

  const rawAge = (document.getElementById("userAge")?.value || "").trim();
  const validAge = normalizeValidAgeValue(rawAge);
  if (rawAge && !validAge) {
    showDemoAlertPopup(`Age must be between ${MIN_USER_AGE} and ${MAX_USER_AGE}`);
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

  storeData.userProfile = updatedProfile;
  isProfileEditUnlocked = false;

  const accKey = `user-${updatedProfile.phone}`;
  const existingIdx = storeData.activeUsers.findIndex(
    (u) => u.key === accKey || formatIndianPhoneWithPrefix(u.phone || "") === updatedProfile.phone
  );
  const entry = { key: accKey, ...updatedProfile };
  if (existingIdx >= 0) {
    storeData.activeUsers[existingIdx] = entry;
  } else {
    storeData.activeUsers.unshift(entry);
  }

  saveData();
  if (document.body.getAttribute("data-page") === "store") {
    const modal = document.getElementById("userProfileModal");
    if (modal) modal.classList.remove("active");
    syncUserPopupBackdropScrollLock();
    clearPopupBackStateOnManualClose();
    renderSections();
    applyBoxSizeStyles();
  } else {
    window.location.href = "index.html";
  }
}

function lockPageZoomForUserOwnerAndEdit() {
  const pageName = document.body ? document.body.getAttribute("data-page") : "";
  const isTargetPage = pageName === "store" || pageName === "profile" || pageName === "owner" || Boolean(window.OWNER_EDIT_MODE);
  if (!isTargetPage) return;

  let vp = document.querySelector('meta[name="viewport"]');
  if (!vp) {
    vp = document.createElement("meta");
    vp.name = "viewport";
    (document.head || document.documentElement).appendChild(vp);
  }
  vp.setAttribute("content", "width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no");

  const zoomStyleId = "storePageZoomLockStyle";
  if (!document.getElementById(zoomStyleId)) {
    const st = document.createElement("style");
    st.id = zoomStyleId;
    st.textContent = `
      html, body {
        touch-action: pan-x pan-y !important;
        -ms-touch-action: pan-x pan-y !important;
      }
      #userStylishPhotoEditorModal,
      #userStylishPhotoEditorModal * {
        touch-action: none !important;
      }
    `;
    (document.head || document.documentElement).appendChild(st);
  }

  let lastTouchEnd = 0;
  document.addEventListener(
    "touchend",
    (e) => {
      if (e.target && typeof e.target.closest === "function" && e.target.closest("#userStylishPhotoEditorModal")) return;
      const now = Date.now();
      if (now - lastTouchEnd <= 300) {
        e.preventDefault();
      }
      lastTouchEnd = now;
    },
    { passive: false }
  );

  document.addEventListener(
    "touchmove",
    (e) => {
      if (e.target && typeof e.target.closest === "function" && e.target.closest("#userStylishPhotoEditorModal")) return;
      if (e.touches && e.touches.length > 1) {
        e.preventDefault();
      }
    },
    { passive: false }
  );

  ["gesturestart", "gesturechange", "gestureend", "dblclick"].forEach((evName) => {
    document.addEventListener(
      evName,
      (e) => {
        if (e.target && typeof e.target.closest === "function" && e.target.closest("#userStylishPhotoEditorModal")) return;
        e.preventDefault();
      },
      { passive: false }
    );
  });
}

(function attachUsersManagePinPopup() {
  const PIN_VALUE = typeof OWNER_PIN !== "undefined" ? OWNER_PIN : "1234";
  const POPUP_ID = "usersManagePinPopupOverlay";
  const INPUT_ID = "usersManagePinPopupInput";
  const ERR_ID = "usersManagePinPopupError";

  let pendingTargetUrl = "";
  let pendingCallback = null;

  function ensurePinPopup() {
    let overlay = document.getElementById(POPUP_ID);
    if (overlay) return overlay;

    overlay = document.createElement("div");
    overlay.id = POPUP_ID;
    overlay.style.cssText =
      "display:none;position:fixed;inset:0;z-index:99998;background:rgba(15,23,42,0.65);align-items:center;justify-content:center;padding:16px;";

    overlay.innerHTML = `
      <div style="width:100%;max-width:340px;background:#FFFFFF;border:1px solid #E2E8F0;border-radius:14px;padding:16px;box-shadow:0 12px 30px rgba(0,0,0,0.35);display:flex;flex-direction:column;gap:12px;">
        <div style="font-size:1rem;font-weight:700;color:#111827;">Enter PIN</div>
        <input id="${INPUT_ID}" type="password" inputmode="numeric" autocomplete="off" placeholder="Enter PIN" style="width:100%;padding:10px 12px;border:1px solid #CBD5E1;border-radius:8px;font-size:1rem;color:#111827;background:#FFFFFF;box-sizing:border-box;" />
        <div id="${ERR_ID}" style="min-height:18px;font-size:0.82rem;font-weight:600;color:#dc2626;"></div>
        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button type="button" id="usersManagePinCancelBtn" style="padding:8px 14px;border:1px solid #cbd5e1;border-radius:8px;background:#ffffff;color:#334155;font-weight:600;cursor:pointer;">Cancel</button>
          <button type="button" id="usersManagePinSubmitBtn" style="padding:8px 16px;border:1px solid #FDBA74;border-radius:8px;background:${DEFAULT_STRIP_BG_COLOR};color:${DEFAULT_STRIP_TEXT_COLOR};font-weight:700;cursor:pointer;">Continue</button>
        </div>
      </div>
    `;

    (document.body || document.documentElement).appendChild(overlay);

    const inputEl = document.getElementById(INPUT_ID);
    const errEl = document.getElementById(ERR_ID);
    const cancelBtn = document.getElementById("usersManagePinCancelBtn");
    const submitBtn = document.getElementById("usersManagePinSubmitBtn");

    function closePopup() {
      overlay.style.display = "none";
      pendingTargetUrl = "";
      pendingCallback = null;
      if (inputEl) inputEl.value = "";
      if (errEl) errEl.textContent = "";
      clearPopupBackStateOnManualClose();
    }

    function submitPin() {
      const entered = (inputEl && inputEl.value ? inputEl.value : "").trim();
      if (entered === String(PIN_VALUE)) {
        const targetUrl = pendingTargetUrl;
        const cb = pendingCallback;
        try {
          sessionStorage.setItem("ownerPinVerifiedForNextPage", "1");
        } catch (err) {}
        closePopup();
        if (typeof cb === "function") cb();
        if (targetUrl) window.location.href = targetUrl;
      } else if (errEl) {
        errEl.textContent = "Incorrect PIN";
      }
    }

    if (cancelBtn) cancelBtn.addEventListener("click", closePopup);
    if (submitBtn) submitBtn.addEventListener("click", submitPin);
    if (inputEl) {
      inputEl.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          submitPin();
        } else if (e.key === "Escape") {
          closePopup();
        }
      });
    }

    return overlay;
  }

  window.openUsersManagePinPopup = function (targetUrl, onSuccess) {
    pendingTargetUrl = targetUrl || "";
    pendingCallback = typeof onSuccess === "function" ? onSuccess : null;
    const overlay = ensurePinPopup();
    const inputEl = document.getElementById(INPUT_ID);
    const errEl = document.getElementById(ERR_ID);
    if (errEl) errEl.textContent = "";
    if (inputEl) inputEl.value = "";
    overlay.style.display = "flex";
    pushPopupBackState();
    setTimeout(() => {
      if (inputEl) inputEl.focus();
    }, 30);
  };

  function isManageControl(el) {
    if (!el) return false;
    const text = (el.textContent || "").trim().toLowerCase();
    const aria = (el.getAttribute("aria-label") || "").trim().toLowerCase();
    const title = (el.getAttribute("title") || "").trim().toLowerCase();
    return text === "manage" || aria === "manage" || title === "manage";
  }

  document.addEventListener(
    "click",
    (e) => {
      const trigger = e.target && typeof e.target.closest === "function"
        ? e.target.closest("button, a, span, [role='button'], .manage-btn, .owner-trigger")
        : null;
      if (!trigger || trigger.closest(`#${POPUP_ID}`)) return;
      if (!isManageControl(trigger)) return;

      const href = trigger.getAttribute("href");
      const onclickAttr = trigger.getAttribute("onclick") || "";
      let nextUrl = href && href !== "#" && !href.startsWith("javascript:") ? href : "";

      if (!nextUrl) {
        const match = onclickAttr.match(/location\.href\s*=\s*['"]([^'"]+)['"]/i);
        if (match && match[1]) nextUrl = match[1];
      }

      if (!nextUrl && onclickAttr.includes("openPinModal")) {
        nextUrl = "owner.html";
      }

      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();

      window.openUsersManagePinPopup(nextUrl, () => {
        if (!nextUrl && onclickAttr) {
          try {
            new Function(onclickAttr).call(trigger);
          } catch (err) {}
        }
      });
    },
    true
  );
})();

(function bindKeyboardSaveAndConfirmActions() {
  if (window.__keyboardSaveConfirmBound) return;
  window.__keyboardSaveConfirmBound = true;

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" || e.shiftKey || e.ctrlKey || e.altKey || e.metaKey) return;

    const target = e.target;
    if (!target || typeof target.closest !== "function") return;
    if (target.tagName === "TEXTAREA") return;

    const sendConfirm = document.getElementById("sendOtpConfirmPopupOverlay");
    if (sendConfirm) {
      e.preventDefault();
      const buttons = sendConfirm.querySelectorAll("button");
      const confirmBtn = buttons[1] || buttons[0];
      if (confirmBtn) confirmBtn.click();
      return;
    }

    const cancelConfirm = document.getElementById("cancelConfirmDecisionPopupOverlay");
    if (cancelConfirm) {
      e.preventDefault();
      const buttons = cancelConfirm.querySelectorAll("button");
      const yesBtn = buttons[1] || buttons[0];
      if (yesBtn) yesBtn.click();
      return;
    }

    const noticePopup = document.getElementById("demoCleanNoticePopupOverlay");
    if (noticePopup) {
      e.preventDefault();
      const okBtn = noticePopup.querySelector("button");
      if (okBtn) okBtn.click();
      return;
    }

    const regPrompt = document.getElementById("alreadyRegisteredLoginPopupOverlay");
    if (regPrompt) {
      e.preventDefault();
      const buttons = regPrompt.querySelectorAll("button");
      const loginBtn = buttons[1] || buttons[0];
      if (loginBtn) loginBtn.click();
      return;
    }

    const editorModal = document.getElementById("userStylishPhotoEditorModal");
    if (editorModal) {
      e.preventDefault();
      const saveBtn = editorModal.querySelector('button[title="Save"]');
      if (saveBtn) saveBtn.click();
      return;
    }

    const photoModal = document.getElementById("photoManagerModal");
    if (photoModal && photoModal.classList.contains("active")) {
      e.preventDefault();
      if (typeof applyPhotoSelection === "function") applyPhotoSelection();
      return;
    }

    const permModal = document.getElementById("permissionModal");
    if (permModal && permModal.classList.contains("active")) {
      e.preventDefault();
      if (typeof allowMediaPermission === "function") allowMediaPermission();
      return;
    }

    const loginModal = document.getElementById("userLoginModal");
    if (loginModal && loginModal.classList.contains("active")) {
      const forgotView = document.getElementById("forgotRecoveryView");
      const isForgotOpen = forgotView && forgotView.style.display !== "none";
      if (isForgotOpen) {
        if (target.id === "forgotOtpInput" && typeof verifyForgotPasswordOtp === "function") {
          e.preventDefault();
          verifyForgotPasswordOtp();
        } else if (target.id === "forgotNewPasswordInput" && typeof sendOtpForForgotNewPassword === "function") {
          e.preventDefault();
          sendOtpForForgotNewPassword();
        }
        return;
      }

      const loginBtn = document.getElementById("loginSubmitBtn");
      if (loginBtn && !loginBtn.disabled && typeof submitUserLogin === "function") {
        e.preventDefault();
        submitUserLogin();
      }
      return;
    }

    const orderModal = document.getElementById("orderModal");
    if (orderModal && orderModal.classList.contains("active")) {
      e.preventDefault();
      if (typeof confirmOrder === "function") confirmOrder();
      return;
    }

    const profileModal = document.getElementById("userProfileModal");
    if (profileModal && profileModal.classList.contains("active")) {
      if (target.id === "userOtpInput" && typeof verifyUserOtp === "function") {
        e.preventDefault();
        verifyUserOtp();
        return;
      }
      if ((target.id === "userPhone" || target.id === "userPassword") && typeof sendOtpForNumber === "function") {
        e.preventDefault();
        const sendBtn = document.getElementById("sendOtpBtn");
        if (sendBtn && !sendBtn.disabled && sendBtn.style.display !== "none") {
          sendOtpForNumber();
        }
        return;
      }
      if (typeof saveUserProfile === "function") {
        e.preventDefault();
        saveUserProfile();
      }
    }
  });
})();

function initMainStoreAppWhenReady() {
  try {
    populateAgeDropdownList();
    initPasswordEightCharGuards();
    syncSendOtpVisibilityOnPassword();
    cleanPopupLabelsAndTitles();
    lockPageZoomForUserOwnerAndEdit();

    const currentPage = document.body ? document.body.getAttribute("data-page") : "";
    if (currentPage === "store") {
      if (OWNER_EDIT_MODE && !draftStoreData) initDraftStoreData();
      renderHeader();
      renderSections();
      applyBoxSizeStyles();
      if (OWNER_EDIT_MODE && typeof attachOwnerStoreEditHandlers === "function") {
        attachOwnerStoreEditHandlers();
      }
    } else if (currentPage === "profile") {
      openRegistrationPopup();
    } else if (currentPage === "owner") {
      applyBoxSizeStyles();
      let alreadyVerified = false;
      try {
        if (sessionStorage.getItem("ownerPinVerifiedForNextPage") === "1") {
          alreadyVerified = true;
          sessionStorage.removeItem("ownerPinVerifiedForNextPage");
        }
      } catch (err) {}

      if (alreadyVerified) {
        const pinModal = document.getElementById("pinModal");
        if (pinModal) pinModal.classList.remove("active");
        const panel = document.getElementById("ownerPanel");
        if (panel) panel.classList.add("active");
        if (typeof renderOwnerWorkspace === "function") renderOwnerWorkspace();
      } else {
        const pinModal = document.getElementById("pinModal");
        if (pinModal) pinModal.classList.add("active");
      }
    }
  } catch (err) {
    console.error("STORE_MAIN_INIT_ERROR:", err);
  }
}

window.addEventListener("storage", () => {
  applyNoTapHighlightRule();
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (parsed) storeData = normalizeStoreData(parsed);
  } catch (err) {}
  renderHeader();
  renderSections();
  applyBoxSizeStyles();
  cleanPopupLabelsAndTitles();
  if (OWNER_EDIT_MODE && !draftStoreData) {
    initDraftStoreData();
  }
  if (OWNER_EDIT_MODE && typeof attachOwnerStoreEditHandlers === "function") {
    attachOwnerStoreEditHandlers();
  }
});

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initMainStoreAppWhenReady, { once: true });
} else {
  initMainStoreAppWhenReady();
}
