import React from 'react';

/**
 * Pure SVG + CSS interconnected AI career-intelligence node network.
 * Lightweight decorative layer behind the hero visual — zero dependencies.
 */
export default function AmbientNetworkSvg({ className = '' }) {
  const nodes = [
    { cx: 70, cy: 90, r: 3.5, delay: '0s' },
    { cx: 180, cy: 48, r: 4, delay: '0.8s' },
    { cx: 310, cy: 76, r: 3.5, delay: '1.6s' },
    { cx: 430, cy: 42, r: 3, delay: '2.2s' },
    { cx: 520, cy: 138, r: 4, delay: '0.5s' },
    { cx: 460, cy: 260, r: 3.5, delay: '1.2s' },
    { cx: 350, cy: 330, r: 4, delay: '2.0s' },
    { cx: 205, cy: 310, r: 3.5, delay: '0.9s' },
    { cx: 90, cy: 235, r: 3.5, delay: '1.8s' },
    { cx: 265, cy: 185, r: 5, delay: '0.3s' },
  ];

  const links = [
    [0, 1], [1, 2], [2, 3], [3, 4],
    [4, 5], [5, 6], [6, 7], [7, 8], [8, 0],
    [0, 9], [1, 9], [2, 9], [4, 9], [5, 9], [6, 9], [7, 9], [8, 9],
  ];

  return (
    <svg
      viewBox="0 0 600 380"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <linearGradient id="c2c-net-line" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="rgba(34, 211, 238, 0.45)" />
          <stop offset="50%" stopColor="rgba(59, 130, 246, 0.35)" />
          <stop offset="100%" stopColor="rgba(139, 92, 246, 0.45)" />
        </linearGradient>
        <radialGradient id="c2c-net-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(34, 211, 238, 0.22)" />
          <stop offset="100%" stopColor="rgba(34, 211, 238, 0)" />
        </radialGradient>
      </defs>

      <circle cx="265" cy="185" r="140" fill="url(#c2c-net-glow)" />

      {links.map(([a, b], i) => (
        <line
          key={`${a}-${b}`}
          x1={nodes[a].cx}
          y1={nodes[a].cy}
          x2={nodes[b].cx}
          y2={nodes[b].cy}
          stroke="url(#c2c-net-line)"
          strokeWidth={i % 3 === 0 ? '1.15' : '0.85'}
          className="animate-dash-flow"
          style={{ animationDelay: `${(i % 5) * 0.45}s` }}
        />
      ))}

      {nodes.map((n, idx) => (
        <g key={idx}>
          <circle
            cx={n.cx}
            cy={n.cy}
            r={n.r + 5}
            fill="rgba(34, 211, 238, 0.14)"
            className="animate-node-pulse"
            style={{ animationDelay: n.delay }}
          />
          <circle
            cx={n.cx}
            cy={n.cy}
            r={n.r}
            fill={idx === 9 ? '#67e8f9' : '#e0f2fe'}
            opacity="0.9"
          />
        </g>
      ))}
    </svg>
  );
}
