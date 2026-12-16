/* ==========================================================================
   Minimal Shell Controller: Theme Switch & Plain Monochrome QR Sheet
   ========================================================================== */
(function () {
  "use strict";

  const THEME_KEY = "workshop_theme_v2";

  function currentTheme() {
    const attr = document.documentElement.getAttribute("data-theme");
    if (attr === "dark" || attr === "light") return attr;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "dark" || saved === "light") {
      document.documentElement.setAttribute("data-theme", saved);
    }
    syncThemeLabels();
  }

  function syncThemeLabels() {
    const isDark = currentTheme() === "dark";
    document.querySelectorAll("[data-action='toggle-theme']").forEach((el) => {
      el.textContent = isDark ? "light mode" : "dark mode";
    });
  }

  function toggleTheme() {
    const next = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(THEME_KEY, next);
    syncThemeLabels();
  }

  function ensureQRDialog() {
    let dlg = document.getElementById("qr-dialog");
    if (dlg) return dlg;

    dlg = document.createElement("div");
    dlg.id = "qr-dialog";
    dlg.className = "qr-backdrop";
    dlg.setAttribute("role", "dialog");
    dlg.setAttribute("aria-modal", "true");
    dlg.setAttribute("aria-label", "QR link generator");
    dlg.innerHTML = `
      <div class="qr-sheet">
        <div style="display:flex;justify-content:space-between;align-items:baseline;">
          <strong style="font-size:0.95rem;">Share via QR</strong>
          <button type="button" class="text-btn" id="qr-close">close</button>
        </div>
        <p style="font-size:0.85rem;margin-top:0.5rem;">
          Paste your public URL once uploaded; download the SVG for your opening slide.
        </p>
        <input id="qr-input" class="plain-input" type="url" spellcheck="false" style="width:100%;margin-top:0.75rem;" aria-label="Target URL" />
        <div class="qr-frame" id="qr-box"></div>
        <div id="qr-err" style="display:none;font-size:0.78rem;text-align:center;margin-bottom:0.5rem;"></div>
        <div style="display:flex;justify-content:space-between;margin-top:0.5rem;">
          <button type="button" class="text-btn" id="qr-copy">copy url</button>
          <button type="button" class="text-btn" id="qr-dl">download .svg</button>
        </div>
      </div>
    `;
    document.body.appendChild(dlg);

    const input = document.getElementById("qr-input");
    const box = document.getElementById("qr-box");
    const err = document.getElementById("qr-err");

    function render() {
      const url = (input.value || "").trim() || "https://carloida.github.io/ML_AI_workshop_2027_carloida/site/";
      try {
        if (window.WorkshopQR) {
          box.innerHTML = window.WorkshopQR.renderQRCodeSVG(url, 4);
          err.style.display = "none";
        }
      } catch (e) {
        err.textContent = e.message;
        err.style.display = "block";
      }
    }

    input.addEventListener("input", render);
    document.getElementById("qr-close").addEventListener("click", () => dlg.setAttribute("data-open", "false"));
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg) dlg.setAttribute("data-open", "false");
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") dlg.setAttribute("data-open", "false");
    });

    document.getElementById("qr-copy").addEventListener("click", async (e) => {
      const btn = e.currentTarget;
      try {
        await navigator.clipboard.writeText(input.value);
        btn.textContent = "copied";
        setTimeout(() => (btn.textContent = "copy url"), 1400);
      } catch (_) {
        input.select();
      }
    });

    document.getElementById("qr-dl").addEventListener("click", () => {
      const svg = box.querySelector("svg");
      if (!svg) return;
      const blob = new Blob([svg.outerHTML], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "workshop-qr.svg";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });

    dlg._open = function () {
      const loc = window.location.href;
      input.value = loc.startsWith("http")
        ? loc
        : "https://carloida.github.io/ML_AI_workshop_2027_carloida/site/" +
          (window.location.pathname.split("/").pop() || "index.html");
      render();
      dlg.setAttribute("data-open", "true");
      input.focus();
    };

    return dlg;
  }

  initTheme();
  document.addEventListener("DOMContentLoaded", () => {
    syncThemeLabels();
    document.querySelectorAll("[data-action='toggle-theme']").forEach((btn) => {
      btn.addEventListener("click", toggleTheme);
    });
    document.querySelectorAll("[data-action='open-qr']").forEach((btn) => {
      btn.addEventListener("click", () => ensureQRDialog()._open());
    });
  });
})();
