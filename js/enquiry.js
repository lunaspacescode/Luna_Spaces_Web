/* Enquiry form prefill, validation, WhatsApp hand-off, and backend connection hook. */
(function () {
  "use strict";
  const form = document.querySelector("[data-enquiry-form]");
  if (!form) return;
  const config = window.LUNA_CONFIG;
  const propertySelect = form.querySelector('[name="property"]');
  const roomSelect = form.querySelector('[name="roomType"]');
  const status = form.querySelector("[data-form-status]");
  const callLink = document.querySelector("[data-enquiry-call]");
  const phoneDigits = config.contact.phone.replace(/\D/g, "");
  if (callLink && phoneDigits.length >= 7) callLink.href = `tel:+${phoneDigits}`;

  const populateRooms = (selectedRoom) => {
    const property = config.booking.propertyTypes[propertySelect.value];
    roomSelect.replaceChildren(new Option("Select a room or stay", ""));
    if (property) {
      property.rooms.forEach((room) => roomSelect.add(new Option(room.name, room.id)));
      roomSelect.disabled = false;
      if (selectedRoom && property.rooms.some((room) => room.id === selectedRoom)) roomSelect.value = selectedRoom;
    } else {
      roomSelect.disabled = true;
    }
  };
  propertySelect.addEventListener("change", () => populateRooms());

  const showError = (field, message) => {
    const input = form.elements[field];
    const error = form.querySelector(`[data-error-for="${field}"]`);
    input.setAttribute("aria-invalid", "true");
    if (error) error.textContent = message;
  };
  const clearErrors = () => {
    form.querySelectorAll("[aria-invalid='true']").forEach((input) => input.removeAttribute("aria-invalid"));
    form.querySelectorAll("[data-error-for]").forEach((error) => { error.textContent = ""; });
    status.textContent = "";
    status.className = "form-status";
  };
  const validate = () => {
    clearErrors();
    const values = Object.fromEntries(new FormData(form).entries());
    let valid = true;
    ["name", "phone", "property", "roomType", "checkIn", "checkOut", "guests"].forEach((key) => {
      if (!String(values[key] || "").trim()) {
        showError(key, "Please complete this field.");
        valid = false;
      }
    });
    const phone = String(values.phone || "").replace(/[^\d+]/g, "");
    if (values.phone && !/^\+?[1-9]\d{6,14}$/.test(phone)) {
      showError("phone", "Enter a valid phone number with country code.");
      valid = false;
    }
    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      showError("email", "Enter a valid email address.");
      valid = false;
    }
    if (values.checkIn && values.checkOut && values.checkOut <= values.checkIn) {
      showError("checkOut", "Check-out must be after check-in.");
      valid = false;
    }
    if (values.guests && (!Number.isInteger(Number(values.guests)) || Number(values.guests) < 1)) {
      showError("guests", "Enter at least one guest.");
      valid = false;
    }
    if (!valid) {
      status.textContent = "Please correct the highlighted fields.";
      status.className = "form-status form-status--error";
      form.querySelector("[aria-invalid='true']")?.focus();
      return null;
    }
    return values;
  };

  // Connect a backend or email service here; this website does not take payment or confirm bookings online.
  window.submitEnquiry = function submitEnquiry(values) {
    return Promise.resolve({ accepted: false, message: "No enquiry backend is connected yet." });
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const values = validate();
    if (!values) return;
    const property = config.booking.propertyTypes[values.property];
    const room = property.rooms.find((item) => item.id === values.roomType);
    const message = [
      "Hello Luna Spaces, I would like to enquire about availability.",
      `Name: ${values.name}`,
      `Phone: ${values.phone}`,
      `Email: ${values.email || "Not provided"}`,
      `Property: ${property.name}`,
      `Room/stay: ${room ? room.name : values.roomType}`,
      `Check-in: ${values.checkIn}`,
      `Check-out: ${values.checkOut}`,
      `Guests: ${values.guests}`,
      `Message: ${values.message || "None"}`
    ].join("\n");
    const whatsappNumber = config.contact.whatsappNumber.replace(/\D/g, "");
    if (whatsappNumber.length < 8) {
      status.textContent = "WhatsApp is not configured yet. Please use the Call Us option.";
      status.className = "form-status form-status--error";
      return;
    }

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    status.textContent = "Your enquiry is ready in WhatsApp. Send the message there; we will confirm availability and price.";
    status.className = "form-status";
    try {
      Promise.resolve(window.submitEnquiry(values)).catch((error) => {
        console.error("Enquiry integration failed.", error);
        status.textContent += " The website enquiry connection also reported an error.";
      });
    } catch (error) {
      console.error("Enquiry integration failed.", error);
      status.textContent += " The website enquiry connection also reported an error.";
    }
  });

  const params = new URLSearchParams(window.location.search);
  ["checkIn", "checkOut", "guests"].forEach((field) => {
    const value = params.get(field);
    if (value && form.elements[field]) form.elements[field].value = value;
  });
  const requestedProperty = params.get("property");
  if (requestedProperty) {
    const propertyKey = Object.keys(config.booking.propertyTypes).find((key) =>
      key === requestedProperty || config.booking.propertyTypes[key].id === requestedProperty
    );
    if (propertyKey) {
      propertySelect.value = propertyKey;
      populateRooms(params.get("room") || params.get("roomType"));
    }
  }
}());
/* Enquiry form validation, WhatsApp hand-off and optional Supabase insert. */
(function () {
  "use strict";
  const form = document.querySelector("[data-enquiry-form]");
  if (!form) return;
  const c = window.LUNA_CONFIG;
  const status = form.querySelector("[data-form-status]");
  const propertySelect = form.querySelector('[name="property"]');
  const roomSelect = form.querySelector('[name="roomType"]');

  const cdnConfigured = !String(c.SUPABASE_URL).includes("[");
  if (cdnConfigured && !window.supabase) {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
    document.head.appendChild(script);
  }

  const populateRooms = (selectedRoom) => {
    roomSelect.replaceChildren(new Option("Select a room or stay", ""));
    const p = c.PROPERTIES[propertySelect.value];
    roomSelect.disabled = !p;
    if (!p) return;
    p.rooms.forEach((room) => roomSelect.add(new Option(room.name, room.id)));
    if (selectedRoom && p.rooms.some((room) => room.id === selectedRoom)) roomSelect.value = selectedRoom;
  };
  propertySelect.addEventListener("change", () => populateRooms());

  const params = new URLSearchParams(window.location.search);
  ["checkIn", "checkOut", "guests"].forEach((key) => {
    if (params.get(key) && form.elements[key]) form.elements[key].value = params.get(key);
  });
  const propertyParam = params.get("property");
  if (propertyParam && c.PROPERTIES[propertyParam]) {
    propertySelect.value = propertyParam;
    populateRooms(params.get("room"));
  } else {
    populateRooms();
  }

  function clearErrors() {
    form.querySelectorAll("[aria-invalid='true']").forEach((el) => el.removeAttribute("aria-invalid"));
    form.querySelectorAll("[data-error-for]").forEach((el) => el.textContent = "");
  }
  function showError(name, message) {
    const field = form.elements[name];
    const error = form.querySelector(`[data-error-for="${name}"]`);
    if (field) field.setAttribute("aria-invalid", "true");
    if (error) error.textContent = message;
  }
  function validate() {
    clearErrors();
    const values = Object.fromEntries(new FormData(form).entries());
    let valid = true;
    ["name", "phone", "property", "roomType", "checkIn", "checkOut", "guests"].forEach((key) => {
      if (!String(values[key] || "").trim()) { showError(key, "Please complete this field."); valid = false; }
    });
    const phone = String(values.phone || "").replace(/[^\d+]/g, "");
    if (values.phone && !/^\+[1-9]\d{7,14}$/.test(phone)) { showError("phone", "Enter a valid phone number with country code."); valid = false; }
    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) { showError("email", "Enter a valid email address."); valid = false; }
    if (values.checkIn && values.checkOut && values.checkOut <= values.checkIn) { showError("checkOut", "Check-out must be after check-in."); valid = false; }
    if (values.guests && (!Number.isInteger(Number(values.guests)) || Number(values.guests) < 1)) { showError("guests", "Enter at least one guest."); valid = false; }
    if (form.elements.website && form.elements.website.value) return null;
    if (!valid) {
      status.textContent = "Please correct the highlighted fields.";
      status.className = "form-status form-status--error";
      form.querySelector("[aria-invalid='true']")?.focus();
      return null;
    }
    return values;
  }

  async function submitEnquiry(values) {
    if (!c.SUPABASE_URL || c.SUPABASE_URL.includes("[") || !c.SUPABASE_ANON_KEY || c.SUPABASE_ANON_KEY.includes("[") || !window.supabase) return { success: false };
    const supabase = window.supabase.createClient(c.SUPABASE_URL, c.SUPABASE_ANON_KEY);
    const p = c.PROPERTIES[values.property];
    const room = p?.rooms.find((item) => item.id === values.roomType);
    const row = {
      name: String(values.name).trim(), phone: String(values.phone).trim(), email: String(values.email || "").trim(),
      property: p ? p.name : values.property, room_type: room ? room.name : values.roomType,
      check_in: values.checkIn, check_out: values.checkOut, guests: Number(values.guests),
      message: String(values.message || "").trim().slice(0, 1000),
      source_page: window.location.pathname, status: "new"
    };
    const { error } = await supabase.from("enquiries").insert(row);
    if (error) return { success: false };
    return { success: true };
  }
  window.submitEnquiry = submitEnquiry;

  form.addEventListener("submit", async (event) => {
    event.preventEvent?.();
    event.preventDefault();
    const values = validate();
    if (!values) return;

    const repeatUntil = Number(sessionStorage.getItem("lunaEnquiryRepeatUntil") || "0");
    if (Date.now() < repeatUntil) {
      status.textContent = "Please wait 30 seconds before sending another enquiry.";
      status.className = "form-status form-status--error";
      return;
    }

    const button = form.querySelector('[type="submit"]');
    button.disabled = true;
    sessionStorage.setItem("lunaEnquiryRepeatUntil", String(Date.now() + 30000));
    const p = c.PROPERTIES[values.property];
    const room = p?.rooms.find((item) => item.id === values.roomType);
    const text = [
      "Hello Luna Spaces, I would like to enquire about availability.",
      `Name: ${String(values.name).trim()}`,
      `Phone: ${String(values.phone).trim()}`,
      `Email: ${String(values.email || "").trim() || "Not provided"}`,
      `Property: ${p ? p.name : values.property}`,
      `Room/stay: ${room ? room.name : values.roomType}`,
      `Check-in: ${values.checkIn}`,
      `Check-out: ${values.checkOut}`,
      `Guests: ${values.guests}`,
      `Message: ${String(values.message || "").trim().slice(0, 1000) || "None"}`
    ].join("\n");
    const whatsappUrl = `https://wa.me/${c.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    let success = false;
    try { success = (await submitEnquiry(values)).success === true; } catch (_) { success = false; }
    button.disabled = false;

    const params = new URLSearchParams({ property: p ? p.name : values.property, room: room ? room.name : values.roomType });
    window.location.href = `thank-you.html?${params.toString()}`;
  });
}());
