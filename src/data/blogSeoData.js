/**
 * blogSeoData.js
 * Pure JS (no Vite asset imports) single source of truth for Blog Hub and
 * per-post SEO metadata, shared by React components and Node build scripts
 * (scripts/validate-seo.mjs and scripts/prerender-meta.mjs).
 */

export const BLOG_POSTS_PER_PAGE = 6;
export const BLOG_NEWEST_POST_DATE = '2026-10-14';

export const VALID_BLOG_CATEGORIES = [
  'Hail, Storms & Claims',
  'Roof Costs & Decisions',
  'Winter & Gutter Care',
  'Roofing Materials'
];

export const blogHubSeo = {
  path: '/blog',
  title: 'Calgary Roofing Blog | Tips & Guides | AeroDome Roofing',
  description:
    'Calgary homeowner guides on hail claims, roof replacement costs, winter gutter care, and roofing materials. Browse our practical roofing articles today.',
  ogTitle: 'Calgary Roofing Tips, Guides & Advice | AeroDome Roofing',
  ogDescription:
    'Calgary homeowner guides on hail claims, roof replacement costs, winter gutter care, and roofing materials. Browse our practical roofing articles today.',
  ogImage: '/about_residential_home.jpg',
  ogImageWidth: '1376',
  ogImageHeight: '768',
  ogImageAlt: 'Architectural shingle roof on a residential home in Calgary',
  robots: 'index, follow'
};

/**
 * Per-post SEO registry (13 published posts, synced with src/data/blogs.js).
 * Author is "company" (no personal author consent supplied), so JSON-LD
 * references the AeroDome Roofing business entity @id.
 */
