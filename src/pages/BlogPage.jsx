import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { BLOG_CATEGORIES, blogPosts, getFeaturedBlog } from '../data/blogs';
import { BLOG_POSTS_PER_PAGE, blogHubSeo, blogPostIndex } from '../data/blogSeoData';
import { SITE_DOMAIN } from '../data/servicesData';
import FinalCTA from '../components/FinalCTA';
import TickerRibbon from '../components/TickerRibbon';
import heroBg from '../assets/about_residential_home.jpg';

const POSTS_PER_PAGE = BLOG_POSTS_PER_PAGE;
const BLOG_CANONICAL_URL = `${SITE_DOMAIN}${blogHubSeo.path}`;
const BLOG_OG_IMAGE_URL = blogHubSeo.ogImage.startsWith('http')
  ? blogHubSeo.ogImage
  : `${SITE_DOMAIN}${blogHubSeo.ogImage}`;

const blogHubSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Blog',
      '@id': `${BLOG_CANONICAL_URL}#blog`,
      url: BLOG_CANONICAL_URL,
      name: blogHubSeo.title,
      description: blogHubSeo.description,
      inLanguage: 'en-CA',
      publisher: {
        '@id': `${SITE_DOMAIN}/#business`
      },
      isPartOf: {
        '@type': 'WebSite',
        '@id': `${SITE_DOMAIN}/#website`,
        url: `${SITE_DOMAIN}/`,
        name: 'AeroDome Roofing'
      },
      blogPost: blogPostIndex.map((post) => ({
        '@type': 'BlogPosting',
        headline: post.title,
        url: `${SITE_DOMAIN}/blog/${post.slug}`,
        datePublished: post.datePublished
      }))
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_DOMAIN}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: BLOG_CANONICAL_URL }
      ]
    }
  ]
};

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All Posts');
  const [currentPage, setCurrentPage] = useState(1);
  const gridTopRef = useRef(null);

  const featuredPost = getFeaturedBlog();

  // Detach static Home <head> tags while BlogPage is mounted to prevent duplicates
  useEffect(() => {
    const staticHomeNodes = Array.from(
      document.head.querySelectorAll('[data-static-home="true"]')
    );
    staticHomeNodes.forEach((node) => node.remove());

    return () => {
      staticHomeNodes.forEach((node) => {
        if (!document.head.contains(node)) {
          document.head.appendChild(node);
        }
      });
    };
  }, []);

  // Scroll to top on initial page mount
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = blogHubSeo.title;
  }, []);

  // Filter posts (excluding featured post in the standard grid when on ALL, or filtering properly)
  const nonFeaturedPosts = blogPosts.filter((post) => !post.isFeatured);

  const filteredPosts = selectedCategory === 'All Posts'
    ? nonFeaturedPosts
    : blogPosts.filter((post) => post.category === selectedCategory);

  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE) || 1;

  // Sliced posts for active pagination page
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const currentPosts = filteredPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;
    setCurrentPage(newPage);
    if (gridTopRef.current) {
      gridTopRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="blog-page-wrapper">
      <title>{blogHubSeo.title}</title>
      <meta name="description" content={blogHubSeo.description} />
      <link rel="canonical" href={BLOG_CANONICAL_URL} />
      <meta name="robots" content={blogHubSeo.robots} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="AeroDome Roofing" />
      <meta property="og:locale" content="en_CA" />
      <meta property="og:url" content={BLOG_CANONICAL_URL} />
      <meta property="og:title" content={blogHubSeo.ogTitle} />
      <meta property="og:description" content={blogHubSeo.ogDescription} />
      <meta property="og:image" content={BLOG_OG_IMAGE_URL} />
      <meta property="og:image:width" content={blogHubSeo.ogImageWidth} />
      <meta property="og:image:height" content={blogHubSeo.ogImageHeight} />
      <meta property="og:image:alt" content={blogHubSeo.ogImageAlt} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={blogHubSeo.ogTitle} />
      <meta name="twitter:description" content={blogHubSeo.ogDescription} />
      <meta name="twitter:image" content={BLOG_OG_IMAGE_URL} />
      <meta name="twitter:image:alt" content={blogHubSeo.ogImageAlt} />

      {/* Structured Data (JSON-LD) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(blogHubSchema).replace(/</g, '\\u003c')
        }}
      />

      {/* ========================================================================= */}
      {/* 1. HERO SECTION                                                           */}
      {/* ========================================================================= */}
      <section className="blog-hero">
        <img 
          src={heroBg} 
          alt="Residential shingle roof in Calgary, Alberta" 
          className="blog-hero-bg" 
        />
        <div className="blog-hero-overlay"></div>

        <div className="container blog-hero-container">
          <nav className="blog-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">HOME</Link>
            <span className="blog-breadcrumb-divider">&gt;</span>
            <span className="blog-breadcrumb-current">BLOG</span>
          </nav>

          <span className="blog-hero-eyebrow">ROOFING BLOG CALGARY</span>
          <h1 className="blog-hero-title">CALGARY ROOFING TIPS &amp; GUIDES</h1>
          <p className="blog-hero-desc">
            Plain-English advice on hail damage, insurance claims, roof costs, and winter roof problems for Calgary homeowners.
          </p>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. FEATURED POST                                                          */}
      {/* ========================================================================= */}
      {featuredPost && (
        <section className="blog-featured-section">
          <div className="container">
            <div className="featured-eyebrow">FEATURED GUIDE</div>
            <Link 
              to={`/blog/${featuredPost.slug}`} 
              className="featured-card"
              aria-label={`Read featured post: ${featuredPost.title}`}
            >
              <div className="featured-img-col">
                <img 
                  src={featuredPost.image} 
                  alt={featuredPost.imageAlt || featuredPost.title} 
                  className="featured-img" 
                />
              </div>

              <div className="featured-content-col">
                <div className="featured-badge-row">
                  <span className="category-pill">{featuredPost.category}</span>
                  <span className="read-time-text">&bull; {featuredPost.readingTime}</span>
                </div>

                <h2 className="featured-title">
                  {featuredPost.title}
                </h2>

                <p className="featured-desc">
                  {featuredPost.excerpt}
                </p>

                <div className="featured-footer">
                  <span className="featured-date">{featuredPost.publishDate}</span>
                  <span className="featured-read-more">
                    {featuredPost.ctaLabel || 'Read the guide'} &gt;
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* 3. CATEGORY FILTER TABS                                                   */}
      {/* ========================================================================= */}
      <section className="blog-filters-section" ref={gridTopRef}>
        <div className="container">
          <div className="blog-filter-tabs" role="tablist" aria-label="Filter blog posts by category">
            {BLOG_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`category-tab-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => handleCategorySelect(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. RESPONSIVE BLOG CARD GRID                                              */}
      {/* ========================================================================= */}
      <section className="blog-grid-section">
        <div className="container">
          {currentPosts.length > 0 ? (
            <div className="blog-grid">
              {currentPosts.map((post) => (
                <article key={post.id} className="blog-card-wrap">
                  <Link 
                    to={`/blog/${post.slug}`} 
                    className="blog-card"
                    aria-label={`Read post: ${post.title}`}
                  >
                    <div className="blog-card-img-wrap">
                      <img 
                        src={post.image} 
                        alt={post.imageAlt || post.title} 
                        className="blog-card-img" 
                        loading="lazy"
                      />
                    </div>

                    <div className="blog-card-body">
                      <div className="blog-card-meta">
                        <span className="category-pill">{post.category}</span>
                        <span className="read-time-text">&bull; {post.readingTime}</span>
                      </div>

                      <h3 className="blog-card-title">
                        {post.title}
                      </h3>

                      <p className="blog-card-desc">
                        {post.excerpt}
                      </p>

                      <div className="blog-card-footer">
                        <span className="blog-card-date">{post.publishDate}</span>
                        <span className="blog-card-read-more">
                          {post.ctaLabel || 'Read more'} &gt;
                        </span>
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="blog-empty-state">
              <h3>No posts in this category yet</h3>
              <p>Browse all Calgary roofing guides across our topics.</p>
              <button 
                type="button" 
                className="category-tab-btn active"
                onClick={() => handleCategorySelect('All Posts')}
              >
                ALL POSTS
              </button>
            </div>
          )}

          {/* ========================================================================= */}
          {/* 5. WORKING PAGINATION                                                     */}
          {/* ========================================================================= */}
          {totalPages > 1 && (
            <nav className="blog-pagination" aria-label="Blog pagination">
              <button
                type="button"
                className="pagination-btn"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                aria-label="Previous Page"
              >
                PREV
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNumItem) => (
                <button
                  key={pageNumItem}
                  type="button"
                  className={`pagination-btn ${currentPage === pageNumItem ? 'active' : ''}`}
                  onClick={() => handlePageChange(pageNumItem)}
                  aria-label={`Page ${pageNumItem}`}
                  aria-current={currentPage === pageNumItem ? 'page' : undefined}
                >
                  {pageNumItem}
                </button>
              ))}

              <button
                type="button"
                className="pagination-btn"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                aria-label="Next Page"
              >
                NEXT
              </button>
            </nav>
          )}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. BOTTOM ESTIMATE SECTION & TICKER (SHARED REUSABLE COMPONENTS)           */}
      {/* ========================================================================= */}
      <FinalCTA
        customEyebrow="FREE ROOF INSPECTION"
        customHeading="NOT SURE WHAT YOUR ROOF NEEDS?"
        customDesc="Book a free roof inspection in Calgary and get a written report."
        customButtonText="BOOK MY FREE INSPECTION"
      />
      <TickerRibbon dark={true} />

    </div>
  );
}
