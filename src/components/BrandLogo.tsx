import React, { useState } from 'react';
import { BRAND_CONFIG } from '../data/siteData';

interface BrandLogoProps {
  inverted?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ inverted = false }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const customLogoUrl = BRAND_CONFIG.logoUrl.trim();

  if (customLogoUrl && !imgFailed) {
    return (
      <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
        <img
          src={customLogoUrl}
          alt={BRAND_CONFIG.logoAlt || BRAND_CONFIG.businessName}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`h-9 w-auto max-w-[190px] object-contain ${
            inverted ? 'rounded-lg bg-white/95 px-2 py-1' : ''
          }`}
        />
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors ${
          inverted ? 'bg-white text-[#0077B6]' : 'bg-[#0077B6] text-white'
        }`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1v-9.5z"
          />
          <path strokeLinecap="round" strokeLinejoin="round" d="M17.5 4.5v3M16 6h3" />
        </svg>
      </span>
      <span
        className={`font-display text-lg font-bold tracking-tight ${
          inverted ? 'text-white' : 'text-[#0077B6]'
        }`}
      >
        {BRAND_CONFIG.businessName}
      </span>
    </span>
  );
};
