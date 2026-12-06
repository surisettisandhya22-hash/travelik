import React, { useEffect, useRef, useState } from 'react';
import { GALLERY_ITEMS } from '../data/travelData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SmartImage from '../components/SmartImage';
import { Icon } from '../components/Icons';

const GALLERY_DESTINATIONS = ['Vietnam', 'Bali', 'Thailand'];

// Fine-tuned focal points so tall/square photos frame key landmarks cleanly in 16:9
const IMAGE_FOCAL_POSITIONS = {
  'vn-1': 'center 52%',
  'vn-2': 'center 42%',
  'vn-3': 'center 58%',
  'vn-4': 'center center',
  'vn-5': 'center 62%',
  'ba-1': 'center 45%',
  'ba-2': 'center 52%',
  'ba-3': 'center center',
  'ba-4': 'center 55%',
  'th-1': 'center center',
  'th-2': 'center 48%'
};

export default function GalleryPage({
  selectedCategory = 'All',
  onSelectCategory
}) {
  const [heroRef, heroVisible] = useScrollReveal();
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const closeBtnRef = useRef(null);
  const touchStartXRef = useRef(null);

  const visibleItems = GALLERY_ITEMS.filter(
    (item) => selectedCategory === 'All' || item.category === selectedCategory
  );

  const categoriesToRender =
    selectedCategory === 'All' ? GALLERY_DESTINATIONS : [selectedCategory];

  const counts = {
    All: GALLERY_ITEMS.length,
    Vietnam: GALLERY_ITEMS.filter((i) => i.category === 'Vietnam').length,
    Bali: GALLERY_ITEMS.filter((i) => i.category === 'Bali').length,
    Thailand: GALLERY_ITEMS.filter((i) => i.category === 'Thailand').length
  };

  useEffect(() => {
    setLightboxIdx(null);
  }, [selectedCategory]);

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
    if (delta < 0) goNext();
    else goPrev();
  };

  const activePhoto = lightboxIdx !== null ? visibleItems[lightboxIdx] : null;

  return (
    <div className="page-transition-enter">
      {/* Gallery Hero Header */}
      <section className="inner-page-hero">
        <div className="container">
          <div
            ref={heroRef}
            className={`row align-items-end g-4 reveal-block ${heroVisible ? 'is-visible' : ''}`}
          >
            <div className="col-lg-6">
              <span className="eyebrow-pill mb-2">
                <Icon name="sun" size={13} /> Curated Visual Archive
              </span>
              <h1 className="section-heading mb-2">
                Travel <em>Gallery</em>
              </h1>
              <p className="text-body-muted mb-0" style={{ maxWidth: '580px' }}>
                Explore curated photography from our signature Southeast Asian destinations—Vietnam,
                Bali, and Thailand. Click any photo to view full screen.
              </p>
            </div>

            <div className="col-lg-6 d-flex flex-wrap justify-content-lg-end gap-2">
              {['All', ...GALLERY_DESTINATIONS].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-pill-btn ${selectedCategory === cat ? 'is-active' : ''}`}
                  onClick={() => onSelectCategory(cat)}
                >
                  {cat} ({counts[cat]})
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Uniform Wide 16:9 Grid by Destination */}
      <section className="section-band bg-surface-white">
        <div className="container">
          {categoriesToRender.map((destName, groupIdx) => {
            const items = visibleItems.filter((item) => item.category === destName);
            return (
              <div
                key={destName}
                className={groupIdx < categoriesToRender.length - 1 ? 'mb-5' : ''}
                aria-label={`${destName} Gallery Section`}
              >
                <div className="d-flex align-items-center justify-content-between mb-3 pb-2 border-bottom">
                  <div className="d-flex align-items-center gap-2">
                    <span className="eyebrow-pill">{destName}</span>
                    <span className="small text-body-muted">
                      {items.length} {items.length === 1 ? 'Photograph' : 'Photographs'}
                    </span>
                  </div>
                </div>

                <div className="row g-4">
                  {items.map((item) => {
                    const globalIdx = visibleItems.findIndex((v) => v.id === item.id);
                    const objectPosition = IMAGE_FOCAL_POSITIONS[item.id] || 'center center';
                    return (
                      <div key={item.id} className="col-12 col-md-6">
                        <figure
                          className="gallery-wide-card m-0"
                          data-cursor="VIEW"
                          role="button"
                          tabIndex={0}
                          onClick={() => setLightboxIdx(globalIdx)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') setLightboxIdx(globalIdx);
                          }}
                          aria-label={`Open ${item.title} in lightbox`}
                        >
                          <div className="gallery-wide-media">
                            <SmartImage
                              src={item.image}
                              alt={`${item.title} — ${item.location}`}
                              className="gallery-wide-img img-shimmer"
                              style={{ objectPosition }}
                            />
                            <div className="gallery-masonry-badge">
                              <span className="badge-light-pill">{item.category}</span>
                            </div>
                            <figcaption className="gallery-wide-caption">
                              <div className="small text-warning fw-semibold">{item.location}</div>
                              <div className="h4 font-display fw-bold text-white mb-1">
                                {item.title}
                              </div>
                              <div className="small text-white text-opacity-85">{item.caption}</div>
                            </figcaption>
                          </div>
                        </figure>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Fullscreen Lightbox */}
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
    </div>
  );
}
