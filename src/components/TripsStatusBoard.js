import React, { useEffect, useState } from 'react';
import { SCHEDULED_TRIPS } from '../data/travelData';
import { getTripStatus } from '../utils/tripStatus';
import TripStatusCard from './TripStatusCard';
import { Icon } from './Icons';

const STATUS_TABS = [
  { id: 'all', label: 'All Trips' },
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'ongoing', label: 'Ongoing' },
  { id: 'completed', label: 'Completed' }
];

export default function TripsStatusBoard({
  trips = SCHEDULED_TRIPS,
  currency = 'USD',
  onBookTrip
}) {
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    if (!trips || trips.length === 0) return;
    const timer = setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => clearInterval(timer);
  }, [trips]);

  if (!trips || trips.length === 0) return null;

  const upcomingTrips = [];
  const ongoingTrips = [];
  const completedTrips = [];

  trips.forEach((trip) => {
    const status = getTripStatus(trip, nowMs);
    if (status === 'upcoming') upcomingTrips.push(trip);
    else if (status === 'ongoing') ongoingTrips.push(trip);
    else completedTrips.push(trip);
  });

  const counts = {
    all: trips.length,
    upcoming: upcomingTrips.length,
    ongoing: ongoingTrips.length,
    completed: completedTrips.length
  };

  const showUpcoming = activeTab === 'all' || activeTab === 'upcoming';
  const showOngoing = activeTab === 'all' || activeTab === 'ongoing';
  const showCompleted = activeTab === 'all' || activeTab === 'completed';

  return (
    <section id="trip-schedule" className="section-band bg-surface-soft">
      <div className="container">
        <div className="row align-items-end mb-4 g-3">
          <div className="col-lg-6">
            <span className="eyebrow-pill mb-2">
              <Icon name="calendar" size={13} /> Live Trip Schedule & Status
            </span>
            <h2 className="section-heading mb-1">
              Departures <em>Timeline</em>
            </h2>
            <p className="text-body-muted mb-0">
              Track live countdowns for upcoming departures, currently active expeditions, and
              completed traveler archives.
            </p>
          </div>
          <div className="col-lg-6 d-flex flex-wrap justify-content-lg-end gap-2">
            {STATUS_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`filter-pill-btn ${activeTab === tab.id ? 'is-active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label} ({counts[tab.id]})
              </button>
            ))}
          </div>
        </div>

        {/* 1. UPCOMING TRIPS */}
        {showUpcoming && (
          <div className="mb-5" aria-label="Upcoming Trips Schedule">
            <div className="d-flex align-items-center justify-content-between mb-3 pb-2 border-bottom">
              <div className="d-flex align-items-center gap-2">
                <span className="status-pill status-pill-upcoming">Upcoming Trips</span>
                <span className="small text-body-muted">
                  Live countdown to departure
                </span>
              </div>
              <span className="small fw-bold text-ink">{upcomingTrips.length} Scheduled</span>
            </div>

            {upcomingTrips.length === 0 ? (
              <div className="p-4 rounded-3 bg-white border text-center small text-body-muted">
                All currently scheduled trips have departed. Check Ongoing Trips or contact us for
                upcoming seasonal dates.
              </div>
            ) : (
              <div className="row g-4">
                {upcomingTrips.map((trip) => (
                  <div key={trip.id} className="col-12 col-md-6 col-lg-4">
                    <TripStatusCard
                      trip={trip}
                      status="upcoming"
                      nowMs={nowMs}
                      currency={currency}
                      onBookTrip={onBookTrip}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 2. ONGOING TRIPS */}
        {showOngoing && (
          <div className="mb-5" aria-label="Ongoing Trips Schedule">
            <div className="d-flex align-items-center justify-content-between mb-3 pb-2 border-bottom">
              <div className="d-flex align-items-center gap-2">
                <span className="status-pill status-pill-ongoing">
                  <span className="status-live-dot" aria-hidden="true" /> Ongoing Trips
                </span>
                <span className="small text-body-muted">Currently exploring</span>
              </div>
              <span className="small fw-bold text-ink">{ongoingTrips.length} Active</span>
            </div>

            {ongoingTrips.length === 0 ? (
              <div className="p-4 rounded-3 bg-white border text-center small text-body-muted">
                No trips are currently underway right now.
              </div>
            ) : (
              <div className="row g-4">
                {ongoingTrips.map((trip) => (
                  <div key={trip.id} className="col-12 col-md-6 col-lg-4">
                    <TripStatusCard
                      trip={trip}
                      status="ongoing"
                      nowMs={nowMs}
                      currency={currency}
                      onBookTrip={onBookTrip}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 3. COMPLETED TRIPS */}
        {showCompleted && (
          <div aria-label="Completed Trips Schedule">
            <div className="d-flex align-items-center justify-content-between mb-3 pb-2 border-bottom">
              <div className="d-flex align-items-center gap-2">
                <span className="status-pill status-pill-completed">Completed Trips</span>
                <span className="small text-body-muted">Past journeys archive</span>
              </div>
              <span className="small fw-bold text-ink">{completedTrips.length} Completed</span>
            </div>

            {completedTrips.length === 0 ? (
              <div className="p-4 rounded-3 bg-white border text-center small text-body-muted">
                Completed journeys will appear here automatically once their end date passes.
              </div>
            ) : (
              <div className="row g-4">
                {completedTrips.map((trip) => (
                  <div key={trip.id} className="col-12 col-md-6 col-lg-4">
                    <TripStatusCard
                      trip={trip}
                      status="completed"
                      nowMs={nowMs}
                      currency={currency}
                      onBookTrip={onBookTrip}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
