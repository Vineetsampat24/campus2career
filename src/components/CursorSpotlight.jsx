import React, { useEffect, useState } from 'react';

/**
 * Subtle desktop-only cursor ambient spotlight.
 * Automatically disabled on touch devices and prefers-reduced-motion.
 */
export default function CursorSpotlight({ intensity = 'subtle' }) {
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -1000, y: -1000 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia?.('(pointer: fine)')?.matches;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    if (!finePointer || reduced) return;

    setEnabled(true);
    let rafId = null;
    let lastX = -1000;
    let lastY = -1000;

    const flush = () => {
      setPos({ x: lastX, y: lastY });
      rafId = null;
    };

    const onMove = (e) => {
      lastX = e.clientX;
      lastY = e.clientY;
      setVisible(true);
      if (rafId == null) rafId = window.requestAnimationFrame(flush);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      if (rafId != null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  const size = intensity === 'hero' ? 520 : 420;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[1] transition-opacity duration-500 hidden md:block"
      style={{ opacity: visible ? 1 : 0 }}
    >
      <div
        className="absolute rounded-full -translate-x-1/2 -translate-y-1/2 bg-sky-400/[0.06] dark:bg-cyan-400/[0.075] blur-[90px]"
        style={{
          left: pos.x,
          top: pos.y,
          width: size,
          height: size,
          willChange: 'left, top',
        }}
      />
    </div>
  );
}
