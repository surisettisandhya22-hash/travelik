import React, { useState } from 'react';
import { DESTINATIONS } from '../data/travelData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SmartImage from './SmartImage';
import { Icon } from './Icons';

export default function WindowPortalSection({
  activeWindowId,
  onChangeWindowId,
  onOpenDestination,
  onBookDestination
}) {
  const [sectionRef, isVisible] = useScrollReveal();
  const [mode, setMode] = useState('aircraft');
  const [shadePercent, setShadePercent] = useState(14);

  const currentDest =
    DESTINATIONS.find((d) => d.id === activeWindowId) || DESTINATIONS[0];

  const telemetry =
    mode === 'aircraft'
      ? {
          vehicle: 'TRAVELIK DREAMLINER • SEAT 1A',
          stats: 'ALT 38,000 FT • MACH 0.84'
        }
      : {
          vehicle: 'PANORAMIC ALPINE EXPRESS • CAR 01',
          stats: 'ELEV 1,840 M • 78 KM/H'
        };

  return (
    <section id="window-portal" className="section-band bg-surface-white">
      <div className="container">
        <div
          ref={sectionRef}
          className={`window-stage reveal-block ${isVisible ? 'is-visible' : ''}`}
        >
          <div className="row g-4 g-lg-5 align-items-center">
            {/* Left / Interactive Window Frame */}
            <div className="col-lg-6">
              <div className="d-flex justify-content-center gap-2 mb-4">
                <button
                  type="button"
                  className={`filter-pill-btn d-inline-flex align-items-center gap-2 ${
                    mode === 'aircraft' ? 'is-active' : ''
                  }`}
                  onClick={() => setMode('aircraft')}
                >
                  <Icon name="plane" size={15} />
                  Aircraft Window
                </button>
                <button
                  type="button"
                  className={`filter-pill-btn d-inline-flex align-items-center gap-2 ${
                    mode === 'train' ? 'is-active' : ''
                  }`}
                  onClick={() => setMode('train')}
                >
                  <Icon name="train" size={15} />
                  Scenic Train Window
                </button>
              </div>

              <div className={`cabin-wall-bezel mode-${mode}`}>
                <div className="window-aperture">
                  <SmartImage
                    key={currentDest.id}
                    src={currentDest.image}
                    alt={`${currentDest.name} seen through TRAVELIK ${mode} window`}
                    className="window-scenery-img"
                  />

                  {mode === 'aircraft' ? (
                    <div className="window-cloud-layer" />
                  ) : (
                    <div className="train-passing-poles" />
                  )}

                  <div className="window-glass-reflection" />

                  <div
                    className="window-shade"
                    style={{ height: `${shadePercent}%` }}
                    onClick={() => setShadePercent((p) => (p > 40 ? 10 : 55))}
                    title="Click or use slider to adjust window blind"
                  >
                    <div className="window-shade-handle" />
                  </div>

                  <div className="window-hud-badge d-flex justify-content-between align-items-center">
                    <div>
                      <div
                        className="text-warning fw-bold"
                        style={{ fontSize: '0.66rem', letterSpacing: '0.08em' }}
                      >
                        {telemetry.vehicle}
                      </div>
                      <div className="fw-semibold">{currentDest.name}</div>
                    </div>
                    <div className="text-end text-white text-opacity-75" style={{ fontSize: '0.7rem' }}>
                      <div>{telemetry.stats}</div>
                      <div>{currentDest.temperature}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive Window Blind Control */}
              <div className="mt-4 mx-auto" style={{ maxWidth: '400px' }}>
                <div className="d-flex justify-content-between align-items-center small text-body-muted mb-1">
                  <span>Window Blind Control</span>
                  <span className="text-teal-accent fw-bold">{100 - shadePercent}% Open View</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="82"
                  value={shadePercent}
                  onChange={(e) => setShadePercent(Number(e.target.value))}
                  className="form-range"
                  aria-label="Adjust window shade height"
                />
                <div className="d-flex justify-content-between gap-2 mt-1">
                  <button
                    type="button"
                    className="btn-outline-navy py-1 px-3 small"
                    onClick={() => setShadePercent(0)}
                  >
                    Full Panorama
                  </button>
                  <button
                    type="button"
                    className="btn-outline-navy py-1 px-3 small"
                    onClick={() => setShadePercent(35)}
                  >
                    Golden Shade
                  </button>
                  <button
                    type="button"
                    className="btn-outline-navy py-1 px-3 small"
                    onClick={() => setShadePercent(76)}
                  >
                    Cabin Rest
                  </button>
                </div>
              </div>
            </div>

            {/* Right / Narrative & Destination Window Switcher */}
            <div className="col-lg-6">
              <span className="eyebrow-pill mb-2">
                <Icon name="window" size={13} /> Every Window Opens a New Adventure
              </span>
              <h2 className="section-heading mb-3">
                Step Inside the <em>Portal Frame.</em>
              </h2>
              <p className="text-body-muted mb-4">
                Whether cruising at 38,000 feet above coral lagoons or winding along brass-trimmed
                alpine rails, every TRAVELIK journey begins with the thrill of lifting your shade
                onto an unforgettable horizon.
              </p>

              <div className="p-3 rounded-4 border bg-light mb-4">
                <div className="small text-teal-accent text-uppercase fw-bold mb-1">
                  Active Window Telemetry
                </div>
                <div className="fw-bold text-ink mb-1">{currentDest.windowCaption}</div>
                <div className="small text-body-muted">{currentDest.description}</div>
              </div>

              <div className="small text-uppercase text-body-muted fw-bold mb-2">
                Select Horizon Outside Your Window
              </div>
              <div className="row g-2 mb-4">
                {DESTINATIONS.slice(0, 6).map((dest) => {
                  const active = dest.id === currentDest.id;
                  return (
                    <div key={dest.id} className="col-6 col-sm-4">
                      <button
                        type="button"
                        onClick={() => onChangeWindowId(dest.id)}
                        className={`window-dest-btn ${active ? 'is-active' : ''}`}
                      >
                        <div className="d-flex align-items-center gap-2">
                          <SmartImage
                            src={dest.image}
                            alt={dest.name}
                            width="34"
                            height="34"
                            className="rounded-2 object-fit-cover flex-shrink-0"
                          />
                          <div className="overflow-hidden">
                            <div className="small fw-bold text-truncate text-ink">
                              {dest.name.split(' ')[0]}
                            </div>
                            <div style={{ fontSize: '0.68rem' }} className="text-teal-accent fw-bold">
                              {dest.code}
                            </div>
                          </div>
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="d-flex flex-wrap gap-3">
                <button
                  type="button"
                  className="btn-brand"
                  onClick={() => onOpenDestination(currentDest)}
                >
                  Explore {currentDest.name} <Icon name="arrow-right" size={16} />
                </button>
                <button
                  type="button"
                  className="btn-outline-navy"
                  onClick={() => onBookDestination(currentDest)}
                >
                  Reserve Window Seat
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
