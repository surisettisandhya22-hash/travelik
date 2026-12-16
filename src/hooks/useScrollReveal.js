import { useEffect, useRef, useState } from 'react';

/**
 * Attaches an IntersectionObserver to reveal elements with smooth CSS transitions
 * once they enter the viewport. Respects prefers-reduced-motion.
 */
export function useScrollReveal({ threshold = 0.02, rootMargin = '0px 0px -10px 0px' } = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const checkInViewport = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 1.05 && rect.bottom > -20) {
        setIsVisible(true);
        return true;
      }
      return false;
    };

    if (checkInViewport()) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    window.addEventListener('scroll', checkInViewport, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', checkInViewport);
    };
  }, [threshold, rootMargin]);

  return [ref, isVisible];
}

/**
 * Smoothly animates a number from 0 to `target` when `start` becomes true.
 */
export function useAnimatedCounter(target, start, duration = 1500) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    let frameId;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [target, start, duration]);

  return value;
}
