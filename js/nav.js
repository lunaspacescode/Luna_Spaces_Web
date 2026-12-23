/* Controls the keyboard-accessible mobile navigation panel. */
(function () {
  "use strict";
  const button = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-navigation");
  if (!button || !nav) return;
  const isMobile = () => window.matchMedia("(max-width: 980px)").matches;
  const setClosed = () => {
    nav.classList.remove("is-open");
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-label", "Open menu");
    nav.inert = isMobile();
    if (isMobile()) nav.setAttribute("aria-hidden", "true");
    else nav.removeAttribute("aria-hidden");
  };
  const close = () => setClosed();
  const syncViewport = () => {
    if (!isMobile()) setClosed();
    else if (button.getAttribute("aria-expanded") !== "true") setClosed();
  };
  syncViewport();
  window.addEventListener("resize", syncViewport, { passive: true });
  button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(open));
    button.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.toggle("is-open", open);
    nav.inert = !open && isMobile();
    if (open) {
      nav.removeAttribute("aria-hidden");
      nav.querySelector("a")?.focus();
    } else if (isMobile()) nav.setAttribute("aria-hidden", "true");
  });
  nav.addEventListener("click", (event) => { if (event.target.closest("a")) close(); });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) { close(); button.focus(); }
  });

  const dropdown = nav.querySelector(".nav-dropdown");
  const dropdownToggle = nav.querySelector(".nav-dropdown-toggle");
  if (dropdown && dropdownToggle) {
    dropdownToggle.addEventListener("click", () => {
      const open = dropdownToggle.getAttribute("aria-expanded") !== "true";
      dropdownToggle.setAttribute("aria-expanded", String(open));
      dropdown.classList.toggle("is-open", open);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && dropdown.classList.contains("is-open")) {
        dropdown.classList.remove("is-open");
        dropdownToggle.setAttribute("aria-expanded", "false");
        dropdownToggle.focus();
      }
    });
  }
}());
