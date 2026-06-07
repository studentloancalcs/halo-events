/* =====================================================================
   Halo Events — product catalog
   Pulled from the live inventory on halo-events.com (images hosted on
   files.sysers.com). Prices are nightly rental rates in USD.
   ===================================================================== */

const IMG = (p) => `https://files.sysers.com/cp/upload/halo/items/med/${p}`;
const CAT_IMG = (p) => `https://files.sysers.com/cp/upload/halo/categories/med/${p}`;

const CATEGORIES = [
  { id: "lounge",   name: "Lounge Furniture", tag: "Seating" },
  { id: "led",      name: "LED Furniture",    tag: "Glow" },
  { id: "photo",    name: "Photo Booths & Marquees", tag: "Fun" },
  { id: "cabanas",  name: "Cabanas",          tag: "VIP" },
  { id: "lighting", name: "Lighting",         tag: "Ambiance" },
  { id: "audio",    name: "Audio & PA",       tag: "Sound" },
  { id: "drape",    name: "Pipe & Drape",     tag: "Backdrops" },
];

const PRODUCTS = [
  /* ---------- Lounge Furniture ---------- */
  { id: "lng-1", cat: "lounge", name: "Lounge Sofa — White", price: 140, img: IMG("1601448513616.png") },
  { id: "lng-2", cat: "lounge", name: "XL Bench Ottoman — White", price: 140, img: IMG("1604542246358.png") },
  { id: "lng-3", cat: "lounge", name: "Modular Lounge Sofa", price: 95, img: IMG("1559426880971.png") },
  { id: "lng-4", cat: "lounge", name: "Large Square Ottoman", price: 40, img: IMG("1657496528279.png") },
  { id: "lng-5", cat: "lounge", name: "White Bench Ottoman — 4ft", price: 60, img: IMG("Bench_ottoman_transparent.png") },
  { id: "lng-6", cat: "lounge", name: "Curved Bench Ottoman — White", price: 150, img: IMG("Photoroom-20250311_153605.png") },
  { id: "lng-7", cat: "lounge", name: "Small Square Ottoman", price: 30, img: IMG("Cube_ottoman_transparent.png") },
  { id: "lng-8", cat: "lounge", name: "Round Ottoman 4'x16\"", price: 120, img: IMG("Photoroom-20240402_233204.png") },

  /* ---------- LED Furniture ---------- */
  { id: "led-1", cat: "led", name: "7-pc Curved LED Furniture Set", price: 360, img: IMG("20220425_220720.jpg") },
  { id: "led-2", cat: "led", name: "5-pc Curved LED Furniture Set", price: 295, img: IMG("20220425_220312.jpg") },
  { id: "led-3", cat: "led", name: "3-pc LED Curved Bench Set", price: 225, img: IMG("20220425_215217-(1).jpg") },
  { id: "led-4", cat: "led", name: "LED Curved Bench", price: 75, img: IMG("Screenshot_20220425-230136_Gallery.jpg") },
  { id: "led-5", cat: "led", name: "LED Cubes (color options)", price: 35, img: IMG("LED_Cubes_multiple_color_options.png") },
  { id: "led-6", cat: "led", name: "LED Acrylic Cocktail Table", price: 60, img: IMG("LED-Cocktail-Table-1.jpg") },
  { id: "led-7", cat: "led", name: "Round LED Acrylic Ice Bucket", price: 60, img: IMG("Screenshot_20200928-162852_Gallery.jpg") },
  { id: "led-8", cat: "led", name: "Bar Package — 2 in 1", price: 295, img: IMG("LED-bars-promo-pic.JPEG") },
  { id: "led-9", cat: "led", name: "LED Bar with Flat Counter", price: 150, img: IMG("Screenshot_20200928-132838_Google.jpg") },
  { id: "led-10", cat: "led", name: "LED Bar w/ Sink", price: 175, img: IMG("LED-bar-white-back.png") },
  { id: "led-11", cat: "led", name: "LED Tube", price: 20, img: IMG("LED-Tube.jpg") },

  /* ---------- Photo Booths, Marquees & More ---------- */
  { id: "pho-1", cat: "photo", name: "Mirror Photo Booth — Hourly", price: 425, img: IMG("Photo-booth-Mirror.png") },
  { id: "pho-2", cat: "photo", name: "Digital Photo Booth — All Night", price: 475, img: IMG("Screenshot_20230617_234411_Google.jpg") },
  { id: "pho-3", cat: "photo", name: "360 Digital Photo Booth — Hourly", price: 375, img: IMG("Screenshot_20230617_234132_Google.jpg") },
  { id: "pho-4", cat: "photo", name: "Kiosk Photo Booth — Hourly", price: 195, img: IMG("Photoroom-20240326_211203.png") },
  { id: "pho-5", cat: "photo", name: "Audio Guest Book — Antique Phone", price: 150, img: IMG("Screenshot_20230618_025711_Amazon-Shopping.jpg") },
  { id: "pho-6", cat: "photo", name: "Audio Guest Book — Red Bat Phone", price: 150, img: IMG("Photoroom-20250126_211818.png") },
  { id: "pho-7", cat: "photo", name: "Audio Guest Book — Black Home Phone", price: 140, img: IMG("Photoroom-20250304_200941.png") },
  { id: "pho-8", cat: "photo", name: "Marquee Numbers & Letters", price: 0, quote: true, img: CAT_IMG("1-thru-9.png") },

  /* ---------- Cabanas ---------- */
  { id: "cab-1", cat: "cabanas", name: "VIP Cabana 10×20 w/ Lounge Furniture", price: 1150, img: IMG("20220519_192543.jpg") },
  { id: "cab-2", cat: "cabanas", name: "Large Black VIP Cabana 10×20 w/ Furniture", price: 1150, img: IMG("PhotoRoom-20231109_000051.png") },
  { id: "cab-3", cat: "cabanas", name: "Black Draped Cabana 20×20 — Hardware & Drape", price: 799, img: IMG("1746223715923-(1)-(1).png") },
  { id: "cab-4", cat: "cabanas", name: "10×10 VIP Cabana w/ VIP Lounge Set", price: 580, img: IMG("Lounge_Furniture_VIP_room.jpg") },
  { id: "cab-5", cat: "cabanas", name: "VIP Cabana 10×20 — Hardware & Drape", price: 440, img: IMG("20220519_192543.jpg") },
  { id: "cab-6", cat: "cabanas", name: "Black Draped Cabana 10×20 — Hardware & Drape", price: 440, img: IMG("PhotoRoom-20231109_000051.png") },
  { id: "cab-7", cat: "cabanas", name: "VIP Cabana 10×10 — Hardware & Drape", price: 300, img: IMG("Lounge_Furniture_VIP_room.jpg") },
  { id: "cab-8", cat: "cabanas", name: "Cabana 10×10 — Hardware & Drape", price: 275, img: IMG("Screenshot_20231109_000317_Gallery.jpg") },

  /* ---------- Lighting ---------- */
  { id: "lit-1", cat: "lighting", name: "Chauvet DJ GigBAR", price: 75, img: IMG("Screenshot_20200613-025735_Chrome.jpg") },
  { id: "lit-2", cat: "lighting", name: "LED DMX Moving Beam Head", price: 60, img: IMG("marq_gesturebeam400_main.png") },
  { id: "lit-3", cat: "lighting", name: "LED Moving Wash Light", price: 60, img: IMG("ACQ-MH1083W_led_moving_head_wash.png") },
  { id: "lit-4", cat: "lighting", name: "Chauvet Cubix 2.0", price: 50, img: IMG("Chauvet_Cubix_2.jpg") },
  { id: "lit-5", cat: "lighting", name: "DJ LED Bar Light", price: 50, img: IMG("LED-DJ-Bar-light.jpg") },
  { id: "lit-6", cat: "lighting", name: "LED PAR Can Lights", price: 40, img: IMG("Screenshot_20181216-172450_Chrome.jpg") },
  { id: "lit-7", cat: "lighting", name: "UV LED Panel", price: 40, img: IMG("Screenshot_20181219-060503_Google.jpg") },
  { id: "lit-8", cat: "lighting", name: "Chauvet Colordash PAR", price: 40, img: IMG("chauvet-pro-colordash-par-hex-7.jpg") },
  { id: "lit-9", cat: "lighting", name: "LED Par Uplight", price: 25, img: IMG("Uplights.jpg") },
  { id: "lit-10", cat: "lighting", name: "Laser FX Light", price: 25, img: IMG("Screenshot_20181219-061422_Google.jpg") },
  { id: "lit-11", cat: "lighting", name: "Chauvet Soft White Light", price: 25, img: IMG("Chauvet-Soft-White.jpg") },
  { id: "lit-12", cat: "lighting", name: "Lighting Pole Stand", price: 25, img: IMG("GTLS431B_1.jpg") },

  /* ---------- Audio & PA ---------- */
  { id: "aud-1", cat: "audio", name: "2× RCF HDL6A Line Array Speakers", price: 200, img: IMG("speakers_transparent_3.jpg") },
  { id: "aud-2", cat: "audio", name: "\"The Essentials\" PA System (Bluetooth)", price: 185, img: IMG("Screenshot_20181219-073045_Google.jpg") },
  { id: "aud-3", cat: "audio", name: "C212 Powered Speaker", price: 150, img: IMG("Screenshot_20181219-073045_Google.jpg") },
  { id: "aud-4", cat: "audio", name: "18\" Subwoofer", price: 120, img: IMG("18in-Subwoofer.jpg") },
  { id: "aud-5", cat: "audio", name: "C112 Powered Speaker", price: 90, img: IMG("EV-ZLX12P.jpg") },
  { id: "aud-6", cat: "audio", name: "12\" Powered Subwoofer", price: 75, img: IMG("Mini-subwoofer-12in.jpg") },
  { id: "aud-7", cat: "audio", name: "Halo Technician — Hourly", price: 25, img: IMG("20161008_205859.jpg") },

  /* ---------- Pipe & Drape ---------- */
  { id: "drp-1", cat: "drape", name: "Black Velvet Draping Set (7–16ft)", price: 110, img: IMG("Drape-black.jpg") },
  { id: "drp-2", cat: "drape", name: "Baby Pink 10ft Draping Section", price: 95, img: IMG("Screenshot_20250516_234505_Amazon-Shopping.jpg") },
  { id: "drp-3", cat: "drape", name: "Black Velvet Draping Set (7–12ft)", price: 85, img: IMG("Drape-black.jpg") },
  { id: "drp-4", cat: "drape", name: "White Draping Set (7–12ft)", price: 75, img: IMG("Pipe_and_Drape_White_transparent2.png") },
  { id: "drp-5", cat: "drape", name: "Black Draping Set (7–12ft)", price: 75, img: IMG("Drape-black.jpg") },
];

/* Additional service categories that quote per-event */
const SERVICES = [
  { name: "Tables, Chairs & Linens", img: CAT_IMG("Screenshot_20250303_222924_Flyerwiz.jpg") },
  { name: "Video Projection & Monograms", img: CAT_IMG("Flyerwiz_1699489349415.jpg") },
  { name: "Professional DJ Services", img: CAT_IMG("DJ.jpg") },
  { name: "Additional Accessories", img: CAT_IMG("Screenshot_20250323_113533_Flyerwiz.jpg") },
];

const BRAND = {
  logo: "https://files.sysers.com/cp/upload/halo/editor/1608337908403-scale-1-scale-1.png",
  phone: "(951) 847-8000",
  email: "haloeventgroup@gmail.com",
  bookUrl: "https://www.halo-events.com/order-by-date/?show_instructions=1",
  areas: "Southern California · Las Vegas · Phoenix",
};
