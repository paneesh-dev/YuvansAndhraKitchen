import React from 'react';

export default function DietaryBadge({ isVeg, showLabel = true, size = 'sm' }) {
  const boxSize = size === 'md' ? 'w-4 h-4' : 'w-3.5 h-3.5';

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-semibold tracking-wide border ${
        isVeg
          ? 'bg-emerald-50/95 text-emerald-900 border-emerald-700/30'
          : 'bg-red-50/95 text-maroon border-maroon/35'
      }`}
      title={isVeg ? '100% Vegetarian' : 'Non-Vegetarian Special'}
    >
      <span
        className={`${boxSize} inline-flex items-center justify-center rounded-[3px] border-[1.5px] ${
          isVeg ? 'border-emerald-700' : 'border-maroon'
        }`}
      >
        {isVeg ? (
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-700" />
        ) : (
          <span
            className="w-0 h-0 border-l-[3.5px] border-l-transparent border-r-[3.5px] border-r-transparent border-b-[6px] border-b-maroon"
          />
        )}
      </span>
      {showLabel && <span>{isVeg ? 'Veg' : 'Non-Veg'}</span>}
    </span>
  );
}
