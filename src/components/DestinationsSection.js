import React from 'react';
import { DESTINATIONS } from '../data/travelData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { formatPrice } from '../utils/currency';
import SmartImage from './SmartImage';
import { Icon } from './Icons';

const REGIONS = ['All', 'Europe', 'Asia', 'Islands', 'Expedition'];

export default function DestinationsSection({
  currency = 'USD',
  selectedRegion,
  onSelectRegion,
  searchFilter,
  onClearSearch,
  savedIds,
  onToggleSave,
  onOpenDestination,
  onPreviewInWindow,
  onViewAllTrips
}) {
  const [sectionRef, isVisible] = useScrollReveal();

  const filtered = DESTINATIONS.filter((dest) => {
    const matchesRegion = selectedRegion === 'All' || dest.region === selectedRegion;
    const matchesQuery =
      !searchFilter?.query ||
      dest.name.toLowerCase().includes(searchFilter.query.toLowerCase()) ||
      dest.country.toLowerCase().includes(searchFilter.query.toLowerCase()) ||
      dest.tagline.toLowerCase().includes(searchFilter.query.toLowerCase());
    const matchesStyle =
      !searchFilter?.travelStyle ||
      searchFilter.travelStyle === 'All' ||
      dest.style === searchFilter.travelStyle;

    return matchesRegion && matchesQuery && matchesStyle;
  });

  const hasActiveSearch =
    Boolean(searchFilter?.query) ||
    (searchFilter?.travelStyle && searchFilter.travelStyle !== 'All');

  return (
    <section id="destinations" className="section-band bg-surface-soft">
      <div className="container">
        <div
          ref={sectionRef}
          className={`row align-items-end mb-4 reveal-block ${isVisible ? 'is-visible' : ''}`}
        >
          <div className="col-lg-6">
            <span className="eyebrow-pill mb-2">
              <Icon name="map-pin" size={13} /> Discover New Destinations
            </span>
            <h2 className="section-heading mb-2">
              Signature <em>Destinations</em>
            </h2>
            <p className="text-body-muted mb-0">
              Select any destination card to open its full itinerary or preview the horizon inside
              our interactive Aircraft & Train Window portal.
            </p>
          </div>

          <div className="col-lg-6 d-flex flex-wrap justify-content-lg-end gap-2 mt-3 mt-lg-0">
            {REGIONS.map((region) => (
              <button
                key={region}
                type="button"
                className={`filter-pill-btn ${selectedRegion === region ? 'is-active' : ''}`}
                onClick={() => onSelectRegion(region)}
              >
                {region}
              </button>
            ))}
          </div>
        </div>

        {hasActiveSearch && (
          <div className="alert bg-white border d-flex flex-wrap align-items-center justify-content-between gap-2 rounded-3 mb-4 shadow-sm">
            <div className="small text-ink">
              Showing routes matching{' '}
              {searchFilter.query && (
                <strong className="text-coral-accent">“{searchFilter.query}”</strong>
              )}{' '}
              {searchFilter.travelStyle !== 'All' && (
                <span className="badge bg-info bg-opacity-25 text-ink ms-1">
                  {searchFilter.travelStyle}
                </span>
              )}
              {searchFilter.departureMonth && (
                <span className="text-body-muted ms-2">• {searchFilter.departureMonth}</span>
              )}
            </div>
            <button
              type="button"
              className="btn-outline-navy py-1 px-3 small"
              onClick={onClearSearch}
            >
              Reset Filter
            </button>
          </div>
        )}

        {filtered.length === 0 ? (
          <div className="text-center py-5 rounded-4 border bg-white shadow-sm">
            <h3 className="h4 font-display text-ink">No exact match found for that filter</h3>
            <p className="text-body-muted mb-3">
              Try clearing your search or switching regions to view all international windows.
            </p>
            <button type="button" className="btn-brand" onClick={onClearSearch}>
              Show All Destinations
            </button>
          </div>
        ) : (
          <div className="row g-4">
            {filtered.map((dest) => {
              const isSaved = savedIds.includes(dest.id);
              return (
                <div key={dest.id} className="col-12 col-md-6 col-lg-4">
                  <article
                    className="editorial-card"
                    data-cursor="EXPLORE"
                    onClick={() => onOpenDestination(dest)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') onOpenDestination(dest);
                    }}
                  >
                    <div className="editorial-card-media">
                      <SmartImage
                        src={dest.image}
                        alt={`${dest.name}, ${dest.country}`}
                        className="img-shimmer"
                      />
                      <div className="card-media-top-overlay">
                        <span className="badge-light-pill">{dest.badge}</span>
                        <button
                          type="button"
                          className={`wishlist-btn ${isSaved ? 'is-saved' : ''}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleSave(dest.id);
                          }}
                          aria-label={
                            isSaved ? `Remove ${dest.name} from saved` : `Save ${dest.name}`
                          }
                        >
                          <Icon name={isSaved ? 'heart-filled' : 'heart'} size={15} />
                        </button>
                      </div>
                    </div>

                    <div className="p-4 d-flex flex-column flex-grow-1 justify-content-between">
                      <div>
                        <div className="d-flex align-items-center justify-content-between small mb-1">
                          <span className="text-teal-accent fw-bold">
                            {dest.country} • {dest.days} Days
                          </span>
                          <span className="d-inline-flex align-items-center gap-1 fw-semibold text-ink">
                            <Icon name="star" size={12} className="text-warning" /> {dest.rating}
                          </span>
                        </div>
                        <h3 className="h4 font-display fw-bold text-ink mb-1">{dest.name}</h3>
                        <p className="small text-body-muted mb-3">{dest.tagline}</p>
                      </div>

                      <div className="pt-3 border-top d-flex align-items-center justify-content-between gap-2">
                        <div>
                          <span className="small text-body-muted d-block" style={{ fontSize: '0.72rem' }}>
                            Starting from
                          </span>
                          <span className="h5 font-display fw-bold text-coral-accent mb-0">
                            {formatPrice(dest.startingPrice, currency)}
                          </span>
                        </div>
                        <div className="d-flex align-items-center gap-2">
                          <button
                            type="button"
                            className="btn-outline-navy btn-preview-window py-1 px-2"
                            title="Preview in Aircraft & Train Window"
                            data-tooltip="Preview in Window"
                            aria-label={`Preview ${dest.name} in Aircraft & Train Window`}
                            onClick={(e) => {
                              e.stopPropagation();
                              onPreviewInWindow(dest.id);
                            }}
                          >
                            <Icon name="eye" size={15} />
                          </button>
                          <span className="btn-teal py-1 px-3 small">Explore</span>
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        )}

        {onViewAllTrips && (
          <div className="text-center mt-4 pt-2">
            <button type="button" className="btn-brand" onClick={onViewAllTrips}>
              View All Trips & Packages <Icon name="arrow-right" size={16} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
