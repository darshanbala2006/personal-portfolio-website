/**
 * Dark & Light theme controller with localStorage persistence.
 */
(function () {
  const STORAGE_KEY = "darshan_portfolio_theme";

  function getPreferredTheme() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") {
      return saved;
    }
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    return "dark";
  }

  function applyTheme(theme) {
    const html = document.documentElement;
    html.setAttribute("data-theme", theme);
    html.setAttribute("data-bs-theme", theme);

    const toggleBtn = document.getElementById("themeToggleBtn");
    if (toggleBtn) {
      const icon = toggleBtn.querySelector("i");
      const label = toggleBtn.querySelector(".theme-label");
      if (theme === "dark") {
        if (icon) icon.className = "bi bi-sun-fill";
        if (label) label.textContent = "Light";
        toggleBtn.setAttribute("aria-label", "Switch to light mode");
        toggleBtn.setAttribute("title", "Switch to light mode");
      } else {
        if (icon) icon.className = "bi bi-moon-stars-fill";
        if (label) label.textContent = "Dark";
        toggleBtn.setAttribute("aria-label", "Switch to dark mode");
        toggleBtn.setAttribute("title", "Switch to dark mode");
      }
    }
  }

  // Apply immediately to prevent theme flash
  applyTheme(getPreferredTheme());

  document.addEventListener("DOMContentLoaded", function () {
    applyTheme(getPreferredTheme());

    const toggleBtn = document.getElementById("themeToggleBtn");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        const current = document.documentElement.getAttribute("data-theme") || "dark";
        const next = current === "dark" ? "light" : "dark";
        localStorage.setItem(STORAGE_KEY, next);
        applyTheme(next);
      });
    }
  });
})();
