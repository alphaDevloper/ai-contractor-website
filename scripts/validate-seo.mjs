import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { servicesShowcase, SITE_DOMAIN } from '../src/data/servicesData.js';
import {
  serviceAreaDetails,
  serviceAreaSeoBySlug,
  serviceAreasHubSeo
} from '../src/data/serviceAreasData.js';
import { blogHubSeo, blogPostIndex, VALID_BLOG_CATEGORIES } from '../src/data/blogSeoData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const SITEMAP_PATH = path.join(PUBLIC_DIR, 'sitemap.xml');

// Existing core page titles/descriptions that service detail pages must not duplicate
const CORE_PAGES = [
  {
    name: 'Home',
    title: 'Calgary Roofing Contractor | AeroDome Roofing',
    description:
      'Calgary roof replacement, roof repair, hail damage & storm roofing by AeroDome. Free roof inspection, 10-yr warranty, claim help. Call +1 333 456789.'
  },
  {
    name: 'About',
    title: 'About AeroDome | Calgary Roofing Company Since 2011',
    description:
      'Locally owned Calgary roofing company since 2011. Licensed, insured, 10-year workmanship warranty & certified in-house crews serving Calgary & surrounding areas.'
  },
  {
    name: 'Services Hub',
    title: 'Roofing Services Calgary | Repair & Replacement | AeroDome',
    description:
      'Calgary roofing services: roof repair, roof replacement, hail damage, metal roofs, siding & gutters. Free roof inspection & written quote. Call today.'
  },
  {
    name: 'Gallery',
    title: 'Roofing Projects Calgary | Photo Gallery | AeroDome',
    description:
      'Browse completed Calgary roofing projects: roof replacements, hail repairs, asphalt shingles, siding, gutters & windows. Request a free estimate today.'
  },
  {
    name: 'Service Areas Hub',
    title: serviceAreasHubSeo.title,
    description: serviceAreasHubSeo.description
  }
];

const REQUIRED_FIELDS = [
  'slug',
  'serviceName',
  'serviceType',
  'primaryKeyword',
  'title',
  'description',
  'ogTitle',
  'ogDescription',
  'ogImage',
  'ogImageAlt',
  'areaServed',
  'lastModified'
];

