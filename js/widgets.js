/* Home availability helper, stay recommender, WhatsApp questions, and accordions. */
(function () {
  "use strict";
  const config = window.LUNA_CONFIG;
  if (!config) return;
  const quickWhatsApp = (question) => {
    const number = config.contact.whatsappNumber.replace(/\D/g, "");
    return number.length >= 8 ? `https://wa.me/${number}?text=${encodeURIComponent(question)}` : "";
  };
  document.querySelectorAll("[data-quick-question]").forEach((link) => {
    const url = quickWhatsApp(link.dataset.quickQuestion);
    if (url) { link.href = url; link.target = "_blank"; link.rel = "noopener"; }
  });
  document.querySelectorAll("[data-availability-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const params = new URLSearchParams();
      ["checkIn", "checkOut", "guests"].forEach((key) => { if (data.get(key)) params.set(key, data.get(key)); });
      window.location.href = `${form.dataset.enquiryUrl || "pages/enquiry.html"}?${params.toString()}`;
    });
  });
  const roomTable = document.querySelector("[data-room-table]");
  if (roomTable) {
    roomTable.replaceChildren();
    const properties = Object.values(config.booking.propertyTypes);
    properties.forEach((property) => {
      property.rooms.forEach((room) => {
        const row = document.createElement("tr");
        const roomCell = document.createElement("th");
        roomCell.scope = "row";
        roomCell.textContent = room.name;
        const propertyCell = document.createElement("td");
        propertyCell.textContent = property.name;
        const checkInCell = document.createElement("td");
        checkInCell.textContent = property.checkIn;
        const checkOutCell = document.createElement("td");
        checkOutCell.textContent = property.checkOut;
        const rateCell = document.createElement("td");
        rateCell.textContent = room.price;
        const detailsCell = document.createElement("td");
        detailsCell.textContent = `${room.summary} ${room.details}`;
        const enquiryCell = document.createElement("td");
        const enquiryLink = document.createElement("a");
        enquiryLink.className = "button button--small";
        enquiryLink.href = `enquiry.html?property=${encodeURIComponent(property.id)}&room=${encodeURIComponent(room.id)}`;
        enquiryLink.textContent = "Send enquiry";
        enquiryCell.appendChild(enquiryLink);
        row.append(roomCell, propertyCell, checkInCell, checkOutCell, rateCell, detailsCell, enquiryCell);
        roomTable.appendChild(row);
      });
    });
  }
  const amenityGrid = document.querySelector("[data-amenity-grid]");
  if (amenityGrid) {
    const icons = {
      wifi: '<path d="M3 9a15 15 0 0 1 18 0M6 12a10 10 0 0 1 12 0m-9 3a5 5 0 0 1 6 0m-3 4h.01"/>',
      snow: '<path d="M12 2v20m-8-16 16 12M20 6 4 18m4-12 4 2 4-2m-8 12 4-2 4 2"/>',
      tv: '<rect x="3" y="5" width="18" height="13" rx="2"/><path d="m8 22 4-4 4 4"/>',
      desk: '<path d="M3 10h18M5 10v10m14-10v10M8 6h8v4H8z"/>',
      kitchen: '<path d="M4 3v7m4-7v7M6 10v11m8-18v18m0-14c4 0 6 3 6 7h-6"/>',
      sparkle: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Zm7 12 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/>',
      car: '<path d="m5 11 2-5h10l2 5m1 0H4a2 2 0 0 0-2 2v5h20v-5a2 2 0 0 0-2-2ZM6 18v2m12-2v2M5 14h2m10 0h2"/>'
    };
    config.content.amenities.forEach((amenity) => {
      const card = document.createElement("article");
      card.className = "amenity-card";
      const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      icon.setAttribute("viewBox", "0 0 24 24");
      icon.setAttribute("aria-hidden", "true");
      icon.classList.add("amenity-icon");
      icon.innerHTML = icons[amenity.icon] || icons.sparkle;
      const heading = document.createElement("h3");
      heading.textContent = amenity.name;
      const confirmation = document.createElement("p");
      confirmation.className = "amenity-confirmation";
      confirmation.textContent = amenity.confirmation ? amenity.confirmationLabel : "";
      card.append(icon, heading, confirmation);
      amenityGrid.appendChild(card);
    });
  }
  const faqList = document.querySelector("[data-faq-list]");
  if (faqList) {
    const faqValues = { ...config.booking, ...config.content };
    Object.entries(config.booking.propertyTypes).forEach(([key, property]) => {
      faqValues[`${key}CheckIn`] = property.checkIn;
      faqValues[`${key}CheckOut`] = property.checkOut;
    });
    config.content.faqs.forEach((faq, index) => {
      const item = document.createElement("div");
      item.className = "accordion-item";
      const questionId = `faq-question-${index + 1}`;
      const answerId = `faq-answer-${index + 1}`;
      const button = document.createElement("button");
      button.className = "accordion-trigger";
      button.type = "button";
      button.id = questionId;
      button.setAttribute("aria-expanded", "false");
      button.setAttribute("aria-controls", answerId);
      button.dataset.accordionTrigger = "";
      button.textContent = faq.question;
      const panel = document.createElement("div");
      panel.className = "accordion-panel";
      panel.id = answerId;
      panel.setAttribute("role", "region");
      panel.setAttribute("aria-labelledby", questionId);
      panel.hidden = true;
      panel.textContent = faq.answer.replace(/\{([A-Za-z]+)\}/g, (match, key) =>
        typeof faqValues[key] === "string" ? faqValues[key] : match
      );
      item.append(button, panel);
      faqList.appendChild(item);
    });
  }
  const selector = document.querySelector("[data-stay-selector]");
  if (selector) {
    const choice = selector.querySelector("select");
    const output = selector.querySelector("[data-recommendation]");
    const update = () => { output.textContent = config.content.recommendations[choice.value] || "Choose a travel style to see a suggestion."; };
    choice.addEventListener("change", update);
    update();
  }
  document.querySelectorAll("[data-accordion-trigger]").forEach((button) => {
    button.addEventListener("click", () => {
      const panel = document.getElementById(button.getAttribute("aria-controls"));
      const expanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!expanded));
      panel.hidden = expanded;
    });
  });
}());
