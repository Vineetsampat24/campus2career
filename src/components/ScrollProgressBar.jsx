import React, { useEffect, useState } from 'react';

/**
 * Lightweight GPU-friendly top scroll progress bar.
 * Visual only — zero interference with layout or events.
 */
export default function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = null;

    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const next = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      setProgress(next);
      rafId = null;
    };

    const onScroll = () => {
      if (rafId == null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId != null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (progress <= 0.002) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none origin-left bg-gradient-to-r from-sky-500 via-cyan-400 to-violet-500 shadow-[0_0_12px_rgba(34,211,238,0.45)] transition-transform duration-100 ease-out"
      style={{ transform: `scaleX(${progress})` }}
    />
  );
}
