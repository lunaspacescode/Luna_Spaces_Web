(function () {
  "use strict";
  const c = window.LUNA_CONFIG;
  const main = document.querySelector("[data-property-page]");
  if (!main || !c) return;
  const id = main.dataset.propertyPage;
  const page = main.dataset.propertySubpage;
  const p = c.PROPERTIES[id];
  if (!p) return;
  const prefix = "../../../../";
  const base = `${prefix}pages/properties/${id}/`;
  const enquiry = (room) => `${prefix}pages/enquiry.html?property=${encodeURIComponent(id)}${room ? `&room=${encodeURIComponent(room.id)}` : ""}`;
  let html = "";
  if (page === "overview") {
    html = `<section class="page-hero"><div class="container"><div data-breadcrumb-property="${id}"></div><p class="eyebrow">${p.city}, ${p.state}</p><h1>${p.name}</h1><p>${p.type}</p><a class="button" href="${enquiry()}">Send Enquiry</a></div></section>
      <section class="section"><div class="container grid grid--2"><img class="card__image" src="${prefix}${p.photos[0]}" alt="${p.name} exterior or representative stay photo" width="1200" height="800" loading="lazy"><div><h2>About this property</h2><p>${p.type} in ${p.city}, ${p.state}.</p><h3>Stay information</h3><p><strong>Address:</strong> ${p.address}</p><p data-property-times="${id}"></p></div></div></section>`;
  }
  if (page === "rooms") {
    html = `<section class="page-hero"><div class="container"><div data-breadcrumb-property="${id}"></div><p class="eyebrow">Rooms &amp; Rates</p><h1>Rooms at ${p.name}</h1></div></section><section class="section"><div class="container grid grid--2">${p.rooms.map((room) => {
      const photoKey = room.id === "kitchen" ? "kitchen" : room.id === "premium" ? "premium" : room.id === "deluxe" ? "deluxe" : room.id === "superior" ? "superior" : id === "luna-spaces-blues" ? "blues" : "riva";
      const photos = c.images[photoKey] || [p.photos[0]];
      return `<article class="card"><img class="card__image" src="${prefix}${photos[0]}" alt="${p.name} ${room.name}" width="1200" height="800" loading="lazy"><div class="card__body"><h2>${room.name}</h2><p>${room.summary}</p><p><strong>${room.price}</strong></p><p>${room.details}</p><a class="button button--small" href="${enquiry(room)}">Send Enquiry for this room</a></div></article>`;
    }).join("")}</div></section>`;
  }
  if (page === "amenities") {
    html = `<section class="page-hero"><div class="container"><div data-breadcrumb-property="${id}"></div><p class="eyebrow">Amenities</p><h1>Amenities at ${p.name}</h1></div></section><section class="section"><div class="container grid grid--3">${p.amenities.map((a) => `<article class="card card__body"><h2>${a.name}</h2><p>${a.confirmed ? "Confirmed" : "[CONFIRM]"}</p></article>`).join("")}</div></section>`;
  }
  if (page === "gallery") {
    html = `<section class="page-hero"><div class="container"><div data-breadcrumb-property="${id}"></div><p class="eyebrow">Gallery</p><h1>Photos from ${p.name}</h1></div></section><section class="section"><div class="container grid grid--3">${p.photos.map((src, i) => `<button class="gallery-item" type="button" data-lightbox="${prefix}${src}" aria-label="View photo ${i + 1} full size"><img src="${prefix}${src}" alt="${p.name} property photo ${i + 1}" width="1200" height="800" loading="lazy"></button>`).join("")}</div></section><dialog id="lightbox"><button type="button" data-lightbox-close aria-label="Close photo">Close</button><img alt="Expanded property photo" width="1200" height="800"></dialog>`;
  }
  if (page === "location") {
    html = `<section class="page-hero"><div class="container"><div data-breadcrumb-property="${id}"></div><p class="eyebrow">Location</p><h1>${p.name} location</h1></div></section><section class="section"><div class="container grid grid--2"><div data-property-map="${id}"><iframe title="Google map for ${p.name}" width="600" height="450" loading="lazy" referrerpolicy="no-referrer-when-downgrade" style="width:100%;border:0"></iframe></div><div><h2>Address</h2><p data-property-address="${p.address}">${p.address}</p><p data-property-times="${id}"></p><p><strong>Nearby places:</strong> ${p.nearbyPlaces}</p><a class="button button--outline" data-open-map="${id}" href="${p.MAP_EMBED_URL}" target="_blank" rel="noopener">Open in Google Maps</a></div></div></section>`;
  }
  if (page === "policies") {
    html = `<section class="page-hero"><div class="container"><div data-breadcrumb-property="${id}"></div><p class="eyebrow">Policies</p><h1>Policies for ${p.name}</h1></div></section><section class="section"><div class="container grid grid--2"><article class="card card__body"><h2>Check-in and check-out</h2><p data-property-times="${id}"></p></article><article class="card card__body"><h2>Cancellation</h2><p>${p.policies.cancellation}</p></article><article class="card card__body"><h2>ID requirements</h2><p>${p.policies.idRequirements}</p></article><article class="card card__body"><h2>House rules</h2><p>${p.policies.houseRules}</p></article><article class="card card__body"><h2>Privacy</h2><p>We use your details only to reply to your enquiry. ${p.policies.privacy}</p></article></div></section>`;
  }
  main.innerHTML = html;
  const lightbox = main.querySelector("#lightbox");
  if (lightbox) {
    main.querySelectorAll("[data-lightbox]").forEach((button) => button.addEventListener("click", () => { lightbox.querySelector("img").src = button.dataset.lightbox; lightbox.showModal(); }));
    main.querySelector("[data-lightbox-close]").addEventListener("click", () => lightbox.close());
  }
}());
