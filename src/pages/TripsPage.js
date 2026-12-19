import React, { useMemo, useState } from 'react';
import { DESTINATIONS, WHATSAPP_URL } from '../data/travelData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import PackagesSection from '../components/PackagesSection';
import TripsStatusBoard from '../components/TripsStatusBoard';
import SmartImage from '../components/SmartImage';
import { Icon } from '../components/Icons';

const DESTINATION_OPTIONS = ['Bali', 'Dubai', 'Sri Lanka', 'Thailand', 'Vietnam', 'Nepal'];

const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal'
];

const INDIAN_UNION_TERRITORIES = [
  'Andaman and Nicobar Islands',
  'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Jammu and Kashmir',
  'Ladakh',
  'Lakshadweep',
  'Puducherry'
];

const STYLES = [
  'All',
  'Island Escape',
  'City & Desert',
  'Scenic & Culture',
  'Beaches & City',
  'Nature & Culture',
  'Himalayan Heritage'
];

function resolveInitialDestination(searchFilter) {
  const q = (searchFilter?.query || '').trim().toLowerCase();
  if (!q) return 'All';
  const exact = DESTINATION_OPTIONS.find((d) => d.toLowerCase() === q);
  if (exact) return exact;
  const partial = DESTINATION_OPTIONS.find((d) => d.toLowerCase().includes(q));
  return partial || 'All';
}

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
  const [destinationFilter, setDestinationFilter] = useState(() =>
    resolveInitialDestination(searchFilter)
  );
  const [region, setRegion] = useState('All');
  const [style, setStyle] = useState(searchFilter?.travelStyle || 'All');
  const [sortBy, setSortBy] = useState('featured');

  const filteredTrips = useMemo(() => {
    const matches = DESTINATIONS.filter((dest) => {
      const matchDestination = destinationFilter === 'All' || dest.name === destinationFilter;
      const matchRegion = region === 'All' || dest.region === region || dest.state === region;
      const matchStyle = style === 'All' || dest.style === style;
      return matchDestination && matchRegion && matchStyle;
    });

    if (sortBy === 'name-asc') {
      return [...matches].sort((a, b) => a.name.localeCompare(b.name));
    }
    return [...matches].sort((a, b) =>
      a.id === 'thailand' ? -1 : b.id === 'thailand' ? 1 : 0
    );
  }, [destinationFilter, region, style, sortBy]);

  const resetAll = () => {
    setDestinationFilter('All');
    setRegion('All');
    setStyle('All');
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
                <Icon name="plane" size={13} /> Curated International Destinations
              </span>
              <h1 className="section-heading mb-2">
                Explore Our <em>Destinations</em>
              </h1>
              <p className="text-body-muted mb-0" style={{ maxWidth: '610px' }}>
                Discover tailored travel experiences across Bali, Dubai, Sri Lanka, Thailand,
                Vietnam, and Nepal. Filter by destination or travel style and contact us on
                WhatsApp for custom holiday plans and pricing.
              </p>
            </div>
            <div className="col-lg-5 d-flex flex-wrap justify-content-lg-end gap-2">
              <button
                type="button"
                className="btn-brand py-2 px-4"
                onClick={() => {
                  const target = document.getElementById('packages');
                  if (target && typeof target.scrollIntoView === 'function') {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
              >
                Thailand Packages <Icon name="arrow-right" size={15} />
              </button>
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
              <div className="col-12 col-md-4">
                <div className="search-field-box">
                  <label htmlFor="tripsDestination" className="search-field-label">
                    <Icon name="search" size={12} /> Search Destination
                  </label>
                  <select
                    id="tripsDestination"
                    className="search-clean-select"
                    value={destinationFilter}
                    onChange={(e) => setDestinationFilter(e.target.value)}
                  >
                    <option value="All">All Destinations</option>
                    {DESTINATION_OPTIONS.map((dest) => (
                      <option key={dest} value={dest}>
                        {dest}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="col-12 col-sm-6 col-md-4">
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
                    <option value="All">All Regions</option>
                    <option value="" disabled>
                      Select Indian State / UT
                    </option>
                    <optgroup label="Indian States (28)">
                      {INDIAN_STATES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Union Territories (8)">
                      {INDIAN_UNION_TERRITORIES.map((ut) => (
                        <option key={ut} value={ut}>
                          {ut}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>
              </div>
              <div className="col-12 col-sm-6 col-md-4">
                <div className="search-field-box">
                  <label htmlFor="tripsStyle" className="search-field-label">
                    <Icon name="compass" size={12} /> Reference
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
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming, Ongoing & Completed Trips Status Board (renders when confirmed trips exist) */}
      <TripsStatusBoard currency={currency} onBookTrip={onBookTrip} />

      {/* Client-Approved Thailand Travel Packages */}
      <PackagesSection
        selectedDestination={destinationFilter}
        selectedRegion={region}
        selectedStyle={style}
      />

      {/* Available Destinations */}
      <section className="section-band bg-surface-white">
        <div className="container">
          <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
            <div>
              <h2 className="h2 font-display fw-bold text-ink mb-1">Client Destinations</h2>
              <p className="small text-body-muted mb-0">
                Showing {filteredTrips.length} curated{' '}
                {filteredTrips.length === 1 ? 'destination' : 'destinations'}
              </p>
            </div>
            <div className="d-flex align-items-center gap-2">
              <select
                aria-label="Sort destinations"
                className="form-select form-select-sm rounded-pill px-3"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="featured">Sort: Featured</option>
                <option value="name-asc">Name: A to Z</option>
              </select>
              {(destinationFilter !== 'All' || region !== 'All' || style !== 'All') && (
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
              <h3 className="h4 font-display text-ink">No destinations match your current filter</h3>
              <p className="text-body-muted mb-3">
                Reset filters to view Bali, Dubai, Sri Lanka, Thailand, Vietnam, and Nepal.
              </p>
              <button type="button" className="btn-brand" onClick={resetAll}>
                Show All Destinations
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
                          <span className="badge-coral-pill">
                            {trip.id === 'thailand' ? `${trip.badge} • Featured Trip` : trip.badge}
                          </span>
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
                              {trip.country} • {trip.region}
                            </span>
                            <span className="small text-body-muted fw-semibold">{trip.code}</span>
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
                            <span className="small text-body-muted d-block">Custom Holiday</span>
                            <span className="small fw-bold text-coral-accent">
                              Enquire on WhatsApp
                            </span>
                          </div>
                          <div className="d-flex gap-2">
                            <a
                              href={WHATSAPP_URL}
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
                              Enquire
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
    </div>
  );
}
