import React, { useMemo, useState } from 'react';
import { DESTINATIONS, WHATSAPP_URL } from '../data/travelData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { formatPrice } from '../utils/currency';
import PackagesSection from '../components/PackagesSection';
import TripsStatusBoard from '../components/TripsStatusBoard';
import SmartImage from '../components/SmartImage';
import { Icon } from '../components/Icons';

const REGIONS = ['All', 'Asia', 'Europe', 'Islands', 'Expedition'];
const STYLES = ['All', 'Alpine Rail', 'Island Hop', 'Cultural Odyssey', 'Luxury Escape'];
const DURATIONS = ['All', '3-5 Days', '6-8 Days', '9+ Days'];

export default function TripsPage({
  currency = 'USD',
  searchFilter,
  onClearSearch,
  savedIds,
  onToggleSave,
  onOpenDestination,
  onBookTrip
}) {
  const [headerRef, headerVisible] = useScrollReveal();
  const [region, setRegion] = useState('All');
  const [style, setStyle] = useState(searchFilter?.travelStyle || 'All');
  const [durationFilter, setDurationFilter] = useState('All');
  const [maxBudgetUsd, setMaxBudgetUsd] = useState(5500);
  const [sortBy, setSortBy] = useState('featured');
  const [keyword, setKeyword] = useState(searchFilter?.query || '');

  const filteredTrips = useMemo(() => {
    const matches = DESTINATIONS.filter((dest) => {
      const matchRegion = region === 'All' || dest.region === region;
      const matchStyle = style === 'All' || dest.style === style;
      const matchBudget = dest.startingPrice <= maxBudgetUsd;
      const matchDuration =
        durationFilter === 'All' ||
        (durationFilter === '3-5 Days' && dest.days <= 5) ||
        (durationFilter === '6-8 Days' && dest.days >= 6 && dest.days <= 8) ||
        (durationFilter === '9+ Days' && dest.days >= 9);
      const matchKey =
        !keyword.trim() ||
        dest.name.toLowerCase().includes(keyword.toLowerCase()) ||
        dest.country.toLowerCase().includes(keyword.toLowerCase()) ||
        dest.tagline.toLowerCase().includes(keyword.toLowerCase());
      return matchRegion && matchStyle && matchBudget && matchDuration && matchKey;
    });

    if (sortBy === 'price-asc') {
      return [...matches].sort((a, b) => a.startingPrice - b.startingPrice);
    }
    if (sortBy === 'price-desc') {
      return [...matches].sort((a, b) => b.startingPrice - a.startingPrice);
    }
    if (sortBy === 'rating') {
      return [...matches].sort((a, b) => b.rating - a.rating);
    }
    return matches;
  }, [region, style, durationFilter, maxBudgetUsd, sortBy, keyword]);

  const resetAll = () => {
    setKeyword('');
    setRegion('All');
    setStyle('All');
    setDurationFilter('All');
    setMaxBudgetUsd(5500);
    setSortBy('featured');
    onClearSearch();
  };

  return (
    <div className="page-transition-enter">
      {/* Trips Hero Header */}
      <section className="inner-page-hero">
        <div className="container">
          <div
            ref={headerRef}
            className={`row align-items-end g-4 reveal-block ${headerVisible ? 'is-visible' : ''}`}
          >
            <div className="col-lg-7">
              <span className="eyebrow-pill mb-2">
                <Icon name="plane" size={13} /> Curated Departures & Packages
              </span>
              <h1 className="section-heading mb-2">
                Handpicked <em>Trips & Expeditions</em>
              </h1>
              <p className="text-body-muted mb-0" style={{ maxWidth: '610px' }}>
                From our upcoming Manali Himalayan Winter Retreat to glass-domed Swiss rails and
                Maldivian overwater escapes—filter by budget, duration, and travel style.
              </p>
            </div>
            <div className="col-lg-5 text-lg-end">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp py-2 px-4"
              >
                <Icon name="whatsapp" size={16} /> Ask Trip Specialist on WhatsApp
              </a>
            </div>
          </div>

          {/* Search & Multi-Facet Filter Controls */}
          <div className="search-dock-white mt-4">
            <div className="row g-2 g-lg-3 align-items-center">
              <div className="col-md-6 col-lg-3">
                <div className="search-field-box">
                  <label htmlFor="tripsKeyword" className="search-field-label">
                    <Icon name="search" size={12} /> Search Destination
                  </label>
                  <input
                    id="tripsKeyword"
                    type="text"
                    className="search-clean-input"
                    placeholder="Manali, Swiss Alps, Kyoto..."
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                  />
                </div>
              </div>
              <div className="col-6 col-md-3 col-lg-2">
                <div className="search-field-box">
                  <label htmlFor="tripsRegion" className="search-field-label">
                    <Icon name="globe" size={12} /> Region
                  </label>
                  <select
                    id="tripsRegion"
                    className="search-clean-select"
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                  >
                    {REGIONS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="col-6 col-md-3 col-lg-2">
                <div className="search-field-box">
                  <label htmlFor="tripsDuration" className="search-field-label">
                    <Icon name="clock" size={12} /> Duration
                  </label>
                  <select
                    id="tripsDuration"
                    className="search-clean-select"
                    value={durationFilter}
                    onChange={(e) => setDurationFilter(e.target.value)}
                  >
                    {DURATIONS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="col-6 col-md-4 col-lg-2">
                <div className="search-field-box">
                  <label htmlFor="tripsStyle" className="search-field-label">
                    <Icon name="compass" size={12} /> Style
                  </label>
                  <select
                    id="tripsStyle"
                    className="search-clean-select"
                    value={style}
                    onChange={(e) => setStyle(e.target.value)}
                  >
                    {STYLES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="col-6 col-md-4 col-lg-3">
                <div className="search-field-box">
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <span className="search-field-label mb-0">
                      <Icon name="sliders" size={12} /> Max Budget
                    </span>
                    <span className="small fw-bold text-coral-accent">
                      {formatPrice(maxBudgetUsd, currency)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="700"
                    max="5500"
                    step="150"
                    value={maxBudgetUsd}
                    onChange={(e) => setMaxBudgetUsd(Number(e.target.value))}
                    className="form-range m-0"
                    aria-label="Maximum trip budget"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming, Ongoing & Completed Trips Status Board */}
      <TripsStatusBoard currency={currency} onBookTrip={onBookTrip} />

      {/* Available Destination Trips */}
      <section className="section-band bg-surface-white">
        <div className="container">
          <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
            <div>
              <h2 className="h2 font-display fw-bold text-ink mb-1">Available Trips</h2>
              <p className="small text-body-muted mb-0">
                Showing {filteredTrips.length} curated destination{' '}
                {filteredTrips.length === 1 ? 'experience' : 'experiences'}
              </p>
            </div>
            <div className="d-flex align-items-center gap-2">
              <select
                aria-label="Sort trips"
                className="form-select form-select-sm rounded-pill px-3"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
              {(keyword ||
                region !== 'All' ||
                style !== 'All' ||
                durationFilter !== 'All' ||
                maxBudgetUsd < 5500) && (
                <button
                  type="button"
                  className="btn-outline-navy py-1 px-3 small"
                  onClick={resetAll}
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          {filteredTrips.length === 0 ? (
            <div className="text-center py-5 rounded-4 border bg-light">
              <h3 className="h4 font-display text-ink">No trips match your current filter</h3>
              <p className="text-body-muted mb-3">Reset filters to explore all TRAVELIK journeys.</p>
              <button type="button" className="btn-brand" onClick={resetAll}>
                Show All Trips
              </button>
            </div>
          ) : (
            <div className="row g-4">
              {filteredTrips.map((trip) => {
                const isSaved = savedIds.includes(trip.id);
                return (
                  <div key={trip.id} className="col-12 col-md-6 col-lg-4">
                    <article className="editorial-card" data-cursor="EXPLORE">
                      <div className="editorial-card-media">
                        <SmartImage
                          src={trip.image}
                          alt={trip.name}
                          className="img-shimmer"
                        />
                        <div className="card-media-top-overlay">
                          <span className="badge-coral-pill">{trip.badge}</span>
                          <button
                            type="button"
                            className={`wishlist-btn ${isSaved ? 'is-saved' : ''}`}
                            onClick={() => onToggleSave(trip.id)}
                            aria-label={`Save ${trip.name}`}
                          >
                            <Icon name={isSaved ? 'heart-filled' : 'heart'} size={15} />
                          </button>
                        </div>
                      </div>

                      <div className="p-4 d-flex flex-column flex-grow-1 justify-content-between">
                        <div>
                          <div className="d-flex justify-content-between align-items-center small mb-1">
                            <span className="text-teal-accent fw-bold">
                              {trip.country} • {trip.days} Days
                            </span>
                            <span className="fw-semibold text-ink d-inline-flex align-items-center gap-1">
                              <Icon name="star" size={12} className="text-warning" /> {trip.rating}
                            </span>
                          </div>
                          <h3 className="h4 font-display fw-bold text-ink mb-2">{trip.name}</h3>
                          <p className="small text-body-muted mb-3">{trip.description}</p>

                          <div className="d-flex flex-wrap gap-1 mb-3">
                            {trip.perks.slice(0, 3).map((perk) => (
                              <span key={perk} className="route-stop-chip">
                                {perk}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="pt-3 border-top d-flex align-items-center justify-content-between gap-2">
                          <div>
                            <span className="small text-body-muted d-block">Starting from</span>
                            <span className="h4 font-display fw-bold text-coral-accent mb-0">
                              {formatPrice(trip.startingPrice, currency)}
                            </span>
                          </div>
                          <div className="d-flex gap-2">
                            <a
                              href={`${WHATSAPP_URL}?text=${encodeURIComponent(
                                `Hi TRAVELIK, I would like to book ${trip.name}.`
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-whatsapp rounded-circle p-0"
                              style={{ width: 34, height: 34 }}
                              title={`Enquire about ${trip.name} on WhatsApp`}
                              aria-label={`WhatsApp enquire about ${trip.name}`}
                            >
                              <Icon name="whatsapp" size={15} />
                            </a>
                            <button
                              type="button"
                              className="btn-outline-navy py-1 px-3 small"
                              onClick={() => onOpenDestination(trip)}
                            >
                              Explore
                            </button>
                            <button
                              type="button"
                              className="btn-brand py-1 px-3 small"
                              onClick={() => onBookTrip(trip)}
                            >
                              Book
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Reusable Multi-Stop Packages */}
      <PackagesSection
        currency={currency}
        externalStyle={style}
        showStyleFilters={false}
        onBookPackage={onBookTrip}
      />
    </div>
  );
}
