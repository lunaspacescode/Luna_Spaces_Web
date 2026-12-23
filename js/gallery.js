(function () {
  "use strict";
  const c = window.LUNA_CONFIG;
  const grid = document.querySelector("[data-gallery-grid]");
  const lightbox = document.querySelector("[data-gallery-lightbox]");
  if (!grid || !c) return;
  const prefix = "../";
  const render = (filter) => {
    grid.innerHTML = c.images.gallery.filter((item) => filter === "all" || item.property === filter).map((item) => `<button class="gallery-item" type="button" data-src="${prefix}${item.src}" aria-label="${item.alt}"><img src="${prefix}${item.src}" alt="${item.alt}" width="1200" height="800" loading="lazy"></button>`).join("");
  };
  render("all");
  document.querySelectorAll("[data-gallery-filter]").forEach((button) => button.addEventListener("click", () => render(button.dataset.galleryFilter)));
  grid.addEventListener("click", (event) => {
    const item = event.target.closest("[data-src]"); if (!item || !lightbox) return;
    lightbox.querySelector("img").src = item.dataset.src; lightbox.showModal();
  });
  lightbox?.querySelector("[data-lightbox-close]")?.addEventListener("click", () => lightbox.close());
}());
