// ============================================================
//  WHITE-LABEL CITY CONFIG
//  ----------------------------------------------------------
//  This is the ONLY file you edit to redeploy the entire app
//  for a new city. Swap the city name, theme colours,
//  transport lines, attractions and affiliate/ad slots — the
//  whole app re-skins itself instantly.
//
//  To launch a new city:
//    1. Copy this file (e.g. cityConfig.dubai.js)
//    2. Replace the data below
//    3. Point src/App.jsx import at the new file
//    4. npm run build && deploy
// ============================================================

export const CITY_CONFIG = {
  name: "Istanbul",
  country: "Türkiye",
  tagline: "Where two continents meet",
  currency: "₺",

  // Theme — drives the entire colour system (CSS variables)
  theme: {
    ink: "#0d2b3e",        // deep Bosphorus night
    deep: "#13384f",
    accent: "#c75b39",     // terracotta / copper
    accentSoft: "#e8a07e",
    gold: "#d4a64a",       // Ottoman gold
    surface: "#fbf6ef",    // warm paper
    surfaceAlt: "#ffffff",
    teal: "#1f7a8c",       // tile teal
  },

  // 🚇 TRANSPORT — replace with live API data later (Google Transit / Moovit)
  transport: [
    { id: "m1", line: "M1", type: "Metro", icon: "🚇", color: "#e2231a", name: "Yenikapı ↔ Airport / Kirazlı", note: "Connects to Istanbul Airport zone", freq: "Every 5–10 min", hours: "06:00 – 00:00" },
    { id: "m2", line: "M2", type: "Metro", icon: "🚇", color: "#00843d", name: "Yenikapı ↔ Hacıosman", note: "Taksim, Şişhane, Levent", freq: "Every 4–8 min", hours: "06:00 – 00:00" },
    { id: "t1", line: "T1", type: "Tram", icon: "🚊", color: "#0072bc", name: "Bağcılar ↔ Kabataş", note: "Sultanahmet, Eminönü, Grand Bazaar", freq: "Every 5 min", hours: "06:00 – 00:00" },
    { id: "f1", line: "Şehir Hatları", type: "Ferry", icon: "⛴️", color: "#1f7a8c", name: "Eminönü ↔ Kadıköy / Üsküdar", note: "Cross the Bosphorus by boat", freq: "Every 15–20 min", hours: "06:30 – 23:00" },
    { id: "fu", line: "F1 Füniküler", type: "Funicular", icon: "🚡", color: "#f7941e", name: "Taksim ↔ Kabataş", note: "Links tram to Taksim Square", freq: "Every 3–5 min", hours: "06:00 – 00:00" },
    { id: "mb", line: "Metrobüs", type: "Bus", icon: "🚌", color: "#6d2077", name: "Beylikdüzü ↔ Söğütlüçeşme", note: "Dedicated lane across the city", freq: "Every 2–4 min", hours: "24 hours" },
    { id: "ma", line: "Marmaray", type: "Rail", icon: "🚆", color: "#00a4a6", name: "Halkalı ↔ Gebze", note: "Undersea tunnel — Europe to Asia", freq: "Every 5–10 min", hours: "06:00 – 00:00" },
  ],

  // 🏛️ ATTRACTIONS — Explore tab. ticketUrl → your affiliate link
  attractions: [
    { id: 1, name: "Hagia Sophia", category: "Landmark", icon: "🕌", rating: 4.9, reviews: 142000, price: "₺900", area: "Sultanahmet", description: "1,500-year-old marvel — church, mosque, and icon of the city.", ticketUrl: "https://getyourguide.com/istanbul/hagia-sophia?partner_id=YOUR_ID" },
    { id: 2, name: "Topkapı Palace", category: "Museum", icon: "👑", rating: 4.7, reviews: 89000, price: "₺1500", area: "Sultanahmet", description: "Opulent seat of Ottoman sultans for 400 years.", ticketUrl: "https://getyourguide.com/istanbul/topkapi?partner_id=YOUR_ID" },
    { id: 3, name: "The Blue Mosque", category: "Landmark", icon: "🔵", rating: 4.8, reviews: 96000, price: "Free", area: "Sultanahmet", description: "Six minarets and a cascade of blue İznik tiles.", ticketUrl: null },
    { id: 4, name: "Grand Bazaar", category: "Market", icon: "🛍️", rating: 4.6, reviews: 78000, price: "Free", area: "Beyazıt", description: "4,000 shops across one of the world's oldest covered markets.", ticketUrl: null },
    { id: 5, name: "Bosphorus Cruise", category: "Experience", icon: "⛴️", rating: 4.8, reviews: 54000, price: "₺650", area: "Eminönü", description: "Sail between two continents past palaces and fortresses.", ticketUrl: "https://getyourguide.com/istanbul/bosphorus-cruise?partner_id=YOUR_ID" },
    { id: 6, name: "Basilica Cistern", category: "Museum", icon: "💧", rating: 4.7, reviews: 68000, price: "₺290", area: "Sultanahmet", description: "Hauntingly beautiful ancient underground reservoir.", ticketUrl: "https://getyourguide.com/istanbul/basilica-cistern?partner_id=YOUR_ID" },
    { id: 7, name: "Galata Tower", category: "Landmark", icon: "🗼", rating: 4.6, reviews: 61000, price: "₺650", area: "Galata", description: "Panoramic 360° views over the old city and the Golden Horn.", ticketUrl: "https://getyourguide.com/istanbul/galata-tower?partner_id=YOUR_ID" },
    { id: 8, name: "Spice Bazaar", category: "Market", icon: "🌶️", rating: 4.5, reviews: 42000, price: "Free", area: "Eminönü", description: "Pyramids of saffron, Turkish delight and tea.", ticketUrl: null },
  ],

  // 💰 AD & AFFILIATE SLOTS — replace URLs with your real affiliate IDs
  ads: {
    banner: {
      partner: "Istanbul Tourist Pass",
      headline: "All-In-One Istanbul Pass",
      sub: "Unlimited transport + 60+ attractions · 3, 5 or 7 days",
      cta: "Get Your Pass",
      url: "https://istanbultouristpass.com?ref=YOUR_ID",
    },
    hotels: [
      { id: "h1", partner: "Booking.com", logo: "🏨", headline: "Best Hotels in Istanbul", sub: "Free cancellation · Compare 500+ stays", cta: "View Deals", badge: "Sponsored", color: "#003580", url: "https://booking.com/city/tr/istanbul.html?aid=YOUR_AFFILIATE_ID", commission: "4–8% per booking" },
      { id: "h2", partner: "GetYourGuide", logo: "🎫", headline: "Skip-the-Line Tickets", sub: "Hagia Sophia · Topkapı · Bosphorus", cta: "Book Now", badge: "Partner", color: "#ff5533", url: "https://getyourguide.com/istanbul?partner_id=YOUR_ID", commission: "8% per ticket" },
      { id: "h3", partner: "Welcome Pickups", logo: "🚕", headline: "Airport Transfers", sub: "Meet-and-greet · Fixed price · English-speaking", cta: "Book Transfer", badge: "Partner", color: "#00b2a9", url: "https://welcomepickups.com/istanbul?ref=YOUR_ID", commission: "10% per ride" },
    ],
  },
};
