import React, { useEffect, useRef, useState } from 'react';
import { GALLERY_ITEMS } from '../data/travelData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SmartImage from './SmartImage';
import { Icon } from './Icons';

const CATEGORIES = ['All', 'Himalayas & Alps', 'Islands & Coasts', 'Culture & Aurora'];

export default function GallerySection() {
  const [sectionRef, isVisible] = useScrollReveal();
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const trackRef = useRef(null);
  const closeBtnRef = useRef(null);

  const visibleItems = GALLERY_ITEMS.filter(
    (item) => activeCategory === 'All' || item.category === activeCategory
  );

  useEffect(() => {
    if (lightboxIdx === null) return;
    const prevFocus = document.activeElement;
    closeBtnRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((i) => (i + 1) % visibleItems.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((i) => (i - 1 + visibleItems.length) % visibleItems.length);
      }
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
  }, [lightboxIdx, visibleItems.length]);

  const scrollFilmstrip = (dir) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  const activePhoto = lightboxIdx !== null ? visibleItems[lightboxIdx] : null;

  return (
    <section id="gallery" className="section-band bg-surface-white">
      <div className="container">
        <div
          ref={sectionRef}
          className={`row align-items-end mb-4 reveal-block ${isVisible ? 'is-visible' : ''}`}
        >
          <div className="col-lg-6">
            <span className="eyebrow-pill mb-2">
              <Icon name="sun" size={13} /> Horizontal Horizon Filmstrip
            </span>
            <h2 className="section-heading mb-2">
              Travel <em>Photo Gallery</em>
            </h2>
            <p className="text-body-muted mb-0">
              Glide horizontally through curated moments captured from alpine rail windows,
              Himalayan ridges, and twilight coastlines.
            </p>
          </div>
          <div className="col-lg-6 d-flex flex-wrap justify-content-lg-end align-items-center gap-2 mt-3 mt-lg-0">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill-btn ${activeCategory === cat ? 'is-active' : ''}`}
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxIdx(null);
                }}
              >
                {cat}
              </button>
            ))}
            <div className="d-none d-md-inline-flex gap-1 ms-1">
              <button
                type="button"
                className="btn-outline-navy py-1 px-2 small"
                onClick={() => scrollFilmstrip(-1)}
                aria-label="Scroll gallery left"
              >
                ←
              </button>
              <button
                type="button"
                className="btn-outline-navy py-1 px-2 small"
                onClick={() => scrollFilmstrip(1)}
                aria-label="Scroll gallery right"
              >
                →
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Scrolling Filmstrip */}
        <div ref={trackRef} className="horizontal-filmstrip">
          {visibleItems.map((item, idx) => (
            <div
              key={item.id}
              className={`filmstrip-card clip-reveal-frame ${isVisible ? 'is-visible' : ''}`}
              style={{ transitionDelay: `${Math.min(idx * 55, 300)}ms` }}
              data-cursor="VIEW"
              role="button"
              tabIndex={0}
              onClick={() => setLightboxIdx(idx)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') setLightboxIdx(idx);
              }}
              aria-label={`Open ${item.title} in lightbox`}
            >
              <SmartImage
                src={item.image}
                alt={item.title}
                className="gallery-tile-img img-shimmer"
              />
              <div className="gallery-tile-caption">
                <div className="small text-warning fw-semibold">{item.location}</div>
                <div className="h5 font-display fw-bold text-white mb-0">{item.title}</div>
                <div className="small text-white text-opacity-75 text-truncate">
                  {item.caption}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Light Editorial Lightbox */}
      {activePhoto && (
        <div
          className="travelik-modal-backdrop"
          onClick={() => setLightboxIdx(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Gallery Lightbox"
        >
          <div
            className="travelik-modal-panel p-3 p-md-4"
            style={{ maxWidth: '900px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeBtnRef}
              type="button"
              className="modal-close-btn"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close lightbox"
            >
              <Icon name="close" size={18} />
            </button>

            <div className="rounded-3 overflow-hidden mb-3" style={{ maxHeight: '60vh' }}>
              <SmartImage
                src={activePhoto.image}
                alt={activePhoto.title}
                priority
                className="w-100 h-100 object-fit-cover"
                style={{ maxHeight: '60vh' }}
              />
            </div>

            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 px-1">
              <div>
                <div className="small text-teal-accent fw-bold">
                  {activePhoto.location} • {lightboxIdx + 1} / {visibleItems.length}
                </div>
                <h3 className="h4 font-display fw-bold text-ink mb-1">{activePhoto.title}</h3>
                <p className="small text-body-muted mb-0">{activePhoto.caption}</p>
              </div>
              <div className="d-flex gap-2">
                <button
                  type="button"
                  className="btn-outline-navy py-2 px-3"
                  onClick={() =>
                    setLightboxIdx((i) => (i - 1 + visibleItems.length) % visibleItems.length)
                  }
                >
                  ← Prev
                </button>
                <button
                  type="button"
                  className="btn-brand py-2 px-3"
                  onClick={() => setLightboxIdx((i) => (i + 1) % visibleItems.length)}
                >
                  Next →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
