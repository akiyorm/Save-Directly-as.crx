const FLAGS_SVG = {
  en: `<svg width="20" height="14" viewBox="0 0 60 42" xmlns="http://www.w3.org/2000/svg">
    <rect width="60" height="42" fill="#012169"/>
    <path d="M0,0 L60,42 M60,0 L0,42" stroke="#FFFFFF" stroke-width="8"/>
    <path d="M0,0 L60,42 M60,0 L0,42" stroke="#C8102E" stroke-width="4.5"/>
    <path d="M30,0 V42 M0,21 H60" stroke="#FFFFFF" stroke-width="13"/>
    <path d="M30,0 V42 M0,21 H60" stroke="#C8102E" stroke-width="7.5"/>
  </svg>`,
  tr: `<svg width="20" height="14" viewBox="0 0 20 14" xmlns="http://www.w3.org/2000/svg">
    <rect width="20" height="14" fill="#E30A17"/>
    <circle cx="8.2" cy="7" r="3.4" fill="#FFFFFF"/>
    <circle cx="9.1" cy="7" r="2.7" fill="#E30A17"/>
    <polygon points="11.6,7 13.5,6.4 12.3,8 12.3,6 13.5,7.6" fill="#FFFFFF"/>
  </svg>`,
  es: `<svg width="20" height="14" viewBox="0 0 20 14" xmlns="http://www.w3.org/2000/svg">
    <rect width="20" height="3.5" fill="#AA151B"/>
    <rect y="3.5" width="20" height="7" fill="#F1BF00"/>
    <rect y="10.5" width="20" height="3.5" fill="#AA151B"/>
    <rect x="4.5" y="5.2" width="2.2" height="3.4" rx="0.5" fill="#AA151B"/>
  </svg>`,
  ru: `<svg width="20" height="14" viewBox="0 0 20 14" xmlns="http://www.w3.org/2000/svg">
    <rect width="20" height="4.67" fill="#FFFFFF"/>
    <rect y="4.67" width="20" height="4.67" fill="#0039A6"/>
    <rect y="9.33" width="20" height="4.67" fill="#D52B1E"/>
  </svg>`
};

const LANG_CODES = {
  en: "EN",
  tr: "TR",
  es: "ES",
  ru: "RU"
};

