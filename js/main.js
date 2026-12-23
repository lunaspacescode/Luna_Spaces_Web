/* Site-wide scroll reveal, compact header behavior, and page-load transition. */
(function () {
  "use strict";
  document.documentElement.classList.add("page-enter");
  const header = document.querySelector("[data-site-header]");
  const updateHeader = () => { if (header) header.classList.toggle("is-scrolled", window.scrollY > 24); };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  const targets = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    targets.forEach((target) => observer.observe(target));
  } else targets.forEach((target) => target.classList.add("is-visible"));

  document.addEventListener("click", (event) => {
    const anchor = event.target.closest('a[href^="#"]');
    if (!anchor) return;
    const target = document.querySelector(anchor.getAttribute("href"));
    if (target) { event.preventDefault(); target.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }
  });
}());
