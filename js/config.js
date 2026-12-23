/* Central source of truth for all Luna Spaces business data. */
(function () {
  "use strict";

  const mapEmbedUrl = (address) => `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
  const hotelAddress = "Luna Spaces Hotel Bela Goa, Dayanand Bandodkar Marg, Next to Subway, Near Miramar Beach, Panjim, Goa 403001";
  const bluesAddress = "Flat No. 202, 2nd Floor, Shiv Om Building No 1, Nahar Amrut Shakti Road, Chandivali, Powai, Mumbai 400076";
  const rivaAddress = "Solitaire C Wing, 2806, Next to Planet Hollywood and Bayer House, Hiranandani Estate, Patlipada, Ghodbunder Road, Thane West 400607";

  const hotelRooms = [
    { id: "kitchen", name: "1 Bedroom Kitchen", price: "Price on enquiry", summary: "Apartment-style room with a bedroom and a kitchen.", details: "[CONFIRM size, kitchen equipment, and maximum guests]" },
    { id: "premium", name: "Premium Room", price: "Price on enquiry", summary: "Spacious room with a lounge corner, armchairs, work desk and AC.", details: "[CONFIRM remaining room details and maximum guests]" },
    { id: "deluxe", name: "Deluxe Room", price: "Price on enquiry", summary: "Cosy room with fresh linen, work desk, round mirror, TV, AC and a window with curtains.", details: "[CONFIRM room size and maximum guests]" },
    { id: "superior", name: "Superior Room", price: "Price on enquiry", summary: "[ADD DESCRIPTION]", details: "[CONFIRM features, room size and maximum guests]" }
  ];

  const IMAGES = {
    hero: ["images/hero-1.svg", "images/hero-2.svg", "images/hero-3.svg"],
    about: ["images/about-1.svg", "images/about-2.svg"],
    hotelExterior: ["images/bela-exterior.svg"],
    hotelLobby: ["images/bela-lobby.svg"],
    kitchen: ["images/bela-kitchen-1.svg", "images/bela-kitchen-2.svg", "images/bela-kitchen-3.svg"],
    premium: ["images/bela-premium-1.svg", "images/bela-premium-2.svg", "images/bela-premium-3.svg"],
    deluxe: ["images/bela-deluxe-1.svg", "images/bela-deluxe-2.svg", "images/bela-deluxe-3.svg"],
    superior: ["images/bela-superior-1.svg", "images/bela-superior-2.svg", "images/bela-superior-3.svg"],
    blues: ["images/blues-room-101.jpeg", "images/blues-room-102.jpeg", "images/blues-attached-bathroom.jpeg", "images/blues-bedroom.jpeg", "images/blues-1.svg", "images/blues-2.svg", "images/blues-3.svg", "images/blues-4.svg"],
    riva: ["images/riva-1.svg", "images/riva-2.svg", "images/riva-3.svg"],
    gallery: [
      { src: "images/gallery-01.svg", property: "hotel-bela-goa", alt: "Hotel Bela Goa gallery image placeholder 1" },
      { src: "images/gallery-02.svg", property: "hotel-bela-goa", alt: "Hotel Bela Goa gallery image placeholder 2" },
      { src: "images/gallery-03.svg", property: "hotel-bela-goa", alt: "Hotel Bela Goa gallery image placeholder 3" },
      { src: "images/gallery-04.svg", property: "hotel-bela-goa", alt: "Hotel Bela Goa gallery image placeholder 4" },
      { src: "images/gallery-05.svg", property: "hotel-bela-goa", alt: "Hotel Bela Goa gallery image placeholder 5" },
      { src: "images/gallery-06.svg", property: "hotel-bela-goa", alt: "Hotel Bela Goa gallery image placeholder 6" },
      { src: "images/blues-room-101.jpeg", property: "blues", alt: "Room 101 at Luna Spaces Blues with a double bed and blue accents" },
      { src: "images/blues-room-102.jpeg", property: "blues", alt: "Room 102 at Luna Spaces Blues with a bed and wardrobe" },
      { src: "images/blues-attached-bathroom.jpeg", property: "blues", alt: "Attached bathroom at Luna Spaces Blues" },
      { src: "images/blues-bedroom.jpeg", property: "blues", alt: "Bedroom at Luna Spaces Blues with a window and television" },
      { src: "images/gallery-11.svg", property: "riva", alt: "Luna Spaces Riva gallery image placeholder 1" },
      { src: "images/gallery-12.svg", property: "riva", alt: "Luna Spaces Riva gallery image placeholder 2" },
      { src: "images/gallery-13.svg", property: "riva", alt: "Luna Spaces Riva gallery image placeholder 3" }
    ],
    og: "images/og-share.svg"
  };

  const PROPERTIES = {
    "hotel-bela-goa": {
      id: "hotel-bela-goa", name: "Luna Spaces Hotel Bela Goa", shortName: "Hotel Bela Goa",
      city: "Panjim", state: "Goa", address: hotelAddress,
      streetAddress: "Dayanand Bandodkar Marg, Next to Subway, Near Miramar Beach",
      postalCode: "403001", phone: "+91 9321481028", checkIn: "1:00 PM", checkOut: "11:00 AM",
      checkInSchema: "13:00", checkOutSchema: "11:00", MAP_EMBED_URL: mapEmbedUrl(hotelAddress),
      nearbyPlaces: "[ADD NEARBY PLACES]", distances: { airport: "[CONFIRM DISTANCE TO AIRPORT]", railway: "[CONFIRM DISTANCE TO RAILWAY STATION]", beaches: "[CONFIRM DISTANCE TO NEAREST BEACHES]" },
      type: "Hotel", rooms: hotelRooms,
      amenities: [
        { name: "Wi-Fi", icon: "wifi", confirmed: false }, { name: "Air conditioning", icon: "snow", confirmed: false },
        { name: "Television", icon: "tv", confirmed: false }, { name: "Work desk", icon: "desk", confirmed: false },
        { name: "Kitchen or kitchenette", icon: "kitchen", confirmed: false }, { name: "Housekeeping", icon: "sparkle", confirmed: false },
        { name: "Parking", icon: "car", confirmed: false }
      ],
      photos: IMAGES.hotelExterior.concat(IMAGES.hotelLobby, IMAGES.kitchen, IMAGES.premium, IMAGES.deluxe, IMAGES.superior),
      policies: { cancellation: "[ADD CANCELLATION SUMMARY]", idRequirements: "[CONFIRM ID REQUIREMENTS]", houseRules: "[ADD HOUSE RULES]", privacy: "[ADD PRIVACY POLICY DETAILS]" }
    },
    "luna-spaces-blues": {
      id: "luna-spaces-blues", name: "Luna Spaces Blues", shortName: "Luna Spaces Blues",
      city: "Powai, Mumbai", state: "Maharashtra", address: bluesAddress,
      streetAddress: "Flat No. 202, 2nd Floor, Shiv Om Building No 1, Nahar Amrut Shakti Road, Chandivali, Powai",
      postalCode: "400076", phone: "+91 9321481028", checkIn: "11:00 AM", checkOut: "10:00 AM",
      checkInSchema: "11:00", checkOutSchema: "10:00", MAP_EMBED_URL: mapEmbedUrl(bluesAddress),
      nearbyPlaces: "[ADD NEARBY PLACES]", type: "Shared 3 BHK serviced apartment",
      rooms: [{ id: "entire", name: "3 BHK serviced apartment", price: "Price on enquiry", summary: "A shared 3 BHK serviced apartment.", details: "[CONFIRM occupancy and facilities]" }],
      amenities: [{ name: "Wi-Fi", icon: "wifi", confirmed: false }, { name: "Air conditioning", icon: "snow", confirmed: false }, { name: "Television", icon: "tv", confirmed: false }, { name: "Kitchen or kitchenette", icon: "kitchen", confirmed: false }, { name: "Housekeeping", icon: "sparkle", confirmed: false }, { name: "Parking", icon: "car", confirmed: false }],
      photos: IMAGES.blues, policies: { cancellation: "[ADD CANCELLATION SUMMARY]", idRequirements: "[CONFIRM ID REQUIREMENTS]", houseRules: "[ADD HOUSE RULES]", privacy: "[ADD PRIVACY POLICY DETAILS]" }
    },
    "luna-spaces-riva": {
      id: "luna-spaces-riva", name: "Luna Spaces Riva", shortName: "Luna Spaces Riva",
      city: "Thane West", state: "Maharashtra", address: rivaAddress,
      streetAddress: "Solitaire C Wing, 2806, Next to Planet Hollywood and Bayer House, Hiranandani Estate, Patlipada, Ghodbunder Road, Thane West",
      postalCode: "400607", phone: "+91 9321481028", checkIn: "11:00 AM", checkOut: "10:00 AM",
      checkInSchema: "11:00", checkOutSchema: "10:00", MAP_EMBED_URL: mapEmbedUrl(rivaAddress),
      nearbyPlaces: "[ADD NEARBY PLACES]", type: "Studio serviced apartment",
      rooms: [{ id: "studio", name: "Studio serviced apartment", price: "Price on enquiry", summary: "A studio serviced apartment.", details: "[CONFIRM occupancy and facilities]" }],
      amenities: [{ name: "Wi-Fi", icon: "wifi", confirmed: false }, { name: "Air conditioning", icon: "snow", confirmed: false }, { name: "Television", icon: "tv", confirmed: false }, { name: "Kitchen or kitchenette", icon: "kitchen", confirmed: false }, { name: "Housekeeping", icon: "sparkle", confirmed: false }, { name: "Parking", icon: "car", confirmed: false }],
      photos: IMAGES.riva, policies: { cancellation: "[ADD CANCELLATION SUMMARY]", idRequirements: "[CONFIRM ID REQUIREMENTS]", houseRules: "[ADD HOUSE RULES]", privacy: "[ADD PRIVACY POLICY DETAILS]" }
    }
  };

  window.LUNA_CONFIG = {
    SITE_URL: "https://lunaspaces.com",
    SUPABASE_URL: "[ADD SUPABASE URL]",
    SUPABASE_ANON_KEY: "[ADD SUPABASE ANON KEY]",
    GITHUB_REPO_URL: "https://github.com/lunaspacescode/Luna_Spaces_Web",
    brand: { name: "Luna Spaces", tagline: "Considered stays in Goa & Maharashtra", location: "Goa, Mumbai & Thane, India" },
    contact: { phone: "+91 93214 81028", rawPhone: "+91 9321481028", whatsappNumber: "919321481028", email: "lunaspaces01@gmail.com", hours: "[CONFIRM CONTACT HOURS]" },
    booking: { propertyTypes: PROPERTIES, monthlyRates: "[ADD MONTHLY RATES]", cancellation: "[ADD CANCELLATION SUMMARY]", idRequirements: "[CONFIRM ID REQUIREMENTS]", houseRules: "[ADD HOUSE RULES]" },
    PROPERTIES,
    content: {
      about: "Luna Spaces offers distinct stays across Panjim, Mumbai and Thane.",
      accessibility: "[CONFIRM ACCESSIBILITY FEATURES]",
      faqs: [
        { question: "How do I make a booking enquiry?", answer: "Send an enquiry with your property, preferred room or stay, dates and guest count. We confirm availability and price directly." },
        { question: "Can I book or pay online?", answer: "There is no instant booking or online payment on this website." },
        { question: "What are the check-in and check-out times?", answer: "Hotel Bela Goa: check-in 1:00 PM, check-out 11:00 AM. Luna Spaces Blues: check-in 11:00 AM, check-out 10:00 AM. Luna Spaces Riva: check-in 11:00 AM, check-out 10:00 AM." }
      ],
      reviews: []
    },
    seo: { siteUrl: "https://lunaspaces.com", defaultDescription: "Explore Luna Spaces Hotel Bela Goa, Luna Spaces Blues and Luna Spaces Riva. Enquire directly about your stay." },
    images: IMAGES
  };
}());
