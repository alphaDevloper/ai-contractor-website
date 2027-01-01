/**
 * galleryData.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Single source of truth for all copy and metadata on the Gallery page.
 * Consumed by GalleryPage.jsx.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const galleryHero = {
  breadcrumb: "HOME > OUR WORK",
  eyebrow: "ROOFING GALLERY CALGARY",
  headline: "Calgary Roofing Projects We've Completed",
  subtitle:
    "Roof replacements, hail damage repairs, siding, and exteriors across NW, NE, SE, and SW Calgary.",
  bgImage: "/images/services_aerial_roof.jpg",
  bgImageAlt: "Completed roof replacement aerial view Calgary",
  bgImageWidth: 1200,
  bgImageHeight: 896
};

export const galleryCategories = [
  "All Projects",
  "Roof Replacement",
  "Hail Damage Repair",
  "Siding, Gutters & Windows",
  "Asphalt Shingle Roofs"
];

export const galleryProjects = [
  {
    id: "full-roof-nw-calgary",
    title: "FULL ROOF REPLACEMENT, NW CALGARY",
    category: "Roof Replacement",
    categories: ["All Projects", "Roof Replacement", "Asphalt Shingle Roofs"],
    categoryLabel: "RESIDENTIAL ROOFING",
    image: "/about_residential_home.jpg",
    imageAlt: "Class 4 shingle roof replacement NW Calgary",
    imageWidth: 1376,
    imageHeight: 768,
    caption: "Full roof replacement with Class 4 impact resistant shingles in NW Calgary, finished with synthetic underlayment and custom drip edge flashing."
  },
  {
    id: "new-architectural-shingle",
    title: "ARCHITECTURAL SHINGLE INSTALLATION",
    category: "Asphalt Shingle Roofs",
    categories: ["All Projects", "Asphalt Shingle Roofs", "Roof Replacement"],
    categoryLabel: "ASPHALT SHINGLES",
    image: "/images/after_roof.jpg",
    imageAlt: "IKO Dynasty shingle roof installation Calgary",
    imageWidth: 1200,
    imageHeight: 896,
    caption: "Asphalt shingle roof installation with IKO Dynasty shingles, Calgary. Architectural profile, completed by our in-house crew."
  },
  {
    id: "hail-damage-restoration",
    title: "HAIL DAMAGE ROOF REPAIR, NE CALGARY",
    category: "Hail Damage Repair",
    categories: ["All Projects", "Hail Damage Repair", "Roof Replacement"],
    categoryLabel: "HAIL RESTORATION",
    image: "/images/before_hail.jpg",
    imageAlt: "Hail damage roof repair with ridge cap replacement NE Calgary",
    imageWidth: 1200,
    imageHeight: 896,
    caption: "Hail damage roof repair with impact resistant shingles, NE Calgary, replacing fractured ridge caps, damaged vents, and dented flashings."
  },
  {
    id: "complete-roof-replacement",
    title: "ROOF REPLACEMENT, SW CALGARY",
    category: "Roof Replacement",
    categories: ["All Projects", "Roof Replacement", "Asphalt Shingle Roofs"],
    categoryLabel: "RESIDENTIAL ROOFING",
    image: "/images/services_aerial_roof.jpg",
    imageAlt: "Owens Corning Duration shingle roof SW Calgary",
    imageWidth: 1200,
    imageHeight: 896,
    caption: "Complete roof replacement with Owens Corning Duration shingles in SW Calgary, including ice and water shield and ridge ventilation."
  },
  {
    id: "roof-replacement-in-progress",
    title: "ROOF INSTALLATION IN PROGRESS, SE CALGARY",
    category: "Asphalt Shingle Roofs",
    categories: ["All Projects", "Asphalt Shingle Roofs", "Roof Replacement"],
    categoryLabel: "IN-HOUSE CREW",
    image: "/images/hero-bg.webp",
    imageAlt: "Asphalt shingle roof replacement crew SE Calgary",
    imageWidth: 1672,
    imageHeight: 941,
    caption: "In-progress asphalt shingle roof replacement in SE Calgary, installed by our in-house crew to Alberta building code and manufacturer nailing standards."
  },
  {
    id: "professional-roof-inspection",
    title: "ROOF INSPECTION & LEAK REPAIR, NW CALGARY",
    category: "Roof Replacement",
    categories: ["All Projects", "Roof Replacement", "Hail Damage Repair"],
    categoryLabel: "INSPECTION & REPAIR",
    image: "/images/service_crew.jpg",
    imageAlt: "Roof leak inspection and repair NW Calgary",
    imageWidth: 1200,
    imageHeight: 896,
    caption: "Roof inspection and leak detection in NW Calgary, followed by targeted roof repair to stop moisture entry without a full re-roof."
  },
  {
    id: "seamless-aluminum-gutters",
    title: "SEAMLESS GUTTERS, AIRDRIE",
    category: "Siding, Gutters & Windows",
    categories: ["All Projects", "Siding, Gutters & Windows"],
    categoryLabel: "EAVESTROUGHS",
    image: "/images/service_gutters.jpg",
    imageAlt: "Seamless aluminum gutter installation Airdrie",
    imageWidth: 1200,
    imageHeight: 896,
    caption: "Seamless gutter installation with heavy-gauge aluminum and leaf guard screening in Airdrie, routing storm runoff away from the foundation."
  },
  {
    id: "james-hardie-siding",
    title: "JAMES HARDIE® SIDING, COCHRANE",
    category: "Siding, Gutters & Windows",
    categories: ["All Projects", "Siding, Gutters & Windows"],
    categoryLabel: "FIBER CEMENT",
    image: "/images/services_siding_living.jpg",
    imageAlt: "James Hardie siding and trim installation Cochrane",
    imageWidth: 1200,
    imageHeight: 896,
    caption: "James Hardie siding and trim installation in Cochrane, built for Alberta hail, driving rain, and freeze-thaw cycles."
  },
  {
    id: "energy-star-windows",
    title: "WINDOW REPLACEMENT, OKOTOKS",
    category: "Siding, Gutters & Windows",
    categories: ["All Projects", "Siding, Gutters & Windows"],
    categoryLabel: "WINDOWS & TRIM",
    image: "/images/service_windows.jpg",
    imageAlt: "Energy efficient window replacement Okotoks",
    imageWidth: 1376,
    imageHeight: 768,
    caption: "Window replacement with insulated flashing integration in Okotoks, sealed for Alberta winter temperature swings."
  },
  {
    id: "storm-emergency-tarping",
    title: "STORM DAMAGE ROOF REPLACEMENT, CHESTERMERE",
    category: "Hail Damage Repair",
    categories: ["All Projects", "Hail Damage Repair", "Asphalt Shingle Roofs"],
    categoryLabel: "STORM MITIGATION",
    image: "/images/hero-bg.webp",
    imageAlt: "Storm damage roof replacement Chestermere",
    imageWidth: 1672,
    imageHeight: 941,
    caption: "Storm damage roof replacement in Chestermere after summer hail, with decking repairs, impact resistant shingles, and insurance documentation."
  }
];

export const galleryCta = {
  eyebrow: "GET STARTED TODAY",
  headline: "Like What You See? Get a Free Roof Estimate",
  description: "We inspect, quote, and explain your options. No obligation.",
  phoneLabel: "Direct Line · Speak Directly With Nolan",
  phoneNumber: "(403) 918-4444",
  formTitle: "GET MY FREE ESTIMATE",
  formSubtitle: "Fast response time · 100% Free on-site inspection",
  formButton: "BOOK MY FREE ESTIMATE",
  microcopy: "Free on-site inspection · No obligation · Flat-rate pricing"
};
