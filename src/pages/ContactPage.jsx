import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  ChevronRight, 
  ArrowRight, 
  ShieldCheck, 
  Check, 
  Send, 
  AlertCircle, 
  ExternalLink, 
  Navigation as NavigationIcon,
  Sparkles,
  Loader2
} from 'lucide-react';
import heroBg from '../assets/about_residential_home.jpg';
import logoImg from '../assets/logo.png';
import { SITE_DOMAIN } from '../data/servicesData';
import { useWeb3ContactForm } from '../hooks/useWeb3ContactForm';

const CONTACT_PAGE_TITLE = 'Contact AeroDome Roofing | Free Inspection Calgary';
const CONTACT_PAGE_DESCRIPTION =
  'Contact AeroDome Roofing in Calgary by phone at +1 333 456789 or send a message online to book a free roof inspection and written report. Call anytime.';
const CONTACT_OG_TITLE = 'Contact AeroDome Roofing | Calgary Roofing Estimates';
const CONTACT_CANONICAL_URL = `${SITE_DOMAIN}/contact`;
const CONTACT_OG_IMAGE_URL = `${SITE_DOMAIN}/about_residential_home.jpg`;
const CONTACT_OG_IMAGE_ALT = 'Residential shingle roof and exterior in Calgary, Alberta';

const contactPageSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ContactPage',
      '@id': `${CONTACT_CANONICAL_URL}#webpage`,
      url: CONTACT_CANONICAL_URL,
      name: CONTACT_PAGE_TITLE,
      description: CONTACT_PAGE_DESCRIPTION,
      isPartOf: {
        '@type': 'WebSite',
        '@id': `${SITE_DOMAIN}/#website`,
        url: `${SITE_DOMAIN}/`,
        name: 'AeroDome Roofing'
      },
      about: {
        '@id': `${SITE_DOMAIN}/#business`
      }
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_DOMAIN}/` },
        { '@type': 'ListItem', position: 2, name: 'Contact', item: CONTACT_CANONICAL_URL }
      ]
    }
  ]
};

/* ==========================================================================
   SCROLLING MARQUEE TICKER (MATCHING DESIGN)
   ========================================================================== */
function ContactMarquee() {
  const items = [
    "AERODOME ROOFING & RESTORATION",
    "AERODOME ROOFING & RESTORATION",
    "AERODOME ROOFING & RESTORATION",
    "AERODOME ROOFING & RESTORATION",
    "AERODOME ROOFING & RESTORATION"
  ];

  return (
    <div className="contact-marquee-ribbon" aria-hidden="true">
      <div className="contact-marquee-track">
        {[...items, ...items, ...items].map((text, idx) => (
          <div key={idx} className="contact-marquee-item">
            <img src={logoImg} alt="" className="contact-marquee-logo" />
            <span>{text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ==========================================================================
   CONTACT PAGE COMPONENT
   ========================================================================== */
export default function ContactPage() {
  // Detach static Home <head> tags while ContactPage is mounted to prevent duplicates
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
    document.title = CONTACT_PAGE_TITLE;
  }, []);

  // Main Contact Form Hook (Web3Forms)
  const {
    register: registerMain,
    onSubmit: handleMainSubmit,
    reset: resetMain,
    watch: watchMain,
    errors: mainErrors,
    isSubmitting: isMainSubmitting,
    isSuccess: isMainSuccess,
    message: mainSuccessMessage,
    errorMessage: mainErrorMessage,
    lastSubmittedData: mainSubmittedData,
  } = useWeb3ContactForm({
    fromName: 'AeroDome Roofing Calgary Website',
    subject: 'New Contact Inquiry — AeroDome Roofing Calgary',
  });

  // Bottom Quick Estimate Form Hook (Web3Forms)
  const {
    register: registerBottom,
    onSubmit: handleBottomSubmit,
    reset: resetBottom,
    watch: watchBottom,
    errors: bottomErrors,
    isSubmitting: isBottomSubmitting,
    isSuccess: isBottomSuccess,
    message: bottomSuccessMessage,
    errorMessage: bottomErrorMessage,
    lastSubmittedData: bottomSubmittedData,
  } = useWeb3ContactForm({
    fromName: 'AeroDome Roofing Calgary Quick Estimate',
    subject: 'New Quick Estimate Request — AeroDome Roofing Calgary',
  });

  const mainFullName = mainSubmittedData.fullName || watchMain('fullName') || '';
  const bottomFullName = bottomSubmittedData.fullName || watchBottom('fullName') || '';

  return (
    <div className="contact-page-wrapper">
      <title>{CONTACT_PAGE_TITLE}</title>
      <meta name="description" content={CONTACT_PAGE_DESCRIPTION} />
      <link rel="canonical" href={CONTACT_CANONICAL_URL} />
      <meta name="robots" content="index, follow" />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="AeroDome Roofing" />
      <meta property="og:locale" content="en_CA" />
      <meta property="og:url" content={CONTACT_CANONICAL_URL} />
      <meta property="og:title" content={CONTACT_OG_TITLE} />
      <meta property="og:description" content={CONTACT_PAGE_DESCRIPTION} />
      <meta property="og:image" content={CONTACT_OG_IMAGE_URL} />
      <meta property="og:image:width" content="1376" />
      <meta property="og:image:height" content="768" />
      <meta property="og:image:alt" content={CONTACT_OG_IMAGE_ALT} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={CONTACT_OG_TITLE} />
      <meta name="twitter:description" content={CONTACT_PAGE_DESCRIPTION} />
      <meta name="twitter:image" content={CONTACT_OG_IMAGE_URL} />
      <meta name="twitter:image:alt" content={CONTACT_OG_IMAGE_ALT} />

      {/* Structured Data (JSON-LD) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(contactPageSchema).replace(/</g, '\\u003c')
        }}
      />

      {/* =================================================================== */}
      {/* 1. HERO SECTION                                                     */}
      {/* =================================================================== */}
      <section className="contact-page-hero">
        <div className="contact-hero-bg-wrapper">
          <img 
            src={heroBg} 
            alt="Residential shingle roof and exterior in Calgary, Alberta" 
            className="contact-hero-bg-img"
          />
          <div className="contact-hero-overlay"></div>
        </div>

        <div className="container contact-hero-container">
          <nav className="contact-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">HOME</Link>
            <span className="contact-breadcrumb-divider">&gt;</span>
            <span className="contact-breadcrumb-active">CONTACT</span>
          </nav>

          <div className="contact-hero-eyebrow">
            CONTACT ROOFER CALGARY
          </div>

          <h1 className="contact-hero-title">
            CONTACT YOUR CALGARY ROOFING CONTRACTOR
          </h1>

          <p className="contact-hero-subtitle">
            Call for active roof leaks or use the form below to book a free roof inspection and written report.
          </p>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 2. MAIN SECTION: FORM + CONTACT INFO CARDS (LIGHT THEME)            */}
      {/* =================================================================== */}
      <section className="contact-main-section">
        <div className="container">
          <div className="contact-main-grid">

            {/* ----------------- LEFT COLUMN: SEND US A MESSAGE FORM ----------------- */}
            <div className="contact-form-card">
              <h2 className="contact-form-title">REQUEST YOUR FREE ROOF INSPECTION</h2>
              <p className="contact-form-subtitle">
                Have an active leak? Call +1 333 456789 for 24/7 emergency service. For inspections and quotes, send the form below with your address and any claim details.
              </p>

              {isMainSuccess ? (
                <div className="contact-success-box">
                  <div className="contact-success-icon-wrap">
                    <CheckCircle2 size={54} color="#10B981" />
                  </div>
                  <h3 className="contact-success-title">Inspection Request Received</h3>
                  <p className="contact-success-desc">
                    {mainSuccessMessage || (
                      <>Thanks, <strong>{mainFullName}</strong>. We received your request and will contact you within [[RESPONSE TIME]] to schedule your inspection.</>
                    )}
                  </p>
                  <button 
                    type="button" 
                    onClick={resetMain}
                    className="contact-success-reset-btn"
                  >
                    Send Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleMainSubmit} className="contact-actual-form">
                  {/* Web3Forms Honeypot Botcheck */}
                  <input
                    type="checkbox"
                    className="hidden"
                    style={{ display: 'none' }}
                    {...registerMain("botcheck")}
                  />

                  {(mainErrorMessage || Object.keys(mainErrors).length > 0) && (
                    <div className="contact-error-alert" role="alert">
                      <AlertCircle size={18} />
                      <span>
                        {Object.values(mainErrors)[0]?.message ||
                          'Something went wrong sending your request. Check required fields or call +1 333 456789.'}
                      </span>
                    </div>
                  )}

                  {/* Row 1: Name & Phone */}
                  <div className="contact-form-row-2">
                    <div className="contact-field-group">
                      <label className="contact-label-light" htmlFor="main-fullname">
                        NAME *
                      </label>
                      <input 
                        type="text" 
                        id="main-fullname"
                        placeholder="John Smith" 
                        className="contact-control-light"
                        {...registerMain("fullName", {
                          required: "Please enter your name",
                          maxLength: { value: 80, message: "Name must be under 80 characters" }
                        })}
                      />
                    </div>

                    <div className="contact-field-group">
                      <label className="contact-label-light" htmlFor="main-phone">
                        PHONE *
                      </label>
                      <input 
                        type="tel" 
                        id="main-phone"
                        placeholder="(403) 555-0192" 
                        className="contact-control-light"
                        {...registerMain("phone", {
                          required: "Please enter your phone number"
                        })}
                      />
                    </div>
                  </div>

                  {/* Row 2: Email & Address or Postal Code */}
                  <div className="contact-form-row-2">
                    <div className="contact-field-group">
                      <label className="contact-label-light" htmlFor="main-email">
                        EMAIL *
                      </label>
                      <input 
                        type="email" 
                        id="main-email"
                        placeholder="john@example.com" 
                        className="contact-control-light"
                        {...registerMain("email", {
                          required: "Please enter your email address",
                          pattern: {
                            value: /^\S+@\S+$/i,
                            message: "Please enter a valid email address"
                          }
                        })}
                      />
                    </div>

                    <div className="contact-field-group">
                      <label className="contact-label-light" htmlFor="main-address">
                        ADDRESS OR POSTAL CODE
                      </label>
                      <input 
                        type="text" 
                        id="main-address"
                        placeholder="123 Main St NW, Calgary" 
                        className="contact-control-light"
                        {...registerMain("address")}
                      />
                    </div>
                  </div>

                  {/* Row 3: Service Needed */}
                  <div className="contact-field-group">
                    <label className="contact-label-light" htmlFor="main-service">
                      SERVICE NEEDED *
                    </label>
                    <select 
                      id="main-service"
                      className="contact-control-light contact-select-light"
                      {...registerMain("service", {
                        required: "Please select a service"
                      })}
                    >
                      <option value="">Select a service</option>
                      <option value="Roof Replacement">Roof Replacement</option>
                      <option value="Roof Repair">Roof Repair</option>
                      <option value="Emergency Roof Repair">Emergency Roof Repair</option>
                      <option value="Hail Damage Roof Repair">Hail Damage Roof Repair</option>
                      <option value="Storm Damage Restoration">Storm Damage Restoration</option>
                      <option value="Free Roof Inspection">Free Roof Inspection</option>
                      <option value="New Roof Installation">New Roof Installation</option>
                      <option value="Metal Roofing">Metal Roofing</option>
                      <option value="James Hardie Siding">James Hardie Siding</option>
                      <option value="Gutters & Eavestroughs">Gutters &amp; Eavestroughs</option>
                      <option value="Window Replacement">Window Replacement</option>
                      <option value="Commercial Roofing">Commercial Roofing</option>
                      <option value="Other Question">Other Question</option>
                    </select>
                  </div>

                  {/* Optional Insurance Claim Checkbox */}
                  <div className="contact-consent-box" style={{ marginBottom: '4px' }}>
                    <label className="contact-consent-label">
                      <input 
                        type="checkbox" 
                        className="contact-custom-checkbox"
                        {...registerMain("hasInsuranceClaim")}
                      />
                      <span className="contact-consent-text" style={{ fontWeight: 600, color: 'var(--color-navy)' }}>
                        I have an insurance claim
                      </span>
                    </label>
                  </div>

                  {/* Row 4: Message */}
                  <div className="contact-field-group">
                    <label className="contact-label-light" htmlFor="main-message">
                      MESSAGE
                    </label>
                    <textarea 
                      id="main-message"
                      rows={5}
                      placeholder="Leak near chimney, hail last week"
                      className="contact-control-light contact-textarea-light"
                      {...registerMain("message")}
                    />
                  </div>

                  {/* Row 5: I am not a robot checkbox */}
                  <div className="contact-captcha-box">
                    <label className="contact-captcha-label">
                      <input 
                        type="checkbox" 
                        className="contact-custom-checkbox"
                        {...registerMain("isNotRobot", {
                          required: "Please confirm you are not a robot"
                        })}
                      />
                      <span className="contact-captcha-text">I am not a robot</span>
                    </label>
                    <div className="contact-captcha-badge">
                      <img 
                        src="https://www.gstatic.com/recaptcha/api2/logo_48.png" 
                        alt="reCAPTCHA" 
                        className="contact-captcha-img" 
                      />
                      <span>reCAPTCHA</span>
                    </div>
                  </div>

                  {/* Row 6: SMS Consent Disclaimer */}
                  <div className="contact-consent-box">
                    <label className="contact-consent-label">
                      <input 
                        type="checkbox" 
                        className="contact-custom-checkbox"
                        {...registerMain("agreedToTerms")}
                      />
                      <span className="contact-consent-text">
                        I agree to receive text messages from AeroDome Roofing related to my inquiry, follow-ups, and appointment reminders. Message and data rates may apply. Message frequency varies. Reply STOP to opt out anytime. Reply HELP for assistance. See our <Link to="/#privacy">privacy policy</Link> and <Link to="/#terms">terms and conditions</Link> for more details.
                      </span>
                    </label>
                  </div>

                  {/* Row 7: Submit Button with Loading State */}
                  <button 
                    type="submit" 
                    className="contact-btn-submit"
                    disabled={isMainSubmitting}
                  >
                    {isMainSubmitting ? (
                      <>
                        <Loader2 size={20} className="animate-spin" />
                        <span>SENDING REQUEST...</span>
                      </>
                    ) : (
                      <>
                        <span>REQUEST MY FREE INSPECTION</span>
                        <ArrowRight size={20} />
                      </>
                    )}
                  </button>

                  {/* Row 8: Microcopy */}
                  <p className="contact-form-microcopy">
                    We reply within [[RESPONSE TIME]]. Free inspection, no pressure.
                  </p>
                </form>
              )}
            </div>

            {/* ----------------- RIGHT COLUMN: INFO CARDS ----------------- */}
            <div className="contact-sidebar-cards">

              {/* CARD 1: CONTACT INFO */}
              <div className="contact-info-card">
                <h3 className="contact-card-heading">CONTACT INFO</h3>
                <div className="contact-items-list">
                  
                  {/* Phone */}
                  <div className="contact-info-item">
                    <div className="contact-info-icon-badge">
                      <Phone size={22} className="contact-icon-accent" />
                    </div>
                    <div className="contact-info-details">
                      <div className="contact-item-tag">PHONE</div>
                      <a href="tel:+1333456789" className="contact-item-link">
                        +1 333 456789
                      </a>
                      <div style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)', marginTop: '4px' }}>
                        24/7 line for active leaks &amp; emergency roof repair Calgary
                      </div>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="contact-info-item">
                    <div className="contact-info-icon-badge">
                      <Mail size={22} className="contact-icon-accent" />
                    </div>
                    <div className="contact-info-details">
                      <div className="contact-item-tag">EMAIL</div>
                      <a href="mailto:info@aerodomeroofing.com" className="contact-item-link">
                        info@aerodomeroofing.com
                      </a>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="contact-info-item">
                    <div className="contact-info-icon-badge">
                      <MapPin size={22} className="contact-icon-accent" />
                    </div>
                    <div className="contact-info-details">
                      <div className="contact-item-tag">ADDRESS</div>
                      <div className="contact-item-value">
                        915 NW High View Dr<br />
                        Calgary, AB T3B 2V6
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              {/* CARD 2: BUSINESS HOURS */}
              <div className="contact-hours-card">
                <h3 className="contact-card-heading">BUSINESS HOURS</h3>
                <div className="contact-hours-table">
                  <div className="contact-hours-row">
                    <span className="contact-hours-day">Monday – Saturday</span>
                    <span className="contact-hours-time">8:00 AM – 6:00 PM</span>
                  </div>
                  <div className="contact-hours-row">
                    <span className="contact-hours-day">Sunday</span>
                    <span className="contact-hours-closed">Closed (emergency calls answered)</span>
                  </div>
                </div>

                {/* 24/7 Emergency Indicator */}
                <div className="contact-emergency-strip">
                  <span className="contact-pulse-dot"></span>
                  <span className="contact-emergency-text">
                    24/7 Emergency Service: If water is coming in, call us and move belongings out of reach where it is safe.
                  </span>
                </div>
              </div>

              {/* CARD 3: SERVING GREATER CALGARY & SURROUNDING */}
              <div className="contact-service-area-card">
                <h3 className="contact-card-heading">AREAS WE SERVE</h3>
                <p className="contact-service-area-sub">
                  Serving NW, NE, SW &amp; SE Calgary, Airdrie, Cochrane, Chestermere, Okotoks, Strathmore, High River, Crossfield, Carstairs, Didsbury, and Nanton.
                </p>
                <Link to="/service-areas" className="contact-view-area-btn">
                  <span>VIEW ALL SERVICE AREAS</span>
                  <ArrowRight size={16} />
                </Link>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 3. INTERACTIVE MAP SECTION                                          */}
      {/* =================================================================== */}
      <section className="contact-map-section">
        <div className="container">
          <div className="contact-map-wrapper">
            
            {/* Overlay Location Badge */}
            <div className="contact-map-overlay-badge">
              <div className="contact-map-badge-header">
                <h4 className="contact-map-badge-title">Serving Calgary and Area</h4>
                <p className="contact-map-badge-sub">NW, NE, SW &amp; SE Calgary · Airdrie · Cochrane · Chestermere · Okotoks</p>
              </div>
              <div className="contact-map-badge-actions">
                <a 
                  href="https://maps.google.com/?q=Calgary+AB" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="contact-map-action-link"
                >
                  <span>Open in Maps</span>
                  <ExternalLink size={14} />
                </a>
                <a 
                  href="https://maps.google.com/?daddr=Calgary+AB" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="contact-map-directions-btn"
                  title="Get Directions"
                >
                  <NavigationIcon size={14} />
                </a>
              </div>
            </div>

            {/* Google Map Embedded Iframe */}
            <iframe 
              title="AeroDome Roofing Calgary Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d160533.9161749629!2d-114.21428357771764!3d51.02775553195328!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x537170039f843fd5%3A0x266d3bb1b652b63a!2sCalgary%2C%20AB%2C%20Canada!5e0!3m2!1sen!2sus!4v1714000000000!5m2!1sen!2sus"
              width="100%" 
              height="450" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="contact-map-iframe"
            />
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 4. SECTION: "READY TO GET STARTED?" BOTTOM CTA                      */}
      {/* =================================================================== */}
      <section className="contact-bottom-cta-section">
        <div className="container">
          <div className="contact-bottom-cta-grid">

            {/* Left Content */}
            <div className="contact-bottom-cta-left">
              <div className="contact-bottom-cta-logo-wrap">
                <img 
                  src={logoImg} 
                  alt="AeroDome Roofing" 
                  className="contact-bottom-cta-logo-img" 
                />
              </div>

              <div className="contact-bottom-cta-eyebrow">
                FREE ROOF ESTIMATE CALGARY
              </div>

              <h2 className="contact-bottom-cta-heading">
                NEED A ROOFING QUOTE IN CALGARY?
              </h2>

              <p className="contact-bottom-cta-desc">
                Send your details for a free on-site inspection and written flat-rate quote. If hail or storm damage is involved, we can help document damage for your claim — coverage depends on your policy. Backed by 14+ years in Calgary, BBB accreditation, COR certification, and a 10-year workmanship warranty.
              </p>
            </div>

            {/* Right Form Card */}
            <div className="contact-estimate-card">
              <h3 className="contact-estimate-title">GET A ROOFING QUOTE</h3>
              <p className="contact-estimate-sub">
                Written report. No obligation. No pressure.
              </p>

              {isBottomSuccess ? (
                <div className="contact-success-box" style={{ background: 'transparent', padding: '20px 0' }}>
                  <CheckCircle2 size={46} color="#10B981" />
                  <h4 style={{ color: '#FFFFFF', fontSize: '1.4rem', margin: '12px 0 6px' }}>
                    Estimate Request Received
                  </h4>
                  <p style={{ color: '#CBD5E1', fontSize: '0.95rem' }}>
                    {bottomSuccessMessage || (
                      <>Thanks, <strong>{bottomFullName}</strong>. We received your request and will call you within [[RESPONSE TIME]].</>
                    )}
                  </p>
                  <button 
                    type="button" 
                    onClick={resetBottom}
                    className="contact-success-reset-btn"
                    style={{ marginTop: '14px', display: 'inline-block' }}
                  >
                    Request Another Estimate
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBottomSubmit} className="contact-bottom-form">
                  {/* Web3Forms Honeypot Botcheck */}
                  <input
                    type="checkbox"
                    className="hidden"
                    style={{ display: 'none' }}
                    {...registerBottom("botcheck")}
                  />

                  {(bottomErrorMessage || Object.keys(bottomErrors).length > 0) && (
                    <div className="contact-error-alert" style={{ marginBottom: '12px' }} role="alert">
                      <AlertCircle size={16} />
                      <span>
                        {Object.values(bottomErrors)[0]?.message ||
                          'Something went wrong. Please check required fields or call +1 333 456789.'}
                      </span>
                    </div>
                  )}

                  <div className="contact-bottom-row-2">
                    <input 
                      type="text" 
                      placeholder="Name *"
                      className="contact-bottom-input"
                      {...registerBottom("fullName", {
                        required: "Please enter your name"
                      })}
                    />
                    <input 
                      type="tel" 
                      placeholder="Phone *"
                      className="contact-bottom-input"
                      {...registerBottom("phone", {
                        required: "Please enter your phone number"
                      })}
                    />
                  </div>

                  <div style={{ marginBottom: '12px' }}>
                    <input 
                      type="email" 
                      placeholder="Email"
                      className="contact-bottom-input"
                      {...registerBottom("email", {
                        pattern: {
                          value: /^\S+@\S+$/i,
                          message: "Please enter a valid email address"
                        }
                      })}
                    />
                  </div>

                  <div style={{ marginBottom: '12px' }}>
                    <select 
                      className="contact-bottom-input contact-bottom-select"
                      {...registerBottom("service")}
                    >
                      <option value="">Select a service</option>
                      <option value="Roof Replacement">Roof Replacement</option>
                      <option value="Roof Repair">Roof Repair</option>
                      <option value="Emergency Roof Repair">Emergency Roof Repair</option>
                      <option value="Hail Damage Roof Repair">Hail Damage Roof Repair</option>
                      <option value="Storm Damage Restoration">Storm Damage Restoration</option>
                      <option value="Free Roof Inspection">Free Roof Inspection</option>
                      <option value="Metal Roofing">Metal Roofing</option>
                      <option value="James Hardie Siding">James Hardie Siding</option>
                      <option value="Gutters & Eavestroughs">Gutters &amp; Eavestroughs</option>
                      <option value="Window Replacement">Window Replacement</option>
                      <option value="Commercial Roofing">Commercial Roofing</option>
                    </select>
                  </div>

                  {/* Robot Checkbox */}
                  <div className="contact-captcha-box" style={{ background: 'rgba(255, 255, 255, 0.05)', borderColor: 'rgba(255, 255, 255, 0.15)' }}>
                    <label className="contact-captcha-label">
                      <input 
                        type="checkbox" 
                        className="contact-custom-checkbox"
                        {...registerBottom("isNotRobot", {
                          required: "Please confirm you are not a robot"
                        })}
                      />
                      <span className="contact-captcha-text" style={{ color: '#FFFFFF' }}>I am not a robot</span>
                    </label>
                    <div className="contact-captcha-badge">
                      <img 
                        src="https://www.gstatic.com/recaptcha/api2/logo_48.png" 
                        alt="reCAPTCHA" 
                        className="contact-captcha-img" 
                      />
                      <span style={{ color: '#94A3B8' }}>reCAPTCHA</span>
                    </div>
                  </div>

                  {/* Consent Checkbox */}
                  <div className="contact-consent-box">
                    <label className="contact-consent-label">
                      <input 
                        type="checkbox" 
                        className="contact-custom-checkbox"
                        {...registerBottom("agreedToTerms")}
                      />
                      <span className="contact-consent-text" style={{ color: '#94A3B8' }}>
                        I agree to receive text messages from AeroDome Roofing related to my inquiry, follow-ups, and appointment reminders. Message and data rates may apply. Message frequency varies. Reply STOP to opt out anytime. Reply HELP for assistance. See our <Link to="/#privacy" style={{ color: 'var(--color-sky)' }}>privacy policy</Link> and <Link to="/#terms" style={{ color: 'var(--color-sky)' }}>terms and conditions</Link> for more details.
                      </span>
                    </label>
                  </div>

                  <button 
                    type="submit" 
                    className="contact-bottom-submit-btn"
                    disabled={isBottomSubmitting}
                  >
                    {isBottomSubmitting ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        <span>SENDING...</span>
                      </>
                    ) : (
                      <>
                        <span>GET MY FREE ESTIMATE</span>
                        <ArrowRight size={18} />
                      </>
                    )}
                  </button>

                  <p className="contact-bottom-microcopy">
                    We reply within [[RESPONSE TIME]]. No obligation, no pressure.
                  </p>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 5. CONTINUOUS TICKER RIBBON (BEFORE FOOTER)                         */}
      {/* =================================================================== */}
      <ContactMarquee />

    </div>
  );
}
