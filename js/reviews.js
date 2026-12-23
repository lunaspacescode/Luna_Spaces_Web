/* Render guest-provided reviews when available; never display sample testimonials. */
(function () {
  "use strict";
  const carousel = document.querySelector("[data-review-carousel]");
  if (!carousel) return;
  const config = window.LUNA_CONFIG;
  const reviews = config && Array.isArray(config.content.reviews) ? config.content.reviews : [];
  carousel.replaceChildren();
  if (!reviews.length) {
    const emptyState = document.createElement("p");
    emptyState.className = "review-coming-soon";
    emptyState.textContent = "Guest reviews coming soon. Please check back later.";
    carousel.appendChild(emptyState);
    return;
  }
  reviews.forEach((review) => {
    const article = document.createElement("article");
    article.className = "review-slide card card__body";
    const quote = document.createElement("blockquote");
    const quoteText = document.createElement("p");
    quoteText.textContent = review.quote;
    quote.appendChild(quoteText);
    const attribution = document.createElement("p");
    attribution.className = "review-attribution";
    attribution.textContent = `${review.name} - ${review.property}`;
    article.append(quote, attribution);
    carousel.appendChild(article);
  });
  const slides = Array.from(carousel.querySelectorAll(".review-slide"));
  let index = 0;
  const show = (next) => {
    index = (next + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== index; slide.setAttribute("aria-hidden", String(i !== index)); });
  };
  show(index);
}());
