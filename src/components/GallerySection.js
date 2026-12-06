import React, { useEffect, useRef, useState } from 'react';
import { GALLERY_ITEMS } from '../data/travelData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SmartImage from './SmartImage';
import { Icon } from './Icons';

const CATEGORIES = ['All', 'Vietnam', 'Bali', 'Thailand'];

export default function GallerySection() {
  const [sectionRef, isVisible] = useScrollReveal();
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const closeBtnRef = useRef(null);
  const touchStartXRef = useRef(null);

  const visibleItems = GALLERY_ITEMS.filter(
    (item) => activeCategory === 'All' || item.category === activeCategory
  );

  const categoryCounts = {
    All: GALLERY_ITEMS.length,
    Vietnam: GALLERY_ITEMS.filter((i) => i.category === 'Vietnam').length,
    Bali: GALLERY_ITEMS.filter((i) => i.category === 'Bali').length,
    Thailand: GALLERY_ITEMS.filter((i) => i.category === 'Thailand').length
  };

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

  const goPrev = () => {
    setLightboxIdx((i) => (i - 1 + visibleItems.length) % visibleItems.length);
  };

  const goNext = () => {
    setLightboxIdx((i) => (i + 1) % visibleItems.length);
  };

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches?.[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches?.[0]?.clientX;
    if (typeof endX !== 'number') return;
    const delta = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(delta) < 45) return;
    if (delta < 0) {
      goNext();
    } else {
      goPrev();
    }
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
              <Icon name="sun" size={13} /> Real Traveler Photography
            </span>
            <h2 className="section-heading mb-2">
              Travel <em>Photo Gallery</em>
            </h2>
            <p className="text-body-muted mb-0">
              Explore curated moments captured across Vietnam, Bali, and Thailand. Click any
              photograph to open the full-screen lightbox.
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
                {cat} ({categoryCounts[cat]})
              </button>
            ))}
          </div>
        </div>

        {/* Responsive Masonry Grid preserving natural image aspect ratios */}
        <div className="gallery-masonry">
          {visibleItems.map((item, idx) => (
            <figure
              key={item.id}
              className={`gallery-masonry-item clip-reveal-frame ${isVisible ? 'is-visible' : ''}`}
              style={{ transitionDelay: `${Math.min(idx * 45, 280)}ms` }}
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
                alt={`${item.title} — ${item.location}`}
                width={item.width}
                height={item.height}
                className="gallery-masonry-img img-shimmer"
              />
              <div className="gallery-masonry-badge">
                <span className="badge-light-pill">{item.category}</span>
              </div>
              <figcaption className="gallery-masonry-caption">
                <div className="small text-warning fw-semibold">{item.location}</div>
                <div className="h5 font-display fw-bold text-white mb-1">{item.title}</div>
                <div className="small text-white text-opacity-85">{item.caption}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox with Keyboard + Touch Swipe Navigation */}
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
            style={{ maxWidth: '920px' }}
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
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

            <div className="gallery-lightbox-stage rounded-3 overflow-hidden mb-3">
              <SmartImage
                src={activePhoto.image}
                alt={`${activePhoto.title} — ${activePhoto.location}`}
                priority
                className="gallery-lightbox-img"
              />
            </div>

            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 px-1">
              <div>
                <div className="d-flex align-items-center gap-2 mb-1">
                  <span className="badge-coral-pill">{activePhoto.category}</span>
                  <span className="small text-teal-accent fw-bold">
                    {activePhoto.location} • {lightboxIdx + 1} / {visibleItems.length}
                  </span>
                </div>
                <h3 className="h4 font-display fw-bold text-ink mb-1">{activePhoto.title}</h3>
                <p className="small text-body-muted mb-0">{activePhoto.caption}</p>
              </div>
              <div className="d-flex gap-2">
                <button
                  type="button"
                  className="btn-outline-navy py-2 px-3"
                  onClick={goPrev}
                  aria-label="Previous photo"
                >
                  ← Prev
                </button>
                <button
                  type="button"
                  className="btn-brand py-2 px-3"
                  onClick={goNext}
                  aria-label="Next photo"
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
