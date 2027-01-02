import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Phone, ArrowRight, ShieldCheck, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { galleryHero, galleryCategories, galleryProjects, galleryCta } from '../data/galleryData';
import { SITE_DOMAIN } from '../data/servicesData';
import { useWeb3ContactForm } from '../hooks/useWeb3ContactForm';
import TickerRibbon from '../components/TickerRibbon';
import logoImg from '../assets/logo.png';

const GALLERY_PAGE_TITLE =
  'Roofing Projects Calgary | Photo Gallery | AeroDome';
const GALLERY_PAGE_DESCRIPTION =
  'Browse completed Calgary roofing projects: roof replacements, hail repairs, asphalt shingles, siding, gutters & windows. Request a free estimate today.';
const GALLERY_OG_TITLE =
  'Calgary Roofing Projects & Photo Gallery | AeroDome Roofing';
const GALLERY_CANONICAL_URL = `${SITE_DOMAIN}/gallery`;
const GALLERY_OG_IMAGE_URL = `${SITE_DOMAIN}/images/services_aerial_roof.jpg`;
const GALLERY_OG_IMAGE_ALT =
  'Completed residential shingle roof replacement aerial view Calgary';

const gallerySchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ImageGallery',
      '@id': `${GALLERY_CANONICAL_URL}#webpage`,
      url: GALLERY_CANONICAL_URL,
      name: GALLERY_PAGE_TITLE,
      description: GALLERY_PAGE_DESCRIPTION,
      about: {
        '@id': `${SITE_DOMAIN}/#business`
      },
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
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${SITE_DOMAIN}/`
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Gallery',
          item: GALLERY_CANONICAL_URL
        }
      ]
    }
  ]
};

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState(galleryCategories[0] || 'All Projects');

  // Detach static Home <head> tags while GalleryPage is mounted to prevent duplicates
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

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = GALLERY_PAGE_TITLE;
  }, []);

  // Filter projects by active tab
  const filteredProjects = activeCategory === (galleryCategories[0] || 'All Projects')
    ? galleryProjects
    : galleryProjects.filter(project => 
        project.category === activeCategory || 
        (project.categories && project.categories.includes(activeCategory))
      );

  // Bottom lead capture form hook (Web3Forms)
  const {
    register,
    onSubmit: handleFormSubmit,
    errors,
    isSubmitting,
    isSuccess: submitted,
    errorMessage,
    lastSubmittedData,
  } = useWeb3ContactForm({
    fromName: 'AeroDome Roofing Calgary Gallery Page',
    subject: 'New Estimate Request (Gallery Page) — AeroDome Roofing Calgary',
    defaultValues: {
      serviceRequested: 'Residential Roofing',
      consent: true,
    },
  });

  return (
    <div className="gallery-page-wrapper">
      <title>{GALLERY_PAGE_TITLE}</title>
      <meta name="description" content={GALLERY_PAGE_DESCRIPTION} />
      <link rel="canonical" href={GALLERY_CANONICAL_URL} />
      <meta name="robots" content="index, follow" />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="AeroDome Roofing" />
      <meta property="og:locale" content="en_CA" />
      <meta property="og:url" content={GALLERY_CANONICAL_URL} />
      <meta property="og:title" content={GALLERY_OG_TITLE} />
      <meta property="og:description" content={GALLERY_PAGE_DESCRIPTION} />
      <meta property="og:image" content={GALLERY_OG_IMAGE_URL} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="896" />
      <meta property="og:image:alt" content={GALLERY_OG_IMAGE_ALT} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={GALLERY_OG_TITLE} />
      <meta name="twitter:description" content={GALLERY_PAGE_DESCRIPTION} />
      <meta name="twitter:image" content={GALLERY_OG_IMAGE_URL} />
      <meta name="twitter:image:alt" content={GALLERY_OG_IMAGE_ALT} />

      {/* Structured Data (JSON-LD) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(gallerySchema).replace(/</g, '\\u003c')
        }}
      />
      
      {/* ========================================================================= */}
      {/* 1. HERO SECTION WITH BREADCRUMB & DARK OVERLAY                            */}
      {/* ========================================================================= */}
      <section className="gallery-hero-section">
        <div className="gallery-hero-bg">
          <img 
            src={galleryHero.bgImage} 
            alt={galleryHero.bgImageAlt} 
            width={galleryHero.bgImageWidth}
            height={galleryHero.bgImageHeight}
            fetchPriority="high"
            className="gallery-hero-img"
          />
          <div className="gallery-hero-overlay"></div>
        </div>

        <div className="container gallery-hero-container">
          <nav className="gallery-breadcrumb" aria-label="Breadcrumb">
            <Link to="/" className="breadcrumb-link">HOME</Link>
            <span className="breadcrumb-sep">&gt;</span>
            <span className="breadcrumb-active">OUR WORK</span>
          </nav>

          <div className="eyebrow-gold">
            {galleryHero.eyebrow}
          </div>

          <h1 className="gallery-hero-title">
            {galleryHero.headline}
          </h1>

          <p className="gallery-hero-desc">
            {galleryHero.subtitle}
          </p>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. FILTER TABS & PROJECT GRID (LIGHT THEME)                               */}
      {/* ========================================================================= */}
      <section className="gallery-content-section section-padding">
        <div className="container">
          
          {/* Category Filter Tabs */}
          <div className="gallery-filter-bar" role="tablist" aria-label="Project categories">
            {galleryCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`gallery-filter-tab ${isActive ? 'gallery-tab-active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  <span>{category}</span>
                </button>
              );
            })}
          </div>

          {/* Project Grid */}
          <div className="gallery-projects-grid">
            {filteredProjects.map((project, index) => (
              <div key={project.id} className="gallery-project-card">
                <div className="gallery-card-img-wrap">
                  <img 
                    src={project.image} 
                    alt={project.imageAlt || project.title} 
                    width={project.imageWidth}
                    height={project.imageHeight}
                    className="gallery-card-img"
                    loading={index === 0 ? 'eager' : 'lazy'}
                  />
                </div>

                <div className="gallery-card-info-bar">
                  <h3 className="gallery-card-title">
                    {project.title}
                  </h3>
                  <span className="gallery-card-category-badge">
                    {project.categoryLabel || project.category}
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. READY TO GET STARTED? & LEAD CAPTURE FORM                              */}
      {/* ========================================================================= */}
      <section className="section-padding gallery-cta-form-section" id="gallery-estimate">
        <div className="container">
          <div className="cta-form-two-col">
            
            {/* Left Column: Brand, Headline, Direct Phone */}
            <div className="cta-brand-col">
              <div className="cta-logo-wrap">
                <img 
                  src={logoImg} 
                  alt="AeroDome Roofing Calgary" 
                  className="cta-brand-logo" 
                />
              </div>

              <div className="eyebrow-red">{galleryCta.eyebrow}</div>
              <h2 className="cta-main-heading">{galleryCta.headline}</h2>

              <p className="cta-main-body">
                {galleryCta.description}
              </p>

              <a href="tel:4039184444" className="cta-direct-phone-box">
                <div className="cta-phone-icon-wrap">
                  <Phone size={22} />
                </div>
                <div>
                  <span className="cta-phone-label">{galleryCta.phoneLabel}</span>
                  <span className="cta-phone-number">{galleryCta.phoneNumber}</span>
                </div>
              </a>
            </div>

            {/* Right Column: Floating Dark Lead Form Card */}
            <div className="cta-form-col">
              <div className="lead-card-dark">
                <h3 className="lead-card-title">{galleryCta.formTitle}</h3>
                <p className="lead-card-sub">
                  {galleryCta.formSubtitle}
                </p>

                {submitted ? (
                  <div className="lead-submitted-box">
                    <CheckCircle2 size={46} color="#10B981" />
                    <h4>Estimate Request Received!</h4>
                    <p>
                      Thank you, <strong>{lastSubmittedData.firstName}</strong>. Nolan Thrace or our senior 
                      estimator will contact you at <strong>{lastSubmittedData.phone}</strong> within 15 minutes.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="lead-form-fields">
                    <input
                      type="checkbox"
                      className="hidden"
                      style={{ display: 'none' }}
                      {...register('botcheck')}
                    />

                    {(errorMessage || Object.keys(errors).length > 0) && (
                      <div className="contact-error-alert" style={{ marginBottom: '12px' }} role="alert">
                        <AlertCircle size={16} />
                        <span>{Object.values(errors)[0]?.message || errorMessage}</span>
                      </div>
                    )}

                    <div className="form-row-2">
                      <div className="form-field">
                        <label htmlFor="gallery-first-name" className="form-label-white">First Name *</label>
                        <input 
                          type="text" 
                          id="gallery-first-name" 
                          placeholder="Your Name" 
                          className="form-control-dark"
                          {...register('firstName', { required: 'Please enter your first name' })}
                        />
                      </div>
                      <div className="form-field">
                        <label htmlFor="gallery-phone" className="form-label-white">Phone Number *</label>
                        <input 
                          type="tel" 
                          id="gallery-phone" 
                          placeholder="(403) 000-0000" 
                          className="form-control-dark"
                          {...register('phone', { required: 'Please enter your phone number' })}
                        />
                      </div>
                    </div>

                    <div className="form-field">
                      <label htmlFor="gallery-email" className="form-label-white">Email Address</label>
                      <input 
                        type="email" 
                        id="gallery-email" 
                        placeholder="you@example.com" 
                        className="form-control-dark"
                        {...register('email', {
                          pattern: {
                            value: /^\S+@\S+$/i,
                            message: 'Please enter a valid email address',
                          },
                        })}
                      />
                    </div>

                    <div className="form-field">
                      <label htmlFor="gallery-service-select" className="form-label-white">How Can We Help?</label>
                      <select 
                        id="gallery-service-select" 
                        className="form-control-dark"
                        {...register('serviceRequested')}
                      >
                        <option value="Residential Roofing">Residential Roofing</option>
                        <option value="Storm Damage Restoration">Storm Damage Restoration</option>
                        <option value="Siding & Gutters">Siding & Gutters</option>
                        <option value="Asphalt Roofing">Asphalt Roofing</option>
                        <option value="Commercial Roofing">Commercial Roofing</option>
                        <option value="General Exterior Inquiry">Other Exterior Services</option>
                      </select>
                    </div>

                    <div className="form-consent-wrap">
                      <input 
                        type="checkbox" 
                        id="gallery-consent" 
                        className="field-checkbox"
                        {...register('consent', { required: 'Please agree to receive communications' })}
                      />
                      <label htmlFor="gallery-consent" className="consent-text">
                        I agree to receive communications regarding my estimate request. Message and data rates may apply. Reply STOP to cancel.
                      </label>
                    </div>

                    <button type="submit" className="btn-orange btn-submit-full" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <>
                          <Loader2 size={18} className="animate-spin" />
                          <span>SENDING...</span>
                        </>
                      ) : (
                        <>
                          <span>{galleryCta.formButton}</span>
                          <ArrowRight size={18} />
                        </>
                      )}
                    </button>

                    <div className="hero-form-microcopy">
                      <ShieldCheck size={14} />
                      <span>{galleryCta.microcopy}</span>
                    </div>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Dark Ticker Ribbon before Footer */}
      <TickerRibbon dark={true} />

    </div>
  );
}
