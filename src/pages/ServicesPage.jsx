import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  Building2, 
  Layers, 
  Droplets, 
  Hammer, 
  Zap, 
  Sun, 
  HardHat,
  Grid,
  Search,
  CheckCircle2, 
  Phone, 
  ChevronRight, 
  Heart, 
  ShieldCheck, 
  Clock, 
  Calendar,
  AlertCircle,
  Loader2
} from 'lucide-react';
import { useWeb3ContactForm } from '../hooks/useWeb3ContactForm';
import TickerRibbon from '../components/TickerRibbon';
import { 
  servicesHero, 
  servicesHub, 
  servicesShowcase, 
  specialOffersSection,
  servicesCta
} from '../data/servicesData';
import logoImg from '../assets/logo.png';

const SERVICES_PAGE_TITLE =
  "Roofing Services Calgary | Repair & Replacement | AeroDome";
const SERVICES_PAGE_DESCRIPTION =
  "Calgary roofing services: roof repair, roof replacement, hail damage, metal roofs, siding & gutters. Free roof inspection & written quote. Call today.";
const SERVICES_OG_TITLE =
  "Calgary Roofing & Exterior Services — Free Inspection | AeroDome";
const SERVICES_CANONICAL_URL = "https://aerodome-roofing.vercel.app/services";
const SERVICES_OG_IMAGE_URL =
  "https://aerodome-roofing.vercel.app/images/services_aerial_roof.jpg";
const SERVICES_OG_IMAGE_ALT =
  "Aerial view of completed residential shingle roof installation in Calgary, Alberta";

const servicesHubSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://aerodome-roofing.vercel.app/services#webpage",
      url: SERVICES_CANONICAL_URL,
      name: SERVICES_PAGE_TITLE,
      description: SERVICES_PAGE_DESCRIPTION,
      about: {
        "@id": "https://aerodome-roofing.vercel.app/#business"
      },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: servicesShowcase.map((service, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: service.title,
          url: `https://aerodome-roofing.vercel.app/services/${service.id}`
        }))
      }
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://aerodome-roofing.vercel.app/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Services",
          item: SERVICES_CANONICAL_URL
        }
      ]
    }
  ]
};

