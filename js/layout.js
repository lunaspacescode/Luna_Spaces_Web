(function () {
  "strict";
  "use strict";
  const c = window.LUNA_CONFIG;
  if (!c) return;

  const path = window.location.pathname.replace(/\\/g, "/");
  const depth = (path.match(/\//g) || []).length;
  let prefix = "";
  if (path.includes("/pages/properties/")) prefix = "../../../";
  else if (path.includes("/pages/")) prefix = "../";

  const url = (page) => prefix + (page ? `pages/${page}.html` : "index.html");
  const propertyUrl = (id, subpage) => `${prefix}pages/properties/${id}/${subpage || "index"}.html`;
  const phoneHref = `tel:+${c.contact.rawPhone.replace(/\D/g, "")}`;
  const waHref = `https://wa.me/${c.contact.whatsappNumber}`;

  document.querySelectorAll("[data-config-image]").forEach((img) => {
    const key = img.dataset.configImage;
    const aliases = { hero1:"hero", hero2:"hero", hero3:"hero", belaExterior:"hotelExterior", belaLobby:"hotelLobby", belaKitchen1:"kitchen", belaKitchen2:"kitchen", belaKitchen3:"kitchen", belaPremium1:"premium", belaPremium2:"premium", belaPremium3:"premium", belaDeluxe1:"deluxe", belaDeluxe2:"deluxe", belaDeluxe3:"deluxe", belaSuperior1:"superior", belaSuperior2:"superior", belaSuperior3:"superior", blues1:"blues", blues2:"blues", blues3:"blues", blues4:"blues", riva1:"riva", riva2:"riva", riva3:"riva", about1:"about", about2:"about" };
    const value = c.images[aliases[key] || key];
    const source = Array.isArray(value) ? value[0] : value;
    if (typeof source === "string") img.src = prefix + source;
  });

  const header = document.querySelector("[data-site-header]");
  if (header) {
    header.innerHTML = `
      <a class="skip-link" href="#main">Skip to content</a>
      <div class="container header-inner">
        <a class="brand" href="${prefix}index.html" aria-label="${c.brand.name} home"><strong>${c.brand.name}</strong><span>${c.brand.tagline}</span></a>
        <nav class="primary-nav" id="primary-navigation" aria-label="Main navigation">
          <a href="${prefix}index.html">Home</a><a href="${url("about")}">About</a>
          <div class="nav-dropdown"><button class="nav-dropdown-toggle" type="button" aria-expanded="false" aria-controls="properties-menu">Our Properties</button>
            <div class="nav-dropdown-menu" id="properties-menu">
              ${Object.values(c.PROPERTIES).map((p) => `<a href="${propertyUrl(p.id)}">${p.name}</a>`).join("")}
            </div></div>
          <a href="${url("rooms-and-rates")}">Rooms &amp; Rates</a><a href="${url("amenities")}">Amenities</a>
          <a href="${url("gallery")}">Gallery</a><a href="${url("location")}">Location</a>
          <a href="${url("reviews")}">Reviews</a><a href="${url("faqs")}">FAQs</a><a href="${url("contact")}">Contact</a>
          <a class="button button--small" href="${url("enquiry")}">Send Enquiry</a>
        </nav>
        <div class="header-actions">
          <a class="button button--small button--call" href="${phoneHref}">Call</a>
          <button class="button button--small button--outline" type="button" data-theme-toggle aria-label="Switch color theme">Dark mode</button>
          <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-navigation" aria-label="Open menu">Menu</button>
        </div>
      </div>`;
  }

  const footer = document.querySelector("[data-site-footer]");
  if (footer) {
    footer.innerHTML = `<div class="container"><div class="footer-grid">
      <div><a class="brand" href="${prefix}index.html"><strong>${c.brand.name}</strong><span>${c.brand.tagline}</span></a><p>${c.brand.location}</p><p><a href="${phoneHref}">${c.contact.phone}</a></p><p><a href="mailto:${c.contact.email}">${c.contact.email}</a></p></div>
      <div><h3>Our Properties</h3><div class="footer-links">${Object.values(c.PROPERTIES).map((p) => `<a href="${propertyUrl(p.id)}">${p.name}</a>`).join("")}</div></div>
      <div><h3>Plan your stay</h3><div class="footer-links"><a href="${url("rooms-and-rates")}">Rooms &amp; Rates</a><a href="${url("amenities")}">Amenities</a><a href="${url("location")}">Location</a><a href="${url("faqs")}">FAQs</a><a href="${url("policies")}">Policies</a><a href="${url("contact")}">Contact</a></div></div>
      </div><div class="footer-bottom"><span>&copy; ${new Date().getFullYear()} ${c.brand.name}</span><a href="${url("policies")}">Privacy &amp; policies</a></div></div>`;
  }

  document.querySelectorAll("[data-property-map]").forEach((container) => {
    const p = c.PROPERTIES[container.dataset.propertyMap];
    if (!p) return;
    const frame = container.querySelector("iframe"); if (frame) frame.src = p.MAP_EMBED_URL;
    const address = container.querySelector("[data-property-address]"); if (address) address.textContent = p.address;
    const open = container.querySelector("[data-open-map]"); if (open) open.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.address)}`;
  });

  document.querySelectorAll("[data-property-subnav]").forEach((nav) => {
    const id = nav.dataset.propertySubnav;
    const p = c.PROPERTIES[id]; if (!p) return;
    const base = `${prefix}pages/properties/${id}/`;
    nav.innerHTML = `<nav class="property-subnav-inner" aria-label="${p.name} pages"><a href="${base}index.html">Overview</a>${id === "hotel-bela-goa" ? `<a href="${base}rooms.html">Rooms</a>` : ""}<a href="${base}amenities.html">Amenities</a><a href="${base}gallery.html">Gallery</a><a href="${base}location.html">Location</a><a href="${base}policies.html">Policies</a></nav>`;
  });

  document.querySelectorAll("[data-breadcrumb-property]").forEach((el) => {
    const p = c.PROPERTIES[el.dataset.breadcrumbProperty];
    if (p) el.innerHTML = `<nav aria-label="Breadcrumb"><ol class="breadcrumbs"><li><a href="${prefix}index.html">Home</a></li><li><a href="${prefix}pages/properties.html">Our Properties</a></li><li aria-current="page">${p.name}</li></ol></nav>`;
  });

  document.querySelectorAll("[data-property-times]").forEach((el) => {
    const p = c.PROPERTIES[el.dataset.propertyTimes]; if (p) el.textContent = `Check-in: ${p.checkIn} · Check-out: ${p.checkOut}`;
  });

  document.querySelectorAll("[data-quick-question]").forEach((link) => {
    link.href = `${waHref}?text=${encodeURIComponent(link.dataset.quickQuestion)}`;
  });

  document.querySelectorAll("[data-thank-whatsapp]").forEach((link) => {
    const params = new URLSearchParams(window.location.search);
    const text = `Hello Luna Spaces, I would like to enquire about ${params.get("property") || "your property"}${params.get("room") ? ` - ${params.get("room")}` : ""}.`;
    link.href = `${waHref}?text=${encodeURIComponent(text)}`;
  });

  const floating = document.querySelector("[data-floating-actions]");
  if (floating) floating.innerHTML = `<a class="phone-float" href="${phoneHref}" aria-label="Call Luna Spaces">Call</a><a class="whatsapp" href="${waHref}" target="_blank" rel="noopener" aria-label="Message Luna Spaces on WhatsApp">WhatsApp</a>`;

  const ogImage = document.querySelector('meta[property="og:image"]');
  if (ogImage) ogImage.content = c.SITE_URL + "/" + c.images.og;
  const ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) ogUrl.content = c.SITE_URL + path.slice(path.indexOf("/Amit") >= 0 ? path.indexOf("/Amit") : 0).replace(/\/Amit\/Luna_Website/, "").replace(/\/$/, "") || c.SITE_URL;

  const schemaHost = document.querySelector("[data-schema-property]");
  if (schemaHost) {
    const selected = schemaHost.dataset.schemaProperty;
    const items = selected && c.PROPERTIES[selected] ? [c.PROPERTIES[selected]] : Object.values(c.PROPERTIES);
    const schema = document.createElement("script"); schema.type = "application/ld+json";
    schema.textContent = JSON.stringify({"@context":"https://schema.org","@graph":items.map((p) => ({
      "@type": p.id === "hotel-bela-goa" ? "Hotel" : "LodgingBusiness", name:p.name,
      url:c.SITE_URL + "/pages/properties/" + p.id + "/",
      image:c.SITE_URL + "/" + (p.photos[0] || c.images.og),
      telephone:c.contact.rawPhone, email:c.contact.email,
      address:{"@type":"PostalAddress",streetAddress:p.streetAddress,addressLocality:p.id==="hotel-bela-goa"?"Panjim":p.id==="luna-spaces-blues"?"Mumbai":"Thane",addressRegion:p.state,postalCode:p.postalCode,addressCountry:"IN"},
      checkinTime:p.checkInSchema,checkoutTime:p.checkOutSchema
    }))}); document.head.appendChild(schema);
  }
}());
