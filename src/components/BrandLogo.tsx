import React from 'react';

interface BrandLogoProps {
  inverted?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ inverted = false }) => {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors ${
          inverted ? 'bg-white text-[#0077B6]' : 'bg-[#0077B6] text-white'
        }`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1v-9.5z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M17.5 4.5v3M16 6h3" />
        </svg>
      </span>
      <span
        className={`font-display text-lg font-bold tracking-tight ${
          inverted ? 'text-white' : 'text-[#0077B6]'
        }`}
      >
        BrightHome Cleaning
      </span>
    </span>
  );
};
