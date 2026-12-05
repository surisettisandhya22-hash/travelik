import React, { useEffect, useRef, useState } from 'react';
import { WHATSAPP_URL } from '../data/travelData';
import { formatPrice } from '../utils/currency';
import SmartImage from './SmartImage';
import { Icon } from './Icons';

export default function DestinationModal({
  currency = 'USD',
  destination,
  onClose,
  onBook,
  isSaved,
  onToggleSave
}) {
  const [activeTab, setActiveTab] = useState('overview');
  const [guests, setGuests] = useState(2);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    setActiveTab('overview');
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

  const estimatedTotal = destination.startingPrice * guests;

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
        <div className="position-relative" style={{ height: '250px' }}>
          <SmartImage
            src={destination.image}
            alt={destination.name}
            priority
            className="w-100 h-100 object-fit-cover"
          />
          <div
            className="position-absolute inset-0 d-flex flex-column justify-content-end p-4"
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
              <span className="badge-light-pill d-inline-flex align-items-center gap-1">
                <Icon name="star" size={11} className="text-warning" /> {destination.rating} (
                {destination.reviews})
              </span>
            </div>
            <h2 className="font-display display-6 fw-bold text-white mb-0">
              {destination.name}
            </h2>
          </div>
        </div>

        {/* Body */}
        <div className="p-4 p-md-5">
          <div className="row g-2 mb-4">
            <div className="col-6 col-md-3">
              <div className="p-3 rounded-3 bg-light border">
                <div className="small text-body-muted">Flight Access</div>
                <div className="fw-bold small text-ink">{destination.flightTime}</div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="p-3 rounded-3 bg-light border">
                <div className="small text-body-muted">Best Season</div>
                <div className="fw-bold small text-ink">{destination.bestSeason}</div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="p-3 rounded-3 bg-light border">
                <div className="small text-body-muted">Climate Avg</div>
                <div className="fw-bold small text-ink">{destination.temperature}</div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="p-3 rounded-3 bg-light border">
                <div className="small text-body-muted">Travel Style</div>
                <div className="fw-bold small text-teal-accent">{destination.style}</div>
              </div>
            </div>
          </div>

          {/* Interactive Tabs */}
          <div className="d-flex flex-nowrap overflow-auto gap-2 mb-4 pb-1 modal-tabs-scroll">
            {[
              { id: 'overview', label: 'Overview & Highlights' },
              { id: 'itinerary', label: `${destination.days || 4}-Day Itinerary` },
              { id: 'perks', label: 'Included Luxury Perks' }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`modal-tab-btn flex-shrink-0 ${activeTab === tab.id ? 'is-active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'overview' && (
            <div>
              <p className="text-body-muted mb-4">{destination.description}</p>
              <h4 className="h6 text-teal-accent text-uppercase fw-bold mb-3">
                Signature Moments
              </h4>
              <div className="row g-3">
                {destination.highlights.map((item, idx) => (
                  <div key={idx} className="col-md-6">
                    <div className="d-flex gap-2 align-items-start p-3 rounded-3 bg-light border h-100">
                      <span className="text-teal-accent mt-1">
                        <Icon name="check" size={16} />
                      </span>
                      <span className="small text-ink">{item}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'itinerary' && (
            <div className="d-flex flex-column gap-3">
              {destination.itinerary.map((step) => (
                <div
                  key={step.day}
                  className="p-3 rounded-3 bg-light border d-flex gap-3 align-items-start"
                >
                  <span className="badge-coral-pill flex-shrink-0">{step.day}</span>
                  <div>
                    <div className="fw-bold text-ink">{step.title}</div>
                    <div className="small text-body-muted mt-1">{step.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'perks' && (
            <div className="row g-3">
              {destination.perks.map((perk) => (
                <div key={perk} className="col-sm-6">
                  <div className="p-3 rounded-3 bg-light border d-flex align-items-center gap-3">
                    <div className="brand-mark flex-shrink-0" style={{ width: 34, height: 34 }}>
                      <Icon name="shield" size={16} />
                    </div>
                    <div className="fw-semibold text-ink">{perk}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Footer Action & Dynamic Estimator */}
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
                <div className="small text-body-muted">Estimated Package</div>
                <div className="h4 font-display fw-bold text-coral-accent mb-0">
                  {formatPrice(estimatedTotal, currency)}
                </div>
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
                href={`${WHATSAPP_URL}?text=${encodeURIComponent(
                  `Hi TRAVELIK, I am interested in ${destination.name} for ${guests} travelers.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <Icon name="whatsapp" size={16} /> WhatsApp
              </a>
              <button
                type="button"
                className="btn-brand"
                onClick={() => onBook({ ...destination, guests, estimatedTotal })}
              >
                Reserve This Journey <Icon name="arrow-right" size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
