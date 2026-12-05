import React, { useEffect, useState } from 'react';
import { Icon } from './Icons';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'trips', label: 'Trips' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' }
];

export default function Navbar({
  currentPage,
  onNavigate,
  currency,
  onChangeCurrency,
  savedCount,
  onOpenSaved,
  onOpenBooking
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e, pageId) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(pageId);
  };

  return (
    <nav
      className={`navbar navbar-expand-lg fixed-top travelik-navbar ${
        scrolled || menuOpen ? 'is-scrolled' : ''
      }`}
    >
      <div className="container">
        <a
          className="navbar-brand d-flex align-items-center gap-2 gap-sm-3 text-decoration-none"
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
        >
          <div className="brand-mark">
            <Icon name="compass" size={20} />
          </div>
          <div>
            <div className="brand-wordmark">TRAVELIK</div>
            <div className="brand-sub">Global Expeditions</div>
          </div>
        </a>

        <button
          className="navbar-toggler border border-secondary border-opacity-25 text-ink"
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-controls="travelikNav"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <Icon name="close" size={22} /> : <span className="navbar-toggler-icon" />}
        </button>

        <div
          className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}
          id="travelikNav"
        >
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.id} className="nav-item">
                <a
                  className={`nav-link travelik-nav-link ${
                    currentPage === item.id ? 'active' : ''
                  }`}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="d-flex flex-wrap align-items-center gap-2 mt-3 mt-lg-0">
            <select
              aria-label="Select currency"
              className="form-select form-select-sm currency-pill-select"
              value={currency}
              onChange={(e) => onChangeCurrency(e.target.value)}
            >
              <option value="USD">USD $</option>
              <option value="INR">INR ₹</option>
              <option value="EUR">EUR €</option>
            </select>
            <button
              type="button"
              className="btn-outline-navy py-2 px-3"
              onClick={() => {
                setMenuOpen(false);
                onOpenSaved();
              }}
              title="Saved Destinations"
            >
              <Icon
                name={savedCount > 0 ? 'heart-filled' : 'heart'}
                size={15}
                className={savedCount > 0 ? 'text-danger' : ''}
              />
              <span className="small">Saved ({savedCount})</span>
            </button>
            <button
              type="button"
              className="btn-brand py-2 px-4"
              onClick={() => {
                setMenuOpen(false);
                onOpenBooking(null);
              }}
            >
              Plan Journey
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
