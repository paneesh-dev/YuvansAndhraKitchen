import React from 'react';

const MARQUEE_PHRASES = [
  'AUTHENTIC ANDHRA TASTE',
  'HOMEMADE WITH LOVE',
  'TRADITIONAL RECIPES',
  'KONASEEMA FLAVOURS',
  'MADE WITH CARE',
];

function MarqueeTrack() {
  return (
    <div className="flex items-center shrink-0">
      {MARQUEE_PHRASES.map((phrase, index) => (
        <span
          key={`${phrase}-${index}`}
          className="inline-flex items-center gap-6 px-4 text-xs sm:text-sm font-display font-bold tracking-[0.26em] uppercase text-gold-light whitespace-nowrap"
        >
          <span>{phrase}</span>
          <span className="text-gold text-base leading-none" aria-hidden="true">
            ✦
          </span>
        </span>
      ))}
    </div>
  );
}

/**
 * Seamless infinite horizontal marquee on deep burgundy with antique gold lettering.
 */
export default function InfiniteMarquee() {
  return (
    <div className="relative overflow-hidden bg-burgundy border-y border-gold/55 py-3.5 select-none">
      <div className="animate-marquee">
        <MarqueeTrack />
        <MarqueeTrack />
      </div>
    </div>
  );
}
