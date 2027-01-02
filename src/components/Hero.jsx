import React from 'react';
import { Star, CheckCircle, ChevronRight, ShieldCheck, Zap, AlertCircle, Loader2 } from 'lucide-react';
import Herobg from "../assets/hero-bg.webp";
import { heroContent } from '../data/homepageData';
import { useWeb3ContactForm } from '../hooks/useWeb3ContactForm';

export default function Hero() {
  const { eyebrow, headline, ratingText, ratingCount, checks, formCard } = heroContent;
  const {
    register,
    onSubmit,
    errors,
    isSubmitting,
    isSuccess,
    errorMessage,
    lastSubmittedData,
  } = useWeb3ContactForm({
    fromName: 'AeroDome Roofing Calgary Hero Form',
    subject: 'New Hero Estimate Request — AeroDome Roofing Calgary',
    defaultValues: {
      service: 'Residential Roof Replacement',
    },
  });

  return (
    <section id="home" className="hero-section">
      {/* Background Graphic & Backdrop */}
      <div className="hero-bg-wrapper">
        <img 
          src={Herobg} 
          alt="AeroDome Roofing contractor truck and residential home in Calgary" 
          className="hero-bg-img"
        />
        <div className="hero-overlay"></div>
      </div>

      <div className="container hero-container">
        <div className="hero-grid">
          
          {/* Left Column: Heading & Value Points */}
          <div className="hero-content">
            <div className="eyebrow-red hero-eyebrow">
              {eyebrow}
            </div>

            <h1 className="hero-headline">
              {headline}
            </h1>

            {/* Google Rating Badge (Exact Reference Style) */}
            <div className="hero-rating-badge">
              <div className="google-icon-box">
                <svg width="20" height="20" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.65v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.14z"/>
                  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.35 24 12 24z"/>
                  <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"/>
                  <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.35 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
                </svg>
              </div>
              <span className="rating-text"><strong>{ratingText}</strong> {ratingCount}</span>
            </div>

            {/* 3 Checkmark Bullet Items */}
            <div className="hero-checks-list">
              {checks.map((item, idx) => (
                <div key={idx} className="hero-check-item">
                  <CheckCircle size={18} className="check-icon" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Dark Floating Lead Capture Card */}
          <div className="hero-form-col">
            <div className="lead-card-dark">
              <h2 className="lead-card-title">{formCard.title}</h2>
              <p className="lead-card-sub">
                {formCard.subtitle}
              </p>

              {isSuccess ? (
                <div className="form-success-box">
                  <CheckCircle size={44} color="#10B981" />
                  <h3>Estimate Request Sent!</h3>
                  <p>Thanks, {lastSubmittedData.firstName}. Nolan Thrace or our senior estimator will call you at <strong>{lastSubmittedData.phone}</strong> within 15 minutes.</p>
                </div>
              ) : (
                <form onSubmit={onSubmit}>
                  <input
                    type="checkbox"
                    className="hidden"
                    style={{ display: 'none' }}
                    {...register('botcheck')}
                  />

                  {(errorMessage || Object.keys(errors).length > 0) && (
                    <div className="contact-error-alert" style={{ marginBottom: '12px' }} role="alert">
                      <AlertCircle size={16} />
                      <span>
                        {Object.values(errors)[0]?.message || errorMessage}
                      </span>
                    </div>
                  )}

                  <div className="form-row-2">
                    <div className="form-group">
                      <label className="form-label-white" htmlFor="hero-first-name">First Name *</label>
                      <input 
                        type="text" 
                        id="hero-first-name" 
                        placeholder="John" 
                        className="form-control-dark"
                        {...register('firstName', { required: 'Please enter your first name' })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label-white" htmlFor="hero-last-name">Last Name</label>
                      <input 
                        type="text" 
                        id="hero-last-name" 
                        placeholder="Smith" 
                        className="form-control-dark"
                        {...register('lastName')}
                      />
                    </div>
                  </div>

                  <div className="form-row-2">
                    <div className="form-group">
                      <label className="form-label-white" htmlFor="hero-phone-input">Phone Number *</label>
                      <input 
                        type="tel" 
                        id="hero-phone-input" 
                        placeholder="(403) 555-0192" 
                        className="form-control-dark"
                        {...register('phone', { required: 'Please enter your phone number' })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label-white" htmlFor="hero-email-input">Email Address</label>
                      <input 
                        type="email" 
                        id="hero-email-input" 
                        placeholder="john@example.com" 
                        className="form-control-dark"
                        {...register('email', {
                          pattern: {
                            value: /^\S+@\S+$/i,
                            message: 'Please enter a valid email address',
                          },
                        })}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label-white" htmlFor="hero-service-select">Service Needed</label>
                    <select 
                      id="hero-service-select" 
                      className="form-control-dark"
                      {...register('service')}
                    >
                      <option value="Residential Roof Replacement">Residential Roof Replacement</option>
                      <option value="Hail & Storm Damage Restoration">Hail & Storm Damage Restoration</option>
                      <option value="Roof Repair & Leak Detection">Roof Repair & Leak Detection</option>
                      <option value="Eavestrough & Gutters">Eavestrough & Gutters</option>
                      <option value="Siding & Flashing">Siding & Flashing</option>
                      <option value="Skylight Installation">Skylight Installation</option>
                      <option value="Commercial Roofing">Commercial Roofing</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label-white" htmlFor="hero-address-input">Calgary Address / Community</label>
                    <input 
                      type="text" 
                      id="hero-address-input" 
                      placeholder="e.g. Aspen Woods, Calgary" 
                      className="form-control-dark"
                      {...register('address')}
                    />
                  </div>

                  <button type="submit" className="btn-orange" style={{ width: '100%', marginTop: '8px' }} disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        <span>SENDING...</span>
                      </>
                    ) : (
                      <>
                        <span>{formCard.submitLabel}</span>
                        <ChevronRight size={20} />
                      </>
                    )}
                  </button>

                  <div className="hero-form-microcopy">
                    <ShieldCheck size={14} />
                    <span>{formCard.microcopy}</span>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>

      
    </section>
  );
}
