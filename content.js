(() => {
  if (window.__saveDirectlyAsContentLoaded) return;
  window.__saveDirectlyAsContentLoaded = true;

  const DEFAULT_SHORTCUT = {
    ctrl: true,
    alt: false,
    shift: false,
    code: "KeyQ",
    keyLabel: "Q",
    display: "Ctrl+Q"
  };

  let lastHoveredImageUrl = null;
  let settings = {
    bypassRightClick: true,
    hoverQuickBtn: false,
    showToast: true,
    lang: "en",
    customShortcut: DEFAULT_SHORTCUT
  };

  let hoverBtn = null;
  let currentTargetImgUrl = null;
  let hideHoverTimeout = null;

  if (typeof chrome !== "undefined" && chrome.storage && chrome.storage.sync) {
    chrome.storage.sync.get(settings, (items) => {
      settings = {
        ...settings,
        ...items,
        customShortcut: { ...DEFAULT_SHORTCUT, ...(items.customShortcut || {}) }
      };
    });

    chrome.storage.onChanged.addListener((changes, area) => {
      if (area === "sync") {
        for (const key of Object.keys(changes)) {
          if (key === "customShortcut") {
            settings.customShortcut = { ...DEFAULT_SHORTCUT, ...(changes.customShortcut.newValue || {}) };
          } else if (key in settings) {
            settings[key] = changes[key].newValue;
          }
        }
        if (!settings.hoverQuickBtn && hoverBtn) {
          hoverBtn.classList.add("hidden");
        }
      }
    });
  }

  window.addEventListener(
    "keydown",
    (e) => {
      if (e.repeat) return;
      const sc = settings.customShortcut || DEFAULT_SHORTCUT;
      if (!sc || !sc.code) return;

      const ctrlPressed = Boolean(e.ctrlKey || e.metaKey);
      const altPressed = Boolean(e.altKey);
      const shiftPressed = Boolean(e.shiftKey);

      if (
        ctrlPressed === Boolean(sc.ctrl) &&
        altPressed === Boolean(sc.alt) &&
        shiftPressed === Boolean(sc.shift) &&
        e.code === sc.code
      ) {
        if (lastHoveredImageUrl) {
          e.preventDefault();
          e.stopPropagation();
          chrome.runtime.sendMessage({
            type: "QUICK_SAVE_DIRECT",
            srcUrl: lastHoveredImageUrl,
            fromShortcut: true
          });
        }
      }
    },
    true
  );

  window.addEventListener(
    "contextmenu",
    (e) => {
      const found = findImageAtPoint(e.clientX, e.clientY);
      if (found && found.url) {
        lastHoveredImageUrl = found.url;
        if (settings.bypassRightClick) {
          e.stopImmediatePropagation();
        }
      }
    },
    true
  );

  document.addEventListener(
    "mousemove",
    (e) => {
      const found = findImageAtPoint(e.clientX, e.clientY);
      if (found && found.url) {
        lastHoveredImageUrl = found.url;
        if (settings.hoverQuickBtn && found.width >= 180 && found.height >= 180) {
          showHoverButtonForElement(found.element, found.url);
        }
      } else if (hoverBtn && !hoverBtn.matches(":hover")) {
        scheduleHideHoverButton();
      }
    },
    { passive: true }
  );

  function findImageAtPoint(x, y) {
    const elements = document.elementsFromPoint(x, y);

    for (const el of elements) {
      if (!el || el.classList?.contains("dsp-hover-btn") || el.closest?.(".dsp-toast-container")) {
        continue;
      }

      if (el.tagName === "IMG") {
        const src = el.currentSrc || el.src;
        if (src && !src.startsWith("data:image/svg+xml")) {
          const rect = el.getBoundingClientRect();
          if (rect.width >= 20 && rect.height >= 20) {
            return { url: src, element: el, width: rect.width, height: rect.height };
          }
        }
      }

      const bg = window.getComputedStyle(el).backgroundImage;
      if (bg && bg !== "none" && bg.startsWith("url(")) {
        const match = bg.match(/url\(["']?(.*?)["']?\)/);
        if (match && match[1] && !match[1].startsWith("data:image/svg")) {
          const rect = el.getBoundingClientRect();
          if (rect.width >= 32 && rect.height >= 32) {
            return { url: match[1], element: el, width: rect.width, height: rect.height };
          }
        }
      }
    }
    return null;
  }

  function ensureHoverButton() {
    if (hoverBtn && document.body && document.body.contains(hoverBtn)) return hoverBtn;
    if (!document.body) return null;

    hoverBtn = document.createElement("button");
    hoverBtn.type = "button";
    hoverBtn.className = "dsp-hover-btn hidden";
    hoverBtn.innerHTML = `<span>⬇</span><span>JPG/PNG</span>`;
    hoverBtn.title = "Save directly as JPG/PNG";

    hoverBtn.addEventListener("mouseenter", () => {
      if (hideHoverTimeout) clearTimeout(hideHoverTimeout);
    });

    hoverBtn.addEventListener("mouseleave", () => {
      scheduleHideHoverButton();
    });

    hoverBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (currentTargetImgUrl) {
        chrome.runtime.sendMessage({
          type: "QUICK_SAVE_DIRECT",
          srcUrl: currentTargetImgUrl
        });
      }
    });

    document.body.appendChild(hoverBtn);
    return hoverBtn;
  }

  function showHoverButtonForElement(el, url) {
    const btn = ensureHoverButton();
    if (!btn || !el) return;
    if (hideHoverTimeout) clearTimeout(hideHoverTimeout);

    currentTargetImgUrl = url;
    const rect = el.getBoundingClientRect();
    const top = Math.max(8, rect.top + 10);
    const left = Math.max(8, rect.right - 92);

    btn.style.top = `${top}px`;
    btn.style.left = `${left}px`;
    btn.classList.remove("hidden");
  }

  function scheduleHideHoverButton() {
    if (hideHoverTimeout) clearTimeout(hideHoverTimeout);
    hideHoverTimeout = setTimeout(() => {
      if (hoverBtn) hoverBtn.classList.add("hidden");
    }, 260);
  }

  function showToastNotification(msg) {
    if (!document.body) return;
    let container = document.querySelector(".dsp-toast-container");
    if (!container) {
      container = document.createElement("div");
      container.className = "dsp-toast-container";
      document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = `dsp-toast ${msg.success ? "" : "dsp-error"}`;

    if (msg.success) {
      const dims = msg.width && msg.height ? `${msg.width}×${msg.height}` : "";
      const webpTag = msg.wasWebp ? `<span class="dsp-badge webp">WebP → ${msg.ext}</span>` : `<span class="dsp-badge">${msg.ext}</span>`;
      toast.innerHTML = `
        <div class="dsp-toast-icon">✓</div>
        <div class="dsp-toast-body">
          <div class="dsp-toast-title">${escapeHtml(msg.filename || "Saved")}</div>
          <div class="dsp-toast-meta">
            ${webpTag}
            ${dims ? `<span>${dims}</span>` : ""}
          </div>
        </div>
      `;
    } else {
      toast.innerHTML = `
        <div class="dsp-toast-icon">!</div>
        <div class="dsp-toast-body">
          <div class="dsp-toast-title">${escapeHtml(msg.text || "Error")}</div>
        </div>
      `;
    }

    container.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add("dsp-show"));

    setTimeout(() => {
      toast.classList.remove("dsp-show");
      setTimeout(() => toast.remove(), 250);
    }, 2800);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
    if (!msg) return;

    if (msg.type === "GET_HOVERED_IMAGE") {
      sendResponse({ srcUrl: lastHoveredImageUrl });
      return;
    }

    if (msg.type === "SHOW_TOAST") {
      if (window === window.top) {
        showToastNotification(msg);
      }
      return;
    }

    if (msg.type === "READ_BLOB_IMAGE" && msg.srcUrl) {
      (async () => {
        try {
          const res = await fetch(msg.srcUrl);
          const blob = await res.blob();
          const reader = new FileReader();
          reader.onloadend = () => sendResponse({ dataUrl: reader.result });
          reader.onerror = () => sendResponse({ dataUrl: null });
          reader.readAsDataURL(blob);
        } catch (_) {
          sendResponse({ dataUrl: null });
        }
      })();
      return true;
    }
  });
})();
