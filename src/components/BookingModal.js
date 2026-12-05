import React, { useEffect, useRef, useState } from 'react';
import { DESTINATIONS, WHATSAPP_URL } from '../data/travelData';
import { formatPrice } from '../utils/currency';
import SmartImage from './SmartImage';
import { Icon } from './Icons';

export default function BookingModal({
  currency = 'USD',
  isOpen,
  mode,
  initialSelection,
  savedIds,
  onToggleSave,
  onOpenDestination,
  onClose
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [destinationName, setDestinationName] = useState('Manali Himalayan Retreat');
  const [departureDate, setDepartureDate] = useState('2026-12-20');
  const [travelers, setTravelers] = useState(2);
  const [cabinClass, setCabinClass] = useState('Business / Panoramic First');
  const [notes, setNotes] = useState('');
  const [submittedRef, setSubmittedRef] = useState(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (initialSelection) {
      setDestinationName(
        initialSelection.name || initialSelection.title || 'Manali Himalayan Retreat'
      );
      if (initialSelection.guests) setTravelers(initialSelection.guests);
    }
    setSubmittedRef(null);
  }, [initialSelection, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const savedDestinations = DESTINATIONS.filter((d) => savedIds.includes(d.id));

  const handleSubmit = (e) => {
    e.preventDefault();
    const code = `TRV-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(code);
  };

  return (
    <div
      className="travelik-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={mode === 'saved' ? 'Saved horizons' : 'Concierge booking planner'}
    >
      <div
        className="travelik-modal-panel p-4 p-md-5"
        style={{ maxWidth: '720px' }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeBtnRef}
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close modal"
        >
          <Icon name="close" size={18} />
        </button>

        {mode === 'saved' ? (
          <div>
            <span className="eyebrow-pill mb-2">
              <Icon name="heart-filled" size={13} className="text-danger" /> Saved Horizons (
              {savedDestinations.length})
            </span>
            <h2 className="font-display h2 fw-bold text-ink mb-2">Your Curated Travel Wishlist</h2>
            <p className="text-body-muted small mb-4">
              Compare your saved windows or send them straight to a TRAVELIK trip architect.
            </p>

            {savedDestinations.length === 0 ? (
              <div className="p-4 rounded-3 bg-light border text-center">
                <p className="text-body-muted mb-3">
                  You haven’t saved any destinations yet. Tap the heart icon on any card to build
                  your dream route.
                </p>
                <button type="button" className="btn-brand" onClick={onClose}>
                  Explore Destinations
                </button>
              </div>
            ) : (
              <div className="d-flex flex-column gap-3">
                {savedDestinations.map((dest) => (
                  <div
                    key={dest.id}
                    className="p-3 rounded-3 bg-light border d-flex flex-wrap align-items-center justify-content-between gap-3"
                  >
                    <div className="d-flex align-items-center gap-3">
                      <SmartImage
                        src={dest.image}
                        alt={dest.name}
                        width="72"
                        height="56"
                        className="rounded-2 object-fit-cover"
                      />
                      <div>
                        <div className="fw-bold text-ink">{dest.name}</div>
                        <div className="small text-body-muted">
                          {dest.country} • From{' '}
                          <span className="text-coral-accent fw-bold">
                            {formatPrice(dest.startingPrice, currency)}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="d-flex gap-2">
                      <button
                        type="button"
                        className="btn-outline-navy py-1 px-3 small"
                        onClick={() => onOpenDestination(dest)}
                      >
                        Inspect
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger rounded-pill px-3"
                        onClick={() => onToggleSave(dest.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : submittedRef ? (
          <div className="text-center py-4">
            <div className="brand-mark mx-auto mb-3" style={{ width: 56, height: 56 }}>
              <Icon name="check" size={26} />
            </div>
            <span className="eyebrow-pill mb-2">Boarding Pass Requested</span>
            <h2 className="font-display h2 fw-bold text-ink mb-2">
              Your Itinerary Blueprint Is Ready
            </h2>
            <p className="text-body-muted mb-4 mx-auto" style={{ maxWidth: '490px' }}>
              Thank you, <strong className="text-ink">{name || 'Traveler'}</strong>. Reference{' '}
              <strong className="text-coral-accent">{submittedRef}</strong> has been assigned for{' '}
              <strong className="text-ink">{destinationName}</strong> ({travelers} guests,{' '}
              {cabinClass}). A TRAVELIK specialist will reach out to{' '}
              <span className="text-teal-accent fw-semibold">{email}</span> within 2 hours.
            </p>
            <div className="d-flex flex-wrap justify-content-center gap-2">
              <a
                href={`${WHATSAPP_URL}?text=${encodeURIComponent(
                  `Hi TRAVELIK, my booking reference is ${submittedRef} for ${destinationName} (${travelers} guests, ${departureDate}, ${cabinClass}).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp py-2 px-4"
              >
                <Icon name="whatsapp" size={16} /> Send Summary on WhatsApp
              </a>
              <button type="button" className="btn-brand" onClick={onClose}>
                Return to TRAVELIK
              </button>
            </div>
          </div>
        ) : (
          <div>
            <span className="eyebrow-pill mb-2">
              <Icon name="plane" size={13} /> Private Trip Concierge
            </span>
            <h2 className="font-display h2 fw-bold text-ink mb-2">Craft Your Custom Window</h2>
            <p className="text-body-muted small mb-4">
              Tell us where you wish to look out next. Every request receives a custom flight, rail,
              and boutique accommodation proposal.
            </p>

            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label small text-body-muted fw-semibold">Full Name</label>
                  <input
                    type="text"
                    required
                    className="form-control"
                    placeholder="Alex Mercer"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label small text-body-muted fw-semibold">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    className="form-control"
                    placeholder="alex@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label small text-body-muted fw-semibold">
                    Destination or Package
                  </label>
                  <input
                    type="text"
                    required
                    className="form-control"
                    value={destinationName}
                    onChange={(e) => setDestinationName(e.target.value)}
                  />
                </div>
                <div className="col-md-3">
                  <label className="form-label small text-body-muted fw-semibold">Target Date</label>
                  <input
                    type="date"
                    className="form-control"
                    value={departureDate}
                    onChange={(e) => setDepartureDate(e.target.value)}
                  />
                </div>
                <div className="col-md-3">
                  <label className="form-label small text-body-muted fw-semibold">Travelers</label>
                  <input
                    type="number"
                    min="1"
                    max="16"
                    className="form-control"
                    value={travelers}
                    onChange={(e) => setTravelers(Number(e.target.value))}
                  />
                </div>
                <div className="col-12">
                  <label className="form-label small text-body-muted fw-semibold">
                    Preferred Cabin & Transit
                  </label>
                  <select
                    className="form-select"
                    value={cabinClass}
                    onChange={(e) => setCabinClass(e.target.value)}
                  >
                    <option>Business / Panoramic First</option>
                    <option>First Class Suite + Private Transfers</option>
                    <option>Private Charter Aviation</option>
                    <option>Luxury Scenic Rail Focus</option>
                  </select>
                </div>
                <div className="col-12">
                  <label className="form-label small text-body-muted fw-semibold">
                    Special Requests
                  </label>
                  <textarea
                    rows="2"
                    className="form-control"
                    placeholder="Window seat preference, anniversary celebration, alpine rail upgrades..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>
              </div>

              <div className="mt-4 d-flex justify-content-end gap-2">
                <button type="button" className="btn-outline-navy" onClick={onClose}>
                  Cancel
                </button>
                <button type="submit" className="btn-brand">
                  Request Custom Proposal <Icon name="arrow-right" size={16} />
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