const I18N = {
  en: {
    subtitle: "Instant JPG/PNG Converter",
    tabFormats: "Formats",
    tabMisc: "Misc",
    tabSaves: "Saves",
    tabSettings: "Settings",
    secFormats: "SAVE AS MENU FORMAT",
    lblJpg: "Save as JPG",
    descJpg: "Best for photos & WebP",
    lblPng: "Save as PNG",
    descPng: "Keeps transparency & sharp edges",
    lblAuto: "Smart Auto-Select",
    descAuto: "Auto-picks PNG or JPG (Single menu)",
    secOutput: "OUTPUT & FOLDER",
    lblQuality: "JPG Quality",
    lblSubfolder: "Subfolder",
    lblNaming: "Filename",
    optOrig: "Original",
    optDomain: "Site + Name",
    optTime: "Date + Name",
    secFeatures: "FEATURES",
    lblBypass: "Bypass Right-Click Locks",
    descBypass: "Works on protected images",
    lblHdUpgrade: "Full Res HQ (Only for Steam)",
    descHdUpgrade: "Loads full-size Steam avatars (_full)",
    lblHoverBtn: "Hover Quick-Save Button",
    descHoverBtn: "One-click download badge on hover",
    lblToast: "Toast Notification",
    descToast: "Shows format & size after saving",
    statTotal: "SAVED",
    statWebp: "WEBP CONVERTED",
    statShortcut: "CURRENT SHORTCUT",
    secLang: "LANGUAGE",
    secShortcut: "QUICK-SAVE SHORTCUT",
    descShortcut: "Hover an image and press shortcut. Chrome defaults are blocked.",
    btnResetShortcut: "Reset",
    hintClickRecord: "Click box above and press keys (e.g. Ctrl+Q)",
    hintPressKeys: "Press new shortcut keys... (Esc to cancel)",
    errChromeConflict: "Shortcut already used by Chrome! Pick another.",
    errNeedModifier: "Use Ctrl, Alt, or Shift + key, or F2–F10.",
    recentTitle: "SAVED FILES",
    clearBtn: "Clear",
    emptyHistory: "No saved images yet.",
    savedMsg: "✓ Saved",
    showBtn: "Folder"
  },
  tr: {
    subtitle: "Anında JPG/PNG Dönüştürücü",
    tabFormats: "Formatlar",
    tabMisc: "Diğer",
    tabSaves: "İndirilenler",
    tabSettings: "Ayarlar",
    secFormats: "SAVE AS MENU FORMAT",
    lblJpg: "JPG Olarak Kaydet",
    descJpg: "Fotoğraf ve WebP için",
    lblPng: "PNG Olarak Kaydet",
    descPng: "Şeffaflığı ve keskinliği korur",
    lblAuto: "Akıllı Otomatik Seçim",
    descAuto: "PNG veya JPG otomatik seçer (Tek menü)",
    secOutput: "ÇIKTI & KLASÖR",
    lblQuality: "JPG Kalitesi",
    lblSubfolder: "Alt Klasör",
    lblNaming: "Dosya Adı",
    optOrig: "Orijinal",
    optDomain: "Site + Ad",
    optTime: "Tarih + Ad",
    secFeatures: "ÖZELLİKLER",
    lblBypass: "Sağ Tık Korumasını Aş",
    descBypass: "Korumalı görsellerde çalışır",
    lblHdUpgrade: "Full Res HQ (Sadece Steam)",
    descHdUpgrade: "Steam avatarlarını tam boy (_full) indirir",
    lblHoverBtn: "Üzerinde Hızlı İndir Butonu",
    descHoverBtn: "Görsel köşesinde indirme butonu gösterir",
    lblToast: "İndirme Bildirimi",
    descToast: "Kaydedilen format ve boyutu gösterir",
    statTotal: "İNDİRİLEN",
    statWebp: "WEBP DÖNÜŞÜM",
    statShortcut: "ŞU ANKİ KISAYOL",
    secLang: "DİL",
    secShortcut: "HIZLI İNDİRME KISAYOLU",
    descShortcut: "Görsel üzerindeyken kısayola basın. Chrome kısayolları engellidir.",
    btnResetShortcut: "Sıfırla",
    hintClickRecord: "Kutuya tıklayın ve tuşlara basın (örn. Ctrl+Q)",
    hintPressKeys: "Yeni kısayol tuşlarına basın... (İptal: Esc)",
    errChromeConflict: "Bu kısayol Chrome tarafından kullanımda!",
    errNeedModifier: "Ctrl, Alt veya Shift ile bir tuş ya da F2–F10 kullanın.",
    recentTitle: "İNDİRİLEN DOSYALAR",
    clearBtn: "Temizle",
    emptyHistory: "Henüz indirilen görsel yok.",
    savedMsg: "✓ Kaydedildi",
    showBtn: "Klasör"
  },
  es: {
    subtitle: "Convertidor Instantáneo JPG/PNG",
    tabFormats: "Formatos",
    tabMisc: "Extras",
    tabSaves: "Guardados",
    tabSettings: "Ajustes",
    secFormats: "SAVE AS MENU FORMAT",
    lblJpg: "Guardar como JPG",
    descJpg: "Ideal para fotos y WebP",
    lblPng: "Guardar como PNG",
    descPng: "Mantiene transparencia y nitidez",
    lblAuto: "Selección Inteligente",
    descAuto: "Elige PNG o JPG automáticamente (Menú único)",
    secOutput: "SALIDA Y CARPETA",
    lblQuality: "Calidad JPG",
    lblSubfolder: "Subcarpeta",
    lblNaming: "Nombre",
    optOrig: "Original",
    optDomain: "Sitio + Nombre",
    optTime: "Fecha + Nombre",
    secFeatures: "FUNCIONES",
    lblBypass: "Desbloquear Clic Derecho",
    descBypass: "Funciona en imágenes protegidas",
    lblHdUpgrade: "Full Res HQ (Solo para Steam)",
    descHdUpgrade: "Descarga avatares de Steam en _full",
    lblHoverBtn: "Botón Rápido al Pasar Cursor",
    descHoverBtn: "Muestra botón de descarga en la esquina",
    lblToast: "Notificación de Descarga",
    descToast: "Muestra formato y tamaño al guardar",
    statTotal: "GUARDADOS",
    statWebp: "WEBP CONVERTIDOS",
    statShortcut: "ATAJO ACTUAL",
    secLang: "IDIOMA",
    secShortcut: "ATAJO RÁPIDO",
    descShortcut: "Pasa sobre una imagen y pulsa el atajo. Atajos de Chrome bloqueados.",
    btnResetShortcut: "Restablecer",
    hintClickRecord: "Haz clic arriba y pulsa teclas (ej. Ctrl+Q)",
    hintPressKeys: "Pulsa las nuevas teclas... (Esc para cancelar)",
    errChromeConflict: "¡Atajo ya usado por Chrome! Elige otro.",
    errNeedModifier: "Usa Ctrl, Alt o Shift + tecla, o F2–F10.",
    recentTitle: "ARCHIVOS GUARDADOS",
    clearBtn: "Limpiar",
    emptyHistory: "Aún no hay imágenes guardadas.",
    savedMsg: "✓ Guardado",
    showBtn: "Carpeta"
  },
  ru: {
    subtitle: "Мгновенный конвертер в JPG/PNG",
    tabFormats: "Форматы",
    tabMisc: "Разное",
    tabSaves: "Файлы",
    tabSettings: "Настройки",
    secFormats: "SAVE AS MENU FORMAT",
    lblJpg: "Сохранить как JPG",
    descJpg: "Для фото и WebP",
    lblPng: "Сохранить как PNG",
    descPng: "Сохраняет прозрачность",
    lblAuto: "Умный автовыбор",
    descAuto: "Автовыбор PNG или JPG (одно меню)",
    secOutput: "ВЫВОД И ПАПКА",
    lblQuality: "Качество JPG",
    lblSubfolder: "Подпапка",
    lblNaming: "Имя файла",
    optOrig: "Оригинал",
    optDomain: "Сайт + Имя",
    optTime: "Дата + Имя",
    secFeatures: "ФУНКЦИИ",
    lblBypass: "Обход блокировки ПКМ",
    descBypass: "Работает на защищённых фото",
    lblHdUpgrade: "Full Res HQ (Только для Steam)",
    descHdUpgrade: "Загружает аватары Steam в _full",
    lblHoverBtn: "Кнопка загрузки при наведении",
    descHoverBtn: "Кнопка скачивания в углу картинки",
    lblToast: "Уведомление о загрузке",
    descToast: "Показывает формат и размер файла",
    statTotal: "СОХРАНЕНО",
    statWebp: "ИЗ WEBP",
    statShortcut: "ТЕКУЩАЯ КЛАВИША",
    secLang: "ЯЗЫК",
    secShortcut: "ГОРЯЧАЯ КЛАВИША",
    descShortcut: "Наведите на фото и нажмите клавиши. Кнопки Chrome заблокированы.",
    btnResetShortcut: "Сброс",
    hintClickRecord: "Нажмите выше и введите клавиши (напр. Ctrl+Q)",
    hintPressKeys: "Нажмите новое сочетание... (Esc — отмена)",
    errChromeConflict: "Сочетание уже занято в Chrome!",
    errNeedModifier: "Используйте Ctrl, Alt или Shift + клавиша, или F2–F10.",
    recentTitle: "СОХРАНЁННЫЕ ФАЙЛЫ",
    clearBtn: "Очистить",
    emptyHistory: "Пока нет сохранённых файлов.",
    savedMsg: "✓ Сохранено",
    showBtn: "Папка"
  }
};

