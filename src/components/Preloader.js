import React, { useEffect, useState } from 'react';
import { Icon } from './Icons';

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
        <div className="preloader-arc-wrap mb-3">
          <svg viewBox="0 0 180 60" className="preloader-arc-svg">
            <path
              d="M 12 46 Q 90 -8 168 46"
              fill="none"
              stroke="rgba(229,185,110,0.9)"
              strokeWidth="2"
              strokeDasharray="220"
              className="preloader-arc-path"
            />
          </svg>
          <div className="preloader-compass">
            <Icon name="compass" size={26} />
          </div>
        </div>
        <div className="preloader-wordmark-mask">
          <span className="preloader-wordmark">TRAVELIK</span>
        </div>
        <div className="preloader-tagline">Every Window Opens a New Adventure</div>
      </div>
    </div>
  );
}
