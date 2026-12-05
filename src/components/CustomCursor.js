import React, { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const ringRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [cursorLabel, setCursorLabel] = useState('');

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reduced.matches) return;

    setEnabled(true);

    let targetX = -120;
    let targetY = -120;
    let currentX = -120;
    let currentY = -120;
    let animId = null;

    const loop = () => {
      currentX += (targetX - currentX) * 0.2;
      currentY += (targetY - currentY) * 0.2;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }
      if (Math.abs(targetX - currentX) > 0.4 || Math.abs(targetY - currentY) > 0.4) {
        animId = requestAnimationFrame(loop);
      } else {
        animId = null;
      }
    };

    const onMove = (e) => {
      const labelTarget = e.target?.closest?.('[data-cursor]');
      const nextLabel = labelTarget ? labelTarget.getAttribute('data-cursor') || '' : '';
      setCursorLabel(nextLabel);

      if (nextLabel) {
        targetX = e.clientX;
        targetY = e.clientY;
        if (!animId) {
          animId = requestAnimationFrame(loop);
        }
      }
    };

    const onLeave = () => {
      setCursorLabel('');
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={ringRef}
      className={`travelik-cursor-ring ${cursorLabel ? 'has-label' : ''}`}
      aria-hidden="true"
    >
      {cursorLabel && <span className="cursor-label-text">{cursorLabel}</span>}
    </div>
  );
}
