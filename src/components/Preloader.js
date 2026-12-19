import React, { useEffect, useState } from 'react';
import AnimatedLogoLoader from './AnimatedLogoLoader';

export default function Preloader({ suppressed = false }) {
  const [phase, setPhase] = useState(() => {
    if (typeof window === 'undefined') return 'done';
    const reduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return 'done';
    return 'entering';
  });

  useEffect(() => {
    if (suppressed && phase !== 'done') {
      setPhase('done');
    }
  }, [suppressed, phase]);

  useEffect(() => {
    if (phase !== 'entering') return undefined;

    const liftTimer = setTimeout(() => setPhase('lifting'), 1550);
    const doneTimer = setTimeout(() => setPhase('done'), 2000);

    return () => {
      clearTimeout(liftTimer);
      clearTimeout(doneTimer);
    };
    // Run once on initial mount when entering; suppressed prop handles early exit.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      className={`travelik-preloader ${phase === 'lifting' ? 'is-lifting' : ''}`}
      data-testid="initial-brand-loader"
      aria-hidden="true"
    >
      <AnimatedLogoLoader />
    </div>
  );
}