const DEFAULT_SHORTCUT = {
  ctrl: true,
  alt: false,
  shift: false,
  code: "KeyQ",
  keyLabel: "Q",
  display: "Ctrl+Q"
};

const RESERVED_CHROME_SHORTCUTS = new Set([
  "Ctrl+T", "Ctrl+W", "Ctrl+N", "Ctrl+Shift+N", "Ctrl+Shift+T",
  "Ctrl+Tab", "Ctrl+Shift+Tab", "Ctrl+Shift+W",
  "Ctrl+1", "Ctrl+2", "Ctrl+3", "Ctrl+4", "Ctrl+5",
  "Ctrl+6", "Ctrl+7", "Ctrl+8", "Ctrl+9",
  "Alt+F4", "Alt+Left", "Alt+Right", "Alt+Home", "Alt+D", "Alt+E", "Alt+F",
  "Ctrl+R", "Ctrl+Shift+R", "F5", "Ctrl+F5", "Shift+F5",
  "Ctrl+L", "Ctrl+D", "Ctrl+Shift+D", "Ctrl+H", "Ctrl+J",
  "Ctrl+U", "Ctrl+P", "Ctrl+Shift+P", "Ctrl+S", "Ctrl+O",
  "Ctrl+G", "Ctrl+Shift+G", "Ctrl+F", "F3", "Shift+F3",
  "Ctrl+Shift+B", "Ctrl+Shift+O", "Ctrl+Shift+Delete", "Ctrl+Shift+M",
  "F11", "F12", "Ctrl+Shift+I", "Ctrl+Shift+J", "Ctrl+Shift+C",
  "F1", "F6", "Shift+F6", "Escape",
  "Ctrl+C", "Ctrl+V", "Ctrl+Shift+V", "Ctrl+X", "Ctrl+Z", "Ctrl+Y", "Ctrl+Shift+Z", "Ctrl+A",
  "Ctrl+=", "Ctrl+-", "Ctrl+0", "Ctrl+Shift+=", "Ctrl+Shift+-"
]);

