import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({ src, alt, className = '' }) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F0F9FF] via-[#CAF0F8]/60 to-[#D8F3DC]/60 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sparkles className="mb-2 h-8 w-8 text-[#0077B6]" strokeWidth={1.75} aria-hidden="true" />
        <span className="max-w-xs text-xs font-medium text-[#1E293B]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
