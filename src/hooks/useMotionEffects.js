import { useCallback, useEffect, useState } from 'react';

function canUseFineMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return fine && !reduced;
}

/**
 * Provides smooth 3D perspective tilt + specular sheen coordinates on desktop hover.
 */
export function useTilt3D(maxDeg = 7) {
  const [style, setStyle] = useState({});

  const onMouseMove = useCallback(
    (e) => {
      if (!canUseFineMotion()) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rotY = (px - 0.5) * maxDeg * 2;
      const rotX = (0.5 - py) * maxDeg * 2;
      setStyle({
        transform: `perspective(950px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(
          2
        )}deg) translateY(-6px)`,
        '--shine-x': `${(px * 100).toFixed(1)}%`,
        '--shine-y': `${(py * 100).toFixed(1)}%`
      });
    },
    [maxDeg]
  );

  const onMouseLeave = useCallback(() => {
    setStyle({});
  }, []);

  return { style, onMouseMove, onMouseLeave };
}

/**
 * Provides subtle magnetic cursor pull for desktop buttons.
 */
export function useMagnetic(strength = 8) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const onMouseMove = useCallback(
    (e) => {
      if (!canUseFineMotion()) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const dx = ((e.clientX - rect.left) / rect.width - 0.5) * strength * 2;
      const dy = ((e.clientY - rect.top) / rect.height - 0.5) * strength * 2;
      setOffset({ x: dx, y: dy });
    },
    [strength]
  );

  const onMouseLeave = useCallback(() => {
    setOffset({ x: 0, y: 0 });
  }, []);

  const magneticStyle =
    offset.x === 0 && offset.y === 0
      ? undefined
      : { transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)` };

  return { magneticStyle, onMouseMove, onMouseLeave };
}

/**
 * Tracks normalized scroll progress [0..1] for an element's entry/exit.
 */
export function useHeroScrollEffect() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    ) {
      return;
    }

    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight || 800;
      const p = Math.min(1, Math.max(0, window.scrollY / (vh * 0.95)));
      setProgress(p);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return progress;
}
