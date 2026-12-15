import React, { useEffect, useState } from 'react';

const SESSION_KEY = 'travelik_preloader_seen';

export default function Preloader() {
  const [phase, setPhase] = useState(() => {
    if (typeof window === 'undefined') return 'done';
    const reduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return 'done';

    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === '1') {
        return 'done';
      }
    } catch {
      // Ignore storage access errors
    }
    return 'entering';
  });

  useEffect(() => {
    if (phase === 'done') return;
    const liftTimer = setTimeout(() => setPhase('lifting'), 750);
    const doneTimer = setTimeout(() => {
      try {
        window.sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // Ignore storage access errors
      }
      setPhase('done');
    }, 1350);
    return () => {
      clearTimeout(liftTimer);
      clearTimeout(doneTimer);
    };
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      className={`travelik-preloader ${phase === 'lifting' ? 'is-lifting' : ''}`}
      aria-hidden="true"
    >
      <div className="preloader-inner text-center">
        <img
          src={`${process.env.PUBLIC_URL}/images/logo/logo.jpeg`}
          alt="SUVVIHAR GLOBAL TOURS"
          className="brand-logo-preloader"
        />
        <div className="preloader-wordmark-mask">
          <span className="preloader-wordmark">SUVVIHAR GLOBAL TOURS</span>
        </div>
        <div className="preloader-tagline">Explore the World • Your Journey, Our Expertise</div>
      </div>
    </div>
  );
}
