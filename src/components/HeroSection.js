import React, { useEffect, useRef, useState } from 'react';
import { DESTINATIONS } from '../data/travelData';
import { useHeroScrollEffect, useMagnetic } from '../hooks/useMotionEffects';
import SmartImage from './SmartImage';
import { Icon } from './Icons';

const HERO_SCENES = DESTINATIONS;

const HEADLINE_WORDS = [
  { text: 'Welcome', italic: false },
  { text: 'to', italic: false },
  { text: 'SUVIHAR', italic: true },
  { text: 'GLOBAL', italic: true },
  { text: 'Tours!', italic: true }
];

export default function HeroSection({
  currency = 'USD',
  onSearchSubmit,
  onSelectDestination,
  onViewThailandPackages
}) {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [query, setQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [departureMonth, setDepartureMonth] = useState('Flexible Dates');
  const [travelStyle, setTravelStyle] = useState('All');
  const [travelers, setTravelers] = useState(2);

  const heroRef = useRef(null);
  const canvasRef = useRef(null);
  const inViewRef = useRef(true);

  const scrollProgress = useHeroScrollEffect();
  const primaryMag = useMagnetic(5);
  const secondaryMag = useMagnetic(4);

  const activeScene = HERO_SCENES[sceneIdx];

  const suggestions = DESTINATIONS.filter(
    (d) =>
      !query.trim() ||
      d.name.toLowerCase().includes(query.toLowerCase()) ||
      d.country.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 4);

  // Pause hero slide & canvas loop when scrolled out of view
  useEffect(() => {
    const el = heroRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      if (inViewRef.current) {
        setSceneIdx((prev) => (prev + 1) % HERO_SCENES.length);
      }
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  // Pure JS Canvas floating atmospheric particles (paused offscreen, fewer on mobile)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let animId;

    const count = window.innerWidth < 768 ? 16 : 32;
    const particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.8 + (i % 3) * 0.65,
      vx: (Math.random() - 0.5) * 0.00016,
      vy: -0.00014 - Math.random() * 0.00022,
      alpha: 0.25 + Math.random() * 0.45
    }));

    const resize = () => {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const tick = () => {
      if (inViewRef.current) {
        const w = canvas.width;
        const h = canvas.height;
        ctx.clearRect(0, 0, w, h);

        particles.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -0.02) p.y = 1.02;
          if (p.x < -0.02) p.x = 1.02;
          if (p.x > 1.02) p.x = -0.02;

          ctx.beginPath();
          ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 245, 220, ${p.alpha})`;
          ctx.fill();
        });
      }
      animId = requestAnimationFrame(tick);
    };
    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const handleMouseMove = (e) => {
    if (window.innerWidth < 992) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * -14, y: ny * -10 });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearchSubmit({ query, departureMonth, travelStyle, travelers });
  };

  const heroExitStyle =
    scrollProgress > 0
      ? {
          transform: `scale(${(1 - scrollProgress * 0.025).toFixed(4)})`,
          borderBottomLeftRadius: `${Math.round(scrollProgress * 28)}px`,
          borderBottomRightRadius: `${Math.round(scrollProgress * 28)}px`
        }
      : undefined;

  return (
    <header
      ref={heroRef}
      id="hero"
      className="hero-section"
      style={heroExitStyle}
      onMouseMove={handleMouseMove}
    >
      {/* Crossfading Cinematic Backdrop */}
      {HERO_SCENES.map((scene, idx) => (
        <div
          key={scene.id}
          className="hero-backdrop-layer"
          style={{
            opacity: idx === sceneIdx ? 1 : 0,
            transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`
          }}
        >
          <SmartImage
            src={scene.image}
            alt={scene.name}
            priority={idx === 0}
            className="hero-backdrop-img"
          />
        </div>
      ))}

      <div className="hero-vignette" />
      <canvas ref={canvasRef} className="hero-particles-canvas" />

      {/* Passing Cinematic Airplane + SVG Contrail Arc */}
      <div className="hero-flight-layer" aria-hidden="true">
        <svg viewBox="0 0 1200 320" className="hero-flight-svg" preserveAspectRatio="none">
          <defs>
            <linearGradient id="contrailGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(255,255,255,0)" />
              <stop offset="55%" stopColor="rgba(253,230,138,0.55)" />
              <stop offset="100%" stopColor="rgba(186,230,253,0.9)" />
            </linearGradient>
          </defs>
          <path
            d="M -40 270 Q 520 120 1240 42"
            fill="none"
            stroke="url(#contrailGrad)"
            strokeWidth="2"
            strokeDasharray="10 8"
            className="hero-contrail-path"
          />
        </svg>
        <div className="hero-passing-plane">
          <Icon name="plane" size={22} />
        </div>
      </div>

      {/* Main Hero Copy & Floating Light Card */}
      <div className="container hero-content my-auto py-3">
        <div className="row align-items-center g-4">
          <div className="col-lg-8">
            <div className="hero-tagline-bar mb-3">
              <Icon name="sparkles" size={14} />
              <span>Suvihar Global Tours</span>
            </div>

            <h1 className="hero-title mb-3" aria-label="Welcome to SUVIHAR GLOBAL Tours!">
              {HEADLINE_WORDS.map((word, idx) => (
                <span key={`${word.text}-${idx}`} className="word-mask-wrap me-2 me-md-3">
                  <span
                    className={`word-mask-inner ${word.italic ? 'is-italic-gold' : ''}`}
                    style={{ animationDelay: `${0.08 + idx * 0.065}s` }}
                  >
                    {word.text}
                  </span>
                </span>
              ))}
            </h1>

            <div className="hero-subcopy-reveal mb-4" style={{ maxWidth: '610px' }}>
              <p className="lead text-white mb-2" style={{ opacity: 0.96 }}>
                Planning your next international holiday? We&apos;re here to make your travel
                experience simple, smooth, and memorable.
              </p>
              <p className="text-white mb-2" style={{ fontSize: '0.96rem', opacity: 0.9 }}>
                Explore exciting destinations like Thailand, Dubai, Nepal, Vietnam, and Bali with
                travel plans designed around your interests and preferences.
              </p>
              <p className="text-white mb-2" style={{ fontSize: '0.96rem', opacity: 0.9 }}>
                Whether you&apos;re planning a solo adventure, a romantic getaway, or a group tour,
                Suvihar Global Tours is here to help you plan your journey.
              </p>
              <p className="fw-bold mb-0" style={{ color: '#fde68a', fontSize: '1rem' }}>
                Your Next Journey Begins with Suvihar Global Tours!
              </p>
            </div>

            {/* Scenic Vista Switcher Pills */}
            <div className="d-flex flex-wrap align-items-center gap-2 mb-4">
              <span className="small text-white text-opacity-75 me-1">Live Vista:</span>
              {HERO_SCENES.map((scene, idx) => (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => setSceneIdx(idx)}
                  className={`scenic-pill ${idx === sceneIdx ? 'is-active' : ''}`}
                >
                  {scene.name.split('&')[0].trim()}
                </button>
              ))}
            </div>

            <div className="d-flex flex-wrap gap-3">
              <a
                href="#packages"
                className="btn-brand magnetic-btn"
                data-cursor="THAILAND"
                style={primaryMag.magneticStyle}
                onMouseMove={primaryMag.onMouseMove}
                onMouseLeave={primaryMag.onMouseLeave}
                onClick={(e) => {
                  if (onViewThailandPackages) {
                    e.preventDefault();
                    onViewThailandPackages();
                  }
                }}
              >
                Thailand Packages <Icon name="arrow-right" size={16} />
              </a>
              <a
                href="#globe"
                className="btn-hero-ghost"
                data-cursor="FLY"
              >
                Launch 3D Flight Globe <Icon name="globe" size={16} />
              </a>
              <a
                href="#window-portal"
                className="btn-hero-ghost magnetic-btn"
                data-cursor="VIEW"
                style={secondaryMag.magneticStyle}
                onMouseMove={secondaryMag.onMouseMove}
                onMouseLeave={secondaryMag.onMouseLeave}
              >
                Enter Window Portal <Icon name="window" size={16} />
              </a>
            </div>
          </div>

          {/* Crisp White Floating Preview Card */}
          <div className="col-lg-4 d-none d-lg-block">
            <div className="hero-floating-card" data-cursor="EXPLORE">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="eyebrow-pill py-1 px-2">Now Framing</span>
                <span className="small text-teal-accent fw-bold">{activeScene.code}</span>
              </div>

              <div className="rounded-3 overflow-hidden mb-3" style={{ height: '150px' }}>
                <SmartImage
                  src={activeScene.image}
                  alt={activeScene.name}
                  className="w-100 h-100 object-fit-cover"
                />
              </div>

              <h2 className="h4 font-display text-ink fw-bold mb-1">{activeScene.name}</h2>
              <p className="small text-body-muted mb-3">{activeScene.tagline}</p>

              <div className="d-flex justify-content-between align-items-center pt-2 border-top">
                <div>
                  <div className="small text-body-muted">{activeScene.country}</div>
                  <div className="fw-bold text-coral-accent small">Custom Travel Plan</div>
                </div>
                <button
                  type="button"
                  className="btn-teal py-1 px-3 small"
                  onClick={() => onSelectDestination(activeScene)}
                >
                  Inspect Vista
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* White Floating Travel Search Interface */}
      <div className="container hero-content pt-2">
        <form onSubmit={handleSubmit} className="search-dock-white">
          <div className="row g-2 g-lg-3 align-items-center">
            <div className="col-12 col-md-6 col-lg-3 position-relative">
              <div className="search-field-box">
                <label htmlFor="heroSearchDest" className="search-field-label">
                  <Icon name="map-pin" size={12} /> Destination
                </label>
                <input
                  id="heroSearchDest"
                  type="text"
                  autoComplete="off"
                  className="search-clean-input"
                  placeholder="Bali, Dubai, Sri Lanka, Thailand, Vietnam, Nepal..."
                  value={query}
                  onFocus={() => setShowSuggestions(true)}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 180)}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setShowSuggestions(true);
                  }}
                />
              </div>

              {showSuggestions && suggestions.length > 0 && (
                <div className="search-autocomplete-menu">
                  {suggestions.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="search-autocomplete-item"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        setQuery(item.name);
                        setShowSuggestions(false);
                      }}
                    >
                      <SmartImage
                        src={item.image}
                        alt={item.name}
                        width="38"
                        height="30"
                        className="rounded-2 object-fit-cover flex-shrink-0"
                      />
                      <div className="text-start overflow-hidden flex-grow-1">
                        <div className="small fw-semibold text-ink text-truncate">
                          {item.name}
                        </div>
                        <div style={{ fontSize: '0.7rem' }} className="text-body-muted">
                          {item.country}
                        </div>
                      </div>
                      <span className="small fw-bold text-coral-accent">Explore</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="col-6 col-md-4 col-lg-2">
              <div className="search-field-box">
                <label htmlFor="heroSearchDate" className="search-field-label">
                  <Icon name="calendar" size={12} /> Window
                </label>
                <select
                  id="heroSearchDate"
                  className="search-clean-select"
                  value={departureMonth}
                  onChange={(e) => setDepartureMonth(e.target.value)}
                >
                  <option value="Flexible Dates">Flexible Dates</option>
                  <option value="2026">2026</option>
                  <option value="2027">2027</option>
                </select>
              </div>
            </div>

            <div className="col-6 col-md-4 col-lg-3">
              <div className="search-field-box">
                <label htmlFor="heroSearchStyle" className="search-field-label">
                  <Icon name="compass" size={12} /> Experience Style
                </label>
                <select
                  id="heroSearchStyle"
                  className="search-clean-select"
                  value={travelStyle}
                  onChange={(e) => setTravelStyle(e.target.value)}
                >
                  <option value="All">All Destinations</option>
                  <option value="Island Escape">Island Escape</option>
                  <option value="City & Desert">City &amp; Desert</option>
                  <option value="Scenic & Culture">Scenic &amp; Culture</option>
                  <option value="Beaches & City">Beaches &amp; City</option>
                  <option value="Nature & Culture">Nature &amp; Culture</option>
                  <option value="Himalayan Heritage">Himalayan Heritage</option>
                </select>
              </div>
            </div>

            <div className="col-12 col-sm-6 col-md-4 col-lg-2">
              <div className="search-field-box">
                <span className="search-field-label">
                  <Icon name="users" size={12} /> Travelers
                </span>
                <div className="d-flex align-items-center justify-content-between">
                  <span className="fw-semibold small text-ink">{travelers} Guests</span>
                  <div className="d-flex gap-1">
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-secondary py-0 px-2"
                      onClick={() => setTravelers((t) => Math.max(1, t - 1))}
                      aria-label="Decrease travelers"
                    >
                      −
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-secondary py-0 px-2"
                      onClick={() => setTravelers((t) => Math.min(10, t + 1))}
                      aria-label="Increase travelers"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-12 col-sm-6 col-md-12 col-lg-2 d-grid">
              <button type="submit" className="btn-brand py-2">
                <Icon name="search" size={16} /> Find Routes
              </button>
            </div>
          </div>
        </form>
      </div>
    </header>
  );
}
