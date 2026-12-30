/**
 * servicesData.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Single source of truth for ALL copy on ServicesPage.jsx (hub) and
 * ServiceDetailPage.jsx (individual service pages).
 *
 * SEO keywords embedded throughout:
 *   PRIMARY    : roof replacement Calgary, roof repair Calgary,
 *                roofing contractor Calgary, residential roofing Calgary,
 *                licensed roofing contractor Calgary
 *   HAIL/STORM : hail damage roof repair Calgary, storm damage roof repair
 *                Calgary, Class 4 impact resistant shingles Calgary
 *   PRODUCTS   : IKO Dynasty shingles Calgary, Owens Corning Duration shingles,
 *                James Hardie siding Calgary, flat roof Calgary,
 *                gutter installation Calgary
 *   LOCAL      : NW Calgary, NE Calgary, SE Calgary, SW Calgary, Airdrie,
 *                Okotoks, Chestermere, Cochrane
 *   TRUST      : GAF Master Elite, IKO ShieldPRO, 10-year workmanship warranty,
 *                licensed and insured roofer Calgary, COR certified
 *   INTENT     : free roof estimate Calgary, free roof inspection Calgary
 * ─────────────────────────────────────────────────────────────────────────────
 */

// ─────────────────────────────────────────────────────────────────────────────
// 1. HERO SECTION
// ─────────────────────────────────────────────────────────────────────────────
export const SITE_DOMAIN = "https://aerodome-roofing.vercel.app";

export const CONFIRMED_SERVICE_AREAS = [
  "Calgary",
  "NW Calgary",
  "NE Calgary",
  "SW Calgary",
  "SE Calgary",
  "Airdrie",
  "Cochrane",
  "Chestermere",
  "Okotoks",
  "Strathmore",
  "High River",
  "Crossfield",
  "Carstairs",
  "Didsbury",
  "Nanton"
];

export const servicesHero = {
  breadcrumb: "HOME > SERVICES",
  eyebrow: "CALGARY'S LICENSED ROOFING CONTRACTOR",
  headline: "ROOFING + EXTERIORS, ONE ACCOUNTABLE TEAM",
  subtitle:
    "RESIDENTIAL ROOF REPLACEMENT, HAIL DAMAGE REPAIR & EXTERIOR RESTORATION ACROSS CALGARY, ALBERTA — ALL BACKED BY A 10-YEAR WORKMANSHIP WARRANTY.",
  bgImage: "/images/service_crew.jpg"
};

// ─────────────────────────────────────────────────────────────────────────────
// 2. SERVICES QUICK-NAV HUB
// ─────────────────────────────────────────────────────────────────────────────
export const servicesHub = {
  eyebrow: "WHAT WE DO",
  headline: "EVERY EXTERIOR PROBLEM. ONE LICENSED TEAM.",
  intro:
    "Whether your roof took a hail hit in NE Calgary, your gutters pulled away in Airdrie, or your siding is overdue before winter — AeroDome's fully in-house crew handles everything from your first free inspection to the final sign-off. No subcontractors. No surprises.",
  aerialImage: "/images/services_aerial_roof.jpg",
  aerialCaption: "RECENT ROOF REPLACEMENT • AERODOME ROOFING — NW CALGARY",
  buttons: [
    { name: "ROOF REPLACEMENT", id: "roof-replacement", icon: "Home" },
    { name: "ROOF REPAIR", id: "roof-repair", icon: "Hammer" },
    { name: "METAL ROOFING", id: "metal-roofing", icon: "Layers" },
    { name: "EMERGENCY ROOFING", id: "emergency-roofing", icon: "Zap" },
    { name: "NEW ROOF INSTALLATION", id: "new-roof-installation", icon: "HardHat" },
    { name: "HAIL DAMAGE REPAIR", id: "hail-damage", icon: "Zap" },
    { name: "RESIDENTIAL ROOFING", id: "residential-roofing", icon: "Building" },
    { name: "WINDOW REPLACEMENT", id: "windows", icon: "Grid" },
    { name: "COMMERCIAL ROOFING", id: "commercial-roofing", icon: "Building2" },
    { name: "JAMES HARDIE SIDING", id: "siding", icon: "Layers" },
    { name: "GUTTERS & EAVESTROUGHS", id: "gutters", icon: "Droplets" },
    { name: "STORM DAMAGE RESTORATION", id: "storm-damage", icon: "Zap" },
    { name: "SOLAR ROOFING", id: "solar-roofing", icon: "Sun" },
    { name: "ROOF INSPECTIONS", id: "roof-inspection", icon: "Search" }
  ]
};

