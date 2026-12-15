import React, { useEffect, useRef, useState } from 'react';
import { DESTINATION_GALLERY_CONTENT, GALLERY_ITEMS } from '../data/travelData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SmartImage from './SmartImage';
import { Icon } from './Icons';

const CATEGORIES = ['All', 'Bali', 'Dubai', 'Sri Lanka', 'Thailand', 'Vietnam', 'Nepal'];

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
    Bali: GALLERY_ITEMS.filter((i) => i.category === 'Bali').length,
    Dubai: GALLERY_ITEMS.filter((i) => i.category === 'Dubai').length,
    'Sri Lanka': GALLERY_ITEMS.filter((i) => i.category === 'Sri Lanka').length,
    Thailand: GALLERY_ITEMS.filter((i) => i.category === 'Thailand').length,
    Vietnam: GALLERY_ITEMS.filter((i) => i.category === 'Vietnam').length,
    Nepal: GALLERY_ITEMS.filter((i) => i.category === 'Nepal').length
  };

  const activeDestContent =
    activeCategory !== 'All' ? DESTINATION_GALLERY_CONTENT[activeCategory] : null;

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
              Explore curated photography across Bali, Dubai, Sri Lanka, Thailand, Vietnam, and
              Nepal. Click any photograph to open the full-screen lightbox.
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

        {activeDestContent && (
          <div className="mb-4 p-4 rounded-4 bg-light border" style={{ maxWidth: '860px' }}>
            <h3 className="h4 font-display fw-bold text-ink mb-2">{activeDestContent.heading}</h3>
            {activeDestContent.paragraphs.map((para, idx) => (
              <p key={idx} className="small text-body-muted mb-2">
                {para}
              </p>
            ))}
            {activeDestContent.secondaryBlocks?.map((block, bIdx) => (
              <div key={bIdx} className="mt-3">
                <h4 className="h5 font-display fw-bold text-ink mb-1">{block.heading}</h4>
                <p className="small text-body-muted mb-2">{block.description}</p>
              </div>
            ))}
            {activeDestContent.mustVisitPlaces && (
              <div className="mt-2">
                <span className="small fw-bold text-ink me-2">
                  {activeDestContent.mustVisitHeading}
                </span>
                {activeDestContent.mustVisitPlaces.map((place) => (
                  <span key={place} className="route-stop-chip me-2">
                    {place}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Responsive Uniform 4:3 Grid */}
        <div className="row g-4">
          {visibleItems.map((item, idx) => (
            <div key={item.id} className="col-12 col-md-6 col-lg-4">
              <figure
                className="gallery-wide-card m-0"
                data-cursor="VIEW"
                role="button"
                tabIndex={0}
                onClick={() => setLightboxIdx(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setLightboxIdx(idx);
                }}
                aria-label={`Open ${item.title} in lightbox`}
              >
                <div className="gallery-wide-media">
                  <SmartImage
                    src={item.image}
                    alt={`${item.title} — ${item.category}`}
                    className="gallery-wide-img img-shimmer"
                  />
                  <div className="gallery-wide-badge">
                    <span className="badge-light-pill">{item.category}</span>
                  </div>
                </div>
              </figure>
            </div>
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
                alt={`${activePhoto.title} — ${activePhoto.category}`}
                priority
                className="gallery-lightbox-img"
              />
            </div>

            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 px-1">
              <div>
                <div className="d-flex align-items-center gap-2 mb-1">
                  <span className="badge-coral-pill">{activePhoto.category}</span>
                  <span className="small text-teal-accent fw-bold">
                    {lightboxIdx + 1} / {visibleItems.length}
                  </span>
                </div>
                <h3 className="h4 font-display fw-bold text-ink mb-0">{activePhoto.title}</h3>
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