const DEFAULT_SETTINGS = {
  enableJpg: true,
  enablePng: true,
  autoMode: true,
  jpgQuality: 100,
  subfolder: "",
  namingPattern: "original",
  bypassRightClick: true,
  hoverQuickBtn: false,
  upgradeHdUrls: true,
  showToast: true,
  lang: "en",
  customShortcut: DEFAULT_SHORTCUT
};

let settings = { ...DEFAULT_SETTINGS };
let saveIndicatorTimer = null;
let isRecordingShortcut = false;

const el = {
  headerLangBtn: document.getElementById("headerLangBtn"),
  headerFlagIcon: document.getElementById("headerFlagIcon"),
  headerLangCode: document.getElementById("headerLangCode"),
  tabBtns: document.querySelectorAll(".tab-btn"),
  tabPanels: document.querySelectorAll(".tab-panel"),
  enableJpg: document.getElementById("enableJpg"),
  enablePng: document.getElementById("enablePng"),
  autoMode: document.getElementById("autoMode"),
  autoRow: document.getElementById("autoRow"),
  jpgQuality: document.getElementById("jpgQuality"),
  qualityVal: document.getElementById("qualityVal"),
  subfolderInput: document.getElementById("subfolderInput"),
  namingSelect: document.getElementById("namingSelect"),
  bypassRightClick: document.getElementById("bypassRightClick"),
  upgradeHdUrls: document.getElementById("upgradeHdUrls"),
  hoverQuickBtn: document.getElementById("hoverQuickBtn"),
  showToast: document.getElementById("showToast"),
  statTotal: document.getElementById("statTotal"),
  statWebp: document.getElementById("statWebp"),
  statShortcutVal: document.getElementById("statShortcutVal"),
  historyCount: document.getElementById("historyCount"),
  langOptions: document.querySelectorAll(".lang-option"),
  shortcutCaptureBtn: document.getElementById("shortcutCaptureBtn"),
  shortcutDisplay: document.getElementById("shortcutDisplay"),
  shortcutResetBtn: document.getElementById("shortcutResetBtn"),
  shortcutHint: document.getElementById("shortcutHint"),
  shortcutError: document.getElementById("shortcutError"),
  historyList: document.getElementById("historyList"),
  clearHistoryBtn: document.getElementById("clearHistoryBtn"),
  saveToast: document.getElementById("saveToast")
};

