import React from 'react';
import { WHATSAPP_URL } from '../data/travelData';
import { formatPrice } from '../utils/currency';
import { formatShortDate, getCountdownParts } from '../utils/tripStatus';
import SmartImage from './SmartImage';
import { Icon } from './Icons';

export default function TripStatusCard({
  trip,
  status,
  nowMs,
  currency = 'USD',
  onBookTrip
}) {
  const pad = (n) => String(n).padStart(2, '0');
  const countdown = status === 'upcoming' ? getCountdownParts(trip.startDate, nowMs) : null;

  const startLabel = formatShortDate(trip.startDate);
  const endLabel = formatShortDate(trip.endDate);

  return (
    <article className={`editorial-card trip-status-card status-${status}`}>
      <div className="editorial-card-media">
        <SmartImage
          src={trip.image}
          alt={`${trip.name} — ${trip.destination}`}
          className={`img-shimmer ${status === 'completed' ? 'is-completed-photo' : ''}`}
        />
        <div className="card-media-top-overlay">
          {status === 'upcoming' && (
            <span className="status-pill status-pill-upcoming">
              <Icon name="clock" size={12} /> Upcoming
            </span>
          )}
          {status === 'ongoing' && (
            <span className="status-pill status-pill-ongoing">
              <span className="status-live-dot" aria-hidden="true" /> Ongoing
            </span>
          )}
          {status === 'completed' && (
            <span className="status-pill status-pill-completed">
              <Icon name="check" size={12} /> Completed
            </span>
          )}
          <span className="badge-light-pill">{trip.duration}</span>
        </div>
      </div>

      <div className="p-4 d-flex flex-column flex-grow-1 justify-content-between">
        <div>
          <div className="small text-teal-accent fw-bold d-flex align-items-center gap-1 mb-1">
            <Icon name="map-pin" size={12} />
            <span>{trip.destination}</span>
          </div>

          <h3 className="h4 font-display fw-bold text-ink mb-2">{trip.name}</h3>

          {status === 'upcoming' && (
            <div className="small text-body-muted mb-3">
              <strong>Departure:</strong> {startLabel}
            </div>
          )}

          {status === 'ongoing' && (
            <div className="small text-body-muted mb-3">
              <strong>Trip Window:</strong> {startLabel} – {endLabel}
            </div>
          )}

          {status === 'completed' && (
            <div className="small text-body-muted mb-3">
              <strong>Completed:</strong> {startLabel} – {endLabel} • {trip.duration}
            </div>
          )}

          <p className="small text-body-muted mb-3">{trip.summary}</p>

          {/* Compact Live Countdown ONLY for Upcoming Trips */}
          {status === 'upcoming' && countdown && (
            <div className="trip-countdown-box mb-3" aria-label={`Countdown for ${trip.name}`}>
              <div className="trip-countdown-cell">
                <span className="trip-countdown-num">{countdown.days}</span>
                <span className="trip-countdown-unit">Days</span>
              </div>
              <div className="trip-countdown-cell">
                <span className="trip-countdown-num">{pad(countdown.hours)}</span>
                <span className="trip-countdown-unit">Hrs</span>
              </div>
              <div className="trip-countdown-cell">
                <span className="trip-countdown-num">{pad(countdown.minutes)}</span>
                <span className="trip-countdown-unit">Min</span>
              </div>
              <div className="trip-countdown-cell">
                <span className="trip-countdown-num">{pad(countdown.seconds)}</span>
                <span className="trip-countdown-unit">Sec</span>
              </div>
            </div>
          )}
        </div>

        <div className="pt-3 border-top d-flex align-items-center justify-content-between gap-2">
          <div>
            <span className="small text-body-muted d-block">
              {status === 'completed' ? 'Archive Rate' : 'From'}
            </span>
            <span className="h5 font-display fw-bold text-coral-accent mb-0">
              {formatPrice(trip.price, currency)}
            </span>
          </div>

          {status === 'upcoming' && (
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp py-2 px-3 small"
            >
              <Icon name="whatsapp" size={14} /> Book Now
            </a>
          )}

          {status === 'ongoing' && (
            <span className="small fw-bold text-success d-inline-flex align-items-center gap-1">
              <span className="status-live-dot" aria-hidden="true" /> Currently Active
            </span>
          )}

          {status === 'completed' && (
            <button
              type="button"
              className="btn-outline-navy py-1 px-3 small"
              onClick={() =>
                onBookTrip({
                  name: trip.name,
                  title: trip.name
                })
              }
            >
              Request Repeat
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
