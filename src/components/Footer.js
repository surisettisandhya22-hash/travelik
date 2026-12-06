import React, { useEffect, useState } from 'react';
import { WHATSAPP_URL } from '../data/travelData';
import { Icon } from './Icons';

const HUB_CLOCKS = [
  { city: 'New Delhi', tz: 'Asia/Kolkata' },
  { city: 'London', tz: 'Europe/London' },
  { city: 'Dubai', tz: 'Asia/Dubai' },
  { city: 'Tokyo', tz: 'Asia/Tokyo' }
];

export default function Footer({ onNavigate, onOpenBooking }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [times, setTimes] = useState({});

  useEffect(() => {
    const update = () => {
      const next = {};
      HUB_CLOCKS.forEach((h) => {
        try {
          next[h.city] = new Intl.DateTimeFormat('en-US', {
            timeZone: h.tz,
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
          }).format(new Date());
        } catch {
          next[h.city] = '--:--';
        }
      });
      setTimes(next);
    };
    update();
    const timer = setInterval(update, 30000);
    return () => clearInterval(timer);
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const goPage = (e, page) => {
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <footer className="travelik-footer pt-5 pb-4">
      <div className="container">
        {/* Newsletter / CTA Banner */}
        <div className="p-4 p-md-5 rounded-4 border bg-white shadow-sm mb-5">
          <div className="row align-items-center g-4">
            <div className="col-lg-7">
              <span className="eyebrow-pill mb-2">Ready For Departure</span>
              <h2 className="font-display h1 fw-bold text-ink mb-2">
                Which Window Will You Open <em>Next?</em>
              </h2>
              <p className="text-body-muted mb-0">
                Receive bespoke route blueprints, Himalayan winter departures, and seasonal flight
                openings directly from our travel curators.
              </p>
            </div>
            <div className="col-lg-5">
              {subscribed ? (
                <div className="p-3 rounded-3 border border-success bg-success bg-opacity-10 text-ink d-flex align-items-center gap-2">
                  <Icon name="check" size={18} className="text-success" />
                  <span className="small fw-medium">
                    Welcome aboard TRAVELIK Dispatch. Your first horizon briefing is on the way.
                  </span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="d-flex flex-column flex-sm-row gap-2">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email for route dispatches"
                    className="form-control rounded-pill px-3"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <button type="submit" className="btn-brand flex-shrink-0">
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Footer Columns */}
        <div className="row g-4 pb-4 border-bottom">
          <div className="col-lg-4">
            <div className="d-flex align-items-center gap-3 mb-3">
              <div className="brand-mark">
                <Icon name="compass" size={20} />
              </div>
              <div>
                <div className="brand-wordmark">TRAVELIK</div>
                <div className="brand-sub">Every Window Opens a New Adventure</div>
              </div>
            </div>
            <p className="small text-body-muted mb-3" style={{ maxWidth: '340px' }}>
              A modern international travel agency crafting Himalayan escapes, scenic alpine rail
              passages, and curated luxury journeys.
            </p>
            <div className="d-flex flex-wrap gap-2">
              <button
                type="button"
                className="btn-outline-navy py-2 px-3 small"
                onClick={() => onOpenBooking(null)}
              >
                Plan a Custom Trip
              </button>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp py-2 px-3 small"
              >
                <Icon name="whatsapp" size={15} /> WhatsApp Us
              </a>
            </div>
          </div>

          <div className="col-6 col-md-3 col-lg-2">
            <h4 className="h6 text-teal-accent fw-bold text-uppercase mb-3">Pages</h4>
            <ul className="list-unstyled d-flex flex-column gap-2">
              <li><a href="#home" onClick={(e) => goPage(e, 'home')} className="footer-link">Home</a></li>
              <li><a href="#trips" onClick={(e) => goPage(e, 'trips')} className="footer-link">Trips</a></li>
              <li><a href="#gallery" onClick={(e) => goPage(e, 'gallery')} className="footer-link">Gallery</a></li>
              <li><a href="#about" onClick={(e) => goPage(e, 'about')} className="footer-link">About</a></li>
              <li><a href="#contact" onClick={(e) => goPage(e, 'contact')} className="footer-link">Contact</a></li>
            </ul>
          </div>

          <div className="col-6 col-md-3 col-lg-2">
            <h4 className="h6 text-teal-accent fw-bold text-uppercase mb-3">Featured Trips</h4>
            <ul className="list-unstyled d-flex flex-column gap-2">
              <li><a href="#trips" onClick={(e) => goPage(e, 'trips')} className="footer-link">Manali Trip</a></li>
              <li><a href="#trips" onClick={(e) => goPage(e, 'trips')} className="footer-link">Swiss Alps Rail</a></li>
              <li><a href="#trips" onClick={(e) => goPage(e, 'trips')} className="footer-link">Santorini Caldera</a></li>
              <li><a href="#trips" onClick={(e) => goPage(e, 'trips')} className="footer-link">Kyoto Horizons</a></li>
            </ul>
          </div>

          <div className="col-md-6 col-lg-4">
            <h4 className="h6 text-teal-accent fw-bold text-uppercase mb-3">
              24/7 Global Concierge Hubs
            </h4>
            <div className="row g-2">
              {HUB_CLOCKS.map((hub) => (
                <div key={hub.city} className="col-6">
                  <div className="p-2 px-3 rounded-3 bg-white border d-flex justify-content-between align-items-center">
                    <span className="small fw-medium text-ink">{hub.city}</span>
                    <span className="small text-teal-accent fw-bold">
                      {times[hub.city] || '12:00'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-4 d-flex flex-wrap justify-content-between align-items-center gap-2 small text-body-muted">
          <span>© {new Date().getFullYear()} TRAVELIK Travel Agency. All rights reserved.</span>
          <span className="text-teal-accent fst-italic font-display fs-6 fw-semibold">
            Every Window Opens a New Adventure.
          </span>
        </div>
      </div>
    </footer>
  );
}