document.querySelectorAll(".flag-wrap").forEach((wrap) => {
  const code = wrap.getAttribute("data-flag");
  if (FLAGS_SVG[code]) {
    wrap.innerHTML = FLAGS_SVG[code];
  }
});

function switchTab(tabName) {
  stopShortcutRecording();
  el.tabBtns.forEach((b) => b.classList.toggle("active", b.dataset.tab === tabName));
  el.tabPanels.forEach((panel) => {
    panel.classList.toggle("active", panel.id === `tab-${tabName}`);
  });
}

function applyLanguage(lang) {
  const activeLang = I18N[lang] ? lang : "en";
  const dict = I18N[activeLang];

  el.headerFlagIcon.innerHTML = FLAGS_SVG[activeLang] || FLAGS_SVG.en;
  el.headerLangCode.textContent = LANG_CODES[activeLang] || "EN";

  el.langOptions.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === activeLang);
  });

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.getAttribute("data-i18n");
    if (dict[key]) {
      node.textContent = dict[key];
    }
  });

  el.subfolderInput.placeholder =
    activeLang === "tr"
      ? "örn: Gorseller"
      : activeLang === "es"
      ? "ej. Imagenes"
      : activeLang === "ru"
      ? "напр. Images"
      : "e.g. SavedImages";
}

function updateAutoAvailability() {
  const bothSelected = el.enableJpg.checked && el.enablePng.checked;
  el.autoMode.disabled = !bothSelected;
  el.autoRow.classList.toggle("disabled", !bothSelected);
}

function syncShortcutUI() {
  const sc = settings.customShortcut || DEFAULT_SHORTCUT;
  el.shortcutDisplay.textContent = sc.display;
  el.statShortcutVal.textContent = sc.display;
}

function syncControlsFromSettings() {
  el.enableJpg.checked = settings.enableJpg;
  el.enablePng.checked = settings.enablePng;
  el.autoMode.checked = settings.autoMode;
  updateAutoAvailability();

  el.jpgQuality.value = settings.jpgQuality;
  el.qualityVal.textContent = settings.lang === "tr" ? `%${settings.jpgQuality}` : `${settings.jpgQuality}%`;

  el.subfolderInput.value = settings.subfolder || "";
  el.namingSelect.value = settings.namingPattern || "original";

  el.bypassRightClick.checked = settings.bypassRightClick;
  el.upgradeHdUrls.checked = settings.upgradeHdUrls;
  el.hoverQuickBtn.checked = settings.hoverQuickBtn;
  el.showToast.checked = settings.showToast;

  syncShortcutUI();
  applyLanguage(settings.lang);
}

function persistSettings() {
  updateAutoAvailability();
  settings.enableJpg = el.enableJpg.checked;
  settings.enablePng = el.enablePng.checked;
  settings.autoMode = el.autoMode.checked;
  settings.jpgQuality = Number(el.jpgQuality.value);
  settings.subfolder = el.subfolderInput.value.trim();
  settings.namingPattern = el.namingSelect.value;
  settings.bypassRightClick = el.bypassRightClick.checked;
  settings.upgradeHdUrls = el.upgradeHdUrls.checked;
  settings.hoverQuickBtn = el.hoverQuickBtn.checked;
  settings.showToast = el.showToast.checked;

  el.qualityVal.textContent = settings.lang === "tr" ? `%${settings.jpgQuality}` : `${settings.jpgQuality}%`;

  chrome.storage.sync.set(settings, () => {
    const dict = I18N[settings.lang] || I18N.en;
    el.saveToast.textContent = dict.savedMsg;
    if (saveIndicatorTimer) clearTimeout(saveIndicatorTimer);
    saveIndicatorTimer = setTimeout(() => {
      el.saveToast.textContent = "";
    }, 1500);
  });
}

function startShortcutRecording() {
  isRecordingShortcut = true;
  const dict = I18N[settings.lang] || I18N.en;
  el.shortcutCaptureBtn.classList.add("recording");
  el.shortcutDisplay.textContent = "...";
  el.shortcutHint.textContent = dict.hintPressKeys;
  el.shortcutError.classList.add("hidden");
}

