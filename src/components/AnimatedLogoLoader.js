import React from 'react';

export default function AnimatedLogoLoader({ compact = false, label = 'Loading Suvihar Global Tours' }) {
  return (
    <div
      className={`animated-logo-loader text-center ${compact ? 'is-compact' : ''}`}
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      <div className="loader-globe-stage">
        {/* Subtle Rotating Wireframe Globe */}
        <svg
          className="loader-globe-svg"
          viewBox="0 0 220 220"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="loaderGlobeBg" cx="50%" cy="45%" r="50%">
              <stop offset="0%" stopColor="rgba(14, 165, 233, 0.14)" />
              <stop offset="70%" stopColor="rgba(10, 77, 163, 0.06)" />
              <stop offset="100%" stopColor="rgba(10, 77, 163, 0)" />
            </radialGradient>
            <linearGradient id="loaderGoldTrail" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(245, 158, 11, 0)" />
              <stop offset="55%" stopColor="rgba(245, 158, 11, 0.55)" />
              <stop offset="100%" stopColor="rgba(217, 119, 6, 0.95)" />
            </linearGradient>
          </defs>

          <circle cx="110" cy="110" r="88" fill="url(#loaderGlobeBg)" />

          <g className="loader-globe-lines">
            <circle cx="110" cy="110" r="78" stroke="rgba(10, 77, 163, 0.18)" strokeWidth="1.2" />
            <ellipse cx="110" cy="110" rx="48" ry="78" stroke="rgba(14, 165, 233, 0.22)" strokeWidth="1.1" />
            <ellipse cx="110" cy="110" rx="22" ry="78" stroke="rgba(14, 165, 233, 0.16)" strokeWidth="1" />
            <ellipse cx="110" cy="110" rx="78" ry="28" stroke="rgba(10, 77, 163, 0.15)" strokeWidth="1" />
            <line x1="32" y1="110" x2="188" y2="110" stroke="rgba(10, 77, 163, 0.16)" strokeWidth="1" />
          </g>

          {/* Curved Flight Path & Moving Gold Trail */}
          <g transform="rotate(-18 110 110)">
            <ellipse
              cx="110"
              cy="110"
              rx="98"
              ry="42"
              stroke="rgba(245, 158, 11, 0.22)"
              strokeWidth="1.25"
              strokeDasharray="4 6"
            />
            <ellipse
              className="loader-flight-trail"
              cx="110"
              cy="110"
              rx="98"
              ry="42"
              pathLength="100"
              stroke="url(#loaderGoldTrail)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </g>
        </svg>

        {/* Orbiting Airplane */}
        <div className="loader-flight-orbit-plane" aria-hidden="true">
          <div className="loader-plane-spinner">
            <div className="loader-plane-icon-wrap">
              <svg viewBox="0 0 24 24" className="loader-plane-svg">
                <path
                  d="M21 12L14 9.5L9 3.5H7.2L10.2 9.5L4.8 10.6L3 8.2H1.8L3 12L1.8 15.8H3L4.8 13.4L10.2 14.5L7.2 20.5H9L14 14.5L21 12Z"
                  fill="currentColor"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Official SUVIHAR GLOBAL Tours Logo */}
        <div className="preloader-logo-stage">
          <span className="preloader-logo-halo" aria-hidden="true" />
          <img
            src={`${process.env.PUBLIC_URL}/images/logo/logo.jpeg`}
            alt="Suvihar Global Tours"
            className="brand-logo-preloader"
          />
        </div>
      </div>

      <div className="preloader-wordmark-mask">
        <span className="preloader-wordmark">Suvihar Global Tours</span>
      </div>
      <div className="preloader-tagline">Explore the World • Your Journey, Our Expertise</div>

      <div className="loader-progress-track" aria-hidden="true">
        <span className="loader-progress-bar" />
      </div>
    </div>
  );
}
