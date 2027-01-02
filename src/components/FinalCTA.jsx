import React from 'react';
import { Phone, ChevronRight, CheckCircle, ShieldCheck, AlertCircle, Loader2 } from 'lucide-react';
import Logo from "../assets/logo.png";
import { finalCtaContent } from '../data/homepageData';
import { useWeb3ContactForm } from '../hooks/useWeb3ContactForm';

export default function FinalCTA({
  customEyebrow,
  customHeading,
  customDesc,
  customButtonText
}) {
  const { eyebrow, heading, desc, phoneLabel, phone, phoneHref, formCard } = finalCtaContent;
  const {
    register,
    onSubmit,
    errors,
    isSubmitting,
    isSuccess,
    errorMessage,
    lastSubmittedData,
  } = useWeb3ContactForm({
    fromName: 'AeroDome Roofing Calgary Website',
    subject: 'New Free Estimate Request — AeroDome Roofing Calgary',
    defaultValues: {
      service: 'Residential Roof Replacement',
    },
  });

  return (
    <section className="section-padding final-cta-section" id="final-cta">
      <div className="container">
        
        <div className="final-cta-grid">
          
          {/* Left Column: Brand + Heading + Direct Phone */}
          <div className="final-cta-text-col">
            <div className="final-cta-brand">
              <img 
                src={Logo} 
                alt="AeroDome Roofing" 
                className="final-brand-logo-img" 
              />
            </div>

            <div className="eyebrow-red">
              {customEyebrow || eyebrow}
            </div>

            <h2 className="final-cta-heading">
              {customHeading || heading}
            </h2>

            <p className="final-cta-desc">
              {customDesc || desc}
            </p>

            <a href={phoneHref || "tel:+1333456789"} className="final-phone-link-box">
              <div className="final-phone-icon">
                <Phone size={22} />
              </div>
              <div>
                <span className="final-phone-sub">{phoneLabel}</span>
                <span className="final-phone-num">{phone || "+1 333 456789"}</span>
              </div>
            </a>
          </div>

          {/* Right Column: Dark Floating Lead Capture Card */}
          <div className="final-cta-form-col">
            <div className="lead-card-dark">
              <h3 className="lead-card-title">{formCard.title}</h3>
              <p className="lead-card-sub">
                {formCard.subtitle}
              </p>

              {isSuccess ? (
                <div className="form-success-box">
                  <CheckCircle size={44} color="#10B981" />
                  <h3>Estimate Request Sent!</h3>
                  <p>Thanks, {lastSubmittedData.firstName}. We will call you at <strong>{lastSubmittedData.phone}</strong> shortly to confirm your inspection.</p>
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
                      <label className="form-label-white" htmlFor="cta-first-name">First Name *</label>
                      <input 
                        type="text" 
                        id="cta-first-name" 
                        placeholder="John" 
                        className="form-control-dark"
                        {...register('firstName', { required: 'Please enter your first name' })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label-white" htmlFor="cta-last-name">Last Name</label>
                      <input 
                        type="text" 
                        id="cta-last-name" 
                        placeholder="Smith" 
                        className="form-control-dark"
                        {...register('lastName')}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label-white" htmlFor="cta-phone-num">Phone Number *</label>
                    <input 
                      type="tel" 
                      id="cta-phone-num" 
                      placeholder="(403) 555-0192" 
                      className="form-control-dark"
                      {...register('phone', { required: 'Please enter your phone number' })}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label-white" htmlFor="cta-email-addr">Email Address</label>
                    <input 
                      type="email" 
                      id="cta-email-addr" 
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

                  <div className="form-group">
                    <label className="form-label-white" htmlFor="cta-service-sel">Service Needed</label>
                    <select 
                      id="cta-service-sel" 
                      className="form-control-dark"
                      {...register('service')}
                    >
                      <option value="Residential Roof Replacement">Residential Roof Replacement</option>
                      <option value="Hail & Storm Damage Restoration">Hail & Storm Damage Restoration</option>
                      <option value="Emergency Roof Repair">Emergency Roof Repair</option>
                      <option value="Eavestrough & Gutters">Eavestrough & Gutters</option>
                      <option value="Siding & Flashing">Siding & Flashing</option>
                    </select>
                  </div>

                  <button type="submit" className="btn-orange" style={{ width: '100%', marginTop: '8px' }} disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        <span>SENDING...</span>
                      </>
                    ) : (
                      <>
                        <span>{customButtonText || formCard.submitLabel}</span>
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
