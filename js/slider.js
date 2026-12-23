/* Accessible, gentle auto-advancing hero image slider. */
(function () {
  "use strict";
  const slider = document.querySelector("[data-hero-slider]");
  if (!slider || !window.LUNA_CONFIG) return;
  const images = [window.LUNA_CONFIG.images.hero1, window.LUNA_CONFIG.images.hero2, window.LUNA_CONFIG.images.hero3];
  const image = slider.querySelector("[data-hero-image]");
  const dots = slider.querySelectorAll("[data-slide-to]");
  let index = 0;
  const show = (next) => {
    index = (next + images.length) % images.length;
    image.src = images[index];
    image.alt = `Luna Spaces property photo ${index + 1} - REPLACE: ${images[index].split("/").pop()}`;
    dots.forEach((dot, i) => dot.setAttribute("aria-pressed", String(i === index)));
  };
  slider.querySelector("[data-slide-prev]")?.addEventListener("click", () => show(index - 1));
  slider.querySelector("[data-slide-next]")?.addEventListener("click", () => show(index + 1));
  dots.forEach((dot) => dot.addEventListener("click", () => show(Number(dot.dataset.slideTo))));
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) window.setInterval(() => show(index + 1), 6500);
}());
