/**
 * blogSeoData.js
 * Pure JS (no Vite asset imports) so both React components and Node build scripts
 * (validate-seo.mjs, prerender-meta.mjs) share a single source of truth for Blog Hub SEO.
 */

export const BLOG_POSTS_PER_PAGE = 6;
export const BLOG_NEWEST_POST_DATE = '2026-10-14';

// Canonical list of published blog posts (synced with src/data/blogs.js)
export const blogPostIndex = [
  {
    id: 1,
    slug: 'clogged-gutters-calgary-roof-warning-signs',
    title: 'CLOGGED GUTTERS IN CALGARY: ROOF WARNING SIGNS TO WATCH',
    category: 'Winter & Gutter Care',
    datePublished: '2026-10-10',
    isFeatured: true
  },
  {
    id: 2,
    slug: 'roof-replacement-cost-calgary-what-drives-price',
    title: 'ROOF REPLACEMENT COST IN CALGARY: WHAT DRIVES THE PRICE',
    category: 'Roof Costs & Decisions',
    datePublished: '2026-10-14',
    isFeatured: false
  },
  {
    id: 3,
    slug: 'storm-chaser-roofers-calgary-6-red-flags',
    title: 'STORM CHASER ROOFERS IN CALGARY: 6 RED FLAGS TO WATCH FOR',
    category: 'Hail, Storms & Claims',
    datePublished: '2026-10-12',
    isFeatured: false
  },
  {
    id: 4,
    slug: 'how-to-file-roof-insurance-claim-calgary-before-winter',
    title: 'HOW TO FILE A ROOF INSURANCE CLAIM IN CALGARY BEFORE SNOW',
    category: 'Hail, Storms & Claims',
    datePublished: '2026-10-07',
    isFeatured: false
  },
  {
    id: 5,
    slug: 'calgary-roof-inspection-checklist-before-winter',
    title: 'CALGARY ROOF INSPECTION CHECKLIST: WHAT TO CHECK IN FALL',
    category: 'Winter & Gutter Care',
    datePublished: '2026-10-04',
    isFeatured: false
  },
  {
    id: 6,
    slug: '7-fall-roof-maintenance-tips-calgary-homeowners',
    title: '7 FALL ROOF MAINTENANCE TIPS FOR CALGARY HOMEOWNERS',
    category: 'Winter & Gutter Care',
    datePublished: '2026-09-29',
    isFeatured: false
  },
  {
    id: 7,
    slug: 'metal-roofing-calgary-5-common-myths-explained',
    title: 'METAL ROOFING IN CALGARY: 5 COMMON MYTHS EXPLAINED',
    category: 'Roofing Materials',
    datePublished: '2026-09-24',
    isFeatured: false
  },
  {
    id: 8,
    slug: 'class-4-impact-resistant-shingles-worth-the-upgrade',
    title: 'CLASS 4 IMPACT RESISTANT SHINGLES: ARE THEY WORTH IT HERE?',
    category: 'Roofing Materials',
    datePublished: '2026-09-18',
    isFeatured: false
  },
  {
    id: 9,
    slug: 'emergency-roof-tarping-how-to-prevent-ceiling-collapse',
    title: 'EMERGENCY ROOF TARPING: PREVENTING WATER DAMAGE AFTER STORMS',
    category: 'Hail, Storms & Claims',
    datePublished: '2026-09-12',
    isFeatured: false
  },
  {
    id: 10,
    slug: 'attic-ventilation-101-how-ridge-vents-prevent-roof-failure',
    title: 'ATTIC VENTILATION 101: HOW AIRFLOW PREVENTS ROOF FAILURE',
    category: 'Roof Costs & Decisions',
    datePublished: '2026-09-05',
    isFeatured: false
  },
  {
    id: 11,
    slug: 'coping-with-ice-dams-what-to-do-when-gutters-turn-to-ice',
    title: 'ICE DAMS IN CALGARY: WHAT TO DO WHEN GUTTERS TURN TO ICE',
    category: 'Winter & Gutter Care',
    datePublished: '2026-08-28',
    isFeatured: false
  },
  {
    id: 12,
    slug: 'roof-repair-vs-full-replacement-decision-matrix',
    title: 'ROOF REPAIR VS. REPLACEMENT: HOW TO MAKE THE RIGHT CALL',
    category: 'Roof Costs & Decisions',
    datePublished: '2026-08-20',
    isFeatured: false
  },
  {
    id: 13,
    slug: 'how-roof-depreciation-works-in-property-insurance-settlements',
    title: 'HOW ROOF DEPRECIATION WORKS IN ALBERTA INSURANCE CLAIMS',
    category: 'Hail, Storms & Claims',
    datePublished: '2026-08-14',
    isFeatured: false
  }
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