export default function ServicesPage() {
  const location = useLocation();

  // Detach static Home <head> tags while ServicesPage is mounted to prevent duplicates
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

  // Handle Hash Anchoring on mount or location change
  useEffect(() => {
    if (location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 150);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  // Lead form hook (Web3Forms) for bottom CTA
  const {
    register,
    onSubmit: handleFormSubmit,
    errors,
    isSubmitting,
    isSuccess: submitted,
    errorMessage,
    lastSubmittedData,
  } = useWeb3ContactForm({
    fromName: 'AeroDome Roofing Calgary Services Page',
    subject: 'New Estimate Request (Services Page) — AeroDome Roofing Calgary',
    defaultValues: {
      service: 'Residential Roof Replacement',
    },
  });

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Home': return <Home size={18} />;
      case 'Building': return <Building2 size={18} />;
      case 'Building2': return <Building2 size={18} />;
      case 'Layers': return <Layers size={18} />;
      case 'Droplets': return <Droplets size={18} />;
      case 'Hammer': return <Hammer size={18} />;
      case 'Zap': return <Zap size={18} />;
      case 'Sun': return <Sun size={18} />;
      case 'HardHat': return <HardHat size={18} />;
      case 'Grid': return <Grid size={18} />;
      case 'Search': return <Search size={18} />;
      default: return <Home size={18} />;
    }
  };

  const scrollToService = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="services-page-wrapper">
      {/* Native React 19 Document Metadata */}
      <title>{SERVICES_PAGE_TITLE}</title>
      <meta name="description" content={SERVICES_PAGE_DESCRIPTION} />
      <link rel="canonical" href={SERVICES_CANONICAL_URL} />
      <meta name="robots" content="index, follow" />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="AeroDome Roofing" />
      <meta property="og:locale" content="en_CA" />
      <meta property="og:url" content={SERVICES_CANONICAL_URL} />
      <meta property="og:title" content={SERVICES_OG_TITLE} />
      <meta property="og:description" content={SERVICES_PAGE_DESCRIPTION} />
      <meta property="og:image" content={SERVICES_OG_IMAGE_URL} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={SERVICES_OG_IMAGE_ALT} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={SERVICES_OG_TITLE} />
      <meta name="twitter:description" content={SERVICES_PAGE_DESCRIPTION} />
      <meta name="twitter:image" content={SERVICES_OG_IMAGE_URL} />
      <meta name="twitter:image:alt" content={SERVICES_OG_IMAGE_ALT} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(servicesHubSchema).replace(/</g, '\\u003c')
        }}
      />
      
      {/* ========================================================================= */}
      {/* 1. HERO SECTION WITH BREADCRUMB & CREW BACKGROUND                         */}
      {/* ========================================================================= */}
      <section className="services-page-hero">
        <div className="services-hero-bg-wrapper">
          <img 
            src={servicesHero.bgImage} 
            alt="AeroDome Roofing Calgary crew on site" 
            className="services-hero-bg-img"
          />
          <div className="services-hero-overlay"></div>
        </div>

        <div className="container services-hero-container">
          <div className="services-hero-content">
            <nav className="services-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">HOME</Link>
              <span className="breadcrumb-divider">&gt;</span>
              <span className="breadcrumb-current">SERVICES</span>
            </nav>

            <div className="eyebrow-red" style={{ marginBottom: '14px' }}>
              {servicesHero.eyebrow}
            </div>

            <h1 className="services-hero-title">
              {servicesHero.headline}
            </h1>

            <p className="services-hero-subtitle">
              {servicesHero.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Ticker Ribbon */}
      <TickerRibbon />

      {/* ========================================================================= */}
      {/* 2. SERVICES QUICK-NAVIGATION HUB (AERIAL PHOTO + SERVICE BUTTONS)         */}
      {/* ========================================================================= */}
      <section className="section-padding services-hub-section" id="services-overview">
        <div className="container">
          <div className="services-hub-grid">
            
            {/* Left: Aerial Project Photo */}
            <div className="services-hub-photo-col">
              <div className="services-hub-photo-frame">
                <img 
                  src={servicesHub.aerialImage} 
                  alt={servicesHub.aerialCaption} 
                  className="services-hub-img"
                />
                <div className="services-photo-badge">
                  <span>{servicesHub.aerialCaption}</span>
                </div>
              </div>
            </div>

            {/* Right: Hub Content & Grid of Service Buttons */}
            <div className="services-hub-content-col">
              <div className="services-hub-brand-logo">
                <img 
                  src={logoImg} 
                  alt="AeroDome Roofing" 
                  className="hub-logo-img" 
                />
              </div>

              <div className="eyebrow-red">
                {servicesHub.eyebrow}
              </div>

              <h2 className="services-hub-heading">
                {servicesHub.headline}
              </h2>

              <p className="services-hub-intro">
                {servicesHub.intro}
              </p>

              <div className="services-hub-buttons-grid">
                {servicesHub.buttons.map((btn, idx) => (
                  <button 
                    key={idx}
                    type="button"
                    className="services-hub-nav-btn"
                    onClick={() => scrollToService(btn.id)}
                  >
                    <span className="hub-btn-icon">{getIcon(btn.icon)}</span>
                    <span className="hub-btn-label">{btn.name}</span>
                    <ChevronRight size={16} className="hub-btn-arrow" />
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Ticker Ribbon */}
      <TickerRibbon />

      {/* ========================================================================= */}
      {/* 3. ALTERNATING DETAILED SERVICE SHOWCASES                                 */}
      {/* ========================================================================= */}
      <section className="services-showcases-wrapper">
        {servicesShowcase.map((service, index) => {
          const isReversed = service.reverse;

          return (
            <div 
              key={service.id} 
              id={service.id}
              className={`service-showcase-row ${index % 2 === 0 ? 'bg-white' : 'bg-light'}`}
            >
              <div className="container">
                <div className={`service-showcase-grid ${isReversed ? 'grid-reversed' : ''}`}>
                  
                  {/* Photo Column */}
                  <div className="showcase-photo-col">
                    <div className="showcase-img-frame">
                      <img 
                        src={service.image} 
                        alt={service.imageAlt} 
                        className="showcase-img"
                      />
                      <div className="showcase-hover-tag">
                        <span>AERODOME CERTIFIED &bull; CALGARY & FOOTHILLS</span>
                      </div>
                    </div>
                  </div>

                  {/* Content Column */}
                  <div className="showcase-content-col">
                    <div className="eyebrow-red">
                      {service.eyebrow}
                    </div>

                    <h2 className="showcase-title">
                      {service.title}
                    </h2>

                    <p className="showcase-desc">
                      {service.description}
                    </p>

                    {/* Bullet Points */}
                    <ul className="showcase-bullets-list">
                      {service.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="showcase-bullet-item">
                          <CheckCircle2 size={18} className="showcase-check-icon" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Dual Action Buttons */}
                    <div className="showcase-actions-row">
                      <Link 
                        to={`/services/${service.id}`}
                        className="btn-orange showcase-btn-solid"
                      >
                        <span>{service.ctaText}</span>
                        <ChevronRight size={16} />
                      </Link>

                      <Link 
                        to="/contact"
                        className="btn-outline-orange showcase-btn-outline"
                      >
                        <span>{service.secondaryCtaText}</span>
                      </Link>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Ticker Ribbon */}
      <TickerRibbon />

      {/* ========================================================================= */}
      {/* 4. FREE INSPECTIONS ALWAYS & MILITARY DISCOUNT                            */}
      {/* ========================================================================= */}
      <section className="section-padding services-offers-section" id="offers">
        <div className="container">
          <div className="services-offers-box">
            
            <div className="eyebrow-red">
              {specialOffersSection.eyebrow}
            </div>

            <h2 className="services-offers-main-title">
              {specialOffersSection.title}
            </h2>

            <p className="services-offers-sub">
              {specialOffersSection.subtitle}
            </p>

            {/* Military & Veterans Banner Card */}
            <div className="military-card-block">
              <div className="military-badge-icon">
                <Heart size={26} />
              </div>

              <h3 className="military-title">
                {specialOffersSection.militaryDiscount.badge}
              </h3>

              <p className="military-desc">
                {specialOffersSection.militaryDiscount.description}
              </p>

              <div className="military-callout-strip">
                <span>{specialOffersSection.militaryDiscount.footnote}</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. LEAD CAPTURE SECTION (MATCHING HOME'S FINAL CTA)                       */}
      {/* ========================================================================= */}
      <section className="section-padding final-cta-section" id="services-estimate">
        <div className="container">
          <div className="final-cta-grid">
            
            {/* Left Column: Brand + Heading + Direct Phone */}
            <div className="final-cta-text-col">
              <div className="final-cta-brand">
                <img 
                  src={logoImg} 
                  alt="AeroDome Roofing" 
                  className="final-brand-logo-img" 
                />
              </div>

              <div className="eyebrow-red">
                {servicesCta.eyebrow}
              </div>

              <h2 className="final-cta-heading">
                {servicesCta.heading}
              </h2>

              <p className="final-cta-desc">
                {servicesCta.description}
              </p>

              <a href="tel:+14039184444" className="final-phone-link-box">
                <div className="final-phone-icon">
                  <Phone size={24} />
                </div>
                <div>
                  <span className="final-phone-label">{servicesCta.phoneLabel}</span>
                  <span className="final-phone-num">{servicesCta.phoneNumber}</span>
                </div>
              </a>
            </div>

            {/* Right Column: Floating Dark Lead Form Card */}
            <div className="final-cta-form-col">
              <div className="lead-card-dark">
                <h3 className="lead-card-title">{servicesCta.formTitle}</h3>
                <p className="lead-card-sub">
                  {servicesCta.formSubtitle}
                </p>

                {submitted ? (
                  <div className="form-success-box" style={{ padding: '30px 10px', textAlign: 'center' }}>
                    <CheckCircle2 size={48} color="#10B981" style={{ margin: '0 auto 12px auto' }} />
                    <h3 style={{ color: '#FFFFFF', fontSize: '1.4rem', marginBottom: '8px' }}>Estimate Requested!</h3>
                    <p style={{ color: '#CBD5E1', fontSize: '0.9rem' }}>
                      Thank you, <strong>{lastSubmittedData.firstName}</strong>. Nolan Thrace or our senior estimator will call you at <strong>{lastSubmittedData.phone}</strong> within 15 minutes.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit}>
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
                      <div className="form-group">
                        <label className="form-label-white" htmlFor="serv-first-name">First Name *</label>
                        <input 
                          type="text" 
                          id="serv-first-name" 
                          placeholder="John" 
                          className="form-control-dark"
                          {...register('firstName', { required: 'Please enter your first name' })}
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label-white" htmlFor="serv-last-name">Last Name</label>
                        <input 
                          type="text" 
                          id="serv-last-name" 
                          placeholder="Smith" 
                          className="form-control-dark"
                          {...register('lastName')}
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label-white" htmlFor="serv-phone-num">Phone Number *</label>
                      <input 
                        type="tel" 
                        id="serv-phone-num" 
                        placeholder="(403) 555-0199" 
                        className="form-control-dark"
                        {...register('phone', { required: 'Please enter your phone number' })}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label-white" htmlFor="serv-service-select">Service Needed</label>
                      <select 
                        id="serv-service-select"
                        className="form-control-dark"
                        {...register('service')}
                      >
                        <option value="Residential Roof Replacement">Residential Roof Replacement</option>
                        <option value="Metal Roofing">Metal Roofing</option>
                        <option value="Hail & Storm Damage Restoration">Hail & Storm Damage Restoration</option>
                        <option value="James Hardie & Vinyl Siding">James Hardie & Vinyl Siding</option>
                        <option value="Commercial SBS Flat Roofing">Commercial SBS Flat Roofing</option>
                        <option value="Seamless Gutters & Eavestroughs">Seamless Gutters & Eavestroughs</option>
                        <option value="Emergency Roof Repair & Leak Tarping">Emergency Roof Repair & Leak Tarping</option>
                      </select>
                    </div>

                    <button 
                      type="submit" 
                      className="btn-orange" 
                      style={{ width: '100%', marginTop: '8px' }}
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 size={18} className="animate-spin" />
                          <span>SENDING...</span>
                        </>
                      ) : (
                        <>
                          <span>{servicesCta.formButton}</span>
                          <ChevronRight size={18} />
                        </>
                      )}
                    </button>

                    <div className="hero-form-microcopy">
                      <ShieldCheck size={14} />
                      <span>{servicesCta.microcopy}</span>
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
