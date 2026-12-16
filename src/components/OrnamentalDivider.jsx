import React from 'react';

export default function OrnamentalDivider({ light = false, className = '' }) {
  const stroke = light ? '#DFBE7E' : '#C49A50';
  const accent = light ? '#F6EBD3' : '#701C20';

  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span
        className="h-[1px] w-14 sm:w-24"
        style={{ background: `linear-gradient(90deg, transparent, ${stroke})` }}
      />
      <svg width="46" height="18" viewBox="0 0 46 18" fill="none">
        <path
          d="M23 2L27.5 9L23 16L18.5 9L23 2Z"
          fill={stroke}
          fillOpacity="0.25"
          stroke={stroke}
          strokeWidth="1.2"
        />
        <circle cx="23" cy="9" r="2.2" fill={accent} stroke={stroke} strokeWidth="1" />
        <path
          d="M14 9C11 6.5 8 6.5 5 9C8 11.5 11 11.5 14 9Z"
          stroke={stroke}
          strokeWidth="1.1"
        />
        <path
          d="M32 9C35 6.5 38 6.5 41 9C38 11.5 35 11.5 32 9Z"
          stroke={stroke}
          strokeWidth="1.1"
        />
      </svg>
      <span
        className="h-[1px] w-14 sm:w-24"
        style={{ background: `linear-gradient(270deg, transparent, ${stroke})` }}
      />
    </div>
  );
}
