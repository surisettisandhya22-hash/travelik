import React, { useEffect, useState } from 'react';
import { UPCOMING_TRIP, WHATSAPP_URL } from '../data/travelData';
import {
  formatLongDate,
  getBookingClosingMs,
  getBookingStatus,
  getCountdownParts
} from '../utils/tripStatus';
import { Icon } from './Icons';

export default function UpcomingTripsStrip({ trip = UPCOMING_TRIP }) {
  const startIso = trip.startDate || trip.targetIso;
  const tripName = trip.name || trip.title || 'Manali Trip';
  const destLabel = (trip.destination || 'Manali').split(',')[0].toUpperCase();
  const dateLabel = trip.departureDateLabel || formatLongDate(startIso);
  const bookingUrl = trip.whatsappUrl || WHATSAPP_URL;
  const closedText =
    trip.bookingsClosedMessage || 'Booking Closed — Bookings for this trip are now closed.';

  const [nowMs, setNowMs] = useState(() => Date.now());

  const closingMs = getBookingClosingMs(trip);
  const bookingStatus = getBookingStatus(trip, nowMs);
  const timeLeft = getCountdownParts(closingMs, nowMs);

  useEffect(() => {
    if (bookingStatus !== 'open' || timeLeft.totalMs <= 0) {
      return undefined;
    }
    const timer = setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => clearInterval(timer);
  }, [bookingStatus, timeLeft.totalMs, closingMs]);

  const pad = (n) => String(n).padStart(2, '0');
  const isOpen = bookingStatus === 'open' && timeLeft.totalMs > 0;

  const countdownUnits = [
    {
      key: 'days',
      value: pad(timeLeft.days),
      label: timeLeft.days === 1 ? 'Day' : 'Days'
    },
    {
      key: 'hours',
      value: pad(timeLeft.hours),
      label: 'Hrs'
    },
    {
      key: 'minutes',
      value: pad(timeLeft.minutes),
      label: 'Min'
    },
    {
      key: 'seconds',
      value: pad(timeLeft.seconds),
      label: 'Sec'
    }
  ];

  const badgeText = `${trip.badge || 'UPCOMING TRIP'} | ${destLabel}`;

  return (
    <section className="upcoming-banner-wrapper" aria-label="Upcoming Trips">
      <div className="upcoming-banner-glow upcoming-banner-glow-left" aria-hidden="true" />
      <div className="upcoming-banner-glow upcoming-banner-glow-right" aria-hidden="true" />
      <div className="upcoming-banner-grid-overlay" aria-hidden="true" />

      {/* Subtle Aviation Globe-Orbit & Flying Airplane Background Layer (behind text) */}
      <div className="upcoming-orbit-backdrop" aria-hidden="true">
        <div className="upcoming-orbit-stage">
          <svg
            className="upcoming-orbit-svg"
            viewBox="0 0 1440 160"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="orbitRingGrad" x1="0%" y1="50%" x2="100%" y2="50%">
                <stop offset="0%" stopColor="rgba(56, 189, 248, 0.04)" />
                <stop offset="28%" stopColor="rgba(56, 189, 248, 0.28)" />
                <stop offset="55%" stopColor="rgba(251, 146, 60, 0.34)" />
                <stop offset="80%" stopColor="rgba(56, 189, 248, 0.24)" />
                <stop offset="100%" stopColor="rgba(56, 189, 248, 0.04)" />
              </linearGradient>
              <linearGradient id="orbitTrailGrad" x1="0%" y1="50%" x2="100%" y2="50%">
                <stop offset="0%" stopColor="rgba(56, 189, 248, 0)" />
                <stop offset="45%" stopColor="rgba(56, 189, 248, 0.55)" />
                <stop offset="82%" stopColor="rgba(251, 146, 60, 0.85)" />
                <stop offset="100%" stopColor="rgba(253, 224, 71, 0.95)" />
              </linearGradient>
            </defs>

            <path
              d="M 120,148 Q 720,18 1340,144"
              fill="none"
              stroke="rgba(56, 189, 248, 0.14)"
              strokeWidth="1"
              strokeDasharray="4 8"
            />
            <path
              d="M -40,136 Q 720,-8 1480,132"
              fill="none"
              stroke="url(#orbitRingGrad)"
              strokeWidth="1.35"
            />
            <path
              className="upcoming-orbit-contrail"
              d="M -40,136 Q 720,-8 1480,132"
              pathLength="1000"
              fill="none"
              stroke="url(#orbitTrailGrad)"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>

          <div className="upcoming-orbit-plane-wrap">
            <span className="upcoming-orbit-plane-halo" />
            <svg viewBox="0 0 24 24" className="upcoming-orbit-plane-svg">
              <path
                d="M21 12L14 9.5L9 3.5H7.2L10.2 9.5L4.8 10.6L3 8.2H1.8L3 12L1.8 15.8H3L4.8 13.4L10.2 14.5L7.2 20.5H9L14 14.5L21 12Z"
                fill="currentColor"
              />
            </svg>
          </div>
        </div>
      </div>

      <div className="container-fluid px-3 px-md-4 px-xl-5 position-relative" style={{ zIndex: 2 }}>
        <div className="upcoming-banner-inner mx-auto">
          <div className="row g-3 g-lg-4 align-items-center justify-content-between">
            {/* Left Side: Static Details with Horizontal Marquee ONLY on Trip Name */}
            <div className="col-12 col-lg-4 text-center text-lg-start">
              <div className="mb-2 d-inline-flex flex-wrap align-items-center justify-content-center justify-content-lg-start gap-2">
                <span className="upcoming-banner-badge">
                  <Icon name="plane" size={12} /> {badgeText}
                </span>
                <span className="upcoming-banner-dest">SUVVIHAR GLOBAL TOURS</span>
              </div>

              <div className="upcoming-title-marquee mb-1">
                <div className="upcoming-title-marquee-track">
                  <h2 className="upcoming-banner-title upcoming-title-marquee-item m-0">
                    {tripName}
                  </h2>
                  <span
                    className="upcoming-banner-title upcoming-title-marquee-item"
                    aria-hidden="true"
                  >
                    {tripName}
                  </span>
                  <span
                    className="upcoming-banner-title upcoming-title-marquee-item"
                    aria-hidden="true"
                  >
                    {tripName}
                  </span>
                  <span
                    className="upcoming-banner-title upcoming-title-marquee-item"
                    aria-hidden="true"
                  >
                    {tripName}
                  </span>
                </div>
              </div>

              <div className="upcoming-banner-meta d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start gap-2">
                <span className="d-inline-flex align-items-center gap-1 text-white">
                  <Icon name="calendar" size={13} className="upcoming-meta-icon" />
                  <strong>{dateLabel}</strong>
                </span>
                <span className="upcoming-meta-dot" aria-hidden="true">|</span>
                <span className="upcoming-duration-text">{trip.duration}</span>
              </div>
            </div>

            {/* Center: Stationary Booking Closing Countdown or Booking Closed State */}
            <div className="col-12 col-lg-6 d-flex flex-column align-items-center">
              {isOpen ? (
                <>
                  <div className="upcoming-countdown-heading mb-2">BOOKING CLOSES IN</div>
                  <div
                    className="upcoming-countdown-row"
                    role="timer"
                    aria-live="off"
                    aria-label={`Booking closing countdown for ${tripName}`}
                  >
                    {countdownUnits.map((unit, idx) => (
                      <React.Fragment key={unit.key}>
                        <div className="upcoming-countdown-box">
                          <span className="upcoming-countdown-value">{unit.value}</span>
                          <span className="upcoming-countdown-label">{unit.label}</span>
                        </div>
                        {idx < countdownUnits.length - 1 && (
                          <span className="upcoming-countdown-colon" aria-hidden="true">
                            :
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </>
              ) : (
                <div className="upcoming-closed-box text-center" role="status">
                  <span className="upcoming-closed-badge mb-2">Booking Closed</span>
                  <div className="upcoming-closed-msg">{closedText}</div>
                </div>
              )}
            </div>

            {/* Right Side: Prominent Stationary Orange Book Now Button */}
            <div className="col-12 col-lg-2 text-center text-lg-end">
              {isOpen ? (
                <a
                  href={bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="upcoming-banner-book-btn"
                >
                  <Icon name="whatsapp" size={16} />
                  <span>Book Now</span>
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="upcoming-banner-book-btn is-disabled"
                >
                  <Icon name="whatsapp" size={16} />
                  <span>Book Now</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