export const blogPostIndex = [
  {
    id: 1,
    slug: 'clogged-gutters-calgary-roof-warning-signs',
    legacySlug: 'clogged-gutters-in-parkville-warning-sign',
    headline: 'CLOGGED GUTTERS IN CALGARY: ROOF WARNING SIGNS TO WATCH',
    title: 'Clogged Gutters Calgary: Roof Warning Signs | AeroDome',
    description:
      'Learn how clogged gutters in Calgary cause fascia rot, soffit leaks, and winter ice dams, plus five roof-edge warning signs to check before freeze-up.',
    primaryKeyword: 'clogged gutters calgary roof warning signs',
    ogTitle: 'Clogged Gutters in Calgary: Roof Warning Signs to Watch',
    ogDescription:
      'Learn how clogged gutters in Calgary cause fascia rot, soffit leaks, and winter ice dams, plus five roof-edge warning signs to check before freeze-up.',
    ogImage: '/images/service_gutters.jpg',
    ogImageWidth: '1200',
    ogImageHeight: '896',
    ogImageAlt: 'Seamless aluminum eavestrough and roof edge inspection in Calgary',
    datePublished: '2026-10-10T09:00:00-06:00',
    dateModified: '2026-10-10T09:00:00-06:00',
    author: 'company',
    category: 'Winter & Gutter Care',
    tags: ['Gutters', 'Water Damage', 'Home Maintenance', 'Roof Health', 'Fall Care'],
    relatedService: 'gutters',
    claimsConfirmed: false,
    draft: false,
    noindex: false,
    isFeatured: true
  },
  {
    id: 2,
    slug: 'roof-replacement-cost-calgary-what-drives-price',
    legacySlug: 'roof-replacement-cost-in-kansas-city-what-drives-the-price',
    headline: 'ROOF REPLACEMENT COST IN CALGARY: WHAT DRIVES THE PRICE',
    title: 'Roof Replacement Cost Calgary: Price Factors | AeroDome',
    description:
      'See what drives roof replacement cost in Calgary, from roof pitch and tear-off layers to decking condition and shingle tiers. Read before comparing quotes.',
    primaryKeyword: 'roof replacement cost calgary',
    ogTitle: 'Roof Replacement Cost in Calgary: What Drives the Price',
    ogDescription:
      'See what drives roof replacement cost in Calgary, from roof pitch and tear-off layers to decking condition and shingle tiers. Read before comparing quotes.',
    ogImage: '/images/services_aerial_roof.jpg',
    ogImageWidth: '1200',
    ogImageHeight: '896',
    ogImageAlt: 'Aerial view of architectural shingle roof replacement in Calgary',
    datePublished: '2026-10-14T09:00:00-06:00',
    dateModified: '2026-10-14T09:00:00-06:00',
    author: 'company',
    category: 'Roof Costs & Decisions',
    tags: ['Roof Replacement', 'Pricing Guide', 'Architectural Shingles', 'Cost Breakdown'],
    relatedService: 'roof-replacement',
    claimsConfirmed: false,
    draft: false,
    noindex: false,
    isFeatured: false
  },
  {
    id: 3,
    slug: 'storm-chaser-roofers-calgary-6-red-flags',
    legacySlug: 'storm-chaser-roofers-in-overland-park-6-red-flags-homeowners-miss',
    headline: 'STORM CHASER ROOFERS IN CALGARY: 6 RED FLAGS TO WATCH FOR',
    title: 'Storm Chaser Roofers Calgary: Red Flags | AeroDome',
    description:
      'Learn how to spot storm chaser roofers in Calgary after hail storms, including doorstep pressure tactics and how to verify local licensing and insurance.',
    primaryKeyword: 'storm chaser roofers calgary red flags',
    ogTitle: 'Storm Chaser Roofers in Calgary: Red Flags to Watch For',
    ogDescription:
      'Learn how to spot storm chaser roofers in Calgary after hail storms, including doorstep pressure tactics and how to verify local licensing and insurance.',
    ogImage: '/images/before_hail.jpg',
    ogImageWidth: '1200',
    ogImageHeight: '896',
    ogImageAlt: 'Hail damaged asphalt roof shingles with granule loss in Calgary',
    datePublished: '2026-10-12T09:00:00-06:00',
    dateModified: '2026-10-12T09:00:00-06:00',
    author: 'company',
    category: 'Hail, Storms & Claims',
    tags: ['Storm Damage', 'Hail Restoration', 'Consumer Warning', 'Insurance Tips'],
    relatedService: 'storm-damage',
    claimsConfirmed: false,
    draft: false,
    noindex: false,
    isFeatured: false
  },
  {
    id: 4,
    slug: 'how-to-file-roof-insurance-claim-calgary-before-winter',
    legacySlug: 'how-to-file-a-roof-insurance-claim-in-lees-summit-before-winter',
    headline: 'HOW TO FILE A ROOF INSURANCE CLAIM IN CALGARY BEFORE SNOW',
    title: 'How to File a Roof Insurance Claim in Calgary | AeroDome',
    description:
      'Step-by-step guide to filing a roof insurance claim in Calgary before snow arrives, covering photo inspections, adjuster meetings, and how claims work.',
    primaryKeyword: 'how to file roof insurance claim calgary',
    ogTitle: 'How to File a Roof Insurance Claim in Calgary Before Snow',
    ogDescription:
      'Step-by-step guide to filing a roof insurance claim in Calgary before snow arrives, covering photo inspections, adjuster meetings, and how claims work.',
    ogImage: '/about_residential_home.jpg',
    ogImageWidth: '1376',
    ogImageHeight: '768',
    ogImageAlt: 'Residential home roof inspection for hail insurance claim in Calgary',
    datePublished: '2026-10-07T09:00:00-06:00',
    dateModified: '2026-10-07T09:00:00-06:00',
    author: 'company',
    category: 'Hail, Storms & Claims',
    tags: ['Insurance Claims', 'Adjuster Meetings', 'Hail Damage', 'RCV vs ACV'],
    relatedService: 'hail-damage',
    claimsConfirmed: false,
    draft: false,
    noindex: false,
    isFeatured: false
  },
  {
    id: 5,
    slug: 'calgary-roof-inspection-checklist-before-winter',
    legacySlug: 'grain-valley-roof-inspection-checklist-what-to-check-before-winter',
    headline: 'CALGARY ROOF INSPECTION CHECKLIST: WHAT TO CHECK IN FALL',
    title: 'Calgary Fall Roof Inspection Checklist | AeroDome',
    description:
      'Use this Calgary fall roof inspection checklist to check shingles, flashing, vents, and eaves before winter snow and freeze-thaw cycles arrive. Read on.',
    primaryKeyword: 'calgary roof inspection checklist before winter',
    ogTitle: 'Calgary Roof Inspection Checklist: What to Check in Fall',
    ogDescription:
      'Use this Calgary fall roof inspection checklist to check shingles, flashing, vents, and eaves before winter snow and freeze-thaw cycles arrive. Read on.',
    ogImage: '/images/after_roof.jpg',
    ogImageWidth: '1200',
    ogImageHeight: '896',
    ogImageAlt: 'Completed architectural shingle roof and ridge vents in Calgary',
    datePublished: '2026-10-04T09:00:00-06:00',
    dateModified: '2026-10-04T09:00:00-06:00',
    author: 'company',
    category: 'Winter & Gutter Care',
    tags: ['Winter Prep', 'Inspection Checklist', 'Flashing', 'Preventative Care'],
    relatedService: 'roof-inspection',
    claimsConfirmed: false,
    draft: false,
    noindex: false,
    isFeatured: false
  },
  {
    id: 6,
    slug: '7-fall-roof-maintenance-tips-calgary-homeowners',
    legacySlug: '7-smart-key-tips-for-fall-roof-maintenance-in-independence-homes',
    headline: '7 FALL ROOF MAINTENANCE TIPS FOR CALGARY HOMEOWNERS',
    title: 'Fall Roof Maintenance Tips for Calgary Homes | AeroDome',
    description:
      'Practical fall roof maintenance tips for Calgary homeowners covering gutter clearing, tree trimming, flashing checks, and attic airflow before winter hits.',
    primaryKeyword: 'fall roof maintenance tips calgary',
    ogTitle: 'Fall Roof Maintenance Tips for Calgary Homeowners',
    ogDescription:
      'Practical fall roof maintenance tips for Calgary homeowners covering gutter clearing, tree trimming, flashing checks, and attic airflow before winter hits.',
    ogImage: '/images/service_crew.jpg',
    ogImageWidth: '1200',
    ogImageHeight: '896',
    ogImageAlt: 'Roofing crew checking eaves and flashing on Calgary home',
    datePublished: '2026-09-29T09:00:00-06:00',
    dateModified: '2026-09-29T09:00:00-06:00',
    author: 'company',
    category: 'Winter & Gutter Care',
    tags: ['Fall Maintenance', 'Gutter Cleaning', 'Tree Trimming', 'Attic Airflow'],
    relatedService: 'roof-repair',
    claimsConfirmed: false,
    draft: false,
    noindex: false,
    isFeatured: false
  },
  {
    id: 7,
    slug: 'metal-roofing-calgary-5-common-myths-explained',
    legacySlug: 'busting-metal-roofing-myths-in-lees-summit-for-homeowners',
    headline: 'METAL ROOFING IN CALGARY: 5 COMMON MYTHS EXPLAINED',
    title: 'Metal Roofing Myths in Calgary Explained | AeroDome',
    description:
      'Curious about metal roofing in Calgary? We separate common myths about hail dents, rain noise, winter snow shedding, and lightning from real performance.',
    primaryKeyword: 'metal roofing myths calgary',
    ogTitle: 'Metal Roofing in Calgary: Common Myths Explained',
    ogDescription:
      'Curious about metal roofing in Calgary? We separate common myths about hail dents, rain noise, winter snow shedding, and lightning from real performance.',
    ogImage: '/images/services_aerial_roof.jpg',
    ogImageWidth: '1200',
    ogImageHeight: '896',
    ogImageAlt: 'Residential roof installation for Calgary winter and hail weather',
    datePublished: '2026-09-24T09:00:00-06:00',
    dateModified: '2026-09-24T09:00:00-06:00',
    author: 'company',
    category: 'Roofing Materials',
    tags: ['Metal Roofing', 'Standing Seam', 'Energy Efficiency', 'Myth Busting'],
    relatedService: 'metal-roofing',
    claimsConfirmed: false,
    draft: false,
    noindex: false,
    isFeatured: false
  },
  {
    id: 8,
    slug: 'class-4-impact-resistant-shingles-worth-the-upgrade',
    headline: 'CLASS 4 IMPACT RESISTANT SHINGLES: ARE THEY WORTH IT HERE?',
    title: 'Impact Resistant Shingles in Calgary: Worth It? | AeroDome',
    description:
      'Compare impact resistant shingles with standard architectural shingles for Calgary hail weather, how rubberized mats perform, and what to ask insurers.',
    primaryKeyword: 'impact resistant shingles worth it calgary',
    ogTitle: 'Are Impact Resistant Shingles Worth It for Calgary Homes?',
    ogDescription:
      'Compare impact resistant shingles with standard architectural shingles for Calgary hail weather, how rubberized mats perform, and what to ask insurers.',
    ogImage: '/images/service_windows.jpg',
    ogImageWidth: '1376',
    ogImageHeight: '768',
    ogImageAlt: 'Home exterior and Class 4 impact resistant shingles in Calgary',
    datePublished: '2026-09-18T09:00:00-06:00',
    dateModified: '2026-09-18T09:00:00-06:00',
    author: 'company',
    category: 'Roofing Materials',
    tags: ['Class 4', 'Impact Shingles', 'Hail Defense', 'Insurance Discounts'],
    relatedService: 'hail-damage',
    claimsConfirmed: false,
    draft: false,
    noindex: false,
    isFeatured: false
  },
  {
    id: 9,
    slug: 'emergency-roof-tarping-how-to-prevent-ceiling-collapse',
    headline: 'EMERGENCY ROOF TARPING: PREVENTING WATER DAMAGE AFTER STORMS',
    title: 'Emergency Roof Tarping After Calgary Storms | AeroDome',
    description:
      'See how emergency roof tarping stops active storm leaks from damaging Calgary ceilings and insulation, plus safe steps to take while waiting for a crew.',
    primaryKeyword: 'emergency roof tarping calgary storms',
    ogTitle: 'Emergency Roof Tarping: Preventing Water Damage After Storms',
    ogDescription:
      'See how emergency roof tarping stops active storm leaks from damaging Calgary ceilings and insulation, plus safe steps to take while waiting for a crew.',
    ogImage: '/images/before_hail.jpg',
    ogImageWidth: '1200',
    ogImageHeight: '896',
    ogImageAlt: 'Storm damaged roof surface requiring emergency roof tarping in Calgary',
    datePublished: '2026-09-12T09:00:00-06:00',
    dateModified: '2026-09-12T09:00:00-06:00',
    author: 'company',
    category: 'Hail, Storms & Claims',
    tags: ['Emergency Tarping', 'Storm Triage', 'Water Leaks', 'Drywall Protection'],
    relatedService: 'emergency-roofing',
    claimsConfirmed: false,
    draft: false,
    noindex: false,
    isFeatured: false
  },
  {
    id: 10,
    slug: 'attic-ventilation-101-how-ridge-vents-prevent-roof-failure',
    headline: 'ATTIC VENTILATION 101: HOW AIRFLOW PREVENTS ROOF FAILURE',
    title: 'Attic Ventilation & Ridge Vents in Calgary | AeroDome',
    description:
      'Learn how balanced soffit intake and ridge vents regulate Calgary attic temperatures to help prevent premature shingle aging, condensation, and ice dams.',
    primaryKeyword: 'attic ventilation ridge vents calgary',
    ogTitle: 'Attic Ventilation Guide: How Ridge Vents Protect Calgary Roofs',
    ogDescription:
      'Learn how balanced soffit intake and ridge vents regulate Calgary attic temperatures to help prevent premature shingle aging, condensation, and ice dams.',
    ogImage: '/images/services_siding_living.jpg',
    ogImageWidth: '1200',
    ogImageHeight: '896',
    ogImageAlt: 'Soffit intake and roofline ventilation on residential exterior in Calgary',
    datePublished: '2026-09-05T09:00:00-06:00',
    dateModified: '2026-09-05T09:00:00-06:00',
    author: 'company',
    category: 'Roof Costs & Decisions',
    tags: ['Attic Ventilation', 'Ridge Vents', 'Soffits', 'Roof Longevity'],
    relatedService: 'residential-roofing',
    claimsConfirmed: false,
    draft: false,
    noindex: false,
    isFeatured: false
  },
  {
    id: 11,
    slug: 'coping-with-ice-dams-what-to-do-when-gutters-turn-to-ice',
    headline: 'ICE DAMS IN CALGARY: WHAT TO DO WHEN GUTTERS TURN TO ICE',
    title: 'Ice Dams in Calgary: Frozen Gutter Guide | AeroDome',
    description:
      'Find out why ice dams form along Calgary roof edges during chinooks and cold snaps, what to do safely when gutters freeze, and how to prevent winter leaks.',
    primaryKeyword: 'ice dams calgary frozen gutters',
    ogTitle: 'Ice Dams in Calgary: What to Do When Gutters Freeze',
    ogDescription:
      'Find out why ice dams form along Calgary roof edges during chinooks and cold snaps, what to do safely when gutters freeze, and how to prevent winter leaks.',
    ogImage: '/images/service_gutters.jpg',
    ogImageWidth: '1200',
    ogImageHeight: '896',
    ogImageAlt: 'Residential eavestrough and roof edge built to prevent ice dams in Calgary',
    datePublished: '2026-08-28T09:00:00-06:00',
    dateModified: '2026-08-28T09:00:00-06:00',
    author: 'company',
    category: 'Winter & Gutter Care',
    tags: ['Ice Dams', 'Gutters', 'Winter Leaks', 'Attic Air Sealing'],
    relatedService: 'gutters',
    claimsConfirmed: false,
    draft: false,
    noindex: false,
    isFeatured: false
  },
  {
    id: 12,
    slug: 'roof-repair-vs-full-replacement-decision-matrix',
    headline: 'ROOF REPAIR VS. REPLACEMENT: HOW TO MAKE THE RIGHT CALL',
    title: 'Roof Repair vs. Replacement in Calgary | AeroDome',
    description:
      'Not sure whether to repair or replace your Calgary roof? Compare roof age, shingle brittleness, and leak patterns to decide which option fits your home.',
    primaryKeyword: 'roof repair vs replacement calgary',
    ogTitle: 'Roof Repair vs. Full Replacement: How Calgary Homeowners Decide',
    ogDescription:
      'Not sure whether to repair or replace your Calgary roof? Compare roof age, shingle brittleness, and leak patterns to decide which option fits your home.',
    ogImage: '/images/services_aerial_roof.jpg',
    ogImageWidth: '1200',
    ogImageHeight: '896',
    ogImageAlt: 'Residential roof surface evaluated for roof repair vs replacement in Calgary',
    datePublished: '2026-08-20T09:00:00-06:00',
    dateModified: '2026-08-20T09:00:00-06:00',
    author: 'company',
    category: 'Roof Costs & Decisions',
    tags: ['Roof Repair', 'Replacement Guide', 'Brittle Test', 'Home Value'],
    relatedService: 'roof-replacement',
    claimsConfirmed: false,
    draft: false,
    noindex: false,
    isFeatured: false
  },
  {
    id: 13,
    slug: 'how-roof-depreciation-works-in-property-insurance-settlements',
    headline: 'HOW ROOF DEPRECIATION WORKS IN ALBERTA INSURANCE CLAIMS',
    title: 'How Roof Depreciation Works in Alberta Claims | AeroDome',
    description:
      'Understand how roof depreciation, actual cash value, and replacement cost work in Alberta property insurance claims so you know what questions to ask.',
    primaryKeyword: 'how roof depreciation works alberta insurance',
    ogTitle: 'How Roof Depreciation Works in Alberta Insurance Claims',
    ogDescription:
      'Understand how roof depreciation, actual cash value, and replacement cost work in Alberta property insurance claims so you know what questions to ask.',
    ogImage: '/about_residential_home.jpg',
    ogImageWidth: '1376',
    ogImageHeight: '768',
    ogImageAlt: 'Calgary home inspected for hail damage roof claim and depreciation review',
    datePublished: '2026-08-14T09:00:00-06:00',
    dateModified: '2026-08-14T09:00:00-06:00',
    author: 'company',
    category: 'Hail, Storms & Claims',
    tags: ['Insurance Depreciation', 'Settlements', 'ACV vs RCV', 'Property Claims'],
    relatedService: 'hail-damage',
    claimsConfirmed: false,
    draft: false,
    noindex: false,
    isFeatured: false
  }
];

export function getBlogPostSeo(slug) {
  if (!slug) return null;
  const clean = slug.toLowerCase().trim();
  return blogPostIndex.find((p) => p.slug === clean || p.legacySlug === clean) || null;
}
