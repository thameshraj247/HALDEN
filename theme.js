/**
 * HALDEN STUDIO — Shared Light / Dark Mode Switcher (Persisted via localStorage)
 */
(function () {
  "use strict";
  var KEY = "halden_theme";

  function applyTheme(mode) {
    var isDark = mode === "dark";
    if (isDark) {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    var btn = document.getElementById("themeToggle");
    if (btn) {
      btn.setAttribute("aria-pressed", String(isDark));
      var lbl = btn.querySelector(".theme-label");
      if (lbl) lbl.textContent = isDark ? "Light" : "Dark";
      btn.setAttribute("title", isDark ? "Switch to Light Mode" : "Switch to Dark Mode");
    }
  }

  // Ensure initial sync when DOM is ready
  function initThemeToggle() {
    var saved = "light";
    try {
      saved = localStorage.getItem(KEY) || "light";
    } catch (e) {}
    applyTheme(saved);

    var btn = document.getElementById("themeToggle");
    if (!btn || btn.dataset.themeBound) return;
    btn.dataset.themeBound = "1";
    btn.addEventListener("click", function () {
      var isCurrentlyDark = document.documentElement.getAttribute("data-theme") === "dark";
      var next = isCurrentlyDark ? "light" : "dark";
      try {
        localStorage.setItem(KEY, next);
      } catch (e) {}
      applyTheme(next);
      if (window.Halden && window.Halden.playClick) window.Halden.playClick();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initThemeToggle);
  } else {
    initThemeToggle();
  }
})();
