import React from 'react';

/**
 * Diminishing-opacity Academic Sunburst radiating from top center.
 */
export function SunburstCrest({
  strokeColor = '#F59E0B',
  className = '',
}: {
  strokeColor?: string;
  className?: string;
}) {
  const rays = [-72, -54, -36, -18, 0, 18, 36, 54, 72];
  return (
    <svg
      viewBox="0 0 440 160"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <linearGradient id="sunburstFade" x1="220" y1="0" x2="220" y2="160" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={strokeColor} stopOpacity="0.7" />
          <stop offset="100%" stopColor={strokeColor} stopOpacity="0.02" />
        </linearGradient>
      </defs>
      {rays.map((deg) => (
        <line
          key={deg}
          x1="220"
          y1="8"
          x2="220"
          y2="156"
          stroke="url(#sunburstFade)"
          strokeWidth="1.2"
          transform={`rotate(${deg} 220 8)`}
        />
      ))}
      <path d="M168 8 A52 52 0 0 0 272 8" stroke={strokeColor} strokeOpacity="0.55" strokeWidth="1.2" />
      <path d="M138 8 A82 82 0 0 0 302 8" stroke={strokeColor} strokeOpacity="0.32" strokeWidth="1.2" />
    </svg>
  );
}

/**
 * Oversized Geometric Institutional Icons for Vision & Experience Flash Cards.
 */
export function DecoGlyph({
  kind,
  className = 'w-10 h-10',
  stroke = '#FBBF24',
}: {
  kind: 'luxury' | 'craftsmanship' | 'vision' | 'compass' | 'diamond' | 'sunburst' | 'arch' | 'key' | 'quill';
  className?: string;
  stroke?: string;
}) {
  switch (kind) {
    case 'luxury':
    case 'diamond':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <polygon points="20,2 37,20 20,38 3,20" stroke={stroke} strokeWidth="2" />
          <polygon points="20,9 30,20 20,31 10,20" stroke={stroke} strokeWidth="1.6" />
          <circle cx="20" cy="20" r="3" fill={stroke} />
        </svg>
      );
    case 'craftsmanship':
    case 'compass':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <circle cx="20" cy="20" r="15" stroke={stroke} strokeWidth="2" />
          <polygon points="20,7 25,20 20,33 15,20" stroke={stroke} strokeWidth="1.7" />
          <line x1="7" y1="20" x2="33" y2="20" stroke={stroke} strokeWidth="1.4" />
        </svg>
      );
    case 'vision':
    case 'sunburst':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <circle cx="20" cy="20" r="6.5" stroke={stroke} strokeWidth="2" />
          <path
            d="M20 2 V10 M20 30 V38 M2 20 H10 M30 20 H38 M7 7 L13 13 M27 27 L33 33 M33 7 L27 13 M13 27 L7 33"
            stroke={stroke}
            strokeWidth="1.8"
          />
        </svg>
      );
    case 'arch':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <path d="M6 35 V17 A14 14 0 0 1 34 17 V35 Z" stroke={stroke} strokeWidth="2" />
          <path d="M12 35 V18 A8 8 0 0 1 28 18 V35" stroke={stroke} strokeWidth="1.6" />
          <line x1="20" y1="3" x2="20" y2="35" stroke={stroke} strokeWidth="1.4" />
        </svg>
      );
    case 'key':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <polygon points="20,3 29,12 20,21 11,12" stroke={stroke} strokeWidth="2" />
          <line x1="20" y1="21" x2="20" y2="37" stroke={stroke} strokeWidth="2" />
          <line x1="20" y1="29" x2="28" y2="29" stroke={stroke} strokeWidth="2" />
          <line x1="20" y1="34" x2="25" y2="34" stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case 'quill':
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <path d="M33 4 C20 7 11 17 8 33 L23 28 C29 20 32 12 33 4 Z" stroke={stroke} strokeWidth="2" />
          <line x1="7" y1="34" x2="29" y2="12" stroke={stroke} strokeWidth="1.6" />
        </svg>
      );
  }
}
