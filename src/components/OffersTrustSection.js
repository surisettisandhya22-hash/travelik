import React from 'react';
import { SPECIAL_OFFERS, TRUST_BADGES, WHATSAPP_URL } from '../data/travelData';
import { formatPrice } from '../utils/currency';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SmartImage from './SmartImage';
import { Icon } from './Icons';

export default function OffersTrustSection({ currency, onBookOffer }) {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section className="section-band bg-surface-soft">
      <div className="container">
        {/* Trust Assurance Strip */}
        <div className="row g-3 mb-5">
          {TRUST_BADGES.map((badge) => (
            <div key={badge.id} className="col-12 col-sm-6 col-lg-3">
              <div className="trust-badge-card h-100">
                <div className="brand-mark flex-shrink-0">
                  <Icon name={badge.icon} size={18} />
                </div>
                <div>
                  <div className="fw-bold text-ink small">{badge.title}</div>
                  <div className="text-body-muted" style={{ fontSize: '0.78rem' }}>
                    {badge.detail}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Special Travel Offers (shown only when confirmed offers exist) */}
        {SPECIAL_OFFERS.length > 0 && (
          <>
            <div
              ref={sectionRef}
              className={`row align-items-end mb-4 reveal-block ${isVisible ? 'is-visible' : ''}`}
            >
              <div className="col-lg-8">
                <span className="eyebrow-pill mb-2">
                  <Icon name="sparkles" size={13} /> Seasonal Privileges
                </span>
                <h2 className="section-heading mb-1">
                  Special <em>Travel Offers</em>
                </h2>
                <p className="text-body-muted mb-0">
                  Confirmed seasonal offers curated for your international travel plans.
                </p>
              </div>
            </div>

            <div className="row g-4">
              {SPECIAL_OFFERS.map((offer) => (
                <div key={offer.id} className="col-12 col-md-6 col-lg-4">
                  <article className="editorial-card" data-cursor="OFFER">
                    <div className="editorial-card-media">
                      <SmartImage
                        src={offer.image}
                        alt={offer.title}
                        className="img-shimmer"
                      />
                      <div className="card-media-top-overlay">
                        <span className="badge-coral-pill">{offer.badge}</span>
                      </div>
                    </div>

                    <div className="p-4 d-flex flex-column flex-grow-1 justify-content-between">
                      <div>
                        <div className="small text-teal-accent fw-bold mb-1">{offer.validUntil}</div>
                        <h3 className="h4 font-display fw-bold text-ink mb-2">{offer.title}</h3>
                        <p className="small text-body-muted mb-3">{offer.perk}</p>
                      </div>

                      <div className="pt-3 border-top d-flex align-items-center justify-content-between gap-2">
                        <div>
                          <span className="small text-muted text-decoration-line-through me-2">
                            {formatPrice(offer.originalPrice, currency)}
                          </span>
                          <span className="h4 font-display fw-bold text-coral-accent mb-0">
                            {formatPrice(offer.offerPrice, currency)}
                          </span>
                        </div>
                        <div className="d-flex gap-2">
                          <a
                            href={WHATSAPP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-whatsapp py-1 px-3 small"
                            title="Claim Offer on WhatsApp"
                          >
                            <Icon name="whatsapp" size={14} /> Claim
                          </a>
                          <button
                            type="button"
                            className="btn-brand py-1 px-3 small"
                            onClick={() =>
                              onBookOffer({
                                name: offer.destinationName,
                                title: offer.title
                              })
                            }
                          >
                            Book
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
