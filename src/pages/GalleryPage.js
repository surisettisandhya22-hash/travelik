import React, { useEffect, useRef, useState } from 'react';
import { DESTINATION_GALLERY_CONTENT, GALLERY_ITEMS } from '../data/travelData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SmartImage from '../components/SmartImage';
import { Icon } from '../components/Icons';

const GALLERY_DESTINATIONS = ['Bali', 'Dubai', 'Sri Lanka', 'Thailand', 'Vietnam', 'Nepal'];

function normalizeGalleryCategory(cat) {
  if (!cat || typeof cat !== 'string') return 'All';
  const cleaned = cat.trim().toLowerCase();
  if (cleaned === 'all') return 'All';
  const match = GALLERY_DESTINATIONS.find(
    (dest) => dest.toLowerCase() === cleaned || dest.toLowerCase().replace(/\s+/g, '') === cleaned
  );
  return match || 'All';
}

export default function GalleryPage({
  selectedCategory = 'All',
  onSelectCategory
}) {
  const [heroRef, heroVisible] = useScrollReveal();
  const [activeFilter, setActiveFilter] = useState(() => normalizeGalleryCategory(selectedCategory));
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const closeBtnRef = useRef(null);
  const touchStartXRef = useRef(null);

  useEffect(() => {
    setActiveFilter(normalizeGalleryCategory(selectedCategory));
  }, [selectedCategory]);

  const isAllSelected = activeFilter.toLowerCase() === 'all';

  const visibleItems = isAllSelected
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  const activeDestInfo = !isAllSelected ? DESTINATION_GALLERY_CONTENT[activeFilter] : null;

  const counts = {
    All: GALLERY_ITEMS.length,
    Bali: GALLERY_ITEMS.filter((i) => i.category === 'Bali').length,
    Dubai: GALLERY_ITEMS.filter((i) => i.category === 'Dubai').length,
    'Sri Lanka': GALLERY_ITEMS.filter((i) => i.category === 'Sri Lanka').length,
    Thailand: GALLERY_ITEMS.filter((i) => i.category === 'Thailand').length,
    Vietnam: GALLERY_ITEMS.filter((i) => i.category === 'Vietnam').length,
    Nepal: GALLERY_ITEMS.filter((i) => i.category === 'Nepal').length
  };

  useEffect(() => {
    setLightboxIdx(null);
  }, [activeFilter]);

  const handleFilterClick = (cat) => {
    const nextFilter = normalizeGalleryCategory(cat);
    setActiveFilter(nextFilter);
    setLightboxIdx(null);
    if (onSelectCategory) {
      onSelectCategory(nextFilter);
    }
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
    if (delta < 0) goNext();
    else goPrev();
  };

  const activePhoto = lightboxIdx !== null ? visibleItems[lightboxIdx] : null;

  const renderPhotoCard = (item, globalIdx) => (
    <div key={item.id} className="col-12 col-md-6 col-lg-4">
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
            alt={`${item.title} — ${item.category}`}
            priority
            className="gallery-wide-img img-shimmer"
          />
          <div className="gallery-wide-badge">
            <span className="badge-light-pill">{item.category}</span>
          </div>
        </div>
      </figure>
    </div>
  );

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
                Explore destination photography across Bali, Dubai, Sri Lanka, Thailand, Vietnam,
                and Nepal. Click any photo to view full screen.
              </p>
            </div>

            <div className="col-lg-6 d-flex flex-wrap justify-content-lg-end gap-2">
              {['All', ...GALLERY_DESTINATIONS].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-pill-btn ${activeFilter === cat ? 'is-active' : ''}`}
                  aria-pressed={activeFilter === cat}
                  onClick={() => handleFilterClick(cat)}
                >
                  {cat} ({counts[cat]})
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Uniform 4:3 Grid — Continuous 30-Image Grid for All, or Selected Destination Section */}
      <section className="section-band bg-surface-white">
        <div className="container">
          {isAllSelected ? (
            <div className="row g-4" aria-label="All Gallery Photos Grid">
              {visibleItems.map((item, idx) => renderPhotoCard(item, idx))}
            </div>
          ) : (
            <div aria-label={`${activeFilter} Gallery Section`}>
              <div className="mb-4 pb-3 border-bottom">
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
                  <span className="eyebrow-pill">{activeFilter}</span>
                  <span className="small text-body-muted">
                    {visibleItems.length} {visibleItems.length === 1 ? 'Photograph' : 'Photographs'}
                  </span>
                </div>

                {activeDestInfo && (
                  <div className="mt-2" style={{ maxWidth: '780px' }}>
                    <h2 className="h3 font-display fw-bold text-ink mb-2">
                      {activeDestInfo.heading}
                    </h2>
                    {activeDestInfo.paragraphs.map((para, pIdx) => (
                      <p key={pIdx} className="text-body-muted mb-2">
                        {para}
                      </p>
                    ))}
                    {activeDestInfo.secondaryBlocks?.map((block, bIdx) => (
                      <div key={bIdx} className="mt-3">
                        <h3 className="h5 font-display fw-bold text-ink mb-1">{block.heading}</h3>
                        <p className="text-body-muted mb-2">{block.description}</p>
                      </div>
                    ))}
                    {activeDestInfo.mustVisitPlaces && (
                      <div className="mt-2">
                        <div className="fw-bold text-ink small mb-1">
                          {activeDestInfo.mustVisitHeading}
                        </div>
                        <ul className="d-flex flex-wrap gap-3 list-unstyled mb-0">
                          {activeDestInfo.mustVisitPlaces.map((place) => (
                            <li key={place} className="route-stop-chip">
                              {place}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="row g-4">
                {visibleItems.map((item, idx) => renderPhotoCard(item, idx))}
              </div>
            </div>
          )}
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
    </div>
  );
}
