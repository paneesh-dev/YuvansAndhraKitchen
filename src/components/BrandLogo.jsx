import React from 'react';

/**
 * Circular heritage seal inspired by Yuvan's Andhra Kitchen circular emblem.
 * Uses deep maroon (#701C20), antique gold (#C49A50), and warm cream (#F6EBD3).
 */
export default function BrandLogo({ size = 48, className = '', showFullSeal = false }) {
  if (showFullSeal) {
    return (
      <div
        className={`relative inline-flex items-center justify-center rounded-full shadow-gold overflow-hidden border-2 border-gold bg-cream ${className}`}
        style={{ width: size, height: size }}
      >
        <img
          src="/images/brand/logo-seal.jpg"
          alt="Yuvan's Andhra Kitchen Circular Seal"
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-label="Yuvan's Andhra Kitchen Logo"
    >
      {/* Outer Parchment & Maroon Double Ring */}
      <circle cx="60" cy="60" r="57" fill="#F6EBD3" stroke="#701C20" strokeWidth="4.5" />
      <circle cx="60" cy="60" r="52.5" stroke="#C49A50" strokeWidth="1.5" />

      {/* Subtle Heritage Temple & Palm Silhouettes on Outer Cream Band */}
      <path
        d="M17 69C19 60 22 52 26 48M22 54C16 51 12 52 9 55M22 54C18 47 13 45 10 47M22 54C26 47 30 46 32 49"
        stroke="#C49A50"
        strokeOpacity="0.55"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M95 72V61H109V72M97 61V55H107V61M99 55V50H105V55M102 47V50"
        stroke="#C49A50"
        strokeOpacity="0.55"
        strokeWidth="1.3"
        strokeLinecap="round"
      />

      {/* Inner Deep Maroon Seal */}
      <circle cx="60" cy="60" r="41" fill="#701C20" stroke="#C49A50" strokeWidth="2.5" />
      <circle cx="60" cy="60" r="37.5" stroke="#C49A50" strokeOpacity="0.45" strokeWidth="0.8" />

      {/* Top Ornamental Lotus Crest */}
      <path
        d="M60 26C62.5 30.5 64 33.5 60 36C56 33.5 57.5 30.5 60 26Z"
        fill="#C49A50"
      />
      <path
        d="M60 35C64 32 68 32 70 34.5C67 36.5 63.5 36.5 60 35Z"
        fill="#C49A50"
      />
      <path
        d="M60 35C56 32 52 32 50 34.5C53 36.5 56.5 36.5 60 35Z"
        fill="#C49A50"
      />

      {/* Brand Name Typography Inside Seal */}
      <text
        x="60"
        y="50"
        textAnchor="middle"
        fill="#F6EBD3"
        fontFamily="Playfair Display, Georgia, serif"
        fontWeight="700"
        fontSize="13.5"
      >
        Yuvan&apos;s
      </text>
      <text
        x="60"
        y="63.5"
        textAnchor="middle"
        fill="#F6EBD3"
        fontFamily="Playfair Display, Georgia, serif"
        fontWeight="700"
        fontSize="12.5"
      >
        Andhra
      </text>
      <text
        x="60"
        y="76"
        textAnchor="middle"
        fill="#F6EBD3"
        fontFamily="Playfair Display, Georgia, serif"
        fontWeight="700"
        fontSize="12"
      >
        Kitchen
      </text>

      {/* Bottom Gold Diamond Divider */}
      <line x1="36" y1="83" x2="54" y2="83" stroke="#C49A50" strokeWidth="1" />
      <polygon points="60,80.2 62.8,83 60,85.8 57.2,83" fill="#C49A50" />
      <line x1="66" y1="83" x2="84" y2="83" stroke="#C49A50" strokeWidth="1" />
    </svg>
  );
}
