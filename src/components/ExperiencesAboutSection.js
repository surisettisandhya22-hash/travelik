import React, { useEffect, useState } from 'react';
import { EXPERIENCES, STATS, TESTIMONIALS } from '../data/travelData';
import { useAnimatedCounter, useScrollReveal } from '../hooks/useScrollReveal';
import SmartImage from './SmartImage';
import { Icon } from './Icons';

function StatBox({ target, suffix, label, start }) {
  const count = useAnimatedCounter(target, start);
  return (
    <div className="col-6">
      <div className="about-stat-box h-100">
        <div className="display-6 font-display fw-bold text-coral-accent">
          {count}
          {suffix}
        </div>
        <div className="small text-body-muted mt-1">{label}</div>
      </div>
    </div>
  );
}

export default function ExperiencesAboutSection({ onOpenBooking, compactAbout = false }) {
  const [aboutRef, aboutVisible] = useScrollReveal();
  const [expRef, expVisible] = useScrollReveal();
  const [activeExpId, setActiveExpId] = useState(EXPERIENCES[0].id);
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);

  const activeExperience =
    EXPERIENCES.find((e) => e.id === activeExpId) || EXPERIENCES[0];
  const activeQuote = TESTIMONIALS.length > 0 ? TESTIMONIALS[activeTestimonialIdx] : null;

  useEffect(() => {
    if (TESTIMONIALS.length <= 1) return;
    const timer = setInterval(() => {
      setActiveTestimonialIdx((idx) => (idx + 1) % TESTIMONIALS.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {!compactAbout && (
        <section id="about" className="section-band bg-surface-white">
          <div className="container">
            <div
              ref={aboutRef}
              className={`row g-4 g-lg-5 align-items-center reveal-block ${
                aboutVisible ? 'is-visible' : ''
              }`}
            >
              <div className="col-lg-6">
                <div className="position-relative">
                  <div className="about-collage-card" style={{ height: '400px' }}>
                    <SmartImage
                      src="/images/gallery/bali/img3.jpeg"
                      alt="SUVVIHAR GLOBAL TOURS travel experiences"
                      className="w-100 h-100 object-fit-cover"
                    />
                    <div className="story-media-caption">
                      <span className="eyebrow-pill eyebrow-pill-hero mb-2 align-self-start">
                        SUVVIHAR GLOBAL TOURS
                      </span>
                      <div className="h4 font-display fw-bold text-white mb-0">
                        Travel More, Explore More!
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-6">
                <span className="eyebrow-pill mb-2">
                  <Icon name="compass" size={13} /> About SUVVIHAR GLOBAL TOURS
                </span>
                <h2 className="section-heading mb-3">
                  Where Transit Becomes <em>Pure Theatre.</em>
                </h2>
                <p className="text-body-muted mb-3">
                  At SUVVIHAR GLOBAL TOURS, we help you explore Bali, Dubai, Sri Lanka, Thailand,
                  Vietnam, and Nepal with travel plans tailored to your interests—taking care of
                  hotels, transfers, and travel arrangements so you can relax and enjoy your trip.
                </p>

                {STATS.length > 0 && (
                  <div className="row g-3 mb-4">
                    {STATS.map((stat) => (
                      <StatBox
                        key={stat.id}
                        target={stat.target}
                        suffix={stat.suffix}
                        label={stat.label}
                        start={aboutVisible}
                      />
                    ))}
                  </div>
                )}

                <button
                  type="button"
                  className="btn-brand"
                  onClick={() => onOpenBooking(null)}
                >
                  Speak With a Travel Architect <Icon name="arrow-right" size={16} />
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* EXPERIENCES & TESTIMONIALS */}
      <section id="experiences" className="section-band bg-surface-soft">
        <div className="container">
          <div
            ref={expRef}
            className={`row align-items-end mb-4 reveal-block ${expVisible ? 'is-visible' : ''}`}
          >
            <div className="col-lg-7">
              <span className="eyebrow-pill mb-2">
                <Icon name="sparkles" size={13} /> Global Travel Experiences
              </span>
              <h2 className="section-heading mb-2">
                Choose Your <em>Perspective</em>
              </h2>
              <p className="text-body-muted mb-0">
                Explore how SUVVIHAR GLOBAL TOURS plans travel across Bali, Dubai, Sri Lanka,
                Thailand, Vietnam, and Nepal.
              </p>
            </div>
          </div>

          <div className="row g-4 align-items-stretch">
            <div className="col-lg-6 d-flex flex-column gap-3">
              {EXPERIENCES.map((exp) => {
                const isActive = exp.id === activeExpId;
                return (
                  <div
                    key={exp.id}
                    className={`experience-card ${isActive ? 'is-active' : ''}`}
                    onClick={() => setActiveExpId(exp.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') setActiveExpId(exp.id);
                    }}
                  >
                    <div className="d-flex justify-content-between align-items-start gap-3">
                      <div className="d-flex gap-3">
                        <div className="brand-mark flex-shrink-0">
                          <Icon name={exp.icon} size={18} />
                        </div>
                        <div>
                          <div className="small text-teal-accent fw-bold text-uppercase">
                            {exp.subtitle}
                          </div>
                          <h3 className="h5 font-display fw-bold text-ink mb-1">{exp.title}</h3>
                          <p className="small text-body-muted mb-0">{exp.description}</p>
                        </div>
                      </div>
                      <span className="route-stop-chip flex-shrink-0">{exp.metric}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="col-lg-6 d-flex flex-column gap-3">
              <div
                className="position-relative rounded-4 overflow-hidden border shadow-sm flex-grow-1"
                style={{ minHeight: '280px' }}
              >
                <SmartImage
                  key={activeExperience.id}
                  src={activeExperience.image}
                  alt={activeExperience.title}
                  className="w-100 h-100 object-fit-cover"
                />
                <div className="story-media-caption">
                  <span className="eyebrow-pill eyebrow-pill-hero mb-2 align-self-start">
                    {activeExperience.metric}
                  </span>
                  <h3 className="h3 font-display fw-bold text-white mb-1">
                    {activeExperience.title}
                  </h3>
                  <p className="small text-white text-opacity-90 mb-0">
                    {activeExperience.description}
                  </p>
                </div>
              </div>

              {/* Traveler Testimonials Slider (shown when confirmed reviews exist) */}
              {activeQuote && (
                <div className="globe-control-card">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <span className="text-teal-accent small text-uppercase fw-bold">
                      Traveler Journals
                    </span>
                    <div className="d-flex align-items-center gap-1">
                      <button
                        type="button"
                        className="btn-outline-navy py-0 px-2 small"
                        onClick={() =>
                          setActiveTestimonialIdx(
                            (idx) => (idx - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                          )
                        }
                        aria-label="Previous testimonial"
                      >
                        ←
                      </button>
                      {TESTIMONIALS.map((t, idx) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setActiveTestimonialIdx(idx)}
                          className={`filter-pill-btn py-0 px-2 ${
                            idx === activeTestimonialIdx ? 'is-active' : ''
                          }`}
                          style={{ fontSize: '0.72rem' }}
                        >
                          0{idx + 1}
                        </button>
                      ))}
                      <button
                        type="button"
                        className="btn-outline-navy py-0 px-2 small"
                        onClick={() =>
                          setActiveTestimonialIdx((idx) => (idx + 1) % TESTIMONIALS.length)
                        }
                        aria-label="Next testimonial"
                      >
                        →
                      </button>
                    </div>
                  </div>

                  <div key={activeQuote.id} className="testimonial-slide-enter">
                    <p className="font-display fs-5 fst-italic text-ink mb-3">
                      “{activeQuote.quote}”
                    </p>

                    <div className="d-flex justify-content-between align-items-center small">
                      <div>
                        <strong className="text-ink d-block">{activeQuote.author}</strong>
                        <span className="text-body-muted">{activeQuote.origin}</span>
                      </div>
                      <span className="text-teal-accent fw-semibold">{activeQuote.trip}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
