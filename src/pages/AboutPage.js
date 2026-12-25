import React from 'react';
import { EXPERIENCES, FOUNDER_PROFILE, STATS, WHY_CHOOSE_US } from '../data/travelData';
import { useAnimatedCounter, useScrollReveal } from '../hooks/useScrollReveal';
import FaqSection from '../components/FaqSection';
import SmartImage from '../components/SmartImage';
import { Icon } from '../components/Icons';

function CounterCard({ target, suffix, label, start }) {
  const value = useAnimatedCounter(target, start);
  return (
    <div className="col-6 col-md-3">
      <div className="about-stat-box text-center h-100">
        <div className="display-5 font-display fw-bold text-coral-accent">
          {value}
          {suffix}
        </div>
        <div className="small text-body-muted mt-1">{label}</div>
      </div>
    </div>
  );
}

export default function AboutPage({ onOpenBooking, onNavigate, onSelectGalleryDestination }) {
  const [heroRef, heroVisible] = useScrollReveal();
  const [founderRef, founderVisible] = useScrollReveal();
  const [statsRef, statsVisible] = useScrollReveal();
  const [whyRef, whyVisible] = useScrollReveal();

  return (
    <div className="page-transition-enter">
      {/* About Hero Banner */}
      <section className="inner-page-hero">
        <div className="container">
          <div
            ref={heroRef}
            className={`row g-4 g-lg-5 align-items-center reveal-block ${
              heroVisible ? 'is-visible' : ''
            }`}
          >
            <div className="col-lg-6">
              <span className="eyebrow-pill mb-2">
                <Icon name="compass" size={13} /> About Suvihar Global Tours
              </span>
              <h1 className="section-heading mb-3">
                About <em>Us</em>
              </h1>
              <p className="lead text-ink mb-3">
                At <strong>Suvihar Global Tours</strong>, we help you explore beautiful destinations
                such as Bali, Dubai, Sri Lanka, Thailand, Vietnam, and Nepal with travel plans
                tailored to your interests and needs.
              </p>
              <p className="text-body-muted mb-3">
                Whether you&apos;re planning a solo adventure, a family holiday, or a group tour,
                we&apos;re here to make your travel planning simple and enjoyable.
              </p>
              <p className="fw-bold text-teal-accent mb-4">
                Suvihar Global Tours – Travel More, Explore More!
              </p>
              <div className="d-flex flex-wrap gap-3">
                <button
                  type="button"
                  className="btn-brand"
                  onClick={() => onNavigate('trips')}
                >
                  Explore Available Trips <Icon name="arrow-right" size={16} />
                </button>
                <button
                  type="button"
                  className="btn-outline-navy"
                  onClick={() => onOpenBooking(null)}
                >
                  Plan With a Curator
                </button>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="about-collage-card" style={{ height: '380px' }}>
                <SmartImage
                  src="/images/gallery/nepal/img1.jpeg"
                  alt="Suvihar Global Tours Himalayan and international destinations"
                  priority
                  className="w-100 h-100 object-fit-cover"
                />
                <div className="story-media-caption">
                  <span className="eyebrow-pill eyebrow-pill-hero mb-2 align-self-start">
                    Suvihar Global Tours
                  </span>
                  <h2 className="h4 font-display fw-bold text-white mb-0">
                    Bali • Dubai • Sri Lanka • Thailand • Vietnam • Nepal
                  </h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Animated Milestones */}
      {STATS.length > 0 && (
        <section className="section-band-sm bg-surface-white">
          <div className="container">
            <div
              ref={statsRef}
              className={`row g-3 reveal-block ${statsVisible ? 'is-visible' : ''}`}
            >
              {STATS.map((s) => (
                <CounterCard
                  key={s.id}
                  target={s.target}
                  suffix={s.suffix}
                  label={s.label}
                  start={statsVisible}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Meet Our Founder */}
      <section className="section-band bg-surface-white" aria-label="Meet Our Founder">
        <div className="container">
          <div
            ref={founderRef}
            className={`row g-4 g-lg-5 align-items-center reveal-block ${
              founderVisible ? 'is-visible' : ''
            }`}
          >
            <div className="col-lg-5">
              <div className="founder-photo-card">
                <SmartImage
                  src={FOUNDER_PROFILE.image}
                  alt={FOUNDER_PROFILE.imageAlt}
                  className="founder-photo-img"
                />
                <div className="founder-photo-caption">
                  <span className="eyebrow-pill eyebrow-pill-hero mb-1 align-self-start">
                    {FOUNDER_PROFILE.role}
                  </span>
                  <div className="h4 font-display fw-bold text-white mb-0">
                    {FOUNDER_PROFILE.name}
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-7">
              <span className="eyebrow-pill founder-eyebrow mb-2">
                <Icon name="award" size={13} /> Leadership &amp; Vision
              </span>
              <h2 className="section-heading mb-2">
                Meet Our <em>Founder</em>
              </h2>
              <h3 className="h4 font-display fw-bold text-ink mb-1">
                {FOUNDER_PROFILE.name}
              </h3>
              <p className="fw-semibold text-teal-accent mb-3">{FOUNDER_PROFILE.role}</p>

              <p className="text-body-muted mb-3">
                Sumanth Sade is an M.Tech graduate and the founder of Suvihar Global Tours. He
                introduced Amalapuram&apos;s first digital marketing company,{' '}
                <strong className="text-ink">S Markitech Global</strong>, bringing digital marketing
                services to the local and global business community.
              </p>
              {FOUNDER_PROFILE.paragraphs.slice(1).map((paragraph, idx) => (
                <p key={idx} className="text-body-muted mb-3">
                  {paragraph}
                </p>
              ))}

              <blockquote className="founder-quote-box mb-0">
                <p className="mb-0 fw-bold text-ink">{FOUNDER_PROFILE.quote}</p>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section className="section-band bg-surface-soft" aria-label="Signature Suvihar Global Tours Services">
        <div className="container">
          <div className="text-center mx-auto mb-4 pb-2" style={{ maxWidth: '640px' }}>
            <span className="eyebrow-pill mb-2">
              <Icon name="sparkles" size={13} /> What We Craft
            </span>
            <h2 className="section-heading mb-2">
              Signature Suvihar Global Tours <em>Services</em>
            </h2>
            <p className="text-body-muted mb-0">
              Tailored travel planning for solo adventures, family holidays, and group tours across
              our six destinations.
            </p>
          </div>

          <div className="row g-4">
            {EXPERIENCES.map((service) => {
              const isFeatured = service.id === 'exp-thailand';
              return (
                <div key={service.id} className="col-12 col-md-6 col-lg-4">
                  <article className={`craft-service-card h-100 ${isFeatured ? 'is-featured' : ''}`}>
                    <SmartImage
                      src={service.image}
                      alt={`${service.metric} — ${service.title}`}
                      className="craft-service-bg"
                    />
                    <div className="craft-service-overlay" aria-hidden="true" />
                    <div className="craft-service-content">
                      <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
                        <div className="d-flex flex-wrap align-items-center gap-2 min-w-0">
                          <span className="craft-service-dest-badge">{service.metric}</span>
                          {isFeatured && (
                            <span className="craft-service-featured-badge">
                              <Icon name="sparkles" size={11} /> FEATURED DESTINATION
                            </span>
                          )}
                        </div>
                        <span className="craft-service-icon" aria-hidden="true">
                          <Icon name={service.icon} size={17} />
                        </span>
                      </div>

                      <div className="mt-auto">
                        <div className="craft-service-kicker">{service.subtitle}</div>
                        <h3 className="craft-service-title">{service.title}</h3>
                        <p className="craft-service-desc mb-0">{service.description}</p>
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Travelers Choose Us */}
      <section className="section-band bg-surface-aqua">
        <div className="container">
          <div
            ref={whyRef}
            className={`row align-items-end mb-4 reveal-block ${whyVisible ? 'is-visible' : ''}`}
          >
            <div className="col-lg-8">
              <span className="eyebrow-pill mb-2">
                <Icon name="shield" size={13} /> The Suvihar Global Tours Difference
              </span>
              <h2 className="section-heading mb-0">
                Why Travelers <em>Choose Us</em>
              </h2>
            </div>
          </div>

          <div className="row g-4">
            {WHY_CHOOSE_US.map((item) => (
              <div key={item.id} className="col-12 col-sm-6 col-lg-3">
                <div className="globe-control-card h-100">
                  <div className="brand-mark mb-3">
                    <Icon name={item.icon} size={20} />
                  </div>
                  <h3 className="h5 font-display fw-bold text-ink mb-2">{item.title}</h3>
                  <p className="small text-body-muted mb-0">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqSection onSelectDestination={onSelectGalleryDestination} />
    </div>
  );
}