// ─────────────────────────────────────────────────────────────────────────────
// 3. ALTERNATING SERVICE SHOWCASES + DETAIL PAGE DATA
//    Fields used on ServicesPage (hub):  eyebrow, title, description, bullets,
//                                        image, imageAlt, ctaText, secondaryCtaText
//    Fields used on ServiceDetailPage:   all remaining fields below
// ─────────────────────────────────────────────────────────────────────────────
export const servicesShowcase = [
  // ─── RESIDENTIAL ROOFING ───────────────────────────────────────────────────
  {
    id: "residential-roofing",
    seo: {
      slug: "residential-roofing",
      serviceName: "Residential Roofing",
      serviceType: "Residential roofing",
      primaryKeyword: "residential roofing calgary",
      title: "Residential Roofing Calgary | In-House Crew | AeroDome",
      description:
        "Residential roofing in Calgary for home roof repair, replacement, and new installation. Licensed in-house crew, 10-yr warranty. Book a free inspection.",
      ogTitle: "Residential Roofing Calgary — Local In-House Roofers | AeroDome",
      ogDescription:
        "Residential roofing in Calgary for home roof repair, replacement, and new installation. Licensed in-house crew, 10-yr warranty. Book a free inspection.",
      ogImage: "/about_residential_home.jpg",
      ogImageAlt: "Completed architectural shingle roof on a residential Calgary home",
      areaServed: CONFIRMED_SERVICE_AREAS,
      lastModified: "2026-12-30"
    },
    breadcrumb: "RESIDENTIAL ROOFING",
    eyebrow: "LICENSED ROOFING CONTRACTOR CALGARY",
    title: "RESIDENTIAL ROOFING",
    heroHeadline: "RESIDENTIAL ROOFING CALGARY HOMEOWNERS TRUST",
    description:
      "AeroDome is the licensed roofing contractor Calgary homeowners trust for every home roofing service — from asphalt shingle roof replacement to emergency roof leak repair and missing shingles repair. As a residential roofing contractor our city relies on, we tackle hail damage roof repair, storm damage residential roof, and full roof replacement with Class 4 hail resistant roofing — all backed by a 10-year workmanship warranty. Contact your local roofing company for a free estimate today.",
    bullets: [
      "Free roof inspection Calgary & instant roof quote Calgary homeowners rely on",
      "Class 4 impact resistant shingles Calgary (IKO Dynasty & Owens Corning Duration)",
      "Complete roof leak repair Calgary & full residential roof replacement Calgary",
      "10-year workmanship warranty Calgary from a licensed and insured roofer Calgary"
    ],
    image: "/images/about_residential_home.jpg",
    imageAlt: "Licensed residential roofing contractor Calgary — AeroDome Roofing",
    reverse: false,
    ctaText: "LEARN MORE",
    secondaryCtaText: "FREE ROOF ESTIMATE",

    // ── Detail Page Fields ──────────────────────────────────────────────────
    whyEyebrow: "WHY CHOOSE US",
    whyHeading: "CALGARY'S 5 STAR RATED ROOFING COMPANY",
    whyItems: [
      { icon: "Award", text: "5 star rated roofing company Calgary & BBB accredited roofing company Calgary — Owens Corning Platinum contractor Calgary & IKO Craftsman installer Calgary credentials with award winning roofing Calgary reputation." },
      { icon: "ShieldCheck", text: "10-year workmanship warranty Calgary & full manufacturer roofing warranty Calgary — installed exclusively by our licensed and insured roofer Calgary team with zero third-party subcontractors." },
      { icon: "Clock", text: "Hail resistant roofing Calgary & storm damage residential roof Calgary specialists — providing insurance ready roof inspection Calgary reports as the roofing company that helps with insurance claims Calgary." }
    ],
    scopeEyebrow: "SCOPE OF WORK",
    scopeHeading: "WHAT DOES ROOF REPLACEMENT INCLUDE CALGARY",
    includedItems: [
      "Complete tear-off & asphalt shingle roof replacement Calgary with premium architectural shingles",
      "Ice and water shield Calgary installation across eaves, roof valley repair Calgary sections & chimneys",
      "Engineered roof ventilation Calgary & drip edge installation Calgary for freeze-thaw protection",
      "Flashing seal for skylight leak repair Calgary, roof repair around chimney Calgary & magnetic nail sweep"
    ],
    processEyebrow: "OUR PROCESS",
    processHeading: "NEW ROOF INSTALLATION CALGARY IN 4 SIMPLE STEPS",
    processSubtitle:
      "From your free roof inspection Calgary to final sign-off — transparent pricing and affordable residential roofing Calgary can depend on.",
    processSteps: [
      {
        step: "01",
        title: "FREE ROOF INSPECTION CALGARY & DAMAGE AUDIT",
        desc: "We perform a thorough 21-point attic and drone scan — assessing missing shingles repair Calgary needs, roof leak repair Calgary vulnerabilities, or storm damage residential roof Calgary impact."
      },
      {
        step: "02",
        title: "BEST ROOFING MATERIAL FOR CALGARY CLIMATE",
        desc: "Choose from Class 4 impact resistant shingles Calgary, UL 2218 shingles Calgary, IKO Dynasty shingles Calgary, or Owens Corning Duration shingles Calgary with upfront roof replacement financing Calgary options."
      },
      {
        step: "03",
        title: "PRECISION HOME ROOFING SERVICES CALGARY",
        desc: "Our in-house crew executes new roof installation Calgary or emergency roof repair Calgary adhering strictly to Alberta Building Code, with daily site tarping and same day roof repair Calgary protocols when weather turns."
      },
      {
        step: "04",
        title: "WARRANTY SIGN-OFF & MITIGATION OF LOSS ROOF CALGARY",
        desc: "Nolan Thrace inspects every flashing and valley before issuing your transferable 10-year workmanship warranty Calgary and insurance documentation to support mitigation of loss roof Calgary steps your policy may require."
      }
    ],
    faqEyebrow: "FREQUENTLY ASKED QUESTIONS",
    faqHeading: "RESIDENTIAL ROOFING CALGARY FAQS",
    faqs: [
      {
        q: "WHAT IS THE AVERAGE ROOF REPLACEMENT COST CALGARY?",
        a: "Roof replacement cost Calgary varies by project ([[PRICE RANGE]]) depending on architectural pitch, square footage, and chosen asphalt shingles Calgary. AeroDome provides a transparent, affordable residential roofing Calgary quote with flexible roof replacement financing Calgary so you know exact costs before work starts."
      },
      {
        q: "HOW LONG DOES ROOF REPLACEMENT TAKE CALGARY?",
        a: "How long does roof replacement take Calgary? For most standard homes across the Greater Calgary area, Airdrie, Okotoks, Chestermere, and Cochrane, residential roof replacement Calgary is completed in just 1 to 2 days, weather permitting, including full cleanup and magnetic nail sweeps."
      },
      {
        q: "DOES INSURANCE COVER ROOF REPLACEMENT CALGARY AFTER A STORM?",
        a: "Does insurance cover roof replacement Calgary? Yes, Alberta home insurance roof coverage generally covers hail damage roof repair Calgary or full replacement when storm impact is confirmed. We conduct a roof inspection after hail Calgary, capture before and after hail damage roof Calgary photos, and handle your hail damage insurance claim Calgary directly with your adjuster."
      },
      {
        q: "HOW DO I GET A ROOFING QUOTE CALGARY OR EMERGENCY ROOF REPAIR CALGARY?",
        a: "You can get a roofing quote Calgary or book same day roof repair Calgary by calling (403) 918-4444. We provide an instant roof quote Calgary homeowners can review online or schedule a free roof inspection Calgary wide from NW Calgary to SE Calgary."
      }
    ],
    relatedServices: ["storm-damage", "gutters", "siding"]
  },

  // ─── ROOF REPAIR ───────────────────────────────────────────────────────────
  {
    id: "roof-repair",
    seo: {
      slug: "roof-repair",
      serviceName: "Roof Repair",
      serviceType: "Roof repair",
      primaryKeyword: "roof repair calgary",
      title: "Roof Repair Calgary | Leaks & Shingle Fixes | AeroDome",
      description:
        "Targeted roof repair in Calgary for active leaks, missing shingles, damaged flashing, and roof valleys. Honest diagnostics and written estimates.",
      ogTitle: "Roof Repair Calgary — Leak & Flashing Diagnostics | AeroDome",
      ogDescription:
        "Targeted roof repair in Calgary for active leaks, missing shingles, damaged flashing, and roof valleys. Honest diagnostics and written estimates.",
      ogImage: "/images/before_hail.jpg",
      ogImageAlt: "Damaged asphalt roof shingles inspected for roof repair in Calgary",
      areaServed: CONFIRMED_SERVICE_AREAS,
      lastModified: "2026-12-30"
    },
    breadcrumb: "ROOF REPAIR",
    eyebrow: "EMERGENCY & SAME DAY ROOF REPAIR CALGARY",
    title: "ROOF REPAIR",
    heroHeadline: "ROOF REPAIR IN CALGARY — FIXED FAST, DONE RIGHT",
    description:
      "AeroDome is the licensed roof repair contractor Calgary homeowners call first — available 24/7 for emergency roof repair before water damage spreads. From roof leak repair and residential roof repair to same day and affordable roof repair, our local crew responds fast with upfront pricing and a 10-year workmanship warranty. Book your free inspection with a trusted local roof repair company today.",
    bullets: [
      "Free roof repair estimate Calgary with same day emergency roof tarping Calgary",
      "Fast roof leak repair Calgary & missing shingles repair Calgary before water spreads",
      "Flashing, roof valley repair Calgary & skylight leak repair Calgary — watertight finish backed by our workmanship warranty",
      "10-year workmanship warranty roof repair Calgary backed by a licensed and insured roofer Calgary"
    ],
    image: "/images/before_hail.jpg",
    imageAlt: "Emergency roof repair and leak detection in Calgary — AeroDome Roofing",
    reverse: true,
    ctaText: "LEARN MORE",
    secondaryCtaText: "GET SAME-DAY REPAIR QUOTE",

    // ── Detail Page Fields ──────────────────────────────────────────────────
    whyEyebrow: "WHY CHOOSE US",
    whyHeading: "WHY CALGARY CALLS AERODOME FOR ROOF REPAIR",
    whyItems: [
      { icon: "Clock", text: "Same day roof repair Calgary & rapid emergency roof tarping Calgary — our local roofer Calgary crews respond fast across the Greater Calgary area to dry-in active leaks and prevent costly drywall or mould damage." },
      { icon: "ShieldCheck", text: "Honest roof repair vs replacement Calgary advice — we never push an expensive replacement when a targeted asphalt shingle repair Calgary solves your problem, backed by our workmanship warranty roof repair Calgary guarantee." },
      { icon: "Award", text: "5 star rated roofer Calgary & BBB accredited roofing Calgary — trusted roofing contractor Calgary with Owens Corning shingles Calgary and IKO shingles Calgary matching skills for a seamless architectural finish." }
    ],
    scopeEyebrow: "REPAIR TYPES WE FIX",
    scopeHeading: "WHAT'S INCLUDED IN ROOF REPAIR CALGARY",
    includedItems: [
      "Roof leak repair after rain Calgary & missing shingles repair Calgary matched to your existing profile",
      "Roof flashing repair Calgary, chimney flashings & skylight leak repair Calgary using high-grade roof sealant Calgary",
      "Roof valley repair Calgary & ice dam damage repair Calgary with self-adhering ice and water shield Calgary",
      "Roof vent repair Calgary, roof deck repair Calgary, soffit and fascia repair Calgary & full magnetic nail sweep"
    ],
    processEyebrow: "OUR PROCESS",
    processHeading: "HOW ROOF REPAIR WORKS IN 4 FAST STEPS",
    processSubtitle:
      "No runaround, no high-pressure sales pitches, and no surprises — just fast, reliable residential roof repair Calgary homeowners depend on.",
    processSteps: [
      {
        step: "01",
        title: "RAPID TRIAGE & FREE ROOF INSPECTION CALGARY",
        desc: "Call our direct dispatch line for same day roof repair Calgary response. Nolan Thrace or our repair specialist arrives promptly, traces the moisture path to its source, and secures immediate emergency roof tarping Calgary if water is actively entering."
      },
      {
        step: "02",
        title: "HONEST DIAGNOSIS & SAME DAY ROOF QUOTE CALGARY",
        desc: "We show you clear photo evidence of the failure — whether damaged flashings, hail bruises, or ice damming. You receive an upfront, affordable roof repair Calgary quote with zero pressure and zero upsells."
      },
      {
        step: "03",
        title: "PRECISION ASPHALT SHINGLE REPAIR CALGARY",
        desc: "Our in-house Calgary crew replaces broken decking, installs ice and water shield Calgary, and secures color-matched IKO shingles Calgary or Owens Corning shingles Calgary with industrial-grade roof sealant Calgary."
      },
      {
        step: "04",
        title: "WATERPROOF WATER TEST & WARRANTY SIGN-OFF",
        desc: "We conduct a high-pressure water test to verify leak-free integrity, perform a magnetic lawn sweep, and hand you an insurance ready roof inspection Calgary report and signed workmanship warranty."
      }
    ],
    faqEyebrow: "FREQUENTLY ASKED QUESTIONS",
    faqHeading: "COMMON QUESTIONS ABOUT ROOF REPAIR IN CALGARY",
    faqs: [
      {
        q: "HOW MUCH DOES ROOF REPAIR COST IN CALGARY?",
        a: "How much does roof repair cost Calgary? Minor fixes like missing shingles repair Calgary or small flashing reseals start at [[PRICE RANGE]]. Complex roof valley repair Calgary, skylight leaks, or roof deck repair Calgary vary by scope ([[PRICE RANGE]]). AeroDome provides a free roof repair estimate Calgary with flat-rate quotes."
      },
      {
        q: "HOW DO I KNOW IF MY ROOF NEEDS REPAIR OR REPLACEMENT CALGARY?",
        a: "Roof repair vs replacement Calgary comes down to age and damage extent. If your roof is under 15 years old and damage is confined to a localized area, a targeted repair is your best and most cost-effective choice. If shingles are brittle across the entire slope, we provide honest advice so you can plan ahead."
      },
      {
        q: "DOES ALBERTA HOME INSURANCE COVER ROOF REPAIR IN CALGARY?",
        a: "Does insurance cover roof repair Calgary? Alberta home insurance roof repair coverage generally applies when damage results from an unpreventable storm event, such as a hail storm or severe wind. AeroDome is a roofing company that helps with insurance claims Calgary — preparing photo reports for your hail damage insurance claim Calgary."
      },
      {
        q: "HOW FAST CAN YOU COMPLETE EMERGENCY ROOF REPAIR IN CALGARY?",
        a: "For active leaks, we prioritize emergency roof repair Calgary and same day roof repair Calgary across NW Calgary, NE Calgary, SW Calgary, SE Calgary, Airdrie, Okotoks, Chestermere, and Cochrane. Most repairs are fully completed in 2 to 4 hours on the same day."
      }
    ],
    relatedServices: ["residential-roofing", "storm-damage", "gutters"]
  },

  // ─── ROOF REPLACEMENT ──────────────────────────────────────────────────────
  {
    id: "roof-replacement",
    seo: {
      slug: "roof-replacement",
      serviceName: "Roof Replacement",
      serviceType: "Roof replacement",
      primaryKeyword: "roof replacement calgary",
      title: "Roof Replacement Calgary | Full Tear-Off & Quote | AeroDome",
      description:
        "Full roof replacement in Calgary with complete tear-off, deck check, ice and water shield, and Class 4 shingle options. Request a free quote today.",
      ogTitle: "Roof Replacement Calgary — Complete Tear-Off Systems | AeroDome",
      ogDescription:
        "Full roof replacement in Calgary with complete tear-off, deck check, ice and water shield, and Class 4 shingle options. Request a free quote today.",
      ogImage: "/images/after_roof.jpg",
      ogImageAlt: "Newly completed architectural asphalt shingle roof replacement in Calgary",
      areaServed: CONFIRMED_SERVICE_AREAS,
      lastModified: "2026-12-30"
    },
    breadcrumb: "ROOF REPLACEMENT",
    eyebrow: "LICENSED ROOF REPLACEMENT CONTRACTOR CALGARY",
    title: "ROOF REPLACEMENT",
    heroHeadline: "ROOF REPLACEMENT IN CALGARY — BUILT TO OUTLAST ALBERTA WEATHER",
    description:
      "AeroDome is the licensed roof replacement contractor Calgary homeowners choose for full roof replacement and new roof installation built to outlast Alberta weather. As a trusted residential roof replacement company, we handle everything from asphalt shingle roof replacement to complete tear-offs — with Class 4 impact resistant shingles, transparent flat-rate pricing, and a 10-year workmanship warranty. Get your free estimate from a local roof replacement company today.",
    bullets: [
      "Free roof replacement estimate Calgary with 21-point drone attic scan",
      "Class 4 impact resistant shingles Calgary (IKO Dynasty & Owens Corning Duration)",
      "Full tear-off, roof decking replacement Calgary check & synthetic underlayment",
      "10-year workmanship warranty roofing Calgary plus manufacturer lifetime warranty"
    ],
    image: "/images/after_roof.jpg",
    imageAlt: "Full residential roof replacement in Calgary — AeroDome Roofing",
    reverse: false,
    ctaText: "LEARN MORE",
    secondaryCtaText: "GET MY FREE ESTIMATE",

    // ── Detail Page Fields ──────────────────────────────────────────────────
    whyEyebrow: "WHY CHOOSE US",
    whyHeading: "CALGARY'S TRUSTED ROOF REPLACEMENT COMPANY",
    whyItems: [
      {
        icon: "Award",
        text: "5 star rated roofing company Calgary & BBB accredited roofing company Calgary — certified as an Owens Corning Platinum contractor Calgary and IKO Craftsman installer Calgary with award winning roofing Calgary standards."
      },
      {
        icon: "ShieldCheck",
        text: "Two warranties, not one — every new roof installation Calgary project is backed by our 10-year workmanship warranty roofing Calgary guarantee plus full Owens Corning lifetime warranty Calgary or IKO roofing warranty Calgary coverage."
      },
      {
        icon: "Clock",
        text: "Hail resistant roof replacement Calgary & storm damage roof replacement Calgary specialists — we document hail damage insurance claim Calgary losses with forensic drone reports for insurance roof replacement Calgary claims."
      }
    ],
    scopeEyebrow: "SCOPE OF WORK",
    scopeHeading: "WHAT DOES ROOF REPLACEMENT INCLUDE CALGARY",
    includedItems: [
      "Full tear-off and roof decking replacement Calgary inspection — removing all old shingles down to bare plywood",
      "High-temp ice and water shield Calgary installed in all valleys, eaves, and penetrations for freeze-thaw defence",
      "Class 4 impact resistant shingles Calgary installation (IKO Dynasty shingles Calgary or Owens Corning Duration shingles Calgary)",
      "Engineered roof ventilation Calgary, soffit and ridge vent Calgary balancing & full magnetic lawn sweep"
    ],
    processEyebrow: "OUR PROCESS",
    processHeading: "FULL ROOF REPLACEMENT CALGARY IN 4 SIMPLE STEPS",
    processSubtitle:
      "From your free roof inspection Calgary to the final walkthrough — predictable timelines, transparent pricing, and zero surprises.",
    processSteps: [
      {
        step: "01",
        title: "FREE ROOF INSPECTION CALGARY & DAMAGE REPORT",
        desc: "We conduct a 21-point drone and attic inspection to evaluate whether you need a roof replacement vs repair Calgary. If storm impact is present, we prepare an insurance ready roof inspection Calgary file at no added cost."
      },
      {
        step: "02",
        title: "MATERIAL SELECTION & FLAT-RATE QUOTE",
        desc: "We help you choose the best roofing shingles for Calgary climate — including UL 2218 impact resistant shingles Calgary with possible Class 4 insurance savings — and provide flexible roof replacement financing Calgary options."
      },
      {
        step: "03",
        title: "LICENSED IN-HOUSE TEAR-OFF & INSTALLATION",
        desc: "Our full-time crew completes your new roof installation Calgary in 1 to 2 days, replacing rotted sheathing, sealing drip edge installation Calgary perimeters, and keeping your property protected with heavy-duty tarps."
      },
      {
        step: "04",
        title: "FINAL WALKTHROUGH & DUAL WARRANTY SIGN-OFF",
        desc: "Nolan Thrace inspects every flashing and ridge cap with you, verifies a magnetic nail sweep, and delivers your signed 10-year workmanship warranty Calgary alongside your manufacturer warranty."
      }
    ],
    faqEyebrow: "FREQUENTLY ASKED QUESTIONS",
    faqHeading: "COMMON QUESTIONS ABOUT ROOF REPLACEMENT IN CALGARY",
    faqs: [
      {
        q: "HOW MUCH DOES ROOF REPLACEMENT COST IN CALGARY?",
        a: "Roof replacement cost Calgary varies by project ([[PRICE RANGE]]) depending on architectural square footage, pitch, decking condition, and shingle tier. AeroDome provides a guaranteed flat-rate proposal with affordable roof replacement Calgary plans and 0% roof replacement financing Calgary options."
      },
      {
        q: "HOW LONG DOES A ROOF REPLACEMENT TAKE IN CALGARY?",
        a: "How long does roof replacement take Calgary? For standard single-family homes in the Greater Calgary area, Airdrie, Okotoks, Chestermere, and Cochrane, a full roof replacement Calgary is completed in 1 to 2 days, weather permitting. Daily cleanup and magnetic sweeps are standard."
      },
      {
        q: "DOES HOME INSURANCE COVER FULL ROOF REPLACEMENT IN CALGARY?",
        a: "Does insurance cover full roof replacement Calgary? Alberta home insurance full roof replacement coverage may apply if your roof suffered sudden hail damage or storm damage. AeroDome is a roofing company that handles insurance claims Calgary — meeting your adjuster on-site to document losses."
      },
      {
        q: "WHAT IS THE BEST ROOFING MATERIAL FOR CALGARY'S CLIMATE?",
        a: "Class 4 impact resistant shingles Calgary — such as IKO Dynasty shingles Calgary or Owens Corning Duration shingles Calgary — are a common choice in Calgary, which sits in Hail Alley. They are tested to UL 2218 impact standards and may help reduce your annual insurance premiums, depending on your insurer."
      }
    ],
    relatedServices: ["roof-repair", "storm-damage", "gutters"]
  },

  // ─── METAL ROOFING ─────────────────────────────────────────────────────────
  {
    id: "metal-roofing",
    seo: {
      slug: "metal-roofing",
      serviceName: "Metal Roofing",
      serviceType: "Metal roofing",
      primaryKeyword: "metal roofing calgary",
      title: "Metal Roofing Calgary | Standing Seam & Steel | AeroDome",
      description:
        "Standing seam and steel shingle metal roofing in Calgary with concealed fasteners and snow-shedding panels. Request a free roof consultation today.",
      ogTitle: "Metal Roofing Calgary — Standing Seam & Steel Panels | AeroDome",
      ogDescription:
        "Standing seam and steel shingle metal roofing in Calgary with concealed fasteners and snow-shedding panels. Request a free roof consultation today.",
      ogImage: "/images/services_aerial_roof.jpg",
      ogImageAlt: "Aerial view of residential roof installation in Calgary, Alberta",
      areaServed: CONFIRMED_SERVICE_AREAS,
      lastModified: "2026-12-30"
    },
    breadcrumb: "METAL ROOFING",
    eyebrow: "LICENSED METAL ROOFING CONTRACTOR CALGARY",
    title: "METAL ROOFING",
    heroHeadline: "METAL ROOFING CALGARY — BUILT FOR HAIL AND SNOW",
    description:
      "You have already replaced an asphalt roof once and do not want to do it again. Metal roofing costs more upfront, but metal roofs often come with long manufacturer warranties, and lifespan depends on the system and installation [[MANUFACTURER WARRANTY]]. AeroDome installs Class 4 UL 2218 impact resistant systems built for Calgary hail and snow loads, backed by a 10-year workmanship warranty. Metal roof insurance savings may also apply. Serving NW, NE, SW, SE Calgary, Airdrie, Cochrane, Okotoks, and Chestermere.",
    bullets: [
      "Class 4 UL 2218 impact resistance — built for Calgary, which sits in Hail Alley",
      "Long manufacturer warranties often available [[MANUFACTURER WARRANTY]]",
      "Snow sheds cleanly off metal panels, reducing ice dam risk",
      "Insurance premium reduction may be available with Class 4 documentation"
    ],
    image: "/images/services_aerial_roof.jpg",
    imageAlt: "Standing seam metal roofing Calgary — AeroDome Roofing metal roof installation",
    reverse: false,
    ctaText: "LEARN MORE",
    secondaryCtaText: "GET MY FREE METAL ROOF ESTIMATE",

    // ── Detail Page Fields ──────────────────────────────────────────────────
    whyEyebrow: "WHY CHOOSE US",
    whyHeading: "WHY CALGARY HOMEOWNERS CHOOSE AERODOME FOR METAL ROOFING",
    whyItems: [
      {
        icon: "ShieldCheck",
        text: "Class 4 Hail Resistance and Insurance Savings — Class 4 UL 2218 is the highest class in the UL 2218 impact test, and it matters in Calgary, which sits in Hail Alley. Class 4 and fire resistant roofing may qualify your home for an insurance premium reduction depending on your insurer and policy. We provide the rating documentation your insurer asks for, and we never promise a specific discount."
      },
      {
        icon: "Award",
        text: "Lifecycle Cost Transparency — Metal costs more upfront. A metal roof installed once can compare well with repeated asphalt replacements over the long term, depending on the system and your quotes ([[PRICE RANGE]]). We walk you through your full comparison before you decide, because the numbers make the case better than we can."
      },
      {
        icon: "Clock",
        text: "Standing Seam Installation Quality and Two Warranties — Concealed fasteners remove the exposed screws that fail first in Calgary's freeze-thaw cycles. As an Owens Corning Platinum, IKO Craftsman, BBB accredited and COR certified contractor with 14+ years in Calgary, we back every install with a 10-year workmanship warranty plus the manufacturer's material warranty, both in writing."
      }
    ],
    scopeEyebrow: "SCOPE OF WORK",
    scopeHeading: "METAL ROOFING SERVICES WE PROVIDE IN CALGARY",
    includedItems: [
      "Standing Seam and Steel Shingle Installation — Concealed fastener standing seam panels give the cleanest freeze-thaw performance, while steel shingles offer a shingle profile, Class 4 rating and faster installation. Both shed Calgary snow loads and resist hail",
      "Stone-Coated Steel and Aluminum Roofing — Stone-coated steel pairs a traditional shingle look with steel impact resistance. Aluminum is lighter and rust-proof where weight or moisture is a concern. We recommend the right metal for your home, not the most expensive one",
      "Acoustic Underlayment, Flashing and Trim — Acoustic underlayment keeps rain and hail noise comparable to asphalt, and stainless steel or aluminum flashing resists corrosion through freeze-thaw cycles. Ridge cap, trim and penetrations are sealed to manufacturer specification",
      "Metal Roof Repair, Hail Assessment and Claim Support — Inspection and repair of existing metal roofs, hail damage assessment, and documentation for your insurance claim. Metal over existing shingles is assessed case by case against structural load and local code"
    ],
    processEyebrow: "OUR PROCESS",
    processHeading: "METAL ROOF INSTALLATION CALGARY IN 4 STEPS",
    processSubtitle:
      "A considered decision gets a considered process — assessment, selection, installation and written warranties, in that order.",
    processSteps: [
      {
        step: "01",
        title: "FREE CONSULTATION & STRUCTURAL ASSESSMENT",
        desc: "We inspect your roof deck and confirm structural load capacity for metal. We then show you the 40-year lifecycle cost comparison against asphalt for your home."
      },
      {
        step: "02",
        title: "METAL TYPE, PROFILE & REMOVAL OR OVERLAY DECISION",
        desc: "You choose between standing seam, steel shingle, stone-coated steel or aluminum, plus colour and finish. We assess whether to remove the existing roof or overlay it."
      },
      {
        step: "03",
        title: "UNDERLAYMENT & PANEL INSTALLATION",
        desc: "Acoustic underlayment goes down first for noise reduction and thermal performance. Panels or shingles are then installed to manufacturer specifications."
      },
      {
        step: "04",
        title: "FLASHING, CLEANUP & WARRANTY DOCUMENTATION",
        desc: "We seal flashing, trim, ridge cap and every penetration, then clean the full site. You receive workmanship and manufacturer warranties as separate written documents."
      }
    ],
    faqEyebrow: "FREQUENTLY ASKED QUESTIONS",
    faqHeading: "METAL ROOFING CALGARY — FAQS",
    faqs: [
      {
        q: "HOW MUCH DOES METAL ROOFING COST IN CALGARY?",
        a: "A metal roof in Calgary varies with roof size, metal type and complexity ([[PRICE RANGE]]). That is more than asphalt upfront. Over the long term, a metal roof can compare well with repeated asphalt replacements, depending on the system and your quotes. Book a free consultation — we will show you the full lifecycle cost comparison for your Calgary home."
      },
      {
        q: "HOW LONG DOES METAL ROOFING LAST IN CALGARY?",
        a: "Metal roofs often come with long manufacturer warranties [[MANUFACTURER WARRANTY]]. Lifespan depends on the metal, the installation quality and maintenance. Standing seam systems with concealed fasteners avoid the exposed-screw failures that shorten some metal roofs. Book a free consultation — we will show you the full lifecycle cost comparison for your Calgary home."
      },
      {
        q: "IS METAL ROOFING WORTH IT COMPARED TO ASPHALT SHINGLES IN CALGARY?",
        a: "For many homeowners planning to stay long term, yes. Metal costs more upfront but often comes with a long manufacturer warranty, can reach a Class 4 rating, and sheds snow cleanly. If you may move within 10 years, asphalt can make more sense. Book a free consultation — we will compare both honestly for your home."
      },
      {
        q: "DOES METAL ROOFING LOWER HOME INSURANCE PREMIUMS IN CALGARY?",
        a: "It may. Class 4 impact resistance and fire resistance together make metal one of the more insurance-friendly roofing systems, and some Alberta insurers offer premium reductions. Eligibility and discount size vary by insurer and policy, so confirm with yours. We supply the Class 4 documentation. Book a free consultation for the full picture."
      },
      {
        q: "IS METAL ROOFING NOISY IN RAIN AND HAIL?",
        a: "Not with proper installation. Metal installed over acoustic underlayment and a solid roof deck is comparable in noise to asphalt shingles. The loud tin-roof sound comes from bare panels over open framing, such as barns. Book a free consultation — we will explain the underlayment system we use on Calgary homes."
      },
      {
        q: "DOES METAL ROOFING ATTRACT LIGHTNING?",
        a: "No. Metal roofing does not attract lightning or raise the chance of a strike. If lightning does hit, a metal roof disperses the energy across the panels, and metal is non-combustible, which lowers fire risk compared with many materials. Book a free consultation if you want the details for your home."
      },
      {
        q: "DOES METAL ROOFING GET TOO HOT IN SUMMER?",
        a: "Metal reflects solar heat rather than absorbing it, and reflective finishes can reduce summer heat gain. Underlayment and attic ventilation do the rest. In winter, a well-insulated metal roof helps retain attic heat. Book a free consultation — we will explain the energy efficiency options for your Calgary home."
      },
      {
        q: "HOW DOES METAL ROOFING PERFORM IN CALGARY WINTERS AND EXTREME COLD?",
        a: "Very well. Smooth metal panels shed heavy snow rather than holding it, which reduces ice dam risk, and standing seam systems have no exposed fasteners to loosen in freeze-thaw cycles. Panels are rated for Calgary's snow loads. Book a free consultation — we will show you the full lifecycle cost comparison for your Calgary home."
      },
      {
        q: "CAN METAL ROOFING BE INSTALLED OVER EXISTING SHINGLES IN CALGARY?",
        a: "Sometimes. It depends on the condition of the existing layer, the roof deck, structural load capacity and local code. Damaged or multiple shingle layers should come off. We assess your roof during the free consultation and tell you plainly whether overlay or full removal is the right call."
      },
      {
        q: "WHAT IS STANDING SEAM METAL ROOFING AND IS IT BETTER FOR CALGARY?",
        a: "Standing seam uses raised, interlocking panels with concealed fasteners, so no screws are exposed to freeze-thaw cycles. That removes the main leak point of screw-down panels, which is why it suits Calgary's temperature swings. Steel shingles are a good alternative when you want a shingle profile. Book a free consultation to compare."
      },
      {
        q: "DOES METAL ROOFING INCREASE HOME RESALE VALUE IN CALGARY?",
        a: "Often, yes. Buyers recognise a metal roof as a permanent solution that removes a future replacement cost, and it tends to add more resale appeal than other roofing materials. The effect varies by market and home. Book a free consultation — we will show you the full lifecycle cost comparison for your Calgary home."
      },
      {
        q: "DOES METAL ROOFING LOOK INDUSTRIAL?",
        a: "Not unless you choose it to. Standing seam gives a clean, modern profile, while steel shingles and stone-coated steel closely match traditional shingle looks in a wide range of colours. Book a free consultation and we will show you profile and colour options for your home."
      }
    ],
    relatedServices: ["roof-replacement", "hail-damage", "roof-inspection"]
  },

  // ─── WINDOW REPLACEMENT ────────────────────────────────────────────────────
  {
    id: "windows",
    seo: {
      slug: "windows",
      serviceName: "Window Replacement",
      serviceType: "Window replacement",
      primaryKeyword: "window replacement calgary",
      title: "Window Replacement Calgary | Triple-Pane Glass | AeroDome",
      description:
        "Window replacement in Calgary with triple-pane argon Low-E glass and vinyl or fiberglass frames. Hail claim documentation available. Free estimate.",
      ogTitle: "Window Replacement Calgary — Triple-Pane Installations | AeroDome",
      ogDescription:
        "Window replacement in Calgary with triple-pane argon Low-E glass and vinyl or fiberglass frames. Hail claim documentation available. Free estimate.",
      ogImage: "/images/service_windows.jpg",
      ogImageAlt: "Energy-efficient exterior residential window replacement in Calgary",
      areaServed: CONFIRMED_SERVICE_AREAS,
      lastModified: "2026-12-30"
    },
    breadcrumb: "WINDOW REPLACEMENT",
    eyebrow: "ENERGY STAR® [[ENERGY STAR ZONE FOR CALGARY]] WINDOW INSTALLER CALGARY",
    title: "WINDOW REPLACEMENT",
    heroHeadline: "WINDOW REPLACEMENT CALGARY — BUILT FOR -40°C TO +35°C",
    description:
      "Calgary homes endure an extreme 75°C temperature spread — from -40°C winter wind chills to +35°C summer heatwaves. Aging double or single pane units can lose heat through windows ([[SOURCE-BACKED STAT]]), driving up utility bills and fostering interior condensation and seal failure. AeroDome Roofing installs precision-measured, Energy Star® [[ENERGY STAR ZONE FOR CALGARY]] certified triple pane windows engineered for Southern Alberta's severe climate swings. If a recent storm shattered or cracked your glazing, hail-damaged windows may also be claimable under your existing roof insurance claim. Serving NW, NE, SW, and SE Calgary, Airdrie, Cochrane, Okotoks, and Chestermere.",
    bullets: [
      "Energy Star® [[ENERGY STAR ZONE FOR CALGARY]] certified triple pane argon-filled glass — the Calgary winter standard",
      "Hail and storm damaged window replacement — added to your existing roof insurance claim",
      "Multi-chamber uPVC vinyl & pultruded fiberglass frames — designed to resist warping and drafts",
      "Full exterior envelope package with 10-year workmanship warranty on roofs, siding & windows"
    ],
    image: "/images/service_windows.jpg",
    imageAlt: "Energy efficient triple pane window replacement Calgary — AeroDome Roofing",
    reverse: true,
    ctaText: "LEARN MORE",
    secondaryCtaText: "GET MY FREE ESTIMATE",

    // ── Detail Page Fields ──────────────────────────────────────────────────
    whyEyebrow: "WHY CHOOSE US",
    whyHeading: "WHY CALGARY HOMEOWNERS CHOOSE AERODOME FOR WINDOWS",
    whyItems: [
      {
        icon: "ShieldCheck",
        text: "Calgary Climate Specialists (-40°C to +35°C) — Windows installed without proper expansion allowances can fail as Calgary temperatures swing. We engineer every installation with exact expansion allowances, low-expansion closed-cell insulating foam, and commercial-grade sealants rated for Calgary winters. Proper installation helps frames stay true, gas seals last, and thermal bridging stay low."
      },
      {
        icon: "Award",
        text: "Energy Star® Certified Installation — ENERGY STAR sets window requirements by climate zone, and Calgary's zone is [[ENERGY STAR ZONE FOR CALGARY]]. We supply and install certified triple pane windows with Low-E coatings and argon gas fill as standard practice — and may help you qualify for efficiency rebates where programs are available."
      },
      {
        icon: "Clock",
        text: "Combined Hail Claim & Full Exterior Warranty — If hail cracked your glass, pitted your aluminum capping, or damaged your roof and siding, you do not need four separate contractors. AeroDome documents window impacts directly alongside your roofing file for your insurance adjuster. Combining roof, James Hardie siding, seamless gutters, and windows under one 10-year workmanship warranty gives you a single point of local accountability."
      }
    ],
    scopeEyebrow: "SCOPE OF WORK",
    scopeHeading: "WINDOW REPLACEMENT SERVICES WE PROVIDE IN CALGARY",
    includedItems: [
      "Triple Pane Window Replacement & Double Pane Upgrades — Precision installation of Energy Star® [[ENERGY STAR ZONE FOR CALGARY]] triple pane argon-filled units with dual Low-E glass, warm-edge spacers, and multi-chamber vinyl or pultruded fiberglass frames to halt winter thermal loss",
      "Hail & Storm Damage Window Replacement — Comprehensive forensic documentation of shattered glass, fractured sashes, and dented exterior capping, submitted directly to support your insurer's claim with zero hassle",
      "Architectural Styles & Custom Openings — Full replacement of casement, awning, double-hung, sliding, picture, and custom architectural windows, plus concrete-cut egress basement window installations meeting Alberta Building Code",
      "Full Thermal Rough-Opening Prep & Aluminum Capping — Clean tear-out of failed frames, moisture inspection of surrounding framing, low-expansion closed-cell perimeter insulation, backer rod sealing, and custom heavy-gauge aluminum exterior trim capping"
    ],
    processEyebrow: "OUR PROCESS",
    processHeading: "WINDOW INSTALLATION CALGARY IN 4 STEPS",
    processSubtitle:
      "From laser-accurate measurement to final thermal scan — engineered to eliminate drafts in Calgary's harshest seasons.",
    processSteps: [
      {
        step: "01",
        title: "FREE IN-HOME AUDIT & LASER MEASUREMENT",
        desc: "We inspect your existing frames for air leakage, seal failure, and structural moisture. Using laser instruments, our licensed window installer measures each rough opening to the millimeter to ensure a factory-accurate fit for your chosen Energy Star [[ENERGY STAR ZONE FOR CALGARY]] glass package."
      },
      {
        step: "02",
        title: "ROUGH OPENING PREP & MOISTURE INSPECTION",
        desc: "We cleanly remove your old sashes and frames down to the rough stud opening. Our team inspects all surrounding sheathing and framing for hidden dry rot or water infiltration before applying high-performance membrane flashing."
      },
      {
        step: "03",
        title: "PRECISION SHIMMING, INSULATION & EXPANSION GAP",
        desc: "New triple pane units are shimmed plumb, square, and level with precise expansion allowances calculated for Calgary's 75°C temperature spread. We inject low-expansion climate foam and apply interior air-barrier tapes to help limit thermal bridging."
      },
      {
        step: "04",
        title: "EXTERIOR CAPPING, HARDWARE CHECK & WARRANTY",
        desc: "Our installers custom-bend exterior aluminum cladding over brickmoulds, apply commercial polyurethane sealants rated for Calgary winters, calibrate all multi-point locks, conduct a site cleanup, and hand you our 10-year workmanship warranty."
      }
    ],
    faqEyebrow: "FREQUENTLY ASKED QUESTIONS",
    faqHeading: "CALGARY WINDOW REPLACEMENT — FAQS",
    faqs: [
      {
        q: "HOW MUCH DOES WINDOW REPLACEMENT COST IN CALGARY?",
        a: "Window replacement in Calgary varies per window installed ([[PRICE RANGE]]), depending on frame dimensions, architectural style (casement, awning, picture), and glass package. Standard double pane vinyl units sit at the lower end, while high-performance Energy Star [[ENERGY STAR ZONE FOR CALGARY]] triple pane fiberglass units or egress basement cut-outs sit higher. Full-home window packages are quoted per project ([[PRICE RANGE]]). AeroDome provides detailed, flat-rate written estimates at zero cost."
      },
      {
        q: "ARE TRIPLE PANE WINDOWS WORTH IT IN CALGARY?",
        a: "Yes. In Calgary's sub-zero winters, triple pane windows are an essential performance standard rather than a luxury upgrade. The third pane creates two sealed insulating chambers filled with dense argon gas and coated with microscopic Low-E layers. This configuration can improve energy efficiency over dual pane units, reduces cold interior glass convection currents, helps limit winter condensation, and can reduce outside noise."
      },
      {
        q: "WHAT IS THE DIFFERENCE BETWEEN DOUBLE PANE AND TRIPLE PANE WINDOWS FOR CALGARY WINTERS?",
        a: "Double pane units have one insulating air pocket and struggle to maintain interior surface temperatures when Calgary dips below -20°C, frequently creating interior glass frost and drafts. Triple pane windows feature dual argon gas chambers and two Low-E glass coatings, raising the interior glass temperature significantly closer to room temperature. This can reduce heating system load during long Alberta cold snaps and may lower utility costs."
      },
      {
        q: "DOES ALBERTA HOME INSURANCE COVER HAIL DAMAGED WINDOWS?",
        a: "In most cases, yes. Hail impact that cracks or shatters glass panes, punctures vinyl sash frames, or dents exterior aluminum cladding may be covered under your Alberta homeowner policy. Coverage depends on your specific policy terms, deductible, and adjuster's assessment. AeroDome provides complete photographic documentation and forensic measurements to help substantiate your claim."
      },
      {
        q: "CAN I CLAIM WINDOW DAMAGE ON THE SAME INSURANCE CLAIM AS MY ROOF IN CALGARY?",
        a: "Yes. When a severe hail storm passes over Calgary, damage to roofs, siding, gutters, and windows originates from the single weather event. Homeowners can include compromised windows on their existing roofing insurance claim without paying a second deductible. AeroDome acts as your single exterior contractor, presenting the adjuster with an itemized, unified scope of work covering all exterior trades."
      },
      {
        q: "WHAT IS ENERGY STAR® [[ENERGY STAR ZONE FOR CALGARY]] AND DO I NEED IT IN CALGARY?",
        a: "Natural Resources Canada's ENERGY STAR program sets window requirements by climate zone. Calgary's zone is [[ENERGY STAR ZONE FOR CALGARY]] — confirm the label and minimum ratings on the NRCan ENERGY STAR windows zone map. Windows rated for a milder zone may lose more heat in winter. AeroDome specifies certified windows that meet the requirements for your zone."
      },
      {
        q: "ARE THERE REBATES FOR ENERGY EFFICIENT WINDOW REPLACEMENT IN CALGARY OR ALBERTA?",
        a: "Rebate initiatives and federal or municipal energy-efficiency financing programs (such as CEIP — the Clean Energy Improvement Program in participating Alberta municipalities) periodically offer rebates or low-interest financing for certified Energy Star [[ENERGY STAR ZONE FOR CALGARY]] window upgrades. Programs change and may not be available now [[VERIFY BEFORE PUBLISH]]; availability and eligibility criteria fluctuate with policy updates, so we assist homeowners with the requisite energy documentation to apply for currently active incentive programs."
      },
      {
        q: "HOW LONG DOES WINDOW REPLACEMENT TAKE IN CALGARY?",
        a: "Most single-family residential window installations in Calgary take 1 to 2 consecutive days. Our in-house crews complete each window opening sequentially from tear-out to final weatherproofing, ensuring your home is never left exposed to cold drafts or precipitation overnight. A comprehensive whole-home project involving 15 to 25 openings is typically finalized within 48 to 72 hours."
      },
      {
        q: "WHY ARE MY WINDOWS DRAFTY AND FOGGY IN CALGARY?",
        a: "Fog between glass panes indicates that the perimeter seal has degraded, allowing moisture-laden air to penetrate the gas chamber and permanently ruin thermal performance. Drafts along the frame edges usually signal broken perimeter caulking, degraded shims, or poor initial installation where thermal expansion caused the frame to warp. In either case, replacing the unit restores building envelope integrity."
      },
      {
        q: "WHAT WINDOW FRAME MATERIAL IS BEST FOR CALGARY'S EXTREME TEMPERATURES?",
        a: "High-grade multi-chamber uPVC vinyl and pultruded fiberglass are the two premier choices for Calgary's climate. Multi-chamber vinyl provides exceptional insulation at an economical price point and requires zero painting. Pultruded fiberglass offers a low thermal expansion coefficient, closer to glass than vinyl, which helps limit seal stress during rapid Chinook temperature swings."
      }
    ],
    relatedServices: ["roof-replacement", "siding", "gutters"]
  },

  // ─── STORM DAMAGE RESTORATION ──────────────────────────────────────────────
  {
    id: "storm-damage",
    seo: {
      slug: "storm-damage",
      serviceName: "Storm Damage Restoration",
      serviceType: "Storm damage roof repair",
      primaryKeyword: "storm damage roof repair calgary",
      title: "Storm Damage Roof Repair Calgary | Wind & Ice | AeroDome",
      description:
        "Storm damage roof repair in Calgary for chinook wind lift, snow load, and ice dam damage. Free inspection and written scope report. Call AeroDome.",
      ogTitle: "Storm Damage Roof Repair Calgary — Wind, Snow & Ice | AeroDome",
      ogDescription:
        "Storm damage roof repair in Calgary for chinook wind lift, snow load, and ice dam damage. Free inspection and written scope report. Call AeroDome.",
      ogImage: "/images/after_roof.jpg",
      ogImageAlt: "Restored residential roof following storm damage repair in Calgary",
      areaServed: CONFIRMED_SERVICE_AREAS,
      lastModified: "2026-12-30"
    },
    breadcrumb: "STORM DAMAGE",
    eyebrow: "FREE STORM DAMAGE ROOF INSPECTION CALGARY",
    title: "STORM DAMAGE RESTORATION",
    heroHeadline: "STORM DAMAGE ROOF REPAIR CALGARY — START WITH A FREE INSPECTION",
    description:
      "Calgary sits in Hail Alley, the area of Canada that sees the most hail (City of Calgary) — and storm damage often isn't visible from the ground. AeroDome Roofing delivers a free storm damage roof inspection Calgary homeowners need to understand the true scope of hail damage, wind damage, or chinook roof damage. We document every impact point in an insurance-ready report, coordinate with your Alberta insurance adjuster on-site, and guide you through every step of your hail damage insurance claim Calgary — from first inspection to final restoration.",
    bullets: [
      "Free hail damage inspection Calgary — full written insurance-ready report at no cost",
      "Storm damage insurance claim Calgary assistance — adjuster coordination & Xactimate billing",
      "Class 4 impact resistant shingles Calgary upgrade — may help reduce your insurance premium, depending on your insurer",
      "Full storm damage roof repair & replacement backed by a 10-year workmanship warranty"
    ],
    image: "/images/after_roof.jpg",
    imageAlt: "Hail damage roof repair Calgary storm restoration — AeroDome Roofing",
    reverse: true,
    ctaText: "LEARN MORE",
    secondaryCtaText: "BOOK FREE STORM INSPECTION",

    // ── Detail Page Fields ──────────────────────────────────────────────────
    whyEyebrow: "WHY CHOOSE US",
    whyHeading: "THE STORM DAMAGE ROOFER CALGARY TRUSTS",
    whyItems: [
      {
        icon: "ShieldCheck",
        text: "We are not storm chasers — AeroDome Roofing has served Calgary for 14+ years. We were here before this storm and we will be here long after the season ends. No deposit before work begins — written quote before any work is approved. BBB accredited roofing Calgary, licensed and insured roofer Calgary on every job."
      },
      {
        icon: "Award",
        text: "Insurance claim expertise from the first visit — we prepare insurance-ready hail damage inspection reports your Alberta insurer accepts, meet your adjuster on-site across NW, NE, SE, and SW Calgary, and document every damaged component so your storm damage insurance claim Calgary reflects the full scope of loss — not just what an adjuster spots from the ground."
      },
      {
        icon: "Clock",
        text: "Class 4 upgrade that works for your wallet — when we restore a storm-damaged roof, we recommend upgrading to Class 4 impact resistant shingles Calgary such as IKO Dynasty shingles or Owens Corning Duration shingles. They are tested to UL 2218 impact standards and may help reduce your Alberta home insurance premium, depending on your insurer — savings vary, so ask your broker."
      }
    ],
    scopeEyebrow: "SCOPE OF WORK",
    scopeHeading: "WHAT DOES STORM DAMAGE RESTORATION INCLUDE",
    includedItems: [
      "Free hail damage inspection Calgary — 21-point forensic drone and close-up assessment with full insurance-ready written report",
      "Storm damage insurance claim Calgary assistance — adjuster on-site coordination, Xactimate scope review & direct billing negotiations",
      "Full storm damage roof repair or replacement Calgary — matched shingles, Class 4 upgrade option, flashing, fascia & eavestrough restoration",
      "Emergency roof tarping Calgary & same-visit leak mitigation — protecting your home while your Alberta home insurance claim is processed"
    ],
    processEyebrow: "OUR PROCESS",
    processHeading: "STORM DAMAGE ROOF RESTORATION CALGARY IN 4 STEPS",
    processSubtitle:
      "From your free inspection to a fully restored, insurance-documented roof — every step handled by AeroDome Roofing's in-house licensed crew.",
    processSteps: [
      {
        step: "01",
        title: "FREE FORENSIC STORM DAMAGE INSPECTION",
        desc: "We perform a 21-point drone and close-up camera inspection across every slope — documenting hail bruises, broken seals, dented soft metals, and damaged flashing your insurer needs to approve your storm damage insurance claim Calgary. You receive a full written report at no cost."
      },
      {
        step: "02",
        title: "INSURANCE-READY DAMAGE REPORT & CLAIM FILING",
        desc: "We compile a photographic damage report formatted for your Alberta insurance adjuster — including storm date correlation, Xactimate scope estimates, and before and after hail damage roof Calgary documentation so your hail damage insurance claim Calgary moves without disputes or delays."
      },
      {
        step: "03",
        title: "ON-SITE ADJUSTER WALKTHROUGH & SCOPE REVIEW",
        desc: "We meet your insurance adjuster on-site to walk every elevation across your Calgary home, ensuring every damaged component — shingles, ridge caps, vents, fascia, and flashings — is included in your approved scope of loss. If initial damage is missed, we request a re-inspection with our estimator present."
      },
      {
        step: "04",
        title: "LICENSED RESTORATION WITH DUAL WARRANTY",
        desc: "Our in-house crew completes your full storm damage roof repair or replacement Calgary using Class 4 impact resistant shingles, backed by a 10-year workmanship warranty plus the manufacturer's material warranty — both starting fresh from the installation date."
      }
    ],
    faqEyebrow: "FREQUENTLY ASKED QUESTIONS",
    faqHeading: "STORM DAMAGE ROOFING CALGARY FAQS",
    faqs: [
      {
        q: "HOW DO I KNOW IF MY ROOF HAS HAIL DAMAGE IN CALGARY?",
        a: "Hail damage to shingles is rarely visible from the ground. Signs include circular bruises or missing granules on shingles, dented metal vents or fascia, and cracked flashing. The only reliable way to assess hail damaged shingles Calgary is a professional drone and close-up inspection. Book your free hail damage inspection Calgary — we provide a full written report whether or not you proceed with repairs."
      },
      {
        q: "DOES ALBERTA HOME INSURANCE COVER STORM AND HAIL DAMAGE ROOF REPAIR IN CALGARY?",
        a: "In most cases, yes. Alberta home insurance policies may cover hail damage roof repair Calgary and storm damage roof replacement Calgary when damage results from a sudden weather event. Coverage depends on your specific policy and deductible. AeroDome prepares a full insurance-ready inspection report and meets your adjuster on-site — book your free inspection and we will walk you through what your policy likely covers."
      },
      {
        q: "HOW LONG DO I HAVE TO FILE A ROOF INSURANCE CLAIM AFTER A STORM IN CALGARY?",
        a: "Many policies require prompt reporting, and deadlines vary by insurer, so check your policy. Many policies also include a clause requiring reasonable steps to prevent further damage; wording varies, so check your policy — delaying action may affect your claim. Book your free storm damage roof inspection Calgary now to protect your claim before freeze-thaw cycles cause additional hidden damage."
      },
      {
        q: "SHOULD I REPAIR OR REPLACE MY ROOF AFTER HAIL DAMAGE IN CALGARY?",
        a: "It depends on your roof's age, the percentage of surface damaged, and your insurer's assessment. AeroDome provides an honest repair vs replacement recommendation based on our inspection findings. If damage is widespread across the shingle surface, full hail damage roof replacement Calgary may be the better investment — especially when upgrading to Class 4 impact resistant shingles that may help reduce future insurance premiums, depending on your insurer."
      }
    ],
    relatedServices: ["emergency-roofing", "roof-replacement", "residential-roofing"]
  },
  {
    id: "hail-damage",
    seo: {
      slug: "hail-damage",
      serviceName: "Hail Damage Roof Repair",
      serviceType: "Hail damage roof repair",
      primaryKeyword: "hail damage roof repair calgary",
      title: "Hail Damage Roof Repair Calgary | Claim Support | AeroDome",
      description:
        "Hail damage roof repair in Calgary for hidden shingle bruising and granule loss. We help document damage for your claim. Book a free hail inspection.",
      ogTitle: "Hail Damage Roof Repair Calgary — Free Inspection | AeroDome",
      ogDescription:
        "Hail damage roof repair in Calgary for hidden shingle bruising and granule loss. We help document damage for your claim. Book a free hail inspection.",
      ogImage: "/images/before_hail.jpg",
      ogImageAlt: "Hail-bruised asphalt shingles documented for roof repair in Calgary",
      areaServed: CONFIRMED_SERVICE_AREAS,
      lastModified: "2026-12-30"
    },
    breadcrumb: "HAIL DAMAGE ROOF REPAIR",
    eyebrow: "HAIL DAMAGE ROOF REPAIR CALGARY",
    title: "HAIL DAMAGE ROOF REPAIR",
    heroHeadline: "HAIL DAMAGE ROOF REPAIR CALGARY — FREE INSPECTION & FULL INSURANCE CLAIM SUPPORT",
    description:
      "Calgary sits in Hail Alley, the area of Canada that sees the most hail (City of Calgary), and hail season runs roughly June to September. Hail damage to asphalt shingles — such as micro-bruising, fractured fiberglass mats, and protective granule loss — is frequently invisible from the ground. AeroDome Roofing delivers forensic, photo-documented roof evaluations, works alongside your insurance adjuster, and installs Class 4 impact resistant shingles that may help reduce your Alberta home insurance premiums — savings vary by insurer, so ask your broker.",
    bullets: [
      "Unconditional free hail damage roof inspection — you own the written report regardless of hire",
      "End-to-end insurance claim support with on-site adjuster coordination & direct billing",
      "UL 2218 Class 4 impact resistant shingles (IKO Dynasty & Owens Corning Duration)",
      "10-year workmanship warranty backed by 14+ years of local Calgary roofing experience"
    ],
    image: "/images/before_hail.jpg",
    imageAlt: "Hail damage roof repair Calgary — AeroDome Roofing inspection and replacement",
    reverse: false,
    ctaText: "LEARN MORE",
    secondaryCtaText: "BOOK FREE INSPECTION",

    // ── Detail Page Fields ──────────────────────────────────────────────────
    whyEyebrow: "WHY CHOOSE US",
    whyHeading: "WHY CALGARY HOMEOWNERS TRUST AERODOME AFTER A HAIL STORM",
    whyItems: [
      {
        icon: "ShieldCheck",
        text: "Permanent Calgary Contractor, Zero Storm Chasers — Out-of-town contractors can arrive after severe hail events, ask for upfront deposits, and may be hard to reach later. AeroDome has served Calgary for 14+ years as a BBB accredited, COR certified company with no upfront deposit."
      },
      {
        icon: "Award",
        text: "End-to-End Insurance Claim Representation — Insurance adjusters handle heavy caseloads and frequently miss subtle shingle bruising. We provide itemized, photo-documented damage reports that meet Alberta insurer standards, meet your adjuster on-site, and negotiate fair scope approval."
      },
      {
        icon: "Clock",
        text: "Class 4 Impact Resistant Upgrade Specialists — We install UL 2218 Class 4 shingles like IKO Dynasty and Owens Corning Duration that are tested to UL 2218 impact standards and may help reduce your Alberta property insurance premiums, depending on your insurer."
      }
    ],
    scopeEyebrow: "SCOPE OF WORK",
    scopeHeading: "COMPREHENSIVE HAIL DAMAGE ROOF RESTORATION",
    includedItems: [
      "Forensic Shingle Impact Evaluation — Systematic roof mapping identifying shingle bruising, latent granule displacement, shattered fiberglass mats, and compromised adhesive seals across all roof slopes.",
      "Flashing, Penetration & Vent Restoration — Complete inspection and replacement of dented metal valley flashing, drip edges, chimney flashings, pipe jacks, and cracked skylight housings.",
      "Decking & Moisture Barrier Inspection — Full tear-off inspection to detect hail-induced plywood fractures, followed by premium synthetic underlayment and high-temp ice and water shield installation.",
      "Gutter, Downspout & Perimeter Assessment — Detailed inspection of aluminum eavestroughs, fascia, and adjacent exterior claddings to document total hail impact size for comprehensive insurance claims."
    ],
    processEyebrow: "OUR PROCESS",
    processHeading: "HOW WE RESTORE YOUR HAIL-DAMAGED ROOF IN 4 STEPS",
    processSubtitle:
      "A clear, transparent roadmap from your initial inspection through adjuster alignment and warrantied installation.",
    processSteps: [
      {
        step: "01",
        title: "UNCONDITIONAL FREE INSPECTION",
        desc: "A certified Calgary inspector climbs your roof to map impact strikes, shingle bruising, and granule loss with high-resolution photography. You receive a complete written condition report with zero obligation to hire us."
      },
      {
        step: "02",
        title: "INSURANCE ALIGNMENT & SCOPE REVIEW",
        desc: "We build an insurance-ready scope-of-loss package and meet your adjuster on-site to review all hidden damage. We ensure the approved settlement reflects complete code-compliant restoration rather than cosmetic patching."
      },
      {
        step: "03",
        title: "CLASS 4 INSTALLATION & FLASHING UPGRADE",
        desc: "Our in-house, safety-certified crew removes damaged roofing down to the deck, repairs compromised decking, and installs UL 2218 Class 4 impact resistant shingles with reinforced valley protection."
      },
      {
        step: "04",
        title: "FINAL INSPECTION & WARRANTY CERTIFICATION",
        desc: "We perform a thorough ground-level magnetic sweep and forensic roof walkthrough, delivering your 10-year workmanship warranty and insurer completion certificate to help release any replacement cost holdback your policy may include."
      }
    ],
    faqEyebrow: "FREQUENTLY ASKED QUESTIONS",
    faqHeading: "CALGARY HAIL DAMAGE ROOFING FAQS",
    faqs: [
      {
        q: "HOW DO I KNOW IF MY ROOF HAS HAIL DAMAGE IN CALGARY?",
        a: "Hail damage is rarely visible from the driveway. Look for dented gutters, chipped exterior paint, or excess granules accumulating at downspout splash pads. On the roof, hail causes soft circular bruising, fractured fiberglass substrates, and broken seals that allow wind lift. Book a free inspection so a trained inspector can safely verify whether hail compromised your roofing system."
      },
      {
        q: "DOES ALBERTA HOME INSURANCE COVER HAIL DAMAGE ROOF REPAIR OR REPLACEMENT?",
        a: "In most cases, comprehensive Alberta property policies cover sudden accidental hail damage subject to your policy deductible and depreciation schedules. Coverage depends on the age and condition of your roof at the time of the event. AeroDome prepares forensic digital inspection reports that give your adjuster verifiable proof of damage."
      },
      {
        q: "HOW LONG DO I HAVE TO FILE A HAIL DAMAGE INSURANCE CLAIM IN ALBERTA?",
        a: "Many policies require prompt reporting, and deadlines vary by insurer, so check your policy. Delaying your claim may make it harder to link damage to the storm. Reporting promptly may help protect your eligibility; check with your insurer or broker."
      },
      {
        q: "WHAT IS SHINGLE BRUISING AND WHY DOES IT MATTER FOR MY INSURANCE CLAIM?",
        a: "Shingle bruising occurs when hail impacts compress the asphalt core without puncturing the surface immediately. This fractures the structural fiberglass mat beneath, accelerating water penetration and rapid granule detachment over winter. Adjusters frequently overlook bruising unless marked by a trained roofing contractor during an on-site joint inspection."
      },
      {
        q: "SHOULD I REPAIR OR REPLACE MY ROOF AFTER HAIL DAMAGE IN CALGARY?",
        a: "If hail damage is confined to a localized slope or minor metal vents, targeted repairs may be sufficient. However, if impact counts exceed insurer replacement thresholds — which vary by insurer — or if shingles are discontinued, full roof replacement is recommended to restore complete waterproofing integrity."
      },
      {
        q: "DO CLASS 4 IMPACT RESISTANT SHINGLES ACTUALLY LOWER MY HOME INSURANCE PREMIUM IN ALBERTA?",
        a: "It may. Hail-resistant roofing and siding can reduce home insurance premiums by up to 50% in Alberta's highest-risk hail areas, according to a September 2026 IBC/MNP study. Savings vary by insurer, so ask your broker. Many carriers now set hail deductibles of $2,500–$5,000 (as of 2026)."
      },
      {
        q: "WHAT IS THE DIFFERENCE BETWEEN A ROOFING CONTRACTOR INSPECTION AND AN INSURANCE ADJUSTER INSPECTION FOR HAIL DAMAGE?",
        a: "Insurance adjusters evaluate general policy liabilities and often inspect multiple properties daily under tight time limits. A certified roofing contractor conducts a forensic roof evaluation focused on structural shingle integrity, hidden underlayment stress, and localized flashing failures, ensuring unlisted items are not omitted from the initial scope."
      },
      {
        q: "HOW DO I SPOT AND AVOID STORM CHASER CONTRACTORS AFTER A CALGARY HAIL EVENT?",
        a: "Avoid out-of-province contractors who knock on doors immediately after storms, drive unmarked vehicles, or demand upfront insurance check endorsements. Verify an Alberta corporate registry, a City of Calgary business license, active WCB/COR safety standing, a physical local office, and a permanent workmanship warranty."
      },
      {
        q: "IS MY AREA MORE AT RISK OF HAIL THAN OTHERS IN CALGARY?",
        a: "Calgary sits in Hail Alley, the part of Canada that sees the most hail, and every Calgary community is exposed. Damage varies storm by storm, so a free storm damage roof inspection after any hail event is the reliable check — whether you live in NE Calgary, NW Calgary, or anywhere in the city."
      },
      {
        q: "WHAT IS THE MITIGATION OF LOSS CLAUSE AND WHAT DOES IT MEAN FOR MY HAIL DAMAGE CLAIM?",
        a: "Many policies include a clause requiring reasonable steps to prevent further damage. Wording varies, so check your policy. Scheduling temporary tarping or an immediate professional inspection may help show you took reasonable steps, but your insurer decides how the clause applies."
      }
    ],
    relatedServices: ["storm-damage", "roof-replacement", "residential-roofing"]
  },

  // ─── SIDING ───────────────────────────────────────────────────────────────
  {
    id: "siding",
    seo: {
      slug: "siding",
      serviceName: "Siding Installation",
      serviceType: "Siding installation",
      primaryKeyword: "siding calgary",
      title: "Siding Calgary | James Hardie & Exteriors | AeroDome",
      description:
        "Siding installation and replacement in Calgary with James Hardie fiber cement, vinyl, and steel cladding. Hail claim documentation. Free estimates.",
      ogTitle: "Siding Installation Calgary — James Hardie Cladding | AeroDome",
      ogDescription:
        "Siding installation and replacement in Calgary with James Hardie fiber cement, vinyl, and steel cladding. Hail claim documentation. Free estimates.",
      ogImage: "/images/services_siding_living.jpg",
      ogImageAlt: "Residential James Hardie fiber cement siding installation in Calgary",
      areaServed: CONFIRMED_SERVICE_AREAS,
      lastModified: "2026-12-30"
    },
    breadcrumb: "JAMES HARDIE SIDING",
    eyebrow: "JAMES HARDIE SIDING CALGARY",
    title: "SIDING",
    heroHeadline: "SIDING CALGARY — HAIL RESISTANT EXTERIORS BUILT FOR THE CLIMATE",
    description:
      "Calgary hail events damage siding alongside roofs — denting vinyl, cracking stucco, and bruising fiber cement simultaneously. As a James Hardie Preferred Installer, AeroDome replaces hail damaged siding with fiber cement cladding engineered for Alberta's freeze-thaw cycles and UV exposure, backed by a 10-year workmanship warranty and James Hardie's manufacturer warranty [[MANUFACTURER WARRANTY]]. We handle combined roof and siding insurance claims across NW, NE, SW, and SE Calgary, Airdrie, Okotoks, Chestermere, and Cochrane — one contractor, one claim process.",
    bullets: [
      "James Hardie Preferred Installer Calgary — fiber cement siding for Calgary's cold and hail exposure",
      "Combined roof and siding hail insurance claims — one contractor, one process, one sign-off",
      "Full exterior installation: lap, board-and-batten, and shake profiles with ColorPlus factory finishes",
      "10-year workmanship warranty plus James Hardie manufacturer warranty [[MANUFACTURER WARRANTY]]"
    ],
    image: "/images/services_siding_living.jpg",
    imageAlt: "James Hardie fiber cement siding installation Calgary — AeroDome Roofing hail damage replacement",
    reverse: true,
    ctaText: "LEARN MORE",
    secondaryCtaText: "GET MY FREE ESTIMATE",

    // ── Detail Page Fields ──────────────────────────────────────────────────
    whyEyebrow: "WHY CHOOSE US",
    whyHeading: "WHY CALGARY HOMEOWNERS CHOOSE AERODOME FOR SIDING",
    whyItems: [
      {
        icon: "Award",
        text: "James Hardie Preferred Installer Standards — We install James Hardie fiber cement siding to manufacturer specifications, protecting your product warranty [[MANUFACTURER WARRANTY]]. Generic installers who skip expansion gaps or use incorrect fasteners void that warranty before the first Calgary winter."
      },
      {
        icon: "ShieldCheck",
        text: "Combined Roof and Siding Hail Claims Under One Contractor — When Calgary hail hits your roof, it hits your siding too. We document and manage both scopes under a single insurance claim, so you deal with one contractor and one approval process — not two separate companies and two separate adjuster visits."
      },
      {
        icon: "Clock",
        text: "Calgary Climate Installation Techniques — Fiber cement expands and contracts with Alberta's extreme temperature swings. We maintain precise expansion gaps, install breathable moisture barriers, and flash every penetration correctly — the steps that determine whether your siding lasts 30 years or starts failing after five."
      }
    ],
    scopeEyebrow: "SCOPE OF WORK",
    scopeHeading: "SIDING INSTALLATION AND REPLACEMENT IN CALGARY",
    includedItems: [
      "James Hardie Fiber Cement Siding Installation — HardiePlank lap, board-and-batten, and shake profiles in ColorPlus factory-baked finishes, installed with correct expansion gaps and corrosion-resistant fasteners per James Hardie Preferred Installer standards.",
      "Hail Damage Siding Repair & Full Replacement — Photo-documented hail impact assessment, insurance-ready scope-of-loss report, and complete replacement of hail damaged siding panels, trims, and corner boards across all affected elevations.",
      "Old Siding Removal & Moisture Barrier Inspection — Full tear-off of existing siding, inspection of wall sheathing for rot and moisture damage, and installation of breathable housewrap with fully taped seams before new cladding goes on.",
      "Trim, Corners, Flashing & Exterior Finishing — Custom aluminum bending around every window and door opening, color-matched soffits, drip cap flashing at all horizontal transitions, and magnetic site sweep before final walkthrough."
    ],
    processEyebrow: "OUR PROCESS",
    processHeading: "SIDING INSTALLATION CALGARY IN 4 STEPS",
    processSubtitle:
      "From free consultation and material selection to final exterior inspection — transparent, climate-specific, and warranty-backed.",
    processSteps: [
      {
        step: "01",
        title: "FREE CONSULTATION & MATERIAL SELECTION",
        desc: "We walk your exterior perimeter, assess existing siding condition and any hail damage, and present James Hardie profile and ColorPlus colour options suited to your home's architectural style. If hail damage is involved, we prepare your insurance documentation in the same visit."
      },
      {
        step: "02",
        title: "REMOVAL, SHEATHING INSPECTION & MOISTURE BARRIER",
        desc: "We strip existing siding and inspect wall sheathing for rot, moisture intrusion, or structural damage before anything new goes on. We install a continuous breathable housewrap with fully taped seams — the moisture management layer that determines long-term performance in Calgary's climate."
      },
      {
        step: "03",
        title: "PRECISION FIBER CEMENT INSTALLATION",
        desc: "Our James Hardie certified crew installs each plank, panel, or shake with corrosion-resistant fasteners, maintaining mandatory expansion gaps at every joint for Calgary's temperature swings from -40°C to +35°C. Every penetration receives purpose-built flashing and sealant."
      },
      {
        step: "04",
        title: "TRIM, FINISHING & WARRANTY SIGN-OFF",
        desc: "Custom aluminum bending completes every window and door frame, corner boards are set plumb and level, and soffits and fascia are finished to match. You receive your 10-year workmanship warranty and James Hardie manufacturer warranty documentation before we leave the site."
      }
    ],
    faqEyebrow: "FREQUENTLY ASKED QUESTIONS",
    faqHeading: "CALGARY SIDING REPLACEMENT FAQS",
    faqs: [
      {
        q: "HOW MUCH DOES SIDING REPLACEMENT COST IN CALGARY?",
        a: "Siding replacement cost in Calgary varies by home size, existing siding removal complexity, and selected material. James Hardie fiber cement siding varies by project ([[PRICE RANGE]]) for a full residential exterior. If hail damage is confirmed, your Alberta home insurance policy may cover part of the cost, depending on your policy — book a free assessment to get an accurate project scope and claim estimate."
      },
      {
        q: "IS JAMES HARDIE SIDING WORTH IT IN CALGARY?",
        a: "Yes. James Hardie fiber cement is non-combustible, carries a manufacturer warranty [[MANUFACTURER WARRANTY]]; check the manufacturer's current specifications for impact ratings. Vinyl siding becomes brittle in Calgary's extreme cold and cracks under hail impact. For Calgary's climate, fiber cement is not a premium upgrade — it is the informed standard for long-term exterior performance."
      },
      {
        q: "DOES INSURANCE COVER HAIL DAMAGED SIDING IN CALGARY?",
        a: "In most cases, yes. Alberta home insurance policies may cover siding damage caused by hail as a named weather peril, subject to your deductible and depreciation schedule. Coverage depends on documented proof of sudden hail impact. AeroDome provides photo-documented hail damage assessments that meet Alberta insurer standards for siding claims."
      },
      {
        q: "CAN I CLAIM SIDING AND ROOF DAMAGE ON THE SAME INSURANCE CLAIM IN CALGARY?",
        a: "Yes — and you should. When a Calgary hail event damages your roof and siding simultaneously, both scopes can typically be included under a single property insurance claim. AeroDome manages combined roof and siding hail claims under one contractor, one adjuster visit, and one approval process, eliminating the complexity of coordinating two separate companies."
      },
      {
        q: "WHAT IS THE BEST SIDING MATERIAL FOR CALGARY'S CLIMATE?",
        a: "James Hardie fiber cement is a strong siding choice for Calgary's climate. It resists cracking in extreme cold and withstands UV exposure, and its factory finish is designed to last; check the manufacturer's current specifications for impact ratings. Vinyl siding is cheaper upfront but becomes brittle in extreme cold and can crack under hail. Steel siding performs well in hail resistance but conducts cold at fastener points."
      },
      {
        q: "HOW LONG DOES SIDING INSTALLATION TAKE IN CALGARY?",
        a: "Most Calgary residential siding replacements take 3 to 7 business days depending on home size, number of stories, and profile complexity. Combined roof and siding projects are typically sequenced so roofing completes first, followed immediately by siding. We confirm a detailed schedule at the consultation stage before any deposit is taken."
      },
      {
        q: "WHY IS VINYL SIDING A PROBLEM IN CALGARY WINTERS?",
        a: "Vinyl siding contains PVC which becomes rigid and brittle in cold temperatures that Calgary regularly sees in winter. At these temperatures, vinyl siding cracks under impact, cannot absorb normal thermal expansion and contraction, and gaps at joints. Hail strikes in cold weather cause shattering that is not repairable with matching panels. James Hardie fiber cement does not have this limitation."
      },
      {
        q: "DOES NEW SIDING INCREASE HOME VALUE IN CALGARY?",
        a: "Yes. Fiber cement siding may add resale appeal, though returns vary by home and market. Calgary home buyers recognize fiber cement as a premium, low-maintenance exterior that signals structural integrity and weather resilience. A documented James Hardie installation with active warranty is a tangible selling point in Calgary's competitive housing market."
      }
    ],
    relatedServices: ["hail-damage", "roof-replacement", "windows"]
  },

  // ─── COMMERCIAL ROOFING ───────────────────────────────────────────────────
  {
    id: "commercial-roofing",
    seo: {
      slug: "commercial-roofing",
      serviceName: "Commercial Roofing",
      serviceType: "Commercial roofing",
      primaryKeyword: "commercial roofing calgary",
      title: "Commercial Roofing Calgary | Flat Roof Systems | AeroDome",
      description:
        "Commercial roofing in Calgary for TPO, EPDM, and SBS modified bitumen flat roofs. Infrared moisture scans, COR safety certified. Request a survey.",
      ogTitle: "Commercial Roofing Calgary — TPO, EPDM & Flat Roofs | AeroDome",
      ogDescription:
        "Commercial roofing in Calgary for TPO, EPDM, and SBS modified bitumen flat roofs. Infrared moisture scans, COR safety certified. Request a survey.",
      ogImage: "/images/service_crew.jpg",
      ogImageAlt: "Commercial roofing crew inspecting flat roof installation in Calgary",
      areaServed: CONFIRMED_SERVICE_AREAS,
      lastModified: "2026-12-30"
    },
    breadcrumb: "COMMERCIAL ROOFING",
    eyebrow: "LICENSED COMMERCIAL ROOFING CONTRACTOR CALGARY",
    title: "COMMERCIAL ROOFING",
    heroHeadline: "COMMERCIAL ROOFING CALGARY — BUILT FOR HAIL, SNOW, AND UPTIME",
    description:
      "A failing flat roof interrupts operations, damages inventory, and creates liability long before it looks serious. Hail, ponding water, snow load, and seam failure drive most low slope roof problems in Calgary. AeroDome installs and maintains TPO, EPDM, and modified bitumen systems for warehouses, strata, multi-family, retail, and office buildings, with commercial hail claim support and a 10-year workmanship warranty. Serving NW, NE, SW, SE Calgary, Airdrie, Okotoks, Chestermere, and Cochrane.",
    bullets: [
      "TPO, EPDM, PVC, and SBS modified bitumen flat roof systems",
      "Infrared moisture scan — locates hidden substrate damage before replacement scope is set",
      "Tapered insulation design — corrects ponding water at the drain",
      "COR™ safety certified with documented WCB site coverage"
    ],
    image: "/images/service_crew.jpg",
    imageAlt: "Commercial roofing Calgary — AeroDome Roofing flat roof installation",
    reverse: false,
    ctaText: "LEARN MORE",
    secondaryCtaText: "REQUEST A ROOF ASSESSMENT",

    // ── Detail Page Fields ──────────────────────────────────────────────────
    whyEyebrow: "WHY CHOOSE US",
    whyHeading: "WHY CALGARY PROPERTY MANAGERS CHOOSE AERODOME FOR COMMERCIAL ROOFING",
    whyItems: [
      {
        icon: "ShieldCheck",
        text: "Safety Compliant and Documented — AeroDome is a COR certified roofing contractor with WCB coverage, and our safety plan, fall protection, and insurance documentation are available on request before work begins. Calgary property managers get the paperwork their liability review requires, not a promise to send it later."
      },
      {
        icon: "Award",
        text: "Documented Hail Claim Support and Lifecycle Specification — We provide roof surveys and photo documentation formatted for commercial insurance claims, and hail damage to a flat roof may be covered depending on your policy. We specify systems on 20-year lifecycle cost, not lowest bid, so the budget forecast holds."
      },
      {
        icon: "Clock",
        text: "Minimal Business Disruption and Maintenance Programs — We phase work around operating hours and tenant access, and we communicate schedules in advance. After installation, annual roof surveys and preventive repairs protect warranty compliance and extend roof life. As a BBB accredited commercial roofing contractor with 14+ years serving Calgary businesses, we stay on the asset after the install."
      }
    ],
    scopeEyebrow: "SCOPE OF WORK",
    scopeHeading: "COMMERCIAL ROOFING SERVICES WE PROVIDE IN CALGARY",
    includedItems: [
      "Commercial Roof Replacement and Single-Ply Systems — TPO and PVC single-ply, EPDM, and flat roof replacement with tapered insulation to correct ponding water. Specified for Calgary snow load, freeze-thaw movement, and hail exposure, with an overlay vs replacement recommendation based on survey findings",
      "Modified Bitumen and Built-Up Roofing — Multi-layer SBS modified bitumen and built-up systems add redundancy for heavy-use roofs, warehouses, and industrial buildings, with reinforced flashing at parapets, drains, and penetrations",
      "Commercial Repair, Leak Detection and Emergency Response — Membrane repair, seam and flashing correction, infrared moisture scanning, and emergency commercial roof repair to contain active leaks and protect inventory and tenants",
      "Hail Claims, Coatings, Surveys and Maintenance Programs — Commercial hail damage documentation for insurance claims, roof coating and restoration where the substrate allows, and annual roof surveys with condition reports and budget forecasts for single buildings or portfolios"
    ],
    processEyebrow: "OUR PROCESS",
    processHeading: "COMMERCIAL ROOF INSTALLATION CALGARY IN 4 STEPS",
    processSubtitle:
      "Documented findings, a defined budget, a safety plan, and closeout records — in that order.",
    processSteps: [
      {
        step: "01",
        title: "FREE ROOF ASSESSMENT & DOCUMENTED SURVEY",
        desc: "We survey the roof, scan for entrapped moisture, and document membrane, drainage, and flashing condition with photos. You receive written findings and a scope with a fixed or itemized budget."
      },
      {
        step: "02",
        title: "SCOPE, SPECIFICATION & SAFETY PLAN",
        desc: "We specify the system on lifecycle cost, then issue a site safety plan covering WCB requirements, fall protection, and access. Tenant and operations coordination is agreed before work starts."
      },
      {
        step: "03",
        title: "PHASED INSTALLATION & DETAILING",
        desc: "Work runs in phases to limit disruption to operations. Flashing, drainage, and penetrations are detailed to specification at every roof section."
      },
      {
        step: "04",
        title: "INSPECTION, WARRANTY & CLOSEOUT",
        desc: "We complete a final inspection, register the manufacturer warranty, and issue the 10-year workmanship warranty. Closeout documentation and maintenance recommendations go into your building records."
      }
    ],
    faqEyebrow: "FREQUENTLY ASKED QUESTIONS",
    faqHeading: "COMMERCIAL ROOFING CALGARY — FAQS",
    faqs: [
      {
        q: "HOW MUCH DOES COMMERCIAL ROOF REPLACEMENT COST IN CALGARY?",
        a: "Cost depends on roof area, system, insulation requirements, access, and the condition of the substrate. A documented survey sets the scope, and we provide a fixed or itemized budget before work begins. Request a roof assessment and we will deliver a condition report with a budget forecast for your building."
      },
      {
        q: "WHAT IS THE BEST COMMERCIAL FLAT ROOF SYSTEM FOR CALGARY'S CLIMATE?",
        a: "No single system fits every building. SBS modified bitumen and EPDM handle freeze-thaw movement well, while TPO adds reflectivity and strong seams. The right choice depends on roof use, traffic, drainage, and hail exposure. Request a roof assessment and we will specify on lifecycle cost."
      },
      {
        q: "TPO VS EPDM: WHICH IS BETTER IN CALGARY?",
        a: "TPO offers heat-welded seams and reflectivity, which suits buildings with high cooling loads. EPDM offers proven flexibility through Calgary's freeze-thaw cycles and simple repairs. Detailing and installation quality affect performance as much as the membrane. We compare both against your roof's use and budget during the assessment."
      },
      {
        q: "HOW LONG DOES A COMMERCIAL ROOF LAST IN CALGARY?",
        a: "Lifespan varies by system, installation quality, drainage, and maintenance. Ponding water, hail, and unmanaged leaks shorten it, while annual surveys and preventive repairs extend it. We estimate remaining service life in the roof survey so you can plan replacement budgets years ahead."
      },
      {
        q: "DOES COMMERCIAL PROPERTY INSURANCE COVER HAIL DAMAGE TO A FLAT ROOF?",
        a: "It may, depending on your policy, deductible, and the extent of damage. Hail can damage membranes, insulation, and rooftop equipment. We provide photo documentation and survey reports formatted for commercial insurance claims, and we coordinate with your adjuster. Request a roof assessment to document condition."
      },
      {
        q: "CAN YOU REPLACE A COMMERCIAL ROOF WITHOUT SHUTTING DOWN OUR BUSINESS?",
        a: "In most cases, yes. We phase work by roof section, schedule around operating hours and tenant access, and agree staging and communication plans before starting. Some occupancies or roof structures limit options, which we identify at the assessment stage."
      },
      {
        q: "HOW OFTEN SHOULD A COMMERCIAL ROOF BE INSPECTED?",
        a: "At minimum annually, and after any significant hail or snow event. Regular commercial roof inspections catch seam, flashing, and drainage issues early and support manufacturer warranty compliance. Our maintenance programs include annual surveys with written condition reports. Book a commercial roof survey to establish a baseline."
      },
      {
        q: "SHOULD I REPAIR, RECOAT, OR REPLACE MY FLAT ROOF?",
        a: "It depends on moisture content in the insulation, membrane condition, and remaining service life. Repair suits isolated failures, coatings suit sound substrates, and replacement suits widespread moisture or end of life. A survey with moisture scanning gives you the data to compare costs honestly."
      },
      {
        q: "WHAT WARRANTIES COME WITH A COMMERCIAL ROOF INSTALLATION?",
        a: "Every installation includes a 10-year workmanship warranty from AeroDome, plus the manufacturer's membrane or system warranty where the system carries one. Both are issued in writing at closeout. Maintenance records help keep manufacturer warranties valid, which is why we recommend annual surveys."
      }
    ],
    relatedServices: ["roof-inspection", "hail-damage", "emergency-roofing"]
  },

  // ─── GUTTERS & DOWNSPOUTS ─────────────────────────────────────────────────
  {
    id: "gutters",
    seo: {
      slug: "gutters",
      serviceName: "Gutters & Eavestroughs",
      serviceType: "Gutter installation",
      primaryKeyword: "gutter installation calgary",
      title: "Gutter Installation Calgary | Seamless Guards | AeroDome",
      description:
        "Seamless aluminum gutter installation in Calgary with on-site fabrication, oversized downspouts, and Alu-Rex guards. Book your free gutter estimate.",
      ogTitle: "Seamless Gutter Installation Calgary — Eavestroughs | AeroDome",
      ogDescription:
        "Seamless aluminum gutter installation in Calgary with on-site fabrication, oversized downspouts, and Alu-Rex guards. Book your free gutter estimate.",
      ogImage: "/images/service_gutters.jpg",
      ogImageAlt: "Seamless aluminum eavestrough and downspout installation in Calgary",
      areaServed: CONFIRMED_SERVICE_AREAS,
      lastModified: "2026-12-30"
    },
    breadcrumb: "GUTTERS & EAVESTROUGHS",
    eyebrow: "SEAMLESS GUTTER INSTALLATION CALGARY",
    title: "GUTTERS & EAVESTROUGHS",
    heroHeadline: "GUTTER INSTALLATION CALGARY — STOP WATER DAMAGE BEFORE IT STARTS",
    description:
      "Calgary's freeze-thaw cycles, spring cloudburst volumes, and hail season make eavestroughs a genuine structural protection system — not a finishing detail. Failing or undersized gutters force water against your foundation, rot your fascia, and seed the ice dams that damage shingles every winter. AeroDome Roofing installs seamless aluminum eavestroughs custom-fabricated on-site to your exact roofline — no seam joints, no freeze-split failures, no call-backs. Hail-damaged gutters may also be claimable under your existing roof insurance claim. Free estimates for Calgary, Airdrie, Cochrane, Okotoks, and Chestermere.",
    bullets: [
      "Seamless on-site fabrication — no joints to leak, split, or separate in freeze-thaw cycles",
      "Hail-damaged gutters added to your existing insurance claim at no extra cost",
      "Oversized 3×4\" downspouts — double the flow capacity of standard residential eavestroughs",
      "Alu-Rex T-Rex continuous gutter guard — no ladders, no seasonal cleaning required"
    ],
    image: "/images/service_gutters.jpg",
    imageAlt: "Seamless gutter installation Calgary — AeroDome Roofing eavestrough replacement",
    reverse: true,
    ctaText: "LEARN MORE",
    secondaryCtaText: "GET MY FREE ESTIMATE",

    // ── Detail Page Fields ──────────────────────────────────────────────────
    whyEyebrow: "WHY CHOOSE US",
    whyHeading: "WHY CALGARY HOMEOWNERS CHOOSE AERODOME FOR GUTTERS",
    whyItems: [
      {
        icon: "ShieldCheck",
        text: "Seamless On-Site Fabrication — Our mobile extrusion truck rolls single-piece eavestrough runs to your exact roofline length on your driveway. Zero seam joints along the entire run means zero places for Calgary's freeze-thaw cycles to force a split, drip, or joint failure."
      },
      {
        icon: "Award",
        text: "Hail Damage Added to Your Existing Claim — If your roof is already in an active insurance claim after a hail event, your gutters, downspouts, and fascia cap may be claimable on the same file. AeroDome documents and photographs all eavestrough hail impacts to support your adjuster's assessment. Many homeowners don't realize this may be possible — we make sure it is documented."
      },
      {
        icon: "Clock",
        text: "Foundation Protection Is the Real Job — Gutters don't exist to look good. They exist to route every litre of precipitation off your roofline, away from your foundation perimeter, and into a controlled discharge point. We calculate downspout sizing and placement based on your roof's actual square footage, pitch, and valley load — not a one-size template. Your foundation is what we're protecting."
      }
    ],
    scopeEyebrow: "SCOPE OF WORK",
    scopeHeading: "GUTTER SERVICES WE PROVIDE IN CALGARY",
    includedItems: [
      "Seamless Aluminum Gutter Installation — Full removal of old eavestroughs, on-site fabrication of 5\" or 6\" heavy-gauge seamless aluminum runs, and colour-matched installation to your fascia, with 10-year workmanship warranty included",
      "Hail Damage Gutter Replacement — Full photographic damage documentation, insurance claim support, and replacement of hail-impacted eavestroughs, downspouts, and fascia cap — often added to your existing roof claim at no additional deductible",
      "Gutter Guard & Leaf Guard Installation — Alu-Rex T-Rex continuous hanger and guard system installed across the full gutter opening, rated to hold 250 lbs per linear foot of snow load, eliminating seasonal debris buildup and ice dam seeding",
      "Downspout Installation, Extension & Fascia Inspection — Oversized 3×4\" commercial downspouts installed at load-calculated intervals, extended away from your foundation perimeter, with fascia rot inspection and drip edge flashing check included on every job"
    ],
    processEyebrow: "OUR PROCESS",
    processHeading: "GUTTER INSTALLATION CALGARY IN 4 STEPS",
    processSubtitle:
      "One truck. One crew. One day. From first call to final water test — here is exactly what happens on your property.",
    processSteps: [
      {
        step: "01",
        title: "FREE ON-SITE ASSESSMENT & MEASUREMENT",
        desc: "We walk your full roofline perimeter, measure every linear run, assess your roof's pitch and valley locations, and calculate the correct eavestrough width and downspout sizing for your home's actual water volume. We also photograph any existing hail impact on gutters, downspouts, and fascia cap for potential insurance documentation."
      },
      {
        step: "02",
        title: "OLD EAVESTROUGH REMOVAL & FASCIA INSPECTION",
        desc: "We remove your existing gutters cleanly, inspect every fascia board for rot, water damage, and structural integrity, and check your drip edge metal flashing. Any fascia rot is flagged before installation — not discovered after. No hidden charges."
      },
      {
        step: "03",
        title: "SEAMLESS FABRICATION & INSTALLATION",
        desc: "Our mobile extrusion truck fabricates your complete eavestrough runs on your property to the exact lengths measured — no factory-cut joints, no field splices. We fasten with Alu-Rex continuous hanger brackets every 12 inches, set the correct slope for complete drainage, and install oversized downspouts at calculated intervals."
      },
      {
        step: "04",
        title: "SLOPE TEST, DOWNSPOUT ROUTING & WARRANTY",
        desc: "Every run is water-tested before we leave — we run water from the peak and confirm complete drainage with zero pooling or overflow. Gutter guards are installed across the full opening. The site is cleaned, old materials are removed, and your 10-year workmanship warranty is issued on the spot."
      }
    ],
    faqEyebrow: "FREQUENTLY ASKED QUESTIONS",
    faqHeading: "CALGARY GUTTER INSTALLATION — FAQS",
    faqs: [
      {
        q: "HOW MUCH DO NEW GUTTERS COST IN CALGARY?",
        a: "Seamless aluminum gutter installation in Calgary varies per linear foot installed ([[PRICE RANGE]]), depending on eavestrough width (5\" vs 6\"), gutter guard addition, and fascia conditions found on removal. Complete perimeter replacement is quoted per home. We provide a written, itemized quote at no charge before any work begins."
      },
      {
        q: "WHY ARE SEAMLESS GUTTERS BETTER THAN SECTIONAL EAVESTROUGHS?",
        a: "Sectional gutters have a factory-cut joint every 10 feet sealed with caulk. Calgary's freeze-thaw cycles expand and contract those joints repeatedly every winter until the sealant fails and water drips directly against your fascia and foundation. Seamless gutters have no joints along the full run — only at corners and downspout outlets. That eliminates the failure point entirely, which is why seamless is the standard for Calgary new installs and replacements, not an upgrade."
      },
      {
        q: "CAN HAIL-DAMAGED GUTTERS BE ADDED TO MY EXISTING INSURANCE CLAIM?",
        a: "In most cases, yes. If your roof is already in an active hail damage claim, your gutters, downspouts, and fascia cap are exterior components that may be covered under the same policy event. AeroDome documents all eavestrough hail impacts with photographs and measurements and coordinates directly with your adjuster. Many homeowners don't realize gutters can be part of the claim — we make sure the full claim is submitted. Coverage always depends on your specific policy, so we cannot guarantee outcomes."
      },
      {
        q: "WHAT ARE THE SIGNS THAT MY GUTTERS NEED REPLACEMENT?",
        a: "Replace eavestroughs when you see: persistent dripping at seam joints even after re-caulking; gutters pulling away from the fascia or sagging visibly along the run; peeling paint or rust staining on the fascia board beneath the eavestrough; water pooling against your foundation after rain; visible holes, cracks, or hail impact dents along the gutter face. If your gutters are over 20 years old and sectional, replacement is almost always more cost-effective than continued repairs."
      },
      {
        q: "WHAT GUTTER SIZE DO I NEED FOR MY CALGARY HOME?",
        a: "Most Calgary residential homes use 5-inch K-style eavestroughs. Homes with steeper pitches, larger roof areas, or valley-heavy designs benefit from 6-inch gutters to handle Alberta's cloudburst volumes without overflow. We calculate the correct width based on your actual roof square footage and pitch — not a standard default. Downspout sizing matters as much as gutter width: we install oversized 3×4-inch downspouts as standard to handle heavy spring melt and summer storm loads."
      },
      {
        q: "DO GUTTER GUARDS WORK IN CALGARY WINTERS?",
        a: "Yes — when the right guard is installed. We use Alu-Rex T-Rex continuous hanger guards because they serve two purposes simultaneously: they block debris year-round and act as a structural hanger rated to 250 lbs per linear foot of snow load. Cheap foam or screen inserts trap debris, collapse under snow load, and create ice dam conditions. The Alu-Rex system keeps the gutter opening clear so snowmelt drains freely rather than backing up and freezing into an ice sheet along your eaves."
      },
      {
        q: "CAN NEW GUTTERS HELP PREVENT ICE DAMS?",
        a: "Properly installed, correctly sloped, and debris-free gutters reduce ice dam severity by ensuring snowmelt drains off the roofline quickly rather than pooling and refreezing at the eave. However, the root cause of most ice dams in Calgary is inadequate attic insulation and ventilation — heat escaping from the living space melts snow from below, which then refreezes at the cold eave overhang. Gutters help manage the symptom. We always flag ice dam evidence during our assessment so you have the full picture."
      },
      {
        q: "HOW OFTEN DO SEAMLESS GUTTERS NEED TO BE CLEANED IN CALGARY?",
        a: "Without gutter guards: twice per year — once in late spring after cottonwood and tree seed season, and once in late fall after leaf drop. With Alu-Rex T-Rex guards: annual inspection only, with cleaning rarely needed. We always recommend guards for homes near mature trees, in NW Calgary, SW Calgary, and across the city. Your 10-year workmanship warranty covers the full system including guards."
      }
    ],
    relatedServices: ["hail-damage", "siding", "roof-replacement"]
  },

  // ─── NEW ROOF INSTALLATION ─────────────────────────────────────────────────
  {
    id: "new-roof-installation",
    seo: {
      slug: "new-roof-installation",
      serviceName: "New Roof Installation",
      serviceType: "New roof installation",
      primaryKeyword: "new roof installation calgary",
      title: "New Roof Installation Calgary | Custom Builds | AeroDome",
      description:
        "New roof installation in Calgary for custom homes and additions. Full underlayment, flashing, and ventilation systems with 10-yr warranty. Call us.",
      ogTitle: "New Roof Installation Calgary — New Homes & Additions | AeroDome",
      ogDescription:
        "New roof installation in Calgary for custom homes and additions. Full underlayment, flashing, and ventilation systems with 10-yr warranty. Call us.",
      ogImage: "/images/after_roof.jpg",
      ogImageAlt: "Newly installed residential shingle roofing system in Calgary",
      areaServed: CONFIRMED_SERVICE_AREAS,
      lastModified: "2026-12-30"
    },
    breadcrumb: "NEW ROOF INSTALLATION",
    eyebrow: "LICENSED NEW ROOF INSTALLATION CONTRACTOR CALGARY",
    title: "NEW ROOF INSTALLATION",
    heroHeadline: "NEW ROOF INSTALLATION IN CALGARY — BUILT RIGHT FROM DAY ONE",
    description:
      "AeroDome is the licensed new roof installation contractor Calgary homeowners and builders trust to get every layer right the first time. From new home roof installation to custom home roofing and home addition roof installation, our in-house crew installs complete roofing systems — asphalt shingle installation, ventilation, flashing, ice and water shield — all backed by a 10-year workmanship warranty starting the day we finish. Get a free roof installation quote today.",
    bullets: [
      "Free roofing consultation & roof installation quote — no obligation",
      "Class 4 impact resistant shingles (IKO Dynasty & Owens Corning Duration) — the Calgary standard",
      "Full roofing system installation: underlayment, ventilation, flashing, drip edge & ridge cap",
      "10-year workmanship warranty + manufacturer lifetime warranty — both starting fresh"
    ],
    image: "/images/after_roof.jpg",
    imageAlt: "New roof installation Calgary — AeroDome Roofing licensed contractor",
    reverse: false,
    ctaText: "LEARN MORE",
    secondaryCtaText: "GET MY FREE ESTIMATE",

    // ── Detail Page Fields ──────────────────────────────────────────────────
    whyEyebrow: "WHY CHOOSE US",
    whyHeading: "CALGARY'S TRUSTED NEW ROOF INSTALLATION COMPANY",
    whyItems: [
      {
        icon: "Award",
        text: "Material guidance included on every project — as an Owens Corning Platinum contractor Calgary and IKO Craftsman installer Calgary, we walk every homeowner through shingle grades, warranty tiers, and Class 4 impact resistant shingles before a single nail goes down. No pressure. Just the right information."
      },
      {
        icon: "ShieldCheck",
        text: "Two warranties from day one — your new roof installation comes with a 10-year workmanship warranty Calgary plus the manufacturer's lifetime material warranty, both starting fresh from the date of installation. Installed exclusively by our licensed and insured roofer Calgary team. No subcontractors."
      },
      {
        icon: "Clock",
        text: "New construction roofing Calgary experience — our crew works alongside builders and other trades across NW Calgary, NE Calgary, SE Calgary, SW Calgary, Airdrie, Okotoks, Chestermere, and Cochrane without causing delays. We coordinate directly with your general contractor from framing through final inspection."
      }
    ],
    scopeEyebrow: "SCOPE OF WORK",
    scopeHeading: "WHAT DOES A NEW ROOF INSTALLATION INCLUDE",
    includedItems: [
      "Roof decking installation inspection & synthetic underlayment Calgary laid across the full deck surface",
      "Ice and water shield installation at all eaves, valleys, and penetrations for Calgary freeze-thaw protection",
      "Asphalt shingle installation Calgary — IKO Dynasty shingles or Owens Corning Duration shingles with architectural profile",
      "Drip edge installation, roof flashing installation, ridge cap installation & soffit and ridge vent installation Calgary"
    ],
    processEyebrow: "OUR PROCESS",
    processHeading: "NEW ROOF INSTALLATION CALGARY IN 4 SIMPLE STEPS",
    processSubtitle:
      "From your free roofing consultation to final warranty handover — transparent pricing, no trade delays, and no surprises on a job this important.",
    processSteps: [
      {
        step: "01",
        title: "FREE CONSULTATION & MATERIAL SELECTION",
        desc: "We meet with you or your builder to review plans, assess deck readiness, and walk through every material option — from IKO Dynasty shingles Calgary to Owens Corning Duration shingles Calgary and Class 4 impact resistant shingles. You receive a flat-rate new roof installation quote Calgary before any commitment."
      },
      {
        step: "02",
        title: "SYSTEM SIZING & TRADE COORDINATION",
        desc: "We size the full roofing system to your plans — calculating ventilation requirements, ice and water shield coverage, and drip edge perimeters to Alberta Building Code. For new construction roofing Calgary projects, we coordinate directly with framers, HVAC, and other trades to prevent scheduling conflicts."
      },
      {
        step: "03",
        title: "FULL ROOFING SYSTEM INSTALLATION",
        desc: "Our in-house crew installs every layer in sequence: roof decking inspection, synthetic underlayment Calgary, ice and water shield, drip edge, flashing, architectural shingles, ridge cap, and a fully balanced soffit and ridge vent installation Calgary. Nothing is skipped, nothing is subcontracted."
      },
      {
        step: "04",
        title: "FINAL INSPECTION & DUAL WARRANTY SIGN-OFF",
        desc: "Nolan Thrace inspects every flashing, valley, and ridge cap with you before issuing your 10-year workmanship warranty Calgary and the manufacturer's lifetime material warranty — both signed, dated, and transferable to future owners. A full magnetic nail sweep completes the site."
      }
    ],
    faqEyebrow: "FREQUENTLY ASKED QUESTIONS",
    faqHeading: "NEW ROOF INSTALLATION CALGARY FAQS",
    faqs: [
      {
        q: "HOW MUCH DOES A NEW ROOF INSTALLATION COST IN CALGARY?",
        a: "New roof installation cost Calgary varies by project ([[PRICE RANGE]]) depending on square footage, roof pitch, decking condition, and chosen shingle tier. Class 4 impact resistant shingles carry a higher material cost but may help reduce your Alberta insurance premium, depending on your insurer. AeroDome provides a guaranteed flat-rate roof installation quote Calgary — you know the full cost before we start. Roof installation financing Calgary is also available."
      },
      {
        q: "HOW LONG DOES A NEW ROOF INSTALLATION TAKE IN CALGARY?",
        a: "How long does roof installation take Calgary? For most new home roof installation projects across the Greater Calgary area, Airdrie, Okotoks, Chestermere, and Cochrane, a complete installation is finished in 1 to 2 days once decking is ready. New construction roofing Calgary timelines depend on builder scheduling — we coordinate directly to prevent delays."
      },
      {
        q: "WHAT IS THE BEST ROOFING MATERIAL FOR A NEW HOME IN CALGARY?",
        a: "Class 4 impact resistant shingles Calgary — specifically IKO Dynasty shingles Calgary or Owens Corning Duration shingles Calgary — are a smart choice for new home construction in Calgary, which sits in Hail Alley. They meet UL 2218 impact resistance testing and may lower your annual insurance premium. Book a free roofing consultation and we will walk you through every option."
      },
      {
        q: "CAN YOU WORK WITH MY BUILDER OR GENERAL CONTRACTOR IN CALGARY?",
        a: "Yes. AeroDome has direct experience as a roofing contractor for new builds Calgary — working alongside general contractors, framers, and other trades in new home developments across NW Calgary, SW Calgary, Airdrie, and surrounding communities. We communicate scheduling directly with your site supervisor to keep the project moving without delays."
      }
    ],
    relatedServices: ["roof-replacement", "residential-roofing", "gutters"]
  },

  // ─── EMERGENCY ROOFING ────────────────────────────────────────────────────
  {
    id: "emergency-roofing",
    seo: {
      slug: "emergency-roofing",
      serviceName: "Emergency Roofing",
      serviceType: "Emergency roof repair",
      primaryKeyword: "emergency roofing calgary",
      title: "Emergency Roofing Calgary | 24/7 Leak Tarping | AeroDome",
      description:
        "24/7 emergency roofing in Calgary for active roof leaks, blown-off shingles, and urgent tarping. Live answer day or night. Call +1 333 456789 now.",
      ogTitle: "Emergency Roofing Calgary — 24/7 Urgent Leak Tarping | AeroDome",
      ogDescription:
        "24/7 emergency roofing in Calgary for active roof leaks, blown-off shingles, and urgent tarping. Live answer day or night. Call +1 333 456789 now.",
      ogImage: "/images/before_hail.jpg",
      ogImageAlt: "Storm-damaged roof shingles assessed for emergency tarping in Calgary",
      areaServed: CONFIRMED_SERVICE_AREAS,
      confirmedClaims: ["24/7"],
      lastModified: "2026-12-30"
    },
    breadcrumb: "EMERGENCY ROOFING",
    eyebrow: "24/7 EMERGENCY ROOFING CONTRACTOR CALGARY",
    title: "EMERGENCY ROOFING",
    heroHeadline: "EMERGENCY ROOFING CALGARY — WE RESPOND DAY OR NIGHT",
    description:
      "Storm hit. Water is coming in. Call (403) 918-4444 right now — a licensed emergency roofer Calgary trusts answers day or night. AeroDome delivers same day emergency roof repair across NW, NE, SW, and SE Calgary. Emergency roof tarping goes up on the same visit to stop water intrusion before permanent damage sets in. No deposit before work begins. No storm chasers.",
    bullets: [
      "24/7 emergency roof repair Calgary — live answer, never voicemail",
      "Emergency roof tarping Calgary installed same visit to stop water intrusion",
      "Storm damage, hail damage, wind damage & active roof leak repair Calgary",
      "No deposit before work begins — written quote before a single dollar changes hands"
    ],
    image: "/images/before_hail.jpg",
    imageAlt: "Emergency roof repair and storm damage response Calgary — AeroDome Roofing",
    reverse: false,
    ctaText: "LEARN MORE",
    secondaryCtaText: "CALL NOW — (403) 918-4444",

    // ── Detail Page Fields ──────────────────────────────────────────────────
    whyEyebrow: "WHY CHOOSE US",
    whyHeading: "THE EMERGENCY ROOFER CALGARY TRUSTS AT ANY HOUR",
    whyItems: [
      {
        icon: "Clock",
        text: "Available right now — call (403) 918-4444. Day, night, weekend, or holiday. A real person answers when your roof cannot wait and water is spreading inside your home. We dispatch a licensed emergency roofer Calgary 24/7 across the Greater Calgary area."
      },
      {
        icon: "ShieldCheck",
        text: "We are not storm chasers — AeroDome Roofing has served Calgary homeowners for 14+ years. We will be here long after the season ends. No deposit before work begins, no surprise invoices. BBB accredited roofing Calgary, Owens Corning Platinum contractor Calgary, IKO Craftsman installer Calgary — licensed and insured on every job."
      },
      {
        icon: "Award",
        text: "Insurance documentation from the first visit — our licensed and insured emergency roofer Calgary photographs every impact point, compiles a written damage report, and coordinates directly with your Alberta insurance adjuster. Your emergency roof repair insurance claim Calgary moves without delays or disputes."
      }
    ],
    scopeEyebrow: "WHAT WE RESPOND TO",
    scopeHeading: "EVERY CALGARY ROOFING EMERGENCY WE HANDLE",
    includedItems: [
      "Storm & hail damage emergency roof repair Calgary — same day inspection, emergency tarping, and insurance documentation",
      "Active roof leaks & ceiling leaks — rapid roof repair Calgary to stop water before mould spreads within 24 to 48 hours",
      "Wind, chinook damage & missing shingles after storm — secured and watertight the same day across NW, NE, SW, and SE Calgary",
      "Ice dam emergency repair, fallen tree roof damage & heavy snow load damage Calgary — full structural assessment on arrival"
    ],
    processEyebrow: "OUR PROCESS",
    processHeading: "EMERGENCY ROOF RESPONSE CALGARY IN 4 STEPS",
    processSubtitle:
      "From your first call to a watertight roof — fast, documented, and backed by a 10-year workmanship warranty on every permanent repair.",
    processSteps: [
      {
        step: "01",
        title: "CALL NOW — LIVE ANSWER DAY OR NIGHT",
        desc: "Dial (403) 918-4444 and reach a real person — not voicemail. We dispatch a licensed emergency roofer Calgary 24/7 — day, night, or weekend — including Airdrie, Okotoks, Chestermere, and Cochrane."
      },
      {
        step: "02",
        title: "ARRIVE, ASSESS & TARP THE SAME VISIT",
        desc: "Our crew arrives on-site, assesses the full scope of storm or hail damage, and installs heavy-duty emergency roof tarping Calgary immediately to stop active water intrusion. We photograph every impact point from ground level and the roof surface before touching anything."
      },
      {
        step: "03",
        title: "DOCUMENT DAMAGE FOR YOUR INSURANCE CLAIM",
        desc: "We compile an insurance-ready emergency inspection report — written, photographed, and formatted for your Alberta insurance adjuster. We can meet your adjuster on-site so every damaged component is properly recorded and nothing gets missed on your storm damage insurance claim Calgary."
      },
      {
        step: "04",
        title: "PERMANENT REPAIR WITH A WRITTEN WARRANTY",
        desc: "Once emergency protection is in place, we schedule and complete the permanent roof repair Calgary using matched materials, proper flashing, and colour-matched shingles. Every repair is backed by a 10-year workmanship warranty — no temporary fixes left unfinished."
      }
    ],
    faqEyebrow: "FREQUENTLY ASKED QUESTIONS",
    faqHeading: "EMERGENCY ROOFING CALGARY FAQS",
    faqs: [
      {
        q: "WHAT SHOULD I DO RIGHT NOW AFTER STORM DAMAGE TO MY ROOF IN CALGARY?",
        a: "Get inside. Do not go on the roof yourself — wet or damaged decking is dangerous. Move valuables away from active ceiling leaks and place buckets if needed. Then call (403) 918-4444 immediately. We dispatch a licensed emergency roofer Calgary 24/7 and install emergency roof tarping Calgary the same visit to stop further damage from spreading."
      },
      {
        q: "DO YOU OFFER 24/7 EMERGENCY ROOF REPAIR IN CALGARY?",
        a: "Yes. We answer 24/7 — including nights, weekends, and holidays. Storm damage does not follow business hours and neither do we. Call (403) 918-4444 right now and reach a real person who can dispatch our crew to your Calgary home — not an answering service."
      },
      {
        q: "DOES MY HOME INSURANCE COVER EMERGENCY ROOF REPAIR IN CALGARY?",
        a: "In most cases, yes. Alberta home insurance covers emergency roof repair Calgary when damage results from a sudden weather event — hail, wind, chinook, or heavy snow. AeroDome documents every emergency from the first visit and can meet your adjuster on-site. Call us and we will walk you through exactly what your policy likely covers."
      },
      {
        q: "WHAT IS EMERGENCY ROOF TARPING AND DO I NEED IT RIGHT NOW?",
        a: "Emergency roof tarping is a heavy-duty waterproof covering installed over damaged roof sections to stop water entering your home. If you have missing shingles, exposed decking, or an active leak, you need it right now — mould begins within 24 to 48 hours of water intrusion. Call (403) 918-4444. We tarp the same visit."
      }
    ],
    relatedServices: ["roof-repair", "storm-damage", "residential-roofing"]
  },

  // ─── ROOF INSPECTION ─────────────────────────────────────────────────────
  {
    id: "roof-inspection",
    seo: {
      slug: "roof-inspection",
      serviceName: "Roof Inspections",
      serviceType: "Roof inspection",
      primaryKeyword: "roof inspection calgary",
      title: "Roof Inspection Calgary | 21-Point Photo Report | AeroDome",
      description:
        "Free roof inspection in Calgary for post-hail checks, pre-purchase reviews, and annual maintenance. Get a written photo report with no sales pressure.",
      ogTitle: "Roof Inspection Calgary — Written 21-Point Report | AeroDome",
      ogDescription:
        "Free roof inspection in Calgary for post-hail checks, pre-purchase reviews, and annual maintenance. Get a written photo report with no sales pressure.",
      ogImage: "/images/services_aerial_roof.jpg",
      ogImageAlt: "Aerial inspection view of residential roof slopes and flashing in Calgary",
      areaServed: CONFIRMED_SERVICE_AREAS,
      lastModified: "2026-12-30"
    },
    breadcrumb: "ROOF INSPECTIONS",
    eyebrow: "PROFESSIONAL ROOF INSPECTION CALGARY",
    title: "ROOF INSPECTIONS",
    heroHeadline: "ROOF INSPECTION CALGARY — KNOW EXACTLY WHAT YOUR ROOF NEEDS",
    description:
      "Calgary's hail season, freeze-thaw cycles, and chinook wind events cause roof damage that is completely invisible from the ground. A professional roof inspection gives you a photo-documented written report covering every surface — shingles, flashing, gutters, ventilation, and penetrations — so every roofing decision you make is based on facts, not guesswork. Book your free inspection across NW, NE, SW, and SE Calgary, Airdrie, Okotoks, Chestermere, and Cochrane.",
    bullets: [
      "Free roof inspection Calgary — written photo report included, yours to keep regardless of hire",
      "Post-hail, pre-purchase, pre-sale, annual, and insurance renewal inspections across Greater Calgary",
      "21-point checklist inspection covering shingles, flashing, gutters, vents, and roof deck condition",
      "No-pressure findings — options explained, next steps are entirely your decision"
    ],
    image: "/images/services_aerial_roof.jpg",
    imageAlt: "Professional roof inspection Calgary — AeroDome Roofing written report and photo documentation",
    reverse: false,
    ctaText: "LEARN MORE",
    secondaryCtaText: "BOOK FREE INSPECTION",

    // ── Detail Page Fields ──────────────────────────────────────────────────
    whyEyebrow: "WHY CHOOSE US",
    whyHeading: "WHY CALGARY HOMEOWNERS TRUST AERODOME FOR ROOF INSPECTIONS",
    whyItems: [
      {
        icon: "ShieldCheck",
        text: "We Tell You If Your Roof Is Fine — An inspection that finds no issues is a good inspection. If your roof has years of service life remaining, we will tell you exactly that — in writing. We will never manufacture findings to generate repair work."
      },
      {
        icon: "Award",
        text: "Written Report You Own, Regardless of Hire — Every inspection produces a photo-documented written condition report in your name. Use it with any Alberta insurer, real estate agent, home buyer, or roofing contractor — we have no claim on it after we hand it to you."
      },
      {
        icon: "Clock",
        text: "Insurance-Ready Documentation & Pre-Purchase Protection — Our inspection reports are formatted to meet Alberta insurer requirements for policy renewal and hail damage claims. We help Calgary home buyers avoid inheriting a roof that needs immediate replacement — know before you sign."
      }
    ],
    scopeEyebrow: "INSPECTION TYPES",
    scopeHeading: "EVERY INSPECTION SCENARIO WE COVER",
    includedItems: [
      "Post-Hail & Post-Storm Inspection — After any hail event affecting your Calgary neighbourhood, we map every impact strike, bruise, and granule loss zone across your full roof surface and prepare an insurance-ready photo-documented scope report.",
      "Pre-Purchase & Pre-Sale Inspection — Before buying or listing a Calgary home, our written inspection report tells you the roof's true condition and estimated remaining lifespan — one of the most expensive components of any Calgary property.",
      "Annual, Seasonal & Age-Triggered Inspection — Calgary's freeze-thaw cycles and hail season demand yearly professional checks for any roof 10 years or older. Post-winter spring inspections reveal ice dam damage; pre-winter inspections confirm sealed entry points before first snowfall.",
      "Insurance Renewal & Insurance Claim Inspection — Some insurers may ask about roof age or condition at renewal, depending on your policy. Our reports meet carrier documentation standards and can be submitted directly to support hail damage claims or policy renewal requests."
    ],
    processEyebrow: "OUR PROCESS",
    processHeading: "HOW A PROFESSIONAL ROOF INSPECTION WORKS IN 4 STEPS",
    processSubtitle:
      "From easy booking to written report delivery — a thorough, honest inspection with no obligation attached.",
    processSteps: [
      {
        step: "01",
        title: "EASY BOOKING & SAME-WEEK AVAILABILITY",
        desc: "Call (403) 918-4444 or submit our booking form to schedule your Calgary roof inspection. We confirm availability within hours and prioritize post-hail bookings across NW, NE, SE, and SW Calgary."
      },
      {
        step: "02",
        title: "ON-SITE 21-POINT ROOF INSPECTION",
        desc: "A certified Calgary inspector walks the full roof perimeter, then systematically inspects every slope — shingles, flashing, penetrations, ridge caps, gutters, soffit, fascia, and ventilation — using our complete inspection checklist."
      },
      {
        step: "03",
        title: "PHOTO DOCUMENTATION OF EVERY FINDING",
        desc: "Every condition, damage point, and area of concern is captured with high-resolution timestamped photography organized by roof section. If we find hail bruising or granule loss, every impact zone is documented for insurer submission."
      },
      {
        step: "04",
        title: "WRITTEN REPORT & NO-PRESSURE FINDINGS REVIEW",
        desc: "You receive a complete written inspection report covering condition ratings, findings, estimated remaining lifespan, and recommended next steps. We walk you through the findings, answer your questions, and step back — the report is yours and what happens next is entirely your decision."
      }
    ],
    faqEyebrow: "FREQUENTLY ASKED QUESTIONS",
    faqHeading: "CALGARY ROOF INSPECTION FAQS",
    faqs: [
      {
        q: "HOW MUCH DOES A ROOF INSPECTION COST IN CALGARY?",
        a: "AeroDome provides free roof inspections Calgary-wide including a full written photo report. There is no charge for the inspection and no obligation to hire us for any subsequent work. You own the written report regardless of what you decide to do next. Book your inspection by calling (403) 918-4444."
      },
      {
        q: "WHAT DOES A ROOF INSPECTION INCLUDE IN CALGARY?",
        a: "A professional roof inspection Calgary covers shingle condition — granule loss, bruising, curling, cracking, and missing sections — along with flashing around chimneys, vents, and skylights, soffit and fascia condition, gutter drainage, roof deck integrity, ventilation balance, all penetrations, and an overall remaining lifespan estimate adjusted for Calgary's climate."
      },
      {
        q: "HOW LONG DOES A ROOF INSPECTION TAKE?",
        a: "Most Calgary residential roof inspections take 45 to 90 minutes depending on roof size, pitch, and complexity. Post-hail inspections with full damage mapping take longer. We will give you a time estimate when booking and always clean up before we leave."
      },
      {
        q: "HOW OFTEN SHOULD I HAVE MY ROOF INSPECTED IN CALGARY?",
        a: "Calgary's hail season, freeze-thaw cycles, and chinook winds make annual inspections the standard for any roof 10 years or older. At minimum, inspect in spring after ice dam season and in fall before first snowfall. After any hail event affecting your neighbourhood, book an inspection within days regardless of roof age."
      },
      {
        q: "DO I NEED A ROOF INSPECTION AFTER A HAIL STORM IN CALGARY?",
        a: "Yes — immediately. Hail damage including shingle bruising, granule loss, and broken adhesive seals is rarely visible from the ground. Many policies require prompt reporting and include a clause requiring reasonable steps to prevent further damage — wording varies, so check your policy. Prompt professional documentation helps. Book a post-storm roof inspection Calgary before the damage compounds."
      },
      {
        q: "WHAT IS THE DIFFERENCE BETWEEN A HOME INSPECTION AND A PROFESSIONAL ROOF INSPECTION?",
        a: "A general home inspector provides a broad multi-system assessment and typically cannot walk steep-pitch roofs safely. A certified roofing contractor conducts a forensic roof-specific inspection — slope by slope, section by section — that identifies subtle shingle bruising, hidden flashing failures, and ventilation imbalances a home inspector will miss."
      },
      {
        q: "CAN A ROOF INSPECTION HELP WITH MY INSURANCE CLAIM IN CALGARY?",
        a: "Yes. Insurance adjusters handle large volumes of post-storm claims and frequently miss subtle hail damage. Our inspection reports include photo documentation, test-square impact counts, and manufacturer specifications that give your adjuster verifiable evidence. We can also meet your adjuster on-site to review findings directly."
      },
      {
        q: "DO I NEED A ROOF INSPECTION BEFORE BUYING A HOME IN CALGARY?",
        a: "Every Calgary home purchase should include a dedicated pre-purchase roof inspection by a licensed roofing contractor. A roof replacement is one of the most expensive components of a home. A written inspection report before signing tells you the roof's true age, condition, and remaining life — negotiating leverage or a fully informed purchase decision."
      },
      {
        q: "MY INSURANCE COMPANY IS ASKING FOR A ROOF INSPECTION — WHAT DOES THAT MEAN?",
        a: "Some insurers may ask about roof age or condition at renewal, depending on your policy. This is an underwriting review — not a denial. Our inspection reports are formatted to meet carrier documentation requirements and can be submitted directly to your insurer to satisfy the renewal request."
      },
      {
        q: "HOW DO I KNOW IF MY ROOF NEEDS REPAIR OR REPLACEMENT AFTER AN INSPECTION?",
        a: "The written inspection report will make a clear recommendation based on damage extent, roof age, shingle condition across all slopes, and remaining lifespan. We will walk you through the findings without pressure. If the roof needs nothing, we will say so. If targeted repairs extend the life meaningfully, we will tell you that too — alongside the honest replacement scenario."
      }
    ],
    relatedServices: ["hail-damage", "roof-repair", "roof-replacement"]
  }
];

