import React, { useEffect, useRef, useState } from 'react';
import { WHATSAPP_URL } from '../data/travelData';
import SmartImage from './SmartImage';
import { Icon } from './Icons';

export default function DestinationModal({
  destination,
  onClose,
  onBook,
  isSaved,
  onToggleSave
}) {
  const [guests, setGuests] = useState(2);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    setGuests(2);
  }, [destination?.id]);

  useEffect(() => {
    if (!destination) return;
    const prevFocus = document.activeElement;
    closeBtnRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      if (prevFocus && typeof prevFocus.focus === 'function') {
        prevFocus.focus();
      }
    };
  }, [destination, onClose]);

  if (!destination) return null;

  const mustVisitSet = new Set(
    (destination.mustVisitPlaces || []).map((place) => place.toLowerCase())
  );
  const visiblePerks = (destination.perks || []).filter(
    (perk) => !mustVisitSet.has(perk.toLowerCase())
  );

  return (
    <div
      className="travelik-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${destination.name} details`}
    >
      <div className="travelik-modal-panel" onClick={(e) => e.stopPropagation()}>
        <button
          ref={closeBtnRef}
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close destination popup"
        >
          <Icon name="close" size={18} />
        </button>

        {/* Hero Banner */}
        <div className="position-relative modal-dest-hero">
          <SmartImage
            src={destination.image}
            alt={destination.name}
            priority
            className="w-100 h-100 object-fit-cover"
          />
          <div
            className="position-absolute inset-0 d-flex flex-column justify-content-end p-3 p-sm-4 pe-5"
            style={{
              background:
                'linear-gradient(180deg, rgba(16,42,67,0.12) 0%, rgba(16,42,67,0.88) 100%)'
            }}
          >
            <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
              <span className="badge-coral-pill">{destination.badge}</span>
              <span className="badge-light-pill">
                {destination.country} • {destination.code}
              </span>
            </div>
            <h2 className="font-display display-6 fw-bold text-white mb-0">
              {destination.name}
            </h2>
          </div>
        </div>

        {/* Body */}
        <div className="p-3 p-sm-4 p-md-5">
          {destination.heading && (
            <h3 className="h4 font-display fw-bold text-ink mb-3">{destination.heading}</h3>
          )}

          {(destination.paragraphs || [destination.description]).map((para, idx) => (
            <p key={idx} className="text-body-muted mb-3">
              {para}
            </p>
          ))}

          {destination.secondaryHeading && (
            <div className="mt-3 p-3 rounded-3 bg-light border mb-3">
              <div className="fw-bold text-ink mb-1">{destination.secondaryHeading}</div>
              <p className="small text-body-muted mb-0">{destination.secondaryDescription}</p>
            </div>
          )}

          {destination.mustVisitPlaces && destination.mustVisitPlaces.length > 0 && (
            <div className="mb-4">
              <div className="small fw-bold text-ink mb-2">
                {destination.mustVisitHeading || 'Must-Visit Destinations:'}
              </div>
              <div className="d-flex flex-wrap gap-2">
                {destination.mustVisitPlaces.map((place) => (
                  <span key={place} className="route-stop-chip">
                    {place}
                  </span>
                ))}
              </div>
            </div>
          )}

          {visiblePerks.length > 0 && (
            <div className="row g-3 mt-1">
              {visiblePerks.map((perk) => (
                <div key={perk} className="col-sm-6">
                  <div className="p-3 rounded-3 bg-light border d-flex align-items-center gap-3">
                    <div className="brand-mark flex-shrink-0" style={{ width: 34, height: 34 }}>
                      <Icon name="check" size={16} />
                    </div>
                    <div className="fw-semibold text-ink">{perk}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Footer Action */}
          <div className="mt-4 pt-4 border-top d-flex flex-wrap align-items-center justify-content-between gap-3">
            <div className="d-flex align-items-center gap-4">
              <div>
                <div className="small text-body-muted">Travelers</div>
                <div className="d-flex align-items-center gap-2 mt-1">
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-secondary rounded-circle"
                    style={{ width: 28, height: 28, padding: 0 }}
                    onClick={() => setGuests((g) => Math.max(1, g - 1))}
                  >
                    −
                  </button>
                  <span className="fw-bold text-ink px-1">{guests}</span>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-secondary rounded-circle"
                    style={{ width: 28, height: 28, padding: 0 }}
                    onClick={() => setGuests((g) => Math.min(10, g + 1))}
                  >
                    +
                  </button>
                </div>
              </div>

              <div>
                <div className="small text-body-muted">Package Details</div>
                <div className="small fw-bold text-coral-accent">Enquire for Custom Pricing</div>
              </div>
            </div>

            <div className="d-flex flex-wrap gap-2">
              <button
                type="button"
                className="btn-outline-navy"
                onClick={() => onToggleSave(destination.id)}
              >
                <Icon
                  name={isSaved ? 'heart-filled' : 'heart'}
                  size={16}
                  className={isSaved ? 'text-danger' : ''}
                />
                {isSaved ? 'Saved' : 'Save'}
              </button>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <Icon name="whatsapp" size={16} /> WhatsApp
              </a>
              <button
                type="button"
                className="btn-brand"
                onClick={() => onBook({ ...destination, guests })}
              >
                Enquire Now <Icon name="arrow-right" size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
