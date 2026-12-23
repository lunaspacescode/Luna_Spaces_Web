/* Persists the visitor's light or soft-dark theme preference. */
(function () {
  "use strict";
  const key = "luna-spaces-theme";
  const setTheme = (theme) => {
    document.documentElement.dataset.theme = theme;
    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      button.textContent = theme === "dark" ? "Light mode" : "Dark mode";
      button.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
      button.setAttribute("aria-pressed", String(theme === "dark"));
    });
  };
  let saved = "light";
  try { saved = localStorage.getItem(key) === "dark" ? "dark" : "light"; } catch (error) { console.warn("Theme preference could not be read.", error); }
  setTheme(saved);
  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-theme-toggle]");
    if (!button) return;
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    setTheme(next);
    try { localStorage.setItem(key, next); } catch (error) { console.warn("Theme preference could not be saved.", error); }
  });
}());
