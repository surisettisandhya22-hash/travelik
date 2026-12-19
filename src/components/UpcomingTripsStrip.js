import React, { useEffect, useState } from 'react';
import { UPCOMING_TRIP } from '../data/travelData';
import { getBookingClosingMs, getCountdownParts } from '../utils/tripStatus';
import { Icon } from './Icons';

const APPROVED_DESTINATIONS = ['Bali', 'Dubai', 'Sri Lanka', 'Thailand', 'Vietnam', 'Nepal'];

export default function UpcomingTripsStrip({ trip = UPCOMING_TRIP }) {
  const safeTrip = trip || {};
  const rawDest = String(safeTrip.destination || '').trim();
  const isApproved = APPROVED_DESTINATIONS.some(
    (d) => d.toLowerCase() === rawDest.toLowerCase()
  );
  const destinationName = isApproved ? rawDest : 'THAILAND';
  const tagline = safeTrip.tagline || 'Your next journey starts with Suvihar Global Tours';
  const badgeLabel = safeTrip.badge || 'UPCOMING TRIP';
  const tripStartLabel = safeTrip.tripStartLabel || '';
  const marqueeItems =
    Array.isArray(safeTrip.marqueeDestinations) && safeTrip.marqueeDestinations.length > 0
      ? safeTrip.marqueeDestinations
      : [destinationName];

  const [nowMs, setNowMs] = useState(() => Date.now());

  const closingMs = getBookingClosingMs(safeTrip);
  const hasClosingDateInput = Boolean(
    safeTrip.bookingClosingDate ||
      safeTrip.bookingClosingIso ||
      safeTrip.bookingClosingDateTime
  );
  const hasConfirmedCountdown = Boolean(
    trip && hasClosingDateInput && Number.isFinite(closingMs)
  );
  const timeLeft = hasConfirmedCountdown
    ? getCountdownParts(closingMs, nowMs)
    : { totalMs: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };

  const isOpen = hasConfirmedCountdown && timeLeft.totalMs > 0;

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }
    const timer = setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => clearInterval(timer);
  }, [isOpen, closingMs]);

  if (!trip) return null;

  const pad = (n) => String(Math.max(0, n)).padStart(2, '0');
  const formatUnitValue = (unitKey) => {
    if (hasConfirmedCountdown) return pad(timeLeft[unitKey]);
    return '--';
  };

  const countdownUnits = [
    {
      key: 'days',
      value: formatUnitValue('days'),
      label: 'DAYS'
    },
    {
      key: 'hours',
      value: formatUnitValue('hours'),
      label: 'HOURS'
    },
    {
      key: 'minutes',
      value: formatUnitValue('minutes'),
      label: 'MINUTES'
    },
    {
      key: 'seconds',
      value: formatUnitValue('seconds'),
      label: 'SECONDS'
    }
  ];

  const headingLabel = hasConfirmedCountdown
    ? isOpen
      ? 'BOOKING CLOSES IN'
      : 'BOOKING CLOSED'
    : 'CLOSING DATE TO BE ANNOUNCED';

  return (
    <section className="upcoming-banner-wrapper" aria-label="Upcoming Trips">
      <div className="upcoming-banner-glow upcoming-banner-glow-left" aria-hidden="true" />
      <div className="upcoming-banner-glow upcoming-banner-glow-right" aria-hidden="true" />
      <div className="upcoming-banner-grid-overlay" aria-hidden="true" />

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
            {/* LEFT SIDE — UPCOMING DESTINATION */}
            <div className="col-12 col-lg-5 text-center text-lg-start">
              <div className="mb-2 d-inline-flex flex-wrap align-items-center justify-content-center justify-content-lg-start gap-2">
                <span className="upcoming-banner-badge">
                  <Icon name="plane" size={12} /> {badgeLabel}
                </span>
                {tripStartLabel && (
                  <span className="upcoming-banner-dest d-inline-flex align-items-center gap-1">
                    <Icon name="calendar" size={12} /> {tripStartLabel}
                  </span>
                )}
              </div>

              <div className="upcoming-title-marquee mb-1">
                <div className="upcoming-title-marquee-track">
                  <h2 className="upcoming-banner-title upcoming-title-marquee-group m-0">
                    {marqueeItems.map((item) => (
                      <span key={item} className="upcoming-title-marquee-item">
                        {item}
                      </span>
                    ))}
                  </h2>
                  <span
                    className="upcoming-banner-title upcoming-title-marquee-group upcoming-title-marquee-clone"
                    aria-hidden="true"
                  >
                    {marqueeItems.map((item) => (
                      <span key={`clone-${item}`} className="upcoming-title-marquee-item">
                        {item}
                      </span>
                    ))}
                  </span>
                </div>
              </div>

              <p className="upcoming-tagline mb-0">{tagline}</p>
            </div>

            {/* RIGHT SIDE — LIVE COUNTDOWN */}
            <div className="col-12 col-lg-7 d-flex flex-column align-items-center align-items-lg-end">
              {hasConfirmedCountdown && !isOpen ? (
                <div className="upcoming-closed-badge mb-2" role="status">
                  BOOKING CLOSED
                </div>
              ) : (
                <div className="upcoming-countdown-heading mb-2">{headingLabel}</div>
              )}

              <div
                className="upcoming-countdown-row"
                role={isOpen ? 'timer' : undefined}
                aria-live="off"
                aria-label={
                  isOpen
                    ? `Booking closing countdown for ${destinationName}`
                    : `Upcoming trip countdown for ${destinationName}`
                }
              >
                {countdownUnits.map((unit, idx) => (
                  <React.Fragment key={unit.key}>
                    <div className="upcoming-countdown-box">
                      <span className="upcoming-countdown-value">{unit.value}</span>
                      <span className="upcoming-countdown-label">{unit.label}</span>
                    </div>
                    {idx < countdownUnits.length - 1 && (
                      <span className="upcoming-countdown-divider" aria-hidden="true">
                        |
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
