import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { servicesShowcase, SITE_DOMAIN } from '../src/data/servicesData.js';
import { galleryProjects } from '../src/data/galleryData.js';
import {
  serviceAreasHubSeo,
  serviceAreaRegions,
  serviceAreaDetails,
  serviceAreaSeoBySlug
} from '../src/data/serviceAreasData.js';
import { blogHubSeo, blogPostIndex } from '../src/data/blogSeoData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const BASE_HTML_PATH = path.join(DIST_DIR, 'index.html');

function escapeAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildHeadTags(page) {
  const jsonLd = JSON.stringify(page.schema).replace(/</g, '\\u003c');
  const ogType = page.ogType || 'website';
  const tags = [
    `    <title data-static-route="true">${escapeHtml(page.title)}</title>`,
    `    <meta data-static-route="true" name="description" content="${escapeAttr(page.description)}" />`,
    `    <link data-static-route="true" rel="canonical" href="${escapeAttr(page.canonical)}" />`,
    `    <meta data-static-route="true" name="robots" content="${escapeAttr(page.robots || 'index, follow')}" />`,
    `    <meta data-static-route="true" property="og:type" content="${escapeAttr(ogType)}" />`,
    `    <meta data-static-route="true" property="og:site_name" content="AeroDome Roofing" />`,
    `    <meta data-static-route="true" property="og:locale" content="en_CA" />`,
    `    <meta data-static-route="true" property="og:url" content="${escapeAttr(page.canonical)}" />`,
    `    <meta data-static-route="true" property="og:title" content="${escapeAttr(page.ogTitle)}" />`,
    `    <meta data-static-route="true" property="og:description" content="${escapeAttr(page.ogDescription)}" />`,
    `    <meta data-static-route="true" property="og:image" content="${escapeAttr(page.ogImage)}" />`,
    `    <meta data-static-route="true" property="og:image:width" content="${escapeAttr(page.ogImageWidth || '1200')}" />`,
    `    <meta data-static-route="true" property="og:image:height" content="${escapeAttr(page.ogImageHeight || '630')}" />`,
    `    <meta data-static-route="true" property="og:image:alt" content="${escapeAttr(page.ogImageAlt)}" />`
  ];

  if (ogType === 'article') {
    if (page.datePublished) {
      tags.push(`    <meta data-static-route="true" property="article:published_time" content="${escapeAttr(page.datePublished)}" />`);
    }
    if (page.dateModified) {
      tags.push(`    <meta data-static-route="true" property="article:modified_time" content="${escapeAttr(page.dateModified)}" />`);
    }
    if (page.section) {
      tags.push(`    <meta data-static-route="true" property="article:section" content="${escapeAttr(page.section)}" />`);
    }
    for (const tag of page.tags || []) {
      tags.push(`    <meta data-static-route="true" property="article:tag" content="${escapeAttr(tag)}" />`);
    }
  }

  tags.push(
    `    <meta data-static-route="true" name="twitter:card" content="summary_large_image" />`,
    `    <meta data-static-route="true" name="twitter:title" content="${escapeAttr(page.twitterTitle || page.ogTitle)}" />`,
    `    <meta data-static-route="true" name="twitter:description" content="${escapeAttr(page.twitterDescription || page.ogDescription)}" />`,
    `    <meta data-static-route="true" name="twitter:image" content="${escapeAttr(page.ogImage)}" />`,
    `    <meta data-static-route="true" name="twitter:image:alt" content="${escapeAttr(page.ogImageAlt)}" />`,
    `    <script data-static-route="true" type="application/ld+json">${jsonLd}</script>`
  );

  return tags.join('\n');
}

function stripStaticHomeTags(html) {
  return html
    .replace(/\s*<title\b[^>]*data-static-home="true"[^>]*>[\s\S]*?<\/title>/gi, '')
    .replace(/\s*<meta\b[^>]*data-static-home="true"[^>]*\/?>/gi, '')
    .replace(/\s*<link\b[^>]*data-static-home="true"[^>]*\/?>/gi, '');
}

