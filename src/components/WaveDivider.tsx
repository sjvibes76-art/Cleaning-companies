import React from 'react';

interface WaveDividerProps {
  from?: 'white' | 'sky' | 'blue';
  to?: 'white' | 'sky' | 'blue';
}

const COLOR_MAP = {
  white: '#FFFFFF',
  sky: '#F0F9FF',
  blue: '#0077B6',
};

export const WaveDivider: React.FC<WaveDividerProps> = ({ from = 'white', to = 'sky' }) => {
  return (
    <div
      className="w-full overflow-hidden leading-none select-none pointer-events-none"
      style={{ backgroundColor: COLOR_MAP[from] }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
        className="block h-8 w-full sm:h-12"
      >
        <path
          d="M0,24 C240,56 480,0 720,24 C960,48 1200,8 1440,28 L1440,56 L0,56 Z"
          fill={COLOR_MAP[to]}
        />
      </svg>
    </div>
  );
};
