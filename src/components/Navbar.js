import React, { useEffect, useRef, useState } from 'react';
import { Icon } from './Icons';

const GALLERY_DROPDOWN_ITEMS = ['Bali', 'Dubai', 'Sri Lanka', 'Thailand', 'Vietnam', 'Nepal'];

export default function Navbar({
  activeNav,
  onNavigate,
  onSelectGalleryDestination,
  currency,
  onChangeCurrency,
  savedCount,
  onOpenSaved,
  onOpenBooking
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navRef = useRef(null);

  useEffect(() => {
    const updateNavbarHeight = () => {
      if (navRef.current && typeof document !== 'undefined') {
        const height = navRef.current.offsetHeight;
        if (height > 0) {
          document.documentElement.style.setProperty(
            '--travelik-navbar-height',
            `${height}px`
          );
        }
      }
    };

    updateNavbarHeight();

    let resizeObserver = null;
    if (typeof ResizeObserver !== 'undefined' && navRef.current) {
      resizeObserver = new ResizeObserver(updateNavbarHeight);
      resizeObserver.observe(navRef.current);
    }
    window.addEventListener('resize', updateNavbarHeight);

    return () => {
      if (resizeObserver) resizeObserver.disconnect();
      window.removeEventListener('resize', updateNavbarHeight);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setGalleryOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setGalleryOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handleNavClick = (e, pageId) => {
    e.preventDefault();
    setMenuOpen(false);
    setGalleryOpen(false);
    onNavigate(pageId);
  };

  const handleGalleryDestClick = (e, destName) => {
    e.preventDefault();
    setMenuOpen(false);
    setGalleryOpen(false);
    onSelectGalleryDestination(destName);
  };

  return (
    <nav
      ref={navRef}
      className={`navbar navbar-expand-lg travelik-navbar ${
        scrolled || menuOpen ? 'is-scrolled' : ''
      }`}
    >
      <div className="container">
        <a
          className="navbar-brand d-flex align-items-center gap-2 gap-sm-3 text-decoration-none"
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
        >
          <span className="brand-logo-wrap">
            <img
              src={`${process.env.PUBLIC_URL}/images/logo/logo.jpeg`}
              alt="SUVVIHAR GLOBAL TOURS logo"
              className="brand-logo-nav"
            />
          </span>
          <div>
            <div className="brand-wordmark">SUVVIHAR</div>
            <div className="brand-sub">GLOBAL TOURS</div>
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
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-2 align-items-lg-center">
            <li className="nav-item">
              <a
                className={`nav-link travelik-nav-link ${activeNav === 'home' ? 'active' : ''}`}
                href="#home"
                onClick={(e) => handleNavClick(e, 'home')}
              >
                Home
              </a>
            </li>

            <li className="nav-item">
              <a
                className={`nav-link travelik-nav-link ${activeNav === 'trips' ? 'active' : ''}`}
                href="#trips"
                onClick={(e) => handleNavClick(e, 'trips')}
              >
                Trips
              </a>
            </li>

            {/* Separate Gallery Menu Item with Dropdown (Dubai, Sri Lanka, Thailand) */}
            <li
              ref={dropdownRef}
              className={`nav-item travelik-dropdown ${galleryOpen ? 'is-open' : ''}`}
              onMouseEnter={() => {
                if (window.innerWidth >= 992) setGalleryOpen(true);
              }}
              onMouseLeave={() => {
                if (window.innerWidth >= 992) setGalleryOpen(false);
              }}
            >
              <div className="d-flex align-items-center justify-content-between">
                <a
                  className={`nav-link travelik-nav-link ${activeNav === 'gallery' ? 'active' : ''}`}
                  href="#gallery"
                  onClick={(e) => handleGalleryDestClick(e, 'All')}
                >
                  Gallery
                </a>
                <button
                  type="button"
                  className="gallery-dropdown-caret"
                  aria-label="Toggle Gallery destinations"
                  aria-expanded={galleryOpen}
                  aria-haspopup="true"
                  onClick={() => setGalleryOpen((o) => !o)}
                >
                  <Icon name="chevron-down" size={14} />
                </button>
              </div>

              <ul
                className={`travelik-dropdown-menu ${galleryOpen ? 'is-visible' : ''}`}
                aria-label="Gallery Destinations"
              >
                {GALLERY_DROPDOWN_ITEMS.map((dest) => (
                  <li key={dest}>
                    <a
                      href={`#gallery/${dest.toLowerCase().replace(/\s+/g, '')}`}
                      className="travelik-dropdown-item"
                      onClick={(e) => handleGalleryDestClick(e, dest)}
                    >
                      <span>{dest}</span>
                      <Icon name="arrow-right" size={13} className="text-teal-accent" />
                    </a>
                  </li>
                ))}
              </ul>
            </li>

            <li className="nav-item">
              <a
                className={`nav-link travelik-nav-link ${activeNav === 'about' ? 'active' : ''}`}
                href="#about"
                onClick={(e) => handleNavClick(e, 'about')}
              >
                About
              </a>
            </li>

            <li className="nav-item">
              <a
                className={`nav-link travelik-nav-link ${activeNav === 'contact' ? 'active' : ''}`}
                href="#contact"
                onClick={(e) => handleNavClick(e, 'contact')}
              >
                Contact
              </a>
            </li>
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
