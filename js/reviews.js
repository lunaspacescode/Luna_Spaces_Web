/* Accessible controls for the guest review carousel. */
(function () {
  "use strict";
  const carousel = document.querySelector("[data-review-carousel]");
  if (!carousel) return;
  const config = window.LUNA_CONFIG;
  if (config && carousel.dataset.renderReviews === "true") {
    config.content.sampleReviews.forEach((review) => {
      const slide = document.createElement("article");
      slide.className = "review-slide card card__body";
      slide.dataset.reviewSlide = "";
      const quote = document.createElement("blockquote");
      const quoteText = document.createElement("p");
      quoteText.textContent = review.quote;
      quote.appendChild(quoteText);
      const attribution = document.createElement("p");
      attribution.className = "review-attribution";
      attribution.textContent = `${review.name} - ${review.property}`;
      slide.append(quote, attribution);
      carousel.appendChild(slide);
    });
  }
  const slides = Array.from(carousel.querySelectorAll("[data-review-slide]"));
  if (!slides.length) return;
  let index = 0;
  const show = (next) => {
    index = (next + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== index; slide.setAttribute("aria-hidden", String(i !== index)); });
  };
  carousel.querySelector("[data-review-prev]")?.addEventListener("click", () => show(index - 1));
  carousel.querySelector("[data-review-next]")?.addEventListener("click", () => show(index + 1));
  show(index);
}());
