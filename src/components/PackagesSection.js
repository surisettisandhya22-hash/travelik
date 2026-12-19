import React, { useEffect, useRef, useState } from 'react';
import { TOUR_PACKAGES } from '../data/travelData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SmartImage from './SmartImage';
import { Icon } from './Icons';

export default function PackagesSection({
  selectedDestination = 'All',
  selectedRegion = 'All',
  selectedStyle = 'All'
}) {
  const [sectionRef, isVisible] = useScrollReveal();
  const [selectedPackage, setSelectedPackage] = useState(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!selectedPackage) return undefined;
    const prevFocus = document.activeElement;
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedPackage(null);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      if (prevFocus && typeof prevFocus.focus === 'function') {
        prevFocus.focus();
      }
    };
  }, [selectedPackage]);

  const basePackages = Array.isArray(TOUR_PACKAGES) ? TOUR_PACKAGES : [];
  const packagesList = basePackages.filter((pkg) => {
    const matchDest = selectedDestination === 'All' || pkg.destination === selectedDestination;
    const matchRegion = selectedRegion === 'All' || pkg.region === selectedRegion;
    const matchStyle = selectedStyle === 'All' || pkg.style === selectedStyle;
    return matchDest && matchRegion && matchStyle;
  });
  if (packagesList.length === 0) return null;

  return (
    <section
      id="packages"
      className="section-band bg-surface-soft"
      aria-label="Thailand Travel Packages"
    >
      <div className="container">
        <div
          ref={sectionRef}
          className={`row align-items-end mb-4 reveal-block ${isVisible ? 'is-visible' : ''}`}
        >
          <div className="col-lg-8">
            <span className="eyebrow-pill mb-2">
              <Icon name="award" size={13} /> Thailand Holiday Packages
            </span>
            <h2 className="section-heading mb-2">
              Thailand <em>Travel Packages</em>
            </h2>
            <p className="text-body-muted mb-0" style={{ maxWidth: '640px' }}>
              Compare our Classic, Signature, and Elite 5-day Thailand packages side by side, inspect
              each day-by-day itinerary, and enquire directly on WhatsApp.
            </p>
          </div>
        </div>

        <div className="row g-4 align-items-stretch">
          {packagesList.map((pkg) => {
            const itineraryDays = Array.isArray(pkg?.itinerary) ? pkg.itinerary : [];
            return (
              <div key={pkg.id} className="col-12 col-md-6 col-lg-4">
                <article className="editorial-card pkg-compare-card" data-cursor="VIEW">
                  <div className="editorial-card-media">
                    <SmartImage
                      src={pkg.image}
                      alt={`${pkg.destination} ${pkg.name}`}
                      className="img-shimmer"
                    />
                    <div className="card-media-top-overlay">
                      <span className="badge-coral-pill">{pkg.destination}</span>
                      <span className="badge-light-pill d-inline-flex align-items-center gap-1">
                        <Icon name="clock" size={12} /> {pkg.duration}
                      </span>
                    </div>
                  </div>

                  <div className="p-4 d-flex flex-column flex-grow-1 justify-content-between">
                    <div>
                      <div className="small text-teal-accent fw-bold text-uppercase mb-1">
                        {pkg.destination} Package
                      </div>
                      <h3 className="h4 font-display fw-bold text-ink mb-3">{pkg.name}</h3>

                      {/* Key Comparison Summary: Price & Hotel Category */}
                      <div className="pkg-summary-grid mb-3">
                        <div className="pkg-summary-cell">
                          <span className="pkg-summary-label">Package Price</span>
                          <span className="pkg-summary-price">{pkg.priceDisplay}</span>
                        </div>
                        <div className="pkg-summary-cell">
                          <span className="pkg-summary-label">Accommodation</span>
                          <span className="pkg-summary-hotel">{pkg.hotelCategory}</span>
                        </div>
                      </div>

                      {/* Clean 5-Day Itinerary Preview */}
                      <div className="pkg-itinerary-preview mb-3">
                        <div className="small fw-bold text-ink text-uppercase mb-2">
                          5-Day Itinerary
                        </div>
                        <div className="d-flex flex-column gap-2">
                          {itineraryDays.map((dayItem) => (
                            <div key={dayItem.day} className="pkg-day-row">
                              <span className="pkg-day-badge">{dayItem.day}</span>
                              <span className="pkg-day-activities">
                                {(Array.isArray(dayItem?.activities) ? dayItem.activities : []).join(' • ')}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Card Actions */}
                    <div className="pt-3 border-top d-flex flex-column gap-2">
                      <button
                        type="button"
                        className="btn-outline-navy w-100 py-2"
                        onClick={() => setSelectedPackage(pkg)}
                      >
                        View Full Itinerary <Icon name="arrow-right" size={14} />
                      </button>
                      <a
                        href={pkg.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-whatsapp w-100 py-2"
                        aria-label={`Enquire about Thailand ${pkg.name} on WhatsApp`}
                      >
                        <Icon name="whatsapp" size={16} /> Enquire on WhatsApp
                      </a>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>

      {/* Full 5-Day Package Itinerary Modal */}
      {selectedPackage && (
        <div
          className="travelik-modal-backdrop"
          onClick={() => setSelectedPackage(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Thailand ${selectedPackage.name} Full Itinerary`}
        >
          <div
            className="travelik-modal-panel p-3 p-sm-4 p-md-5"
            style={{ maxWidth: '760px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeBtnRef}
              type="button"
              className="modal-close-btn"
              onClick={() => setSelectedPackage(null)}
              aria-label="Close itinerary modal"
            >
              <Icon name="close" size={18} />
            </button>

            <div className="mb-4">
              <span className="eyebrow-pill mb-2">
                <Icon name="award" size={13} /> {selectedPackage.destination} • {selectedPackage.duration}
              </span>
              <h2 className="font-display h2 fw-bold text-ink mb-3">
                Thailand {selectedPackage.name}
              </h2>

              <div className="pkg-summary-grid">
                <div className="pkg-summary-cell">
                  <span className="pkg-summary-label">Package Price</span>
                  <span className="pkg-summary-price">{selectedPackage.priceDisplay}</span>
                </div>
                <div className="pkg-summary-cell">
                  <span className="pkg-summary-label">Accommodation</span>
                  <span className="pkg-summary-hotel">{selectedPackage.hotelCategory}</span>
                </div>
              </div>
            </div>

            <div className="d-flex flex-column gap-3 mb-4">
              {(Array.isArray(selectedPackage?.itinerary) ? selectedPackage.itinerary : []).map((dayItem) => (
                <div key={dayItem.day} className="pkg-modal-day-card">
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <span className="badge-coral-pill">{dayItem.day}</span>
                  </div>
                  <ul className="list-unstyled mb-0 d-flex flex-column gap-1 small text-ink">
                    {(Array.isArray(dayItem?.activities) ? dayItem.activities : []).map((activity, idx) => (
                      <li key={idx} className="d-flex align-items-start gap-2">
                        <span className="text-teal-accent mt-1 flex-shrink-0">
                          <Icon name="check" size={14} />
                        </span>
                        <span>{activity}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="pt-3 border-top d-flex flex-wrap justify-content-between align-items-center gap-3">
              <button
                type="button"
                className="btn-outline-navy py-2 px-4"
                onClick={() => setSelectedPackage(null)}
              >
                Close
              </button>
              <a
                href={selectedPackage.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp py-2 px-4"
              >
                <Icon name="whatsapp" size={16} /> Enquire on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
