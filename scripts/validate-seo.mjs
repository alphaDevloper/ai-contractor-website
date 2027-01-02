import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { servicesShowcase, SITE_DOMAIN } from '../src/data/servicesData.js';
import {
  serviceAreaDetails,
  serviceAreaSeoBySlug,
  serviceAreasHubSeo
} from '../src/data/serviceAreasData.js';
import { blogHubSeo, blogPostIndex } from '../src/data/blogSeoData.js';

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