function stopShortcutRecording() {
  if (!isRecordingShortcut) return;
  isRecordingShortcut = false;
  const dict = I18N[settings.lang] || I18N.en;
  el.shortcutCaptureBtn.classList.remove("recording");
  el.shortcutHint.textContent = dict.hintClickRecord;
  syncShortcutUI();
}

function parseKeyEventToShortcut(e) {
  const ignoredCodes = new Set([
    "ControlLeft", "ControlRight",
    "ShiftLeft", "ShiftRight",
    "AltLeft", "AltRight",
    "MetaLeft", "MetaRight"
  ]);
  if (ignoredCodes.has(e.code)) return null;

  const ctrl = Boolean(e.ctrlKey || e.metaKey);
  const alt = Boolean(e.altKey);
  const shift = Boolean(e.shiftKey);

  let keyLabel = "";
  if (e.code.startsWith("Key")) {
    keyLabel = e.code.slice(3).toUpperCase();
  } else if (e.code.startsWith("Digit")) {
    keyLabel = e.code.slice(5);
  } else if (/^F([1-9]|1[0-2])$/.test(e.code)) {
    keyLabel = e.code;
  } else if (e.code === "Minus") {
    keyLabel = "-";
  } else if (e.code === "Equal") {
    keyLabel = "=";
  } else if (e.code === "BracketLeft") {
    keyLabel = "[";
  } else if (e.code === "BracketRight") {
    keyLabel = "]";
  } else if (e.code === "Semicolon") {
    keyLabel = ";";
  } else if (e.code === "Quote") {
    keyLabel = "'";
  } else if (e.code === "Comma") {
    keyLabel = ",";
  } else if (e.code === "Period") {
    keyLabel = ".";
  } else if (e.code === "Slash") {
    keyLabel = "/";
  } else if (e.code === "Backquote") {
    keyLabel = "`";
  } else if (e.code === "Space") {
    keyLabel = "Space";
  } else if (e.code === "Tab") {
    keyLabel = "Tab";
  } else if (e.code === "Insert") {
    keyLabel = "Insert";
  } else if (e.code === "Delete") {
    keyLabel = "Delete";
  } else if (e.code === "Home") {
    keyLabel = "Home";
  } else if (e.code === "End") {
    keyLabel = "End";
  } else if (e.code === "PageUp") {
    keyLabel = "PageUp";
  } else if (e.code === "PageDown") {
    keyLabel = "PageDown";
  } else if (e.code.startsWith("Arrow")) {
    keyLabel = e.code.slice(5);
  } else {
    keyLabel = e.key.length === 1 ? e.key.toUpperCase() : e.code;
  }

  const parts = [];
  if (ctrl) parts.push("Ctrl");
  if (alt) parts.push("Alt");
  if (shift) parts.push("Shift");
  parts.push(keyLabel);

  return {
    ctrl,
    alt,
    shift,
    code: e.code,
    keyLabel,
    display: parts.join("+")
  };
}

el.shortcutCaptureBtn.addEventListener("click", () => {
  if (isRecordingShortcut) {
    stopShortcutRecording();
  } else {
    startShortcutRecording();
  }
});

document.addEventListener("keydown", (e) => {
  if (!isRecordingShortcut) return;
  e.preventDefault();
  e.stopPropagation();

  if (e.code === "Escape") {
    el.shortcutError.classList.add("hidden");
    stopShortcutRecording();
    return;
  }

  const candidate = parseKeyEventToShortcut(e);
  if (!candidate) return;

  const dict = I18N[settings.lang] || I18N.en;
  const isFunctionKey = /^F([2-9]|10)$/.test(candidate.code);
  const hasModifier = candidate.ctrl || candidate.alt || candidate.shift;

  if (RESERVED_CHROME_SHORTCUTS.has(candidate.display)) {
    el.shortcutError.textContent = dict.errChromeConflict;
    el.shortcutError.classList.remove("hidden");
    stopShortcutRecording();
    return;
  }

  if (!hasModifier && !isFunctionKey) {
    el.shortcutError.textContent = dict.errNeedModifier;
    el.shortcutError.classList.remove("hidden");
    stopShortcutRecording();
    return;
  }

  el.shortcutError.classList.add("hidden");
  settings.customShortcut = candidate;
  isRecordingShortcut = false;
  el.shortcutCaptureBtn.classList.remove("recording");
  el.shortcutHint.textContent = dict.hintClickRecord;
  syncShortcutUI();
  persistSettings();
});

