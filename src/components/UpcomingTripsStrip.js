import React, { useEffect, useState } from 'react';
import { UPCOMING_TRIP, WHATSAPP_URL } from '../data/travelData';
import { Icon } from './Icons';

function getRemainingTime(targetIso) {
  const targetMs = new Date(targetIso).getTime();
  const nowMs = Date.now();
  const diff = targetMs - nowMs;

  if (diff <= 0) {
    return { expired: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { expired: false, days, hours, minutes, seconds };
}

export default function UpcomingTripsStrip() {
  const [timeLeft, setTimeLeft] = useState(() =>
    getRemainingTime(UPCOMING_TRIP.targetIso)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getRemainingTime(UPCOMING_TRIP.targetIso));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const pad = (n) => String(n).padStart(2, '0');

  return (
    <section className="upcoming-strip-wrapper" aria-label="Upcoming Trips">
      <div className="container">
        <div className="upcoming-strip-card">
          <div className="row g-2 g-md-3 align-items-center justify-content-between">
            {/* Heading & Featured Trip */}
            <div className="col-12 col-lg-5 d-flex flex-wrap align-items-center gap-2 gap-md-3">
              <span className="upcoming-tag">
                <Icon name="sparkles" size={12} /> Upcoming Trips
              </span>
              <div className="d-flex align-items-center gap-2 flex-wrap">
                <strong className="upcoming-trip-name">{UPCOMING_TRIP.title}</strong>
                <span className="upcoming-trip-meta">
                  • {UPCOMING_TRIP.departureDateLabel} ({UPCOMING_TRIP.duration})
                </span>
              </div>
            </div>

            {/* Live Countdown */}
            <div className="col-12 col-md-8 col-lg-5 d-flex align-items-center justify-content-lg-center">
              {timeLeft.expired ? (
                <div className="upcoming-expired-msg">
                  Departing Now — Manali Winter Trip Departure Is Live!
                </div>
              ) : (
                <div className="d-flex align-items-center flex-wrap gap-2">
                  <span className="upcoming-countdown-summary">
                    {timeLeft.days} {timeLeft.days === 1 ? 'Day' : 'Days'}, {pad(timeLeft.hours)} Hrs,{' '}
                    {pad(timeLeft.minutes)} Min, {pad(timeLeft.seconds)} Sec Left
                  </span>
                </div>
              )}
            </div>

            {/* Small Book Now WhatsApp Button */}
            <div className="col-12 col-md-4 col-lg-2 text-md-end">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="upcoming-book-btn"
              >
                <Icon name="whatsapp" size={14} /> Book Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
