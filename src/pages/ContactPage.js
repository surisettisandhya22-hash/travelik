import React, { useState } from 'react';
import { CONTACT_INFO, DESTINATIONS, WHATSAPP_URL } from '../data/travelData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import FaqSection from '../components/FaqSection';
import { Icon } from '../components/Icons';

const TRIP_TYPES = ['Solo / Couple', 'Family Holiday', 'Group / Corporate'];

export default function ContactPage({ onSelectGalleryDestination }) {
  const [heroRef, heroVisible] = useScrollReveal();
  const [formState, setFormState] = useState({
    fullName: '',
    email: '',
    phone: '',
    tripType: 'Solo / Couple',
    destination: 'Bali',
    travelMonth: 'Flexible Dates',
    message: ''
  });
  const [submittedCode, setSubmittedCode] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedCode(`INQ-${Math.floor(10000 + Math.random() * 90000)}`);
  };

  return (
    <div className="page-transition-enter">
      {/* Contact Hero Header */}
      <section className="inner-page-hero">
        <div className="container">
          <div
            ref={heroRef}
            className={`row align-items-end g-4 reveal-block ${heroVisible ? 'is-visible' : ''}`}
          >
            <div className="col-lg-8">
              <span className="eyebrow-pill mb-2">
                <Icon name="mail" size={13} /> Global Travel Concierge
              </span>
              <h1 className="section-heading mb-2">
                Let’s Design Your Next <em>Window View.</em>
              </h1>
              <p className="text-body-muted mb-0" style={{ maxWidth: '610px' }}>
                Reach our travel team directly via WhatsApp for destination details across Bali,
                Dubai, Sri Lanka, Thailand, Vietnam, and Nepal, or submit your travel enquiry below.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Details + Enquiry Form */}
      <section className="section-band bg-surface-soft">
        <div className="container">
          <div className="row g-4 align-items-stretch">
            {/* Left: WhatsApp & Studio Details */}
            <div className="col-lg-5 d-flex flex-column gap-3">
              <div className="p-4 rounded-4 border border-success border-opacity-50 bg-white shadow-sm">
                <div className="d-flex align-items-center gap-3 mb-3">
                  <div
                    className="rounded-circle d-inline-flex align-items-center justify-content-center text-white flex-shrink-0"
                    style={{ width: 46, height: 46, backgroundColor: '#25D366' }}
                  >
                    <Icon name="whatsapp" size={24} />
                  </div>
                  <div>
                    <div className="small text-uppercase fw-bold text-success">
                      Instant Response Desk
                    </div>
                    <h2 className="h4 font-display fw-bold text-ink mb-0">Chat on WhatsApp</h2>
                  </div>
                </div>
                <p className="small text-body-muted mb-3">
                  Need immediate pricing for upcoming international departures or custom flight &amp;
                  hotel quotes? Message our global specialists directly on WhatsApp.
                </p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp py-2 px-4"
                >
                  <Icon name="whatsapp" size={18} />
                  <span>Open WhatsApp Chat</span>
                </a>
              </div>

              <div className="globe-control-card flex-grow-1 d-flex flex-column justify-content-between gap-3">
                <div>
                  <h3 className="h4 font-display fw-bold text-ink mb-3">Suvihar Global Tours</h3>
                  <div className="d-flex flex-column gap-3">
                    <div className="d-flex gap-3 align-items-start">
                      <span className="text-teal-accent mt-1">
                        <Icon name="phone" size={18} />
                      </span>
                      <div>
                        <div className="small text-body-muted">Phone Number</div>
                        <a
                          href={CONTACT_INFO.phoneHref}
                          className="fw-bold text-ink text-decoration-none"
                        >
                          {CONTACT_INFO.phone}
                        </a>
                      </div>
                    </div>

                    <div className="d-flex gap-3 align-items-start">
                      <span className="text-teal-accent mt-1">
                        <Icon name="whatsapp" size={18} />
                      </span>
                      <div>
                        <div className="small text-body-muted">WhatsApp Number</div>
                        <a
                          href={CONTACT_INFO.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="fw-bold text-ink text-decoration-none"
                        >
                          {CONTACT_INFO.whatsappNumber}
                        </a>
                      </div>
                    </div>

                    <div className="d-flex gap-3 align-items-start">
                      <span className="text-teal-accent mt-1">
                        <Icon name="mail" size={18} />
                      </span>
                      <div className="min-w-0">
                        <div className="small text-body-muted">Email Address</div>
                        <a
                          href={CONTACT_INFO.emailHref}
                          className="fw-bold text-ink text-decoration-none text-break"
                        >
                          {CONTACT_INFO.email}
                        </a>
                      </div>
                    </div>

                    <div className="d-flex gap-3 align-items-start">
                      <span className="text-teal-accent mt-1">
                        <Icon name="map-pin" size={18} />
                      </span>
                      <div>
                        <div className="small text-body-muted">Office Address</div>
                        <div className="small text-ink fw-medium mb-1">
                          {CONTACT_INFO.studioAddress}
                        </div>
                        <a
                          href={CONTACT_INFO.mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="small fw-semibold text-teal-accent text-decoration-none d-inline-flex align-items-center gap-1"
                        >
                          View on Google Maps <Icon name="arrow-right" size={13} />
                        </a>
                      </div>
                    </div>

                    <div className="d-flex gap-3 align-items-start">
                      <span className="text-teal-accent mt-1">
                        <Icon name="clock" size={18} />
                      </span>
                      <div>
                        <div className="small text-body-muted">Operating Hours</div>
                        <div className="small text-ink fw-medium">{CONTACT_INFO.hours}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Enquiry Form */}
            <div className="col-lg-7">
              <div className="globe-control-card h-100 p-4 p-md-5">
                {submittedCode ? (
                  <div className="text-center py-4">
                    <div className="brand-mark mx-auto mb-3" style={{ width: 56, height: 56 }}>
                      <Icon name="check" size={26} />
                    </div>
                    <span className="eyebrow-pill mb-2">Enquiry Received</span>
                    <h2 className="font-display h2 fw-bold text-ink mb-2">
                      We’ve Logged Reference {submittedCode}
                    </h2>
                    <p className="text-body-muted mb-4 mx-auto" style={{ maxWidth: '460px' }}>
                      Thank you, <strong className="text-ink">{formState.fullName}</strong>. Our
                      specialist for{' '}
                      <strong className="text-coral-accent">{formState.destination}</strong> will
                      reply to <span className="text-teal-accent fw-semibold">{formState.email}</span>{' '}
                      shortly.
                    </p>
                    <div className="d-flex flex-wrap justify-content-center gap-2">
                      <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-whatsapp py-2 px-4"
                      >
                        <Icon name="whatsapp" size={16} /> Send Summary on WhatsApp
                      </a>
                      <button
                        type="button"
                        className="btn-brand"
                        onClick={() => {
                          setSubmittedCode(null);
                          setFormState((prev) => ({ ...prev, message: '' }));
                        }}
                      >
                        Send Another Enquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <h2 className="h3 font-display fw-bold text-ink mb-1">Send a Trip Enquiry</h2>
                    <p className="small text-body-muted mb-4">
                      Share your preferred dates and dream destination—we’ll craft a personalized
                      itinerary proposal.
                    </p>

                    <div className="row g-3">
                      <div className="col-12">
                        <span className="form-label small text-body-muted fw-semibold d-block">
                          Journey Type
                        </span>
                        <div className="d-flex flex-wrap gap-2">
                          {TRIP_TYPES.map((type) => (
                            <button
                              key={type}
                              type="button"
                              className={`filter-pill-btn py-1 px-3 small ${
                                formState.tripType === type ? 'is-active' : ''
                              }`}
                              onClick={() =>
                                setFormState((prev) => ({ ...prev, tripType: type }))
                              }
                            >
                              {type}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="col-md-6">
                        <label
                          htmlFor="contactName"
                          className="form-label small text-body-muted fw-semibold"
                        >
                          Full Name
                        </label>
                        <input
                          id="contactName"
                          name="fullName"
                          type="text"
                          required
                          className="form-control"
                          placeholder="Your name"
                          value={formState.fullName}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="col-md-6">
                        <label
                          htmlFor="contactEmail"
                          className="form-label small text-body-muted fw-semibold"
                        >
                          Email Address
                        </label>
                        <input
                          id="contactEmail"
                          name="email"
                          type="email"
                          required
                          className="form-control"
                          placeholder="you@example.com"
                          value={formState.email}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="col-md-6">
                        <label
                          htmlFor="contactPhone"
                          className="form-label small text-body-muted fw-semibold"
                        >
                          Phone / WhatsApp Number
                        </label>
                        <input
                          id="contactPhone"
                          name="phone"
                          type="tel"
                          required
                          className="form-control"
                          placeholder="+91 70133 92123"
                          value={formState.phone}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="col-md-6">
                        <label
                          htmlFor="contactDest"
                          className="form-label small text-body-muted fw-semibold"
                        >
                          Destination of Interest
                        </label>
                        <select
                          id="contactDest"
                          name="destination"
                          className="form-select"
                          value={formState.destination}
                          onChange={handleChange}
                        >
                          {DESTINATIONS.map((d) => (
                            <option key={d.id} value={d.name}>
                              {d.name}
                            </option>
                          ))}
                          <option value="Custom Multi-Country Itinerary">
                            Custom Multi-Country Itinerary
                          </option>
                        </select>
                      </div>

                      <div className="col-12">
                        <label
                          htmlFor="contactMessage"
                          className="form-label small text-body-muted fw-semibold"
                        >
                          Your Travel Vision & Dates
                        </label>
                        <textarea
                          id="contactMessage"
                          name="message"
                          rows="4"
                          required
                          className="form-control"
                          placeholder="Tell us about number of travelers, dates, hotel preferences, or customized multi-country itinerary requests..."
                          value={formState.message}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div className="mt-4 d-flex flex-wrap justify-content-between align-items-center gap-3">
                      <span className="small text-body-muted">
                        Average response time: under 30 minutes
                      </span>
                      <button type="submit" className="btn-brand">
                        Submit Enquiry <Icon name="arrow-right" size={16} />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Interactive Google Map & Get Directions */}
          <div className="mt-4">
            <div className="globe-control-card p-3 p-md-4">
              <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3">
                <div>
                  <span className="eyebrow-pill mb-2">
                    <Icon name="map-pin" size={13} /> Office Location Map
                  </span>
                  <h2 className="h4 font-display fw-bold text-ink mb-1">
                    Visit Suvihar Global Tours
                  </h2>
                  <p className="small text-body-muted mb-0" style={{ maxWidth: '680px' }}>
                    {CONTACT_INFO.studioAddress}
                  </p>
                </div>
                <a
                  href={CONTACT_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brand flex-shrink-0"
                >
                  <Icon name="map-pin" size={16} /> Get Directions
                </a>
              </div>
              <div className="contact-map-wrapper">
                <iframe
                  title="Suvihar Global Tours Office Location on Google Maps"
                  src={CONTACT_INFO.mapsEmbedUrl}
                  className="contact-map-iframe"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqSection compact onSelectDestination={onSelectGalleryDestination} />
    </div>
  );
}