const PLACEHOLDER_PATTERNS = [
  { label: '[[', regex: /\[\[/ },
  { label: 'TODO', regex: /\bTODO\b/i },
  { label: 'lorem', regex: /\blorem\b/i },
  { label: 'undefined', regex: /\bundefined\b/i }
];

const BANNED_CLAIMS = [
  { token: 'best', regex: /\bbest\b/i },
  { token: '#1', regex: /#1\b/i },
  { token: 'cheapest', regex: /\bcheapest\b/i },
  { token: 'trusted', regex: /\btrusted\b/i },
  { token: 'guaranteed', regex: /\bguaranteed\b/i },
  { token: 'same-day', regex: /\bsame-day\b/i },
  { token: '24/7', regex: /24\/7/i }
];

const errors = [];
const warnings = [];

const seenSlugs = new Set();
const seenTitles = new Map();
const seenDescriptions = new Map();
const seenOgTitles = new Map();

// Seed core pages for cross-site duplicate checks
for (const core of CORE_PAGES) {
  seenTitles.set(core.title.toLowerCase(), core.name);
  seenDescriptions.set(core.description.toLowerCase(), core.name);
}

// Load sitemap for coverage verification
let sitemapContent = '';
if (!fs.existsSync(SITEMAP_PATH)) {
  errors.push('Missing public/sitemap.xml.');
} else {
  sitemapContent = fs.readFileSync(SITEMAP_PATH, 'utf8');
}

const tableRows = [];

for (const service of servicesShowcase) {
  const id = service.id;
  const seo = service.seo;

  if (!seo || typeof seo !== 'object') {
    errors.push(`[${id}] Missing seo object in servicesData.js.`);
    continue;
  }

  // 1. Required fields & slug match
  for (const field of REQUIRED_FIELDS) {
    const val = seo[field];
    if (
      val === undefined ||
      val === null ||
      (typeof val === 'string' && val.trim() === '') ||
      (Array.isArray(val) && val.length === 0)
    ) {
      errors.push(`[${id}] Missing required seo.${field}.`);
    }
  }

  if (seo.slug !== id) {
    errors.push(`[${id}] seo.slug ("${seo.slug}") does not match service.id ("${id}").`);
  }

  if (seenSlugs.has(seo.slug)) {
    errors.push(`[${id}] Duplicate slug "${seo.slug}".`);
  }
  seenSlugs.add(seo.slug);

  // 2. Duplicate checks across all service pages and core pages
  const titleKey = (seo.title || '').toLowerCase();
  if (seenTitles.has(titleKey)) {
    errors.push(`[${id}] Duplicate title with ${seenTitles.get(titleKey)}: "${seo.title}".`);
  } else {
    seenTitles.set(titleKey, id);
  }

  const descKey = (seo.description || '').toLowerCase();
  if (seenDescriptions.has(descKey)) {
    errors.push(
      `[${id}] Duplicate description with ${seenDescriptions.get(descKey)}: "${seo.description}".`
    );
  } else {
    seenDescriptions.set(descKey, id);
  }

  const ogTitleKey = (seo.ogTitle || '').toLowerCase();
  if (seenOgTitles.has(ogTitleKey)) {
    errors.push(`[${id}] Duplicate ogTitle with ${seenOgTitles.get(ogTitleKey)}: "${seo.ogTitle}".`);
  } else {
    seenOgTitles.set(ogTitleKey, id);
  }

  // 3. Length & Calgary checks
  if (seo.title && seo.title.length > 60) {
    errors.push(`[${id}] title exceeds 60 chars (${seo.title.length}): "${seo.title}".`);
  }
  if (seo.title && !/\bCalgary\b/i.test(seo.title)) {
    errors.push(`[${id}] title does not include "Calgary": "${seo.title}".`);
  }
  if (seo.description && seo.description.length > 155) {
    errors.push(
      `[${id}] description exceeds 155 chars (${seo.description.length}): "${seo.description}".`
    );
  }
  if (seo.ogTitle && seo.ogTitle.length > 70) {
    errors.push(`[${id}] ogTitle exceeds 70 chars (${seo.ogTitle.length}): "${seo.ogTitle}".`);
  }
  if (seo.ogImageAlt && seo.ogImageAlt.length > 125) {
    errors.push(
      `[${id}] ogImageAlt exceeds 125 chars (${seo.ogImageAlt.length}): "${seo.ogImageAlt}".`
    );
  }

  // 4. Placeholder & banned-word checks
  const confirmed = new Set((seo.confirmedClaims || []).map((c) => c.toLowerCase()));
  const textFields = [
    ['title', seo.title],
    ['description', seo.description],
    ['ogTitle', seo.ogTitle],
    ['ogDescription', seo.ogDescription]
  ];

  for (const [fieldName, value] of textFields) {
    if (!value) continue;
    for (const pat of PLACEHOLDER_PATTERNS) {
      if (pat.regex.test(value)) {
        errors.push(`[${id}] Placeholder "${pat.label}" found in seo.${fieldName}.`);
      }
    }
    for (const banned of BANNED_CLAIMS) {
      if (banned.regex.test(value) && !confirmed.has(banned.token.toLowerCase())) {
        errors.push(
          `[${id}] Banned/unconfirmed claim "${banned.token}" found in seo.${fieldName}: "${value}".`
        );
      }
    }
  }

  // 5. Canonical & OG image verification
  const canonicalUrl = `${SITE_DOMAIN}/services/${seo.slug}`;
  if (!canonicalUrl.startsWith('https://')) {
    errors.push(`[${id}] Canonical URL must start with https:// (got "${canonicalUrl}").`);
  }

  if (seo.ogImage) {
    const relPath = seo.ogImage.replace(/^\//, '');
    const absPath = path.join(PUBLIC_DIR, relPath);
    if (!fs.existsSync(absPath)) {
      errors.push(`[${id}] OG image file not found on disk: public/${relPath}`);
    }
  }

  // 6. Sitemap inclusion check
  if (sitemapContent) {
    const locTag = `<loc>${canonicalUrl}</loc>`;
    const matches = sitemapContent.split(locTag).length - 1;
    if (matches === 0) {
      errors.push(`[${id}] Missing from public/sitemap.xml: ${canonicalUrl}`);
    } else if (matches > 1) {
      errors.push(`[${id}] Appears ${matches} times in public/sitemap.xml: ${canonicalUrl}`);
    }
  }

  // 7. H1 vs primaryKeyword alignment warning
  const h1 = (service.heroHeadline || service.title || '').toLowerCase();
  const keywordWords = (seo.primaryKeyword || '')
    .toLowerCase()
    .split(/\s+/)
    .filter((w) => w.length > 2 && w !== 'calgary');
  const hasMatch = keywordWords.some((w) => h1.includes(w));
  if (!hasMatch) {
    warnings.push(
      `[${id}] H1 ("${service.heroHeadline || service.title}") contains none of primaryKeyword words ("${seo.primaryKeyword}").`
    );
  }

  tableRows.push({
    slug: seo.slug,
    title: seo.title,
    titleLen: seo.title.length,
    descLen: seo.description.length,
    primaryKeyword: seo.primaryKeyword,
    ogImage: seo.ogImage
  });
}

// Print summary table
console.log('\n=== SERVICE DETAIL SEO VALIDATION TABLE ===\n');
console.log(
  '| Slug | Title | Len | Desc Len | Primary Keyword | OG Image |'
);
console.log(
  '| --- | --- | --- | --- | --- | --- |'
);
for (const row of tableRows) {
  console.log(
    `| ${row.slug} | ${row.title} | ${row.titleLen} | ${row.descLen} | ${row.primaryKeyword} | ${row.ogImage} |`
  );
}

console.log(`\nValidated ${servicesShowcase.length} service detail pages.`);

// ── SERVICE AREA DETAIL PAGES VALIDATION ──
const AREA_REQUIRED_FIELDS = [
  'slug',
  'locationName',
  'primaryKeyword',
  'title',
  'description',
  'ogTitle',
  'ogDescription',
  'twitterTitle',
  'twitterDescription',
  'ogImage',
  'ogImageAlt'
];

const areaSlugs = Object.keys(serviceAreaDetails);
const areaRows = [];

for (const slug of areaSlugs) {
  const seo = serviceAreaSeoBySlug[slug];
  if (!seo) {
    errors.push(`[area:${slug}] Missing entry in serviceAreaSeoBySlug.`);
    continue;
  }

  for (const field of AREA_REQUIRED_FIELDS) {
    if (!seo[field] || typeof seo[field] !== 'string' || seo[field].trim() === '') {
      errors.push(`[area:${slug}] Missing required seo.${field}.`);
    }
  }

  if (seo.slug !== slug) {
    errors.push(`[area:${slug}] seo.slug ("${seo.slug}") does not match key ("${slug}").`);
  }

  const tKey = (seo.title || '').toLowerCase();
  if (seenTitles.has(tKey)) {
    errors.push(`[area:${slug}] Duplicate title with ${seenTitles.get(tKey)}: "${seo.title}".`);
  } else {
    seenTitles.set(tKey, `area:${slug}`);
  }

  const dKey = (seo.description || '').toLowerCase();
  if (seenDescriptions.has(dKey)) {
    errors.push(`[area:${slug}] Duplicate description with ${seenDescriptions.get(dKey)}: "${seo.description}".`);
  } else {
    seenDescriptions.set(dKey, `area:${slug}`);
  }

  const ogKey = (seo.ogTitle || '').toLowerCase();
  if (seenOgTitles.has(ogKey)) {
    errors.push(`[area:${slug}] Duplicate ogTitle with ${seenOgTitles.get(ogKey)}: "${seo.ogTitle}".`);
  } else {
    seenOgTitles.set(ogKey, `area:${slug}`);
  }

  if (seo.title && seo.title.length > 60) {
    errors.push(`[area:${slug}] title exceeds 60 chars (${seo.title.length}): "${seo.title}".`);
  }
  if (seo.description && seo.description.length > 160) {
    errors.push(`[area:${slug}] description exceeds 160 chars (${seo.description.length}): "${seo.description}".`);
  }
  if (seo.ogTitle && seo.ogTitle.length > 70) {
    errors.push(`[area:${slug}] ogTitle exceeds 70 chars (${seo.ogTitle.length}): "${seo.ogTitle}".`);
  }
  if (seo.ogImageAlt && seo.ogImageAlt.length > 125) {
    errors.push(`[area:${slug}] ogImageAlt exceeds 125 chars (${seo.ogImageAlt.length}): "${seo.ogImageAlt}".`);
  }

  const confirmed = new Set((seo.confirmedClaims || []).map((c) => c.toLowerCase()));
  const textFields = [
    ['title', seo.title],
    ['description', seo.description],
    ['ogTitle', seo.ogTitle],
    ['ogDescription', seo.ogDescription],
    ['twitterTitle', seo.twitterTitle],
    ['twitterDescription', seo.twitterDescription]
  ];
  for (const [fieldName, value] of textFields) {
    if (!value) continue;
    for (const pat of PLACEHOLDER_PATTERNS) {
      if (pat.regex.test(value)) {
        errors.push(`[area:${slug}] Placeholder "${pat.label}" found in seo.${fieldName}.`);
      }
    }
    for (const banned of BANNED_CLAIMS) {
      if (banned.regex.test(value) && !confirmed.has(banned.token.toLowerCase())) {
        errors.push(`[area:${slug}] Banned/unconfirmed claim "${banned.token}" in seo.${fieldName}: "${value}".`);
      }
    }
  }

  const canonicalUrl = `${SITE_DOMAIN}/service-areas/${seo.slug}`;
  if (!canonicalUrl.startsWith('https://')) {
    errors.push(`[area:${slug}] Canonical URL must start with https://.`);
  }

  if (seo.ogImage) {
    const relPath = seo.ogImage.replace(/^\//, '');
    const absPath = path.join(PUBLIC_DIR, relPath);
    if (!fs.existsSync(absPath)) {
      errors.push(`[area:${slug}] OG image file not found on disk: public/${relPath}`);
    }
  }

  if (sitemapContent) {
    const locTag = `<loc>${canonicalUrl}</loc>`;
    const matches = sitemapContent.split(locTag).length - 1;
    if (matches === 0) {
      errors.push(`[area:${slug}] Missing from public/sitemap.xml: ${canonicalUrl}`);
    } else if (matches > 1) {
      errors.push(`[area:${slug}] Appears ${matches} times in public/sitemap.xml: ${canonicalUrl}`);
    }
  }

  areaRows.push({
    slug: seo.slug,
    location: seo.locationName,
    title: seo.title,
    titleLen: seo.title.length,
    descLen: seo.description.length,
    primaryKeyword: seo.primaryKeyword,
    ogImage: seo.ogImage
  });
}

console.log('\n=== SERVICE AREA DETAIL SEO VALIDATION TABLE ===\n');
console.log('| Slug | Location | Title | Len | Desc Len | Primary Keyword | OG Image |');
console.log('| --- | --- | --- | --- | --- | --- | --- |');
for (const row of areaRows) {
  console.log(
    `| ${row.slug} | ${row.location} | ${row.title} | ${row.titleLen} | ${row.descLen} | ${row.primaryKeyword} | ${row.ogImage} |`
  );
}
console.log(`\nValidated ${areaSlugs.length} curated service area detail pages.`);

// ── BLOG HUB PAGE VALIDATION (/blog) ──
const BLOG_BANNED_CLAIMS = [
  { token: 'best', regex: /\bbest\b/i },
  { token: '#1', regex: /#1\b/i },
  { token: 'ultimate', regex: /\bultimate\b/i },
  { token: 'trusted', regex: /\btrusted\b/i },
  { token: 'weekly', regex: /\bweekly\b/i },
  { token: 'daily', regex: /\bdaily\b/i },
  { token: 'guaranteed', regex: /\bguaranteed\b/i }
];

const blogsSource = fs.readFileSync(path.join(ROOT_DIR, 'src', 'data', 'blogs.js'), 'utf8');
const blogCanonical = `${SITE_DOMAIN}${blogHubSeo.path}`;

if (!blogHubSeo.title || !blogHubSeo.description) {
  errors.push('[blog] Empty title or description.');
}
if (!blogCanonical.startsWith('https://')) {
  errors.push('[blog] Canonical must be absolute https.');
}
if (blogHubSeo.title.length > 60) {
  errors.push(`[blog] title exceeds 60 chars (${blogHubSeo.title.length}): "${blogHubSeo.title}".`);
}
if (blogHubSeo.description.length > 155) {
  errors.push(`[blog] description exceeds 155 chars (${blogHubSeo.description.length}): "${blogHubSeo.description}".`);
}
if (!/\bCalgary\b/i.test(blogHubSeo.title)) {
  errors.push(`[blog] title lacks "Calgary": "${blogHubSeo.title}".`);
}
if (/\b\d{4}\b/.test(blogHubSeo.title)) {
  errors.push(`[blog] title must not contain a 4-digit year: "${blogHubSeo.title}".`);
}

const blogTitleKey = blogHubSeo.title.toLowerCase();
if (seenTitles.has(blogTitleKey)) {
  errors.push(`[blog] Duplicate title with ${seenTitles.get(blogTitleKey)}: "${blogHubSeo.title}".`);
} else {
  seenTitles.set(blogTitleKey, 'blog');
}

const blogDescKey = blogHubSeo.description.toLowerCase();
if (seenDescriptions.has(blogDescKey)) {
  errors.push(`[blog] Duplicate description with ${seenDescriptions.get(blogDescKey)}: "${blogHubSeo.description}".`);
} else {
  seenDescriptions.set(blogDescKey, 'blog');
}

for (const [fieldName, value] of [
  ['title', blogHubSeo.title],
  ['description', blogHubSeo.description],
  ['ogTitle', blogHubSeo.ogTitle],
  ['ogDescription', blogHubSeo.ogDescription]
]) {
  if (!value) continue;
  for (const pat of PLACEHOLDER_PATTERNS) {
    if (pat.regex.test(value)) {
      errors.push(`[blog] Placeholder "${pat.label}" found in ${fieldName}.`);
    }
  }
  for (const banned of BLOG_BANNED_CLAIMS) {
    if (banned.regex.test(value)) {
      errors.push(`[blog] Banned/unconfirmed word "${banned.token}" found in ${fieldName}.`);
    }
  }
}

if (blogHubSeo.ogImage) {
  const relPath = blogHubSeo.ogImage.replace(/^\//, '');
  if (!fs.existsSync(path.join(PUBLIC_DIR, relPath))) {
    errors.push(`[blog] OG image file not found on disk: public/${relPath}`);
  }
}

for (const post of blogPostIndex) {
  if (!blogsSource.includes(`'${post.slug}'`)) {
    errors.push(`[blog] JSON-LD blogPost slug "${post.slug}" not found in src/data/blogs.js.`);
  }
}

if (sitemapContent) {
  const locTag = `<loc>${blogCanonical}</loc>`;
  const matches = sitemapContent.split(locTag).length - 1;
  if (matches === 0) {
    errors.push(`[blog] Missing from public/sitemap.xml: ${blogCanonical}`);
  } else if (matches > 1) {
    errors.push(`[blog] Appears ${matches} times in public/sitemap.xml: ${blogCanonical}`);
  }
}

console.log('\n=== BLOG HUB SEO VALIDATION TABLE ===\n');
console.log('| URL | Title | Desc Len | Canonical | Robots |');
console.log('| --- | --- | --- | --- | --- |');
console.log(
  `| ${blogHubSeo.path} | ${blogHubSeo.title} | ${blogHubSeo.description.length} | ${blogCanonical} | ${blogHubSeo.robots} |`
);
console.log('\nValidated 1 blog hub page.');

// ── INDIVIDUAL BLOG POST PAGES VALIDATION (13) ──
const POST_REQUIRED_FIELDS = [
  'slug',
  'title',
  'description',
  'primaryKeyword',
  'ogTitle',
  'ogDescription',
  'ogImage',
  'ogImageAlt',
  'datePublished',
  'dateModified',
  'author',
  'category',
  'relatedService'
];

const POST_BANNED_CLAIMS = [
  { token: 'best', regex: /\bbest\b/i },
  { token: '#1', regex: /#1\b/i },
  { token: 'ultimate', regex: /\bultimate\b/i },
  { token: 'complete guide', regex: /\bcomplete guide\b/i },
  { token: 'trusted', regex: /\btrusted\b/i },
  { token: 'guaranteed', regex: /\bguaranteed\b/i },
  { token: 'cheapest', regex: /\bcheapest\b/i }
];

const ISO_TZ_REGEX = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:\d{2})$/;
const servicePrimaryKeywords = new Set(
  servicesShowcase.map((s) => (s.seo?.primaryKeyword || '').toLowerCase())
);
const validCategorySet = new Set(VALID_BLOG_CATEGORIES);
const vercelJsonText = fs.readFileSync(path.join(ROOT_DIR, 'vercel.json'), 'utf8');

const seenPostSlugs = new Set();
const seenPostKeywords = new Set();
const postRows = [];

for (const post of blogPostIndex) {
  const label = `post:${post.slug}`;

  for (const field of POST_REQUIRED_FIELDS) {
    if (!post[field] || (typeof post[field] === 'string' && post[field].trim() === '')) {
      errors.push(`[${label}] Missing required field "${field}".`);
    }
  }

  if (seenPostSlugs.has(post.slug)) {
    errors.push(`[${label}] Duplicate post slug.`);
  }
  seenPostSlugs.add(post.slug);

  if (!blogsSource.includes(`'${post.slug}'`)) {
    errors.push(`[${label}] Slug not found in src/data/blogs.js.`);
  }

  const pk = (post.primaryKeyword || '').toLowerCase();
  if (seenPostKeywords.has(pk)) {
    errors.push(`[${label}] Duplicate primaryKeyword "${post.primaryKeyword}".`);
  }
  seenPostKeywords.add(pk);
  if (servicePrimaryKeywords.has(pk)) {
    errors.push(`[${label}] primaryKeyword "${post.primaryKeyword}" overlaps a service page primaryKeyword.`);
  }

  const tKey = (post.title || '').toLowerCase();
  if (seenTitles.has(tKey)) {
    errors.push(`[${label}] Duplicate title with ${seenTitles.get(tKey)}: "${post.title}".`);
  } else {
    seenTitles.set(tKey, label);
  }

  const dKey = (post.description || '').toLowerCase();
  if (seenDescriptions.has(dKey)) {
    errors.push(`[${label}] Duplicate description with ${seenDescriptions.get(dKey)}: "${post.description}".`);
  } else {
    seenDescriptions.set(dKey, label);
  }

  const ogKey = (post.ogTitle || '').toLowerCase();
  if (seenOgTitles.has(ogKey)) {
    errors.push(`[${label}] Duplicate ogTitle with ${seenOgTitles.get(ogKey)}: "${post.ogTitle}".`);
  } else {
    seenOgTitles.set(ogKey, label);
  }

  if (post.title && post.title.length > 60) {
    errors.push(`[${label}] title exceeds 60 chars (${post.title.length}): "${post.title}".`);
  }
  if (post.description && post.description.length > 155) {
    errors.push(`[${label}] description exceeds 155 chars (${post.description.length}): "${post.description}".`);
  }
  if (post.description && post.description.length < 110) {
    warnings.push(`[${label}] description is short (${post.description.length} chars).`);
  }
  if (post.title && /\b\d{4}\b/.test(post.title)) {
    errors.push(`[${label}] title contains a 4-digit year: "${post.title}".`);
  }

  for (const [fieldName, value] of [
    ['title', post.title],
    ['description', post.description],
    ['ogTitle', post.ogTitle],
    ['ogDescription', post.ogDescription]
  ]) {
    if (!value) continue;
    for (const pat of PLACEHOLDER_PATTERNS) {
      if (pat.regex.test(value)) {
        errors.push(`[${label}] Placeholder "${pat.label}" found in ${fieldName}.`);
      }
    }
    for (const banned of POST_BANNED_CLAIMS) {
      if (banned.regex.test(value) && !post.claimsConfirmed) {
        errors.push(`[${label}] Banned word "${banned.token}" found in ${fieldName}.`);
      }
    }
    if (!post.claimsConfirmed && (fieldName === 'title' || fieldName === 'description')) {
      if (/[%$]|\b\d+\b/.test(value)) {
        errors.push(`[${label}] Unconfirmed stat/number/currency found in ${fieldName}: "${value}".`);
      }
    }
  }

  if (!ISO_TZ_REGEX.test(post.datePublished || '')) {
    errors.push(`[${label}] datePublished must be ISO 8601 with timezone: "${post.datePublished}".`);
  }
  if (!ISO_TZ_REGEX.test(post.dateModified || '')) {
    errors.push(`[${label}] dateModified must be ISO 8601 with timezone: "${post.dateModified}".`);
  }
  const pubMs = Date.parse(post.datePublished);
  const modMs = Date.parse(post.dateModified);
  if (!Number.isNaN(pubMs) && !Number.isNaN(modMs) && modMs < pubMs) {
    errors.push(`[${label}] dateModified (${post.dateModified}) is before datePublished (${post.datePublished}).`);
  }
  if (!post.draft && !Number.isNaN(pubMs) && pubMs > Date.now()) {
    errors.push(`[${label}] Published post has a future datePublished (${post.datePublished}).`);
  }

  if (!validCategorySet.has(post.category)) {
    errors.push(`[${label}] Invalid category "${post.category}".`);
  }

  if (post.ogImage) {
    const relPath = post.ogImage.replace(/^\//, '');
    if (!fs.existsSync(path.join(PUBLIC_DIR, relPath))) {
      errors.push(`[${label}] OG image file not found on disk: public/${relPath}`);
    }
  }

  const postCanonical = `${SITE_DOMAIN}/blog/${post.slug}`;
  if (!postCanonical.startsWith('https://')) {
    errors.push(`[${label}] Canonical URL must start with https://.`);
  }

  if (sitemapContent) {
    const locTag = `<loc>${postCanonical}</loc>`;
    const matches = sitemapContent.split(locTag).length - 1;
    if (post.draft || post.noindex) {
      if (matches > 0) {
        errors.push(`[${label}] Draft/noindex post must not appear in sitemap.xml.`);
      }
    } else if (matches === 0) {
      errors.push(`[${label}] Missing from public/sitemap.xml: ${postCanonical}`);
    } else if (matches > 1) {
      errors.push(`[${label}] Appears ${matches} times in public/sitemap.xml: ${postCanonical}`);
    }
  }

  if (post.legacySlug && !vercelJsonText.includes(`/blog/${post.legacySlug}`)) {
    errors.push(`[${label}] Missing 301 redirect in vercel.json for legacySlug "/blog/${post.legacySlug}".`);
  }

  // Warning: H1 vs primaryKeyword alignment
  const h1 = (post.headline || '').toLowerCase();
  const kwWords = pk.split(/\s+/).filter((w) => w.length > 2 && w !== 'calgary' && w !== 'alberta');
  if (!kwWords.some((w) => h1.includes(w))) {
    warnings.push(`[${label}] H1 ("${post.headline}") lacks words from primaryKeyword ("${post.primaryKeyword}").`);
  }

  postRows.push({
    slug: post.slug,
    title: post.title,
    titleLen: post.title.length,
    descLen: post.description.length,
    primaryKeyword: post.primaryKeyword,
    published: post.datePublished.slice(0, 10),
    modified: post.dateModified.slice(0, 10),
    ogImage: post.ogImage
  });
}

console.log('\n=== BLOG POST SEO VALIDATION TABLE ===\n');
console.log('| Slug | Title | Len | Desc Len | Primary Keyword | Published | Modified | OG Image |');
console.log('| --- | --- | --- | --- | --- | --- | --- | --- |');
for (const row of postRows) {
  console.log(
    `| ${row.slug} | ${row.title} | ${row.titleLen} | ${row.descLen} | ${row.primaryKeyword} | ${row.published} | ${row.modified} | ${row.ogImage} |`
  );
}
console.log(`\nValidated ${blogPostIndex.length} individual blog post pages.`);

// ── CONTACT PAGE VALIDATION (/contact) ──
const CONTACT_SEO = {
  path: '/contact',
  title: 'Contact AeroDome Roofing | Free Inspection Calgary',
  description:
    'Contact AeroDome Roofing in Calgary by phone at +1 333 456789 or send a message online to book a free roof inspection and written report. Call anytime.',
  ogTitle: 'Contact AeroDome Roofing | Calgary Roofing Estimates',
  ogImage: '/about_residential_home.jpg',
  robots: 'index, follow',
  confirmedPhone: '+1 333 456789'
};

const CONTACT_BANNED_CLAIMS = [
  { token: 'best', regex: /\bbest\b/i },
  { token: '#1', regex: /#1\b/i },
  { token: 'trusted', regex: /\btrusted\b/i },
  { token: '24/7', regex: /24\/7/i },
  { token: 'same-day', regex: /\bsame-day\b/i },
  { token: 'guaranteed', regex: /\bguaranteed\b/i },
  { token: 'emergency', regex: /\bemergency\b/i }
];

const contactCanonical = `${SITE_DOMAIN}${CONTACT_SEO.path}`;
const contactSource = fs.readFileSync(path.join(ROOT_DIR, 'src', 'pages', 'ContactPage.jsx'), 'utf8');
const indexHtmlSource = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8');

if (!CONTACT_SEO.title || !CONTACT_SEO.description) {
  errors.push('[contact] Empty title or description.');
}
if (CONTACT_SEO.title.length > 60) {
  errors.push(`[contact] title exceeds 60 chars (${CONTACT_SEO.title.length}).`);
}
if (CONTACT_SEO.description.length > 155) {
  errors.push(`[contact] description exceeds 155 chars (${CONTACT_SEO.description.length}).`);
}
if (!/\bCalgary\b/i.test(CONTACT_SEO.title)) {
  errors.push('[contact] title lacks "Calgary".');
}
if (!contactCanonical.startsWith('https://')) {
  errors.push('[contact] canonical must be absolute https.');
}

const cTitleKey = CONTACT_SEO.title.toLowerCase();
if (seenTitles.has(cTitleKey)) {
  errors.push(`[contact] Duplicate title with ${seenTitles.get(cTitleKey)}.`);
} else {
  seenTitles.set(cTitleKey, 'contact');
}

const cDescKey = CONTACT_SEO.description.toLowerCase();
if (seenDescriptions.has(cDescKey)) {
  errors.push(`[contact] Duplicate description with ${seenDescriptions.get(cDescKey)}.`);
} else {
  seenDescriptions.set(cDescKey, 'contact');
}

for (const [fieldName, value] of [
  ['title', CONTACT_SEO.title],
  ['description', CONTACT_SEO.description],
  ['ogTitle', CONTACT_SEO.ogTitle]
]) {
  for (const pat of PLACEHOLDER_PATTERNS) {
    if (pat.regex.test(value)) {
      errors.push(`[contact] Placeholder "${pat.label}" found in ${fieldName}.`);
    }
  }
  for (const banned of CONTACT_BANNED_CLAIMS) {
    if (banned.regex.test(value)) {
      errors.push(`[contact] Banned/unconfirmed word "${banned.token}" found in ${fieldName}.`);
    }
  }
}

// Verify phone digits match across tags, visible ContactPage.jsx, and index.html business schema
const expectedDigits = CONTACT_SEO.confirmedPhone.replace(/\D/g, '');
const descDigits = (CONTACT_SEO.description.match(/\+?\d[\d\s\-()]{6,}\d/) || [''])[0].replace(/\D/g, '');
const visibleTelMatch = contactSource.match(/href="tel:([^"]+)"/);
const visibleDigits = visibleTelMatch ? visibleTelMatch[1].replace(/\D/g, '') : '';
const schemaTelMatch = indexHtmlSource.match(/"telephone"\s*:\s*"([^"]+)"/);
const schemaDigits = schemaTelMatch ? schemaTelMatch[1].replace(/\D/g, '') : '';

if (descDigits && descDigits !== expectedDigits) {
  errors.push(`[contact] Phone digits in description (${descDigits}) differ from confirmed (${expectedDigits}).`);
}
if (visibleDigits !== expectedDigits) {
  errors.push(`[contact] Phone digits in ContactPage.jsx tel: (${visibleDigits}) differ from confirmed (${expectedDigits}).`);
}
if (schemaDigits !== expectedDigits) {
  errors.push(`[contact] Phone digits in index.html schema (${schemaDigits}) differ from confirmed (${expectedDigits}).`);
}

// Verify single #business entity in index.html
const businessEntityDefs = indexHtmlSource.match(/"@type"\s*:\s*"RoofingContractor"/g) || [];
if (businessEntityDefs.length !== 1) {
  errors.push(`[contact] Expected exactly 1 RoofingContractor business entity in index.html, found ${businessEntityDefs.length}.`);
}

if (!fs.existsSync(path.join(PUBLIC_DIR, CONTACT_SEO.ogImage.replace(/^\//, '')))) {
  errors.push(`[contact] OG image missing on disk: public${CONTACT_SEO.ogImage}`);
}

if (sitemapContent) {
  const locTag = `<loc>${contactCanonical}</loc>`;
  const matches = sitemapContent.split(locTag).length - 1;
  if (matches !== 1) {
    errors.push(`[contact] Expected ${contactCanonical} once in sitemap.xml, found ${matches}.`);
  }
}

console.log('\n=== CONTACT PAGE SEO VALIDATION TABLE ===\n');
console.log('| URL | Title | Desc Len | Canonical | Robots |');
console.log('| --- | --- | --- | --- | --- |');
console.log(
  `| ${CONTACT_SEO.path} | ${CONTACT_SEO.title} | ${CONTACT_SEO.description.length} | ${contactCanonical} | ${CONTACT_SEO.robots} |`
);
console.log('\nValidated 1 contact page.');

if (warnings.length > 0) {
  console.log(`\nWarnings (${warnings.length}):`);
  for (const w of warnings) {
    console.log(`  WARN: ${w}`);
  }
}

if (errors.length > 0) {
  console.error(`\nSEO VALIDATION FAILED (${errors.length} error(s)):`);
  for (const e of errors) {
    console.error(`  ERROR: ${e}`);
  }
  process.exit(1);
}

console.log('\nSEO VALIDATION PASSED: 0 errors.\n');