function buildRouteList() {
  const routes = [];

  // 1. About Page (+ /about-us alias)
  const aboutPage = {
    title: 'About AeroDome | Calgary Roofing Company Since 2011',
    description:
      'Licensed Calgary roofers since 2011. COR certified, BBB accredited, Owens Corning Platinum & 10-yr warranty for residential roofing. Free inspection.',
    ogTitle: 'About AeroDome Roofing — Licensed Calgary Roofers & In-House Crew',
    ogDescription:
      "Meet Calgary's local in-house roofing crew since 2011. Residential roof replacement, hail repair & exteriors backed by a 10-yr warranty. Free estimate.",
    canonical: `${SITE_DOMAIN}/about`,
    ogImage: `${SITE_DOMAIN}/about_residential_home.jpg`,
    ogImageWidth: '1200',
    ogImageHeight: '630',
    ogImageAlt: 'Residential home with completed architectural shingle roof in Calgary, Alberta',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'AboutPage',
          '@id': `${SITE_DOMAIN}/about#webpage`,
          url: `${SITE_DOMAIN}/about`,
          name: 'About AeroDome | Calgary Roofing Company Since 2011',
          description:
            'Licensed Calgary roofers since 2011. COR certified, BBB accredited, Owens Corning Platinum & 10-yr warranty for residential roofing. Free inspection.',
          about: { '@id': `${SITE_DOMAIN}/#business` }
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_DOMAIN}/` },
            { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE_DOMAIN}/about` }
          ]
        },
        {
          '@type': 'Person',
          name: 'Nolan Thrace',
          jobTitle: 'Founder',
          worksFor: { '@id': `${SITE_DOMAIN}/#business` }
        }
      ]
    }
  };
  routes.push({ outPath: 'about.html', ...aboutPage });
  routes.push({ outPath: 'about-us.html', ...aboutPage });

  // 2. Services Hub Page
  const servicesHubTitle = 'Roofing Services Calgary | Repair & Replacement | AeroDome';
  const servicesHubDesc =
    'Calgary roofing services: roof repair, roof replacement, hail damage, metal roofs, siding & gutters. Free roof inspection & written quote. Call today.';
  routes.push({
    outPath: 'services.html',
    title: servicesHubTitle,
    description: servicesHubDesc,
    ogTitle: 'Calgary Roofing & Exterior Services — Free Inspection | AeroDome',
    ogDescription: servicesHubDesc,
    canonical: `${SITE_DOMAIN}/services`,
    ogImage: `${SITE_DOMAIN}/images/services_aerial_roof.jpg`,
    ogImageWidth: '1200',
    ogImageHeight: '630',
    ogImageAlt: 'Aerial view of completed residential shingle roof installation in Calgary, Alberta',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          '@id': `${SITE_DOMAIN}/services#webpage`,
          url: `${SITE_DOMAIN}/services`,
          name: servicesHubTitle,
          description: servicesHubDesc,
          about: { '@id': `${SITE_DOMAIN}/#business` },
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: servicesShowcase.map((service, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: service.title,
              url: `${SITE_DOMAIN}/services/${service.id}`
            }))
          }
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_DOMAIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_DOMAIN}/services` }
          ]
        }
      ]
    }
  });

  // 3. All 13 Service Detail Pages (driven from servicesData.js)
  for (const service of servicesShowcase) {
    const seo = service.seo;
    const canonical = `${SITE_DOMAIN}/services/${seo.slug}`;
    const ogImage = seo.ogImage.startsWith('http') ? seo.ogImage : `${SITE_DOMAIN}${seo.ogImage}`;
    const graph = [
      {
        '@type': 'Service',
        '@id': `${canonical}#service`,
        name: seo.serviceName,
        serviceType: seo.serviceType,
        description: seo.description,
        url: canonical,
        image: ogImage,
        provider: { '@id': `${SITE_DOMAIN}/#business` },
        areaServed: seo.areaServed.map((place) => ({ '@type': 'City', name: place }))
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_DOMAIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_DOMAIN}/services` },
          { '@type': 'ListItem', position: 3, name: seo.serviceName, item: canonical }
        ]
      }
    ];
    if (service.faqs && service.faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        '@id': `${canonical}#faq`,
        mainEntity: service.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a }
        }))
      });
    }

    routes.push({
      outPath: path.join('services', `${seo.slug}.html`),
      title: seo.title,
      description: seo.description,
      ogTitle: seo.ogTitle,
      ogDescription: seo.ogDescription,
      canonical,
      ogImage,
      ogImageWidth: '1200',
      ogImageHeight: '630',
      ogImageAlt: seo.ogImageAlt,
      schema: { '@context': 'https://schema.org', '@graph': graph }
    });
  }

  // 4. Gallery Page (+ alias routes canonicalized to /gallery)
  const galleryTitle = 'Roofing Projects Calgary | Photo Gallery | AeroDome';
  const galleryDesc =
    'Browse completed Calgary roofing projects: roof replacements, hail repairs, asphalt shingles, siding, gutters & windows. Request a free estimate today.';
  const galleryPage = {
    title: galleryTitle,
    description: galleryDesc,
    ogTitle: 'Calgary Roofing Projects & Photo Gallery | AeroDome Roofing',
    ogDescription: galleryDesc,
    canonical: `${SITE_DOMAIN}/gallery`,
    ogImage: `${SITE_DOMAIN}/images/services_aerial_roof.jpg`,
    ogImageWidth: '1200',
    ogImageHeight: '896',
    ogImageAlt: 'Completed residential shingle roof replacement aerial view Calgary',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ImageGallery',
          '@id': `${SITE_DOMAIN}/gallery#webpage`,
          url: `${SITE_DOMAIN}/gallery`,
          name: galleryTitle,
          description: galleryDesc,
          about: { '@id': `${SITE_DOMAIN}/#business` },
          image: galleryProjects.map((project) => ({
            '@type': 'ImageObject',
            contentUrl: `${SITE_DOMAIN}${project.image}`,
            name: project.title,
            description: project.imageAlt || project.title
          }))
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_DOMAIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Gallery', item: `${SITE_DOMAIN}/gallery` }
          ]
        }
      ]
    }
  };
  routes.push({ outPath: 'gallery.html', ...galleryPage });
  routes.push({ outPath: 'our-work.html', ...galleryPage });
  routes.push({ outPath: 'portfolio.html', ...galleryPage });
  routes.push({ outPath: 'case-studies.html', ...galleryPage });

  // 5. Service Areas Hub Page
  const hubLocations = serviceAreaRegions.flatMap((region) =>
    region.locations.map((loc) => {
      const slug = loc
        .toLowerCase()
        .replace(/,\s*(mo|ks|ab)$/i, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      return {
        name: loc,
        url: `${SITE_DOMAIN}/service-areas/${slug}`
      };
    })
  );
  routes.push({
    outPath: 'service-areas.html',
    title: serviceAreasHubSeo.title,
    description: serviceAreasHubSeo.description,
    ogTitle: serviceAreasHubSeo.ogTitle,
    ogDescription: serviceAreasHubSeo.ogDescription,
    canonical: serviceAreasHubSeo.canonical,
    ogImage: serviceAreasHubSeo.ogImage,
    ogImageWidth: serviceAreasHubSeo.ogImageWidth,
    ogImageHeight: serviceAreasHubSeo.ogImageHeight,
    ogImageAlt: serviceAreasHubSeo.ogImageAlt,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          '@id': `${serviceAreasHubSeo.canonical}#webpage`,
          url: serviceAreasHubSeo.canonical,
          name: serviceAreasHubSeo.title,
          description: serviceAreasHubSeo.description,
          isPartOf: {
            '@type': 'WebSite',
            '@id': `${SITE_DOMAIN}/#website`,
            url: `${SITE_DOMAIN}/`,
            name: 'AeroDome Roofing'
          },
          about: { '@id': `${SITE_DOMAIN}/#business` },
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: hubLocations.map((item, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: item.name,
              url: item.url
            }))
          }
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_DOMAIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Service Areas', item: serviceAreasHubSeo.canonical }
          ]
        }
      ]
    }
  });

  // 6. All 14 Curated Service Area Detail Pages
  for (const [slug, area] of Object.entries(serviceAreaDetails)) {
    const seo = serviceAreaSeoBySlug[slug];
    if (!seo) continue;
    const canonical = `${SITE_DOMAIN}/service-areas/${seo.slug}`;
    const ogImage = seo.ogImage.startsWith('http') ? seo.ogImage : `${SITE_DOMAIN}${seo.ogImage}`;
    const graph = [
      {
        '@type': 'WebPage',
        '@id': `${canonical}#webpage`,
        url: canonical,
        name: seo.title,
        description: seo.description,
        isPartOf: {
          '@type': 'WebSite',
          '@id': `${SITE_DOMAIN}/#website`,
          url: `${SITE_DOMAIN}/`,
          name: 'AeroDome Roofing'
        },
        about: { '@id': `${SITE_DOMAIN}/#business` }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_DOMAIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Service Areas', item: `${SITE_DOMAIN}/service-areas` },
          { '@type': 'ListItem', position: 3, name: seo.locationName, item: canonical }
        ]
      }
    ];
    if (area.faqs && area.faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        '@id': `${canonical}#faq`,
        mainEntity: area.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer }
        }))
      });
    }

    routes.push({
      outPath: path.join('service-areas', `${seo.slug}.html`),
      title: seo.title,
      description: seo.description,
      ogTitle: seo.ogTitle,
      ogDescription: seo.ogDescription,
      twitterTitle: seo.twitterTitle,
      twitterDescription: seo.twitterDescription,
      canonical,
      ogImage,
      ogImageWidth: seo.ogImageWidth || '1200',
      ogImageHeight: seo.ogImageHeight || '630',
      ogImageAlt: seo.ogImageAlt,
      schema: { '@context': 'https://schema.org', '@graph': graph }
    });
  }

  // 7. Blog Hub Page (/blog only)
  const blogCanonical = `${SITE_DOMAIN}${blogHubSeo.path}`;
  const blogOgImage = blogHubSeo.ogImage.startsWith('http')
    ? blogHubSeo.ogImage
    : `${SITE_DOMAIN}${blogHubSeo.ogImage}`;
  routes.push({
    outPath: 'blog.html',
    title: blogHubSeo.title,
    description: blogHubSeo.description,
    ogTitle: blogHubSeo.ogTitle,
    ogDescription: blogHubSeo.ogDescription,
    canonical: blogCanonical,
    ogImage: blogOgImage,
    ogImageWidth: blogHubSeo.ogImageWidth || '1200',
    ogImageHeight: blogHubSeo.ogImageHeight || '630',
    ogImageAlt: blogHubSeo.ogImageAlt,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Blog',
          '@id': `${blogCanonical}#blog`,
          url: blogCanonical,
          name: blogHubSeo.title,
          description: blogHubSeo.description,
          inLanguage: 'en-CA',
          publisher: { '@id': `${SITE_DOMAIN}/#business` },
          isPartOf: {
            '@type': 'WebSite',
            '@id': `${SITE_DOMAIN}/#website`,
            url: `${SITE_DOMAIN}/`,
            name: 'AeroDome Roofing'
          },
          blogPost: blogPostIndex.map((post) => ({
            '@type': 'BlogPosting',
            headline: post.headline,
            url: `${SITE_DOMAIN}/blog/${post.slug}`,
            datePublished: post.datePublished
          }))
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_DOMAIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: blogCanonical }
          ]
        }
      ]
    }
  });

  // 8. All 13 Published Blog Post Pages (/blog/:slug)
  for (const post of blogPostIndex) {
    if (post.draft) continue;
    const canonical = `${SITE_DOMAIN}/blog/${post.slug}`;
    const ogImage = post.ogImage.startsWith('http') ? post.ogImage : `${SITE_DOMAIN}${post.ogImage}`;
    const authorSchema =
      post.author && post.author !== 'company'
        ? { '@type': 'Person', name: post.author }
        : { '@id': `${SITE_DOMAIN}/#business` };

    routes.push({
      outPath: path.join('blog', `${post.slug}.html`),
      ogType: 'article',
      robots: post.noindex ? 'noindex, follow' : 'index, follow',
      title: post.title,
      description: post.description,
      ogTitle: post.ogTitle,
      ogDescription: post.ogDescription,
      canonical,
      ogImage,
      ogImageWidth: post.ogImageWidth || '1200',
      ogImageHeight: post.ogImageHeight || '630',
      ogImageAlt: post.ogImageAlt,
      datePublished: post.datePublished,
      dateModified: post.dateModified,
      section: post.category,
      tags: post.tags,
      schema: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BlogPosting',
            '@id': `${canonical}#article`,
            headline: (post.headline || post.title).slice(0, 110),
            description: post.description,
            image: ogImage,
            datePublished: post.datePublished,
            dateModified: post.dateModified,
            inLanguage: 'en-CA',
            mainEntityOfPage: canonical,
            isPartOf: { '@id': `${SITE_DOMAIN}/blog#blog` },
            author: authorSchema,
            publisher: { '@id': `${SITE_DOMAIN}/#business` }
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_DOMAIN}/` },
              { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_DOMAIN}/blog` },
              { '@type': 'ListItem', position: 3, name: post.headline, item: canonical }
            ]
          }
        ]
      }
    });
  }

  // 9. Contact Page (+ /contact-us alias canonicalized to /contact)
  const contactTitle = 'Contact AeroDome Roofing | Free Inspection Calgary';
  const contactDesc =
    'Contact AeroDome Roofing in Calgary by phone at +1 333 456789 or send a message online to book a free roof inspection and written report. Call anytime.';
  const contactCanonical = `${SITE_DOMAIN}/contact`;
  const contactPage = {
    title: contactTitle,
    description: contactDesc,
    ogTitle: 'Contact AeroDome Roofing | Calgary Roofing Estimates',
    ogDescription: contactDesc,
    canonical: contactCanonical,
    ogImage: `${SITE_DOMAIN}/about_residential_home.jpg`,
    ogImageWidth: '1376',
    ogImageHeight: '768',
    ogImageAlt: 'Residential shingle roof and exterior in Calgary, Alberta',
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ContactPage',
          '@id': `${contactCanonical}#webpage`,
          url: contactCanonical,
          name: contactTitle,
          description: contactDesc,
          isPartOf: {
            '@type': 'WebSite',
            '@id': `${SITE_DOMAIN}/#website`,
            url: `${SITE_DOMAIN}/`,
            name: 'AeroDome Roofing'
          },
          about: { '@id': `${SITE_DOMAIN}/#business` }
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_DOMAIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Contact', item: contactCanonical }
          ]
        }
      ]
    }
  };
  routes.push({ outPath: 'contact.html', ...contactPage });
  routes.push({ outPath: 'contact-us.html', ...contactPage });

  return routes;
}

if (!fs.existsSync(BASE_HTML_PATH)) {
  console.error('ERROR: dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(BASE_HTML_PATH, 'utf8');
const strippedTemplate = stripStaticHomeTags(baseHtml);

const routes = buildRouteList();
let generated = 0;

for (const route of routes) {
  const headTags = buildHeadTags(route);
  const pageHtml = strippedTemplate.replace(
    /(<meta\s+name="viewport"[^>]*>)/i,
    `$1\n${headTags}`
  );

  // Sanity verify: exactly 1 title, 1 og:image, and no Home og:image leak
  const ogImages = pageHtml.match(/property="og:image"/g) || [];
  const titles = pageHtml.match(/<title\b/g) || [];
  if (ogImages.length !== 1 || titles.length !== 1) {
    console.error(
      `ERROR: ${route.outPath} has ${titles.length} <title> and ${ogImages.length} og:image tags.`
    );
    process.exit(1);
  }

  const fullOutPath = path.join(DIST_DIR, route.outPath);
  fs.mkdirSync(path.dirname(fullOutPath), { recursive: true });
  fs.writeFileSync(fullOutPath, pageHtml, 'utf8');
  generated++;
}

console.log(`Static meta HTML generated for ${generated} routes in dist/.`);