// ─────────────────────────────────────────────────────────────────────────────
// 4. SPECIAL OFFERS SECTION
// ─────────────────────────────────────────────────────────────────────────────
export const specialOffersSection = {
  eyebrow: "OFFERS",
  title: "FREE INSPECTIONS, ALWAYS",
  subtitle:
    "Every roof assessment includes a 21-point photographic digital report, attic moisture check, and a transparent flat-rate estimate — with zero pressure to sign anything.",
  militaryDiscount: {
    badge: "MILITARY, VETERANS & FIRST RESPONDERS",
    description:
      "AeroDome Roofing is proud to extend a 10% discount on all roofing, siding, window, and exterior services to active military personnel, veterans, and first responders serving the Calgary area and surrounding communities.",
    footnote:
      "PRESENT VALID ID AT ESTIMATE. NO PRESSURE. NO OBLIGATION. 100% UNBIASED ASSESSMENT."
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// 5. BOTTOM LEAD CAPTURE CTA SECTION
// ─────────────────────────────────────────────────────────────────────────────
export const servicesCta = {
  eyebrow: "READY TO GET STARTED?",
  heading: "GET YOUR FREE ROOF INSPECTION TODAY",
  description:
    "Whether your Calgary home took hail damage, your shingles are reaching end of life, or you just want honest advice before winter — Nolan Thrace and our certified in-house crew are ready to inspect your property. No obligation. Flat-rate pricing.",
  phoneLabel: "Direct Line · Speaks Directly With Nolan",
  phoneNumber: "+1 (403) 918-4444",
  formTitle: "WE CALL YOU BACK IN 15 MINUTES",
  formSubtitle:
    "Free on-site roof inspection with photo report & transparent flat-rate estimate.",
  formButton: "GET MY FREE ESTIMATE",
  microcopy: "Free on-site inspection · No obligation · Flat-rate pricing"
};

/**
 * Helper function to retrieve full dynamic service details by ID.
 * If a new service is added to servicesShowcase with only partial fields,
 * this function automatically populates intelligent defaults for Why, Scope, Process, and FAQs.
 */
export function getServiceDetail(serviceId) {
  if (!serviceId) return null;
  const normalizedId = serviceId.toLowerCase().trim();

  const found = servicesShowcase.find(
    s => s.id.toLowerCase() === normalizedId || s.title.toLowerCase().replace(/\s+/g, '-') === normalizedId
  );

  if (!found) return null;

  const dynamicService = {
    ...found,
    heroHeadline: found.heroHeadline || found.title,
    breadcrumb: found.breadcrumb || found.title,
    whyEyebrow: found.whyEyebrow || "WHY AERODOME",
    whyHeading: found.whyHeading || `WHY AERODOME FOR ${found.title}`,
    whyItems: found.whyItems && found.whyItems.length > 0 ? found.whyItems : [
      { icon: "ShieldCheck", text: `Certified top-tier ${found.title.toLowerCase()} installation by in-house crew` },
      { icon: "Award", text: "10-year workmanship warranty backed by manufacturer guarantees" },
      { icon: "TrendingDown", text: "Transparent flat-rate pricing with zero hidden surcharges" }
    ],
    scopeEyebrow: found.scopeEyebrow || "SCOPE OF WORK",
    scopeHeading: found.scopeHeading || "WHAT'S INCLUDED",
    includedItems: found.includedItems && found.includedItems.length > 0 ? found.includedItems : (
      found.bullets && found.bullets.length >= 4 ? found.bullets.slice(0, 4) : [
        "Comprehensive site inspection and precise measurement",
        "Safe demolition, removal, and disposal of old materials",
        "Engineered installation using commercial-grade materials",
        "Final quality audit and magnetic perimeter clean-up"
      ]
    ),
    processEyebrow: found.processEyebrow || "THE PROCESS",
    processHeading: found.processHeading || "HOW IT WORKS",
    processSubtitle: found.processSubtitle || "Simple, transparent, and seamless from the first call to the final inspection.",
    processSteps: found.processSteps && found.processSteps.length > 0 ? found.processSteps : [
      {
        step: "01",
        title: "CONSULTATION & ESTIMATE",
        desc: "We inspect your property, discuss options, and provide a transparent flat-rate quote — no obligation."
      },
      {
        step: "02",
        title: "PRECISE MEASUREMENT",
        desc: "Our project estimators measure dimensions to the millimeter with zero room for error."
      },
      {
        step: "03",
        title: "EXPERT INSTALLATION",
        desc: "Our dedicated in-house team executes the installation following strict Calgary building codes."
      },
      {
        step: "04",
        title: "FINAL INSPECTION",
        desc: "We perform a multi-point quality audit with you to ensure complete satisfaction before sign-off."
      }
    ],
    faqEyebrow: found.faqEyebrow || "GOT QUESTIONS?",
    faqHeading: found.faqHeading || "COMMON QUESTIONS",
    faqs: found.faqs && found.faqs.length > 0 ? found.faqs : [
      {
        q: `HOW LONG DOES ${found.title} TAKE TO COMPLETE?`,
        a: "Most residential projects are completed within 1 to 3 days depending on scope and weather. We leave your site spotless each day."
      },
      {
        q: "DO YOU USE SUBCONTRACTORS?",
        a: "No. All projects are handled exclusively by our trained, vetted, and COR™ safety-certified in-house crews."
      },
      {
        q: "IS MY PROJECT BACKED BY A WARRANTY?",
        a: "Yes. Every installation is protected by our 10-year in-house workmanship warranty in addition to full manufacturer material warranties."
      },
      {
        q: "HOW DO I GET STARTED WITH A FREE QUOTE?",
        a: "Submit our estimate form or call (403) 918-4444 to book your free on-site assessment with Nolan Thrace."
      }
    ],
    relatedServices: found.relatedServices && found.relatedServices.length > 0 ? found.relatedServices : (
      servicesShowcase.filter(s => s.id !== found.id).slice(0, 3).map(s => s.id)
    )
  };

  return dynamicService;
}
