import React, { useId } from 'react';

/**
 * Reusable Traditional Andhra Village Scenery SVGs:
 * - CoconutTreeSvg: Natural green swaying palm fronds & curved trunk
 * - VillageHutSvg: Traditional Konaseema thatched hut silhouette
 * - DravidianTempleGopuramSvg: Detailed South Indian Gopuram in warm gold, cream & earthy tones
 */

export function CoconutTreeSvg({ className = '', mirror = false, variant = 'tall' }) {
  const uid = useId();
  const trunkId = `palm-trunk-${uid}`;
  const leafLightId = `palm-leaf-light-${uid}`;
  const leafDeepId = `palm-leaf-deep-${uid}`;
  const heightClass = variant === 'compact' ? 'h-full w-auto' : 'h-full w-auto';

  return (
    <svg
      viewBox="0 0 240 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`${heightClass} ${mirror ? '-scale-x-100' : ''} ${className}`}
    >
      <defs>
        <linearGradient id={trunkId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8D6A43" />
          <stop offset="55%" stopColor="#6D4D2E" />
          <stop offset="100%" stopColor="#4A321C" />
        </linearGradient>
        <linearGradient id={leafLightId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6CA14A" />
          <stop offset="100%" stopColor="#3B6B28" />
        </linearGradient>
        <linearGradient id={leafDeepId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4D8035" />
          <stop offset="100%" stopColor="#264D19" />
        </linearGradient>
      </defs>

      {/* Curved Coconut Trunk with subtle bark rings */}
      <path
        d="M54 316 C64 252, 82 192, 118 112 L130 115 C100 194, 84 255, 76 316 Z"
        fill={`url(#${trunkId})`}
      />
      <g stroke="#3F2A16" strokeWidth="1.5" strokeOpacity="0.45">
        <path d="M62 288 Q71 285 78 289" />
        <path d="M67 260 Q76 257 83 261" />
        <path d="M74 232 Q83 229 89 233" />
        <path d="M82 204 Q91 201 97 205" />
        <path d="M92 176 Q100 173 106 177" />
        <path d="M103 148 Q111 145 117 149" />
      </g>

      {/* Coconuts cluster under crown */}
      <g fill="#5C3D1E">
        <circle cx="118" cy="116" r="5.5" />
        <circle cx="128" cy="118" r="5.5" />
        <circle cx="123" cy="123" r="5" />
      </g>

      {/* Swaying Crown of Fronds */}
      <g className="animate-palm-sway" style={{ transformOrigin: '124px 112px' }}>
        {/* Back/lower fronds */}
        <path
          d="M124 112 C94 94, 54 102, 22 134 C54 116, 90 112, 122 118 Z"
          fill={`url(#${leafDeepId})`}
        />
        <path
          d="M124 112 C158 98, 196 108, 224 142 C192 122, 158 116, 126 118 Z"
          fill={`url(#${leafDeepId})`}
        />
        <path
          d="M124 112 C104 128, 86 154, 78 184 C94 158, 108 136, 124 118 Z"
          fill={`url(#${leafDeepId})`}
        />

        {/* Upper sweeping fronds */}
        <g className="animate-palm-sway-reverse" style={{ transformOrigin: '124px 112px' }}>
          <path
            d="M124 112 C106 72, 66 56, 26 70 C64 72, 98 86, 122 112 Z"
            fill={`url(#${leafLightId})`}
          />
          <path
            d="M124 112 C122 66, 102 32, 74 16 C100 42, 114 76, 122 112 Z"
            fill={`url(#${leafLightId})`}
          />
          <path
            d="M124 112 C142 64, 174 40, 212 44 C178 56, 150 78, 126 112 Z"
            fill={`url(#${leafLightId})`}
          />
          <path
            d="M124 112 C164 82, 202 82, 232 108 C198 96, 162 96, 126 114 Z"
            fill={`url(#${leafLightId})`}
          />
        </g>

        {/* Delicate leaflet ribs for natural palm texture */}
        <g stroke="#294F1B" strokeWidth="1.2" strokeLinecap="round" opacity="0.65">
          <path d="M56 66 L48 79 M72 70 L64 84 M88 78 L81 92 M104 90 L98 103" />
          <path d="M168 54 L174 68 M184 52 L191 66 M152 68 L158 82" />
          <path d="M166 94 L170 110 M184 96 L188 112 M202 100 L205 116" />
          <path d="M58 112 L52 128 M76 108 L71 124 M94 108 L90 123" />
        </g>
      </g>
    </svg>
  );
}

export function VillageHutSvg({ className = '' }) {
  return (
    <svg
      viewBox="0 0 220 130"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="thatch-roof" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#DFBE7E" />
          <stop offset="100%" stopColor="#A67A38" />
        </linearGradient>
      </defs>
      {/* Distant palms & foliage silhouette */}
      <ellipse cx="44" cy="112" rx="34" ry="12" fill="#3B6B28" opacity="0.7" />
      <ellipse cx="176" cy="112" rx="36" ry="12" fill="#3B6B28" opacity="0.7" />

      {/* Mud / Cream Wall Base */}
      <rect x="46" y="76" width="128" height="44" rx="2" fill="#EFE0BF" stroke="#7A544B" strokeWidth="1.5" />
      {/* Traditional Red-Ochre Village Band */}
      <rect x="46" y="106" width="128" height="14" fill="#8B2025" opacity="0.82" />
      {/* Wooden Doorway */}
      <rect x="96" y="84" width="28" height="36" rx="2" fill="#4D2B1B" />
      <rect x="100" y="88" width="20" height="32" fill="#351B17" />
      {/* Warm Lantern Glow inside doorway */}
      <circle cx="110" cy="100" r="6" fill="#F2C86B" opacity="0.45" />

      {/* Thatched Conical Roof */}
      <path d="M24 80 L110 22 L196 80 Z" fill="url(#thatch-roof)" stroke="#6D4D2E" strokeWidth="1.6" />
      <path d="M40 80 L110 30 L180 80" stroke="#7A544B" strokeWidth="1.2" strokeDasharray="3 4" opacity="0.65" />
      <path d="M62 80 L110 42 L158 80" stroke="#7A544B" strokeWidth="1.2" strokeDasharray="3 4" opacity="0.55" />
      {/* Roof Finial */}
      <circle cx="110" cy="20" r="4" fill="#C49A50" />
    </svg>
  );
}

export function DravidianTempleGopuramSvg({ className = '' }) {
  return (
    <svg
      viewBox="0 0 320 380"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="temple-stone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F4E3B8" />
          <stop offset="50%" stopColor="#DFBE7E" />
          <stop offset="100%" stopColor="#B88940" />
        </linearGradient>
        <linearGradient id="temple-shadow" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8F672D" />
          <stop offset="50%" stopColor="#C49A50" />
          <stop offset="100%" stopColor="#8F672D" />
        </linearGradient>
        <radialGradient id="sanctum-glow" cx="50%" cy="60%" r="55%">
          <stop offset="0%" stopColor="#FFE89E" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#DFBE7E" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#C49A50" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="halo-aura" cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#F5D589" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#F5D589" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Warm Golden Aura Behind Gopuram */}
      <circle cx="160" cy="185" r="150" fill="url(#halo-aura)" />

      {/* Top Kalasams (Golden Spires) */}
      <g fill="#DFBE7E" stroke="#7A5423" strokeWidth="1">
        <path d="M126 30 L129 18 L132 30 Z" />
        <path d="M142 28 L145 14 L148 28 Z" />
        <path d="M157 26 L160 10 L163 26 Z" />
        <path d="M172 28 L175 14 L178 28 Z" />
        <path d="M188 30 L191 18 L194 30 Z" />
        <circle cx="160" cy="10" r="2.5" fill="#FFF0C2" />
      </g>

      {/* Barrel-Vaulted Shikhara Roof (Sala Shikhara) */}
      <path
        d="M112 58 C112 34, 208 34, 208 58 L216 66 L104 66 Z"
        fill="url(#temple-stone)"
        stroke="#7A5423"
        strokeWidth="1.5"
      />
      <ellipse cx="160" cy="50" rx="16" ry="10" fill="#8B2025" stroke="#DFBE7E" strokeWidth="1.5" />

      {/* Tier 1 (Top) */}
      <rect x="98" y="66" width="124" height="28" rx="2" fill="url(#temple-stone)" stroke="#7A5423" strokeWidth="1.3" />
      <rect x="94" y="90" width="132" height="6" fill="url(#temple-shadow)" />

      {/* Tier 2 */}
      <rect x="84" y="96" width="152" height="34" rx="2" fill="url(#temple-stone)" stroke="#7A5423" strokeWidth="1.3" />
      <rect x="78" y="125" width="164" height="7" fill="url(#temple-shadow)" />

      {/* Tier 3 */}
      <rect x="68" y="132" width="184" height="38" rx="2" fill="url(#temple-stone)" stroke="#7A5423" strokeWidth="1.3" />
      <rect x="62" y="164" width="196" height="8" fill="url(#temple-shadow)" />

      {/* Tier 4 */}
      <rect x="52" y="172" width="216" height="44" rx="2" fill="url(#temple-stone)" stroke="#7A5423" strokeWidth="1.4" />
      <rect x="46" y="210" width="228" height="9" fill="url(#temple-shadow)" />

      {/* Carved Niches / Kudu Motifs across Tiers */}
      <g fill="#7A4F22" opacity="0.72">
        {[115, 137, 160, 183, 205].map((x) => (
          <path key={`t1-${x}`} d={`M${x - 6} 88 L${x - 6} 76 Q${x} 70 ${x + 6} 76 L${x + 6} 88 Z`} />
        ))}
        {[98, 122, 147, 173, 198, 222].map((x) => (
          <path key={`t2-${x}`} d={`M${x - 7} 123 L${x - 7} 108 Q${x} 100 ${x + 7} 108 L${x + 7} 123 Z`} />
        ))}
        {[82, 108, 134, 160, 186, 212, 238].map((x) => (
          <path key={`t3-${x}`} d={`M${x - 8} 162 L${x - 8} 144 Q${x} 136 ${x + 8} 144 L${x + 8} 162 Z`} />
        ))}
        {[68, 96, 126, 160, 194, 224, 252].map((x) => (
          <path key={`t4-${x}`} d={`M${x - 9} 208 L${x - 9} 185 Q${x} 176 ${x + 9} 185 L${x + 9} 208 Z`} />
        ))}
      </g>

      {/* Main Adhishthana & Sanctuary Base */}
      <rect x="34" y="219" width="252" height="128" fill="url(#temple-stone)" stroke="#7A5423" strokeWidth="1.6" />
      {/* Traditional Maroon-Red & Gold Temple Wall Stripes */}
      <rect x="34" y="228" width="252" height="6" fill="#8B2025" opacity="0.75" />
      <rect x="34" y="335" width="252" height="12" fill="#8F672D" />
      <rect x="20" y="347" width="280" height="16" rx="2" fill="#6D4D2E" />

      {/* Carved Dravidian Pillars */}
      {[48, 78, 224, 254].map((x) => (
        <g key={`pillar-${x}`}>
          <rect x={x} y="238" width="16" height="96" fill="#DFBE7E" stroke="#7A5423" strokeWidth="1.2" />
          <rect x={x - 3} y="238" width="22" height="8" fill="#B88940" />
          <rect x={x - 3} y="326" width="22" height="8" fill="#B88940" />
        </g>
      ))}

      {/* Central Grand Arched Entrance with Warm Entrance Lighting */}
      <path
        d="M120 347 L120 278 Q160 238 200 278 L200 347 Z"
        fill="#4D1013"
        stroke="#C49A50"
        strokeWidth="2.5"
      />
      <path
        d="M128 347 L128 282 Q160 248 192 282 L192 347 Z"
        fill="url(#sanctum-glow)"
      />
      {/* Traditional Hanging Temple Lamp (Deepam) */}
      <line x1="160" y1="256" x2="160" y2="286" stroke="#DFBE7E" strokeWidth="1.6" />
      <ellipse cx="160" cy="291" rx="7" ry="4" fill="#DFBE7E" />
      <circle cx="160" cy="285" r="3" fill="#FFF3B0" />
    </svg>
  );
}
