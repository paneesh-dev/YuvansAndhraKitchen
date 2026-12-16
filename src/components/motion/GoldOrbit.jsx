import React from 'react';

/**
 * Multi-layered antique-gold celestial/heritage orbit framing circular hero and showcase dishes.
 */
export default function GoldOrbit({ sizeClass = 'w-[320px] h-[320px] sm:w-[440px] sm:h-[440px]', glowColor = 'rgba(196, 154, 80, 0.34)' }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 flex items-center justify-center ${sizeClass} m-auto`}
      aria-hidden="true"
    >
      {/* Radial Golden Aura */}
      <div
        className="absolute inset-4 rounded-full blur-3xl transition-colors duration-700"
        style={{ background: `radial-gradient(circle, ${glowColor} 0%, transparent 72%)` }}
      />

      {/* Outer Slow Rotating Dashed Gold Ring */}
      <svg
        viewBox="0 0 400 400"
        className="absolute inset-0 w-full h-full animate-orbit-slow"
        fill="none"
      >
        <circle
          cx="200"
          cy="200"
          r="192"
          stroke="#C49A50"
          strokeOpacity="0.48"
          strokeWidth="1.2"
          strokeDasharray="6 9"
        />
        {/* 4 Cardinal Gold Diamond Motifs */}
        <polygon points="200,2 206,8 200,14 194,8" fill="#DFBE7E" />
        <polygon points="200,386 206,392 200,398 194,392" fill="#DFBE7E" />
        <polygon points="2,200 8,194 14,200 8,206" fill="#DFBE7E" />
        <polygon points="386,200 392,194 398,200 392,206" fill="#DFBE7E" />
      </svg>

      {/* Inner Counter-Rotating Ornamental Ring */}
      <svg
        viewBox="0 0 400 400"
        className="absolute inset-4 w-[calc(100%-2rem)] h-[calc(100%-2rem)] animate-orbit-reverse"
        fill="none"
      >
        <circle
          cx="200"
          cy="200"
          r="186"
          stroke="#DFBE7E"
          strokeOpacity="0.32"
          strokeWidth="1"
        />
        <circle cx="200" cy="14" r="3.5" fill="#C49A50" />
        <circle cx="200" cy="386" r="3.5" fill="#C49A50" />
        <circle cx="68" cy="68" r="2.5" fill="#DFBE7E" fillOpacity="0.7" />
        <circle cx="332" cy="332" r="2.5" fill="#DFBE7E" fillOpacity="0.7" />
      </svg>
    </div>
  );
}
