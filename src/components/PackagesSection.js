import React, { useState } from 'react';
import { TOUR_PACKAGES } from '../data/travelData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { formatPrice } from '../utils/currency';
import SmartImage from './SmartImage';
import { Icon } from './Icons';

const STYLES = ['All', 'Alpine Rail', 'Island Hop', 'Cultural Odyssey', 'Luxury Escape'];

export default function PackagesSection({
  currency = 'USD',
  externalStyle,
  showStyleFilters = true,
  onBookPackage
}) {
  const [sectionRef, isVisible] = useScrollReveal();
  const [internalStyle, setInternalStyle] = useState('All');

  const activeStyle = externalStyle !== undefined ? externalStyle : internalStyle;
  const visiblePackages = TOUR_PACKAGES.filter(
    (p) => activeStyle === 'All' || p.style === activeStyle
  );

  if (visiblePackages.length === 0) return null;

  return (
    <section id="packages" className="section-band bg-surface-soft">
      <div className="container">
        <div
          ref={sectionRef}
          className={`row align-items-end mb-4 reveal-block ${isVisible ? 'is-visible' : ''}`}
        >
          <div className={showStyleFilters ? 'col-lg-6' : 'col-lg-8'}>
            <span className="eyebrow-pill mb-2">
              <Icon name="award" size={13} /> International Holiday Packages
            </span>
            <h2 className="section-heading mb-1">
              Multi-Stop <em>Tour Packages</em>
            </h2>
            <p className="text-body-muted mb-0">
              All-inclusive itineraries combining scenic rail, flights, boutique stays, and private
              local access.
            </p>
          </div>
          {showStyleFilters && (
            <div className="col-lg-6 d-flex flex-wrap justify-content-lg-end gap-2 mt-3 mt-lg-0">
              {STYLES.map((style) => (
                <button
                  key={style}
                  type="button"
                  className={`filter-pill-btn ${activeStyle === style ? 'is-active' : ''}`}
                  onClick={() => setInternalStyle(style)}
                >
                  {style}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="row g-4">
          {visiblePackages.map((pkg) => (
            <div key={pkg.id} className="col-12 col-md-6 col-lg-4">
              <article className="editorial-card" data-cursor="BOOK">
                <div className="editorial-card-media">
                  <SmartImage src={pkg.image} alt={pkg.title} className="img-shimmer" />
                  <div className="card-media-top-overlay">
                    <span className="badge-coral-pill">{pkg.badge}</span>
                    <span className="badge-light-pill d-inline-flex align-items-center gap-1">
                      <Icon name="clock" size={12} /> {pkg.duration}
                    </span>
                  </div>
                </div>

                <div className="p-4 d-flex flex-column flex-grow-1 justify-content-between">
                  <div>
                    <div className="small text-teal-accent fw-bold text-uppercase mb-1">
                      {pkg.style}
                    </div>
                    <h3 className="h4 font-display fw-bold text-ink mb-2">{pkg.title}</h3>
                    <p className="small text-body-muted mb-3">{pkg.summary}</p>

                    <div className="d-flex flex-wrap gap-1 mb-3">
                      {pkg.route.map((stop, idx) => (
                        <span key={stop} className="route-stop-chip">
                          {stop}
                          {idx < pkg.route.length - 1 ? ' →' : ''}
                        </span>
                      ))}
                    </div>

                    <ul className="list-unstyled small text-body-muted mb-4 d-flex flex-column gap-1">
                      {pkg.inclusions.map((inc) => (
                        <li key={inc} className="d-flex align-items-center gap-2">
                          <span className="text-teal-accent">
                            <Icon name="check" size={14} />
                          </span>
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-top d-flex align-items-center justify-content-between">
                    <div>
                      <span className="small text-body-muted d-block">Per Traveler</span>
                      <span className="h4 font-display fw-bold text-coral-accent mb-0">
                        {formatPrice(pkg.price, currency)}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="btn-brand py-2 px-3 small"
                      onClick={() => onBookPackage(pkg)}
                    >
                      Customize & Book
                    </button>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