el.shortcutResetBtn.addEventListener("click", () => {
  el.shortcutError.classList.add("hidden");
  settings.customShortcut = { ...DEFAULT_SHORTCUT };
  stopShortcutRecording();
  syncShortcutUI();
  persistSettings();
});

function formatBytes(bytes) {
  if (!bytes || bytes <= 0) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function renderHistory(stats) {
  el.statTotal.textContent = stats.totalSaved || 0;
  el.statWebp.textContent = stats.webpConverted || 0;
  const items = stats.history || [];
  el.historyCount.textContent = items.length;

  const dict = I18N[settings.lang] || I18N.en;
  if (items.length === 0) {
    el.historyList.innerHTML = `<div class="empty-state">${dict.emptyHistory}</div>`;
    return;
  }

  el.historyList.innerHTML = "";
  for (const item of items) {
    const row = document.createElement("div");
    row.className = "history-item";

    const dims = item.width && item.height ? `${item.width}×${item.height}` : "";
    const sizeStr = formatBytes(item.bytes);
    const isPng = item.ext === "PNG";

    row.innerHTML = `
      <div class="history-info">
        <div class="history-name" title="${item.fullPath || item.filename}">${item.filename}</div>
        <div class="history-meta">
          <span class="fmt-tag ${isPng ? "png" : ""}">${item.ext}</span>
          ${item.wasWebp ? `<span>WebP</span>` : ""}
          ${dims ? `<span>${dims}</span>` : ""}
          ${sizeStr ? `<span>${sizeStr}</span>` : ""}
        </div>
      </div>
      <button type="button" class="show-folder-btn">${dict.showBtn}</button>
    `;

    const btn = row.querySelector(".show-folder-btn");
    btn.addEventListener("click", () => {
      if (typeof item.id === "number" && chrome.downloads && chrome.downloads.show) {
        chrome.downloads.show(item.id);
      }
    });

    el.historyList.appendChild(row);
  }
}

chrome.storage.sync.get(DEFAULT_SETTINGS, (items) => {
  settings = {
    ...DEFAULT_SETTINGS,
    ...items,
    customShortcut: { ...DEFAULT_SHORTCUT, ...(items.customShortcut || {}) }
  };
  syncControlsFromSettings();

  chrome.storage.local.get({ totalSaved: 0, webpConverted: 0, history: [] }, (stats) => {
    renderHistory(stats);
  });
});

el.tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

el.headerLangBtn.addEventListener("click", () => switchTab("settings"));

el.langOptions.forEach((btn) => {
  btn.addEventListener("click", () => {
    const chosen = btn.dataset.lang;
    if (!I18N[chosen]) return;
    settings.lang = chosen;
    el.shortcutError.classList.add("hidden");
    syncControlsFromSettings();
    persistSettings();
    chrome.storage.local.get({ totalSaved: 0, webpConverted: 0, history: [] }, (stats) => {
      renderHistory(stats);
    });
  });
});

[
  el.enableJpg,
  el.enablePng,
  el.autoMode,
  el.namingSelect,
  el.bypassRightClick,
  el.upgradeHdUrls,
  el.hoverQuickBtn,
  el.showToast
].forEach((input) => input.addEventListener("change", persistSettings));

el.jpgQuality.addEventListener("input", persistSettings);
el.subfolderInput.addEventListener("change", persistSettings);

el.clearHistoryBtn.addEventListener("click", () => {
  chrome.storage.local.set({ history: [] }, () => {
    chrome.storage.local.get({ totalSaved: 0, webpConverted: 0, history: [] }, (stats) => {
      renderHistory(stats);
    });
  });
});
