import React, { useEffect, useState } from 'react';
import { CONTACT_INFO, WHATSAPP_URL } from '../data/travelData';
import { Icon } from './Icons';

const HUB_CLOCKS = [
  { destination: 'Dubai', city: 'Dubai', tz: 'Asia/Dubai' },
  { destination: 'Bali', city: 'Bali', tz: 'Asia/Makassar' },
  { destination: 'Sri Lanka', city: 'Colombo', tz: 'Asia/Colombo' },
  { destination: 'Thailand', city: 'Bangkok', tz: 'Asia/Bangkok' },
  { destination: 'Vietnam', city: 'Hanoi', tz: 'Asia/Ho_Chi_Minh' },
  { destination: 'Nepal', city: 'Kathmandu', tz: 'Asia/Kathmandu' }
];

const FOOTER_DESTINATIONS = ['Bali', 'Dubai', 'Sri Lanka', 'Thailand', 'Vietnam', 'Nepal'];

function formatLocalTimeHHMM(timeZone, now = new Date()) {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23'
  });
  const parts = formatter.formatToParts(now);
  const hourPart = parts.find((p) => p.type === 'hour')?.value;
  const minutePart = parts.find((p) => p.type === 'minute')?.value;
  if (hourPart && minutePart) {
    return `${hourPart.padStart(2, '0')}:${minutePart.padStart(2, '0')}`;
  }
  return formatter.format(now);
}

function getAllHubTimes(now = new Date()) {
  const next = {};
  HUB_CLOCKS.forEach((h) => {
    try {
      next[h.city] = formatLocalTimeHHMM(h.tz, now);
    } catch {
      next[h.city] = '--:--';
    }
  });
  return next;
}

export default function Footer({ onNavigate, onSelectGalleryDestination, onOpenBooking }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [times, setTimes] = useState(() => getAllHubTimes());

  useEffect(() => {
    const update = () => {
      setTimes(getAllHubTimes());
    };
    update();
    const timer = setInterval(update, 1000);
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
                Get updates about travel plans for Bali, Dubai, Sri Lanka, Thailand, Vietnam, and
                Nepal directly from Suvihar Global Tours.
              </p>
            </div>
            <div className="col-lg-5">
              {subscribed ? (
                <div className="p-3 rounded-3 border border-success bg-success bg-opacity-10 text-ink d-flex align-items-center gap-2">
                  <Icon name="check" size={18} className="text-success" />
                  <span className="small fw-medium">
                    Welcome aboard Suvihar Global Tours Dispatch. Your first horizon briefing is on
                  the way.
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
              <span className="brand-logo-wrap">
                <img
                  src={`${process.env.PUBLIC_URL}/images/logo/logo.jpeg`}
                  alt="Suvihar Global Tours logo"
                  className="brand-logo-footer"
                />
              </span>
              <div>
                <div className="brand-wordmark">Suvihar</div>
                <div className="brand-sub">Global Tours</div>
              </div>
            </div>
            <p className="small text-body-muted mb-3" style={{ maxWidth: '340px' }}>
              An international travel company crafting bespoke global holidays, cultural
              exploration, scenic alpine rail passages, and seamless worldwide experiences.
            </p>
            <div className="d-flex flex-column gap-1 small text-body-muted mb-3">
              <div>
                <Icon name="phone" size={13} className="text-teal-accent me-1" />
                <a href={CONTACT_INFO.phoneHref} className="footer-link fw-semibold">
                  {CONTACT_INFO.phone}
                </a>
              </div>
              <div>
                <Icon name="mail" size={13} className="text-teal-accent me-1" />
                <a href={CONTACT_INFO.emailHref} className="footer-link fw-semibold text-break">
                  {CONTACT_INFO.email}
                </a>
              </div>
              <div>
                <div className="d-flex align-items-start gap-1">
                  <Icon name="map-pin" size={13} className="text-teal-accent mt-1 flex-shrink-0" />
                  <span>{CONTACT_INFO.studioAddress}</span>
                </div>
                <div className="mt-1">
                  <a
                    href={CONTACT_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link fw-semibold text-teal-accent d-inline-flex align-items-center gap-1"
                  >
                    <span aria-hidden="true">📍</span> View on Google Maps
                  </a>
                </div>
              </div>
            </div>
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
              <li><a href="#trips" onClick={(e) => goPage(e, 'trips')} className="footer-link">Trips &amp; Packages</a></li>
              <li><a href="#gallery" onClick={(e) => goPage(e, 'gallery')} className="footer-link">Gallery</a></li>
              <li><a href="#about" onClick={(e) => goPage(e, 'about')} className="footer-link">About</a></li>
              <li><a href="#contact" onClick={(e) => goPage(e, 'contact')} className="footer-link">Contact</a></li>
            </ul>
          </div>

          <div className="col-6 col-md-3 col-lg-2">
            <h4 className="h6 text-teal-accent fw-bold text-uppercase mb-3">Destinations</h4>
            <ul className="list-unstyled d-flex flex-column gap-2">
              {FOOTER_DESTINATIONS.map((dest) => {
                const slug = dest.toLowerCase().replace(/\s+/g, '');
                return (
                  <li key={dest}>
                    <a
                      href={`#gallery/${slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        if (onSelectGalleryDestination) {
                          onSelectGalleryDestination(dest);
                        } else {
                          onNavigate('gallery');
                        }
                      }}
                      className="footer-link"
                    >
                      {dest}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="col-md-6 col-lg-4">
            <h4 className="h6 text-teal-accent fw-bold text-uppercase mb-3">
              Destination Local Times
            </h4>
            <div className="row g-2">
              {HUB_CLOCKS.map((hub) => (
                <div key={hub.city} className="col-6">
                  <div
                    className="p-2 px-2 px-sm-3 rounded-3 bg-white border d-flex justify-content-between align-items-center gap-1"
                    title={`${hub.destination} – ${hub.city}`}
                    aria-label={`${hub.destination} (${hub.city}) local time`}
                  >
                    <span className="small fw-medium text-ink text-truncate">{hub.city}</span>
                    <span className="small text-teal-accent fw-bold flex-shrink-0">
                      {times[hub.city] || formatLocalTimeHHMM(hub.tz)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-4 d-flex flex-wrap justify-content-between align-items-center gap-2 small text-body-muted">
          <span>© {new Date().getFullYear()} Suvihar Global Tours. All rights reserved.</span>
          <span className="text-teal-accent fst-italic font-display fs-6 fw-semibold">
            Your Journey, Our Expertise.
          </span>
        </div>
      </div>
    </footer>
  );
}
