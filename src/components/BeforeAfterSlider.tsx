import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

interface BeforeAfterSliderProps {
  title: string;
  subtitle?: string;
  afterImage: string;
  beforeTreatment?: 'grease' | 'hardwater' | 'clutter' | 'dust' | 'scuff';
  compact?: boolean;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  title,
  subtitle,
  afterImage,
  beforeTreatment = 'dust',
  compact = false,
}) => {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromPointer = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = Math.min(95, Math.max(5, ((clientX - rect.left) / rect.width) * 100));
    setPosition(Math.round(pct));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).tagName === 'INPUT') return;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromPointer(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.buttons !== 1) return;
    updateFromPointer(e.clientX);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        className={`relative w-full cursor-ew-resize select-none overflow-hidden bg-slate-100 ${
          compact ? 'aspect-[4/3]' : 'aspect-[16/10] sm:aspect-[16/9]'
        }`}
      >
        {/* AFTER (Crisp Sparkling Photo) */}
        <ResilientImage
          src={afterImage}
          alt={`${title} after professional cleaning`}
          className="h-full w-full object-cover"
        />

        {/* BEFORE (Aligned room with realistic dust/film/hardwater/smudge overlay) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <ResilientImage
            src={afterImage}
            alt={`${title} before professional cleaning`}
            className="h-full w-full object-cover brightness-[0.82] contrast-[0.9] sepia-[0.28] saturate-[0.72] blur-[0.4px]"
          />
          {/* Surface grime & smudge layer */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                beforeTreatment === 'hardwater'
                  ? 'radial-gradient(circle at 30% 40%, rgba(255,255,255,0.28) 0%, rgba(148,163,184,0.34) 45%, rgba(71,85,105,0.32) 100%)'
                  : beforeTreatment === 'grease'
                    ? 'radial-gradient(circle at 55% 45%, rgba(180,130,60,0.24) 0%, rgba(71,85,105,0.34) 70%)'
                    : 'radial-gradient(circle at 40% 50%, rgba(120,113,108,0.22) 0%, rgba(51,65,85,0.34) 100%)',
            }}
          />
          <svg
            className="absolute inset-0 h-full w-full opacity-45 pointer-events-none"
            viewBox="0 0 600 400"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <g fill="#78716C" fillOpacity="0.35">
              <ellipse cx="140" cy="240" rx="52" ry="18" />
              <ellipse cx="320" cy="295" rx="75" ry="22" />
              <ellipse cx="470" cy="210" rx="44" ry="15" />
              <circle cx="210" cy="145" r="14" />
              <circle cx="385" cy="170" r="19" />
              <circle cx="115" cy="310" r="24" />
            </g>
            <g stroke="#E2E8F0" strokeOpacity="0.45" strokeWidth="2" fill="none">
              <path d="M90 120 Q160 110 210 140" />
              <path d="M290 220 Q350 235 420 215" />
              <path d="M180 300 Q240 285 310 310" />
            </g>
          </svg>
        </div>

        {/* Labels */}
        <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-slate-900/75 px-3 py-1 text-xs font-semibold text-white backdrop-blur-xs">
          Before
        </span>
        <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-[#0077B6]/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur-xs">
          After
        </span>

        {/* Divider handle */}
        <div
          className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.35)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#FFB703] text-[#1E293B] shadow-md">
            <MoveHorizontal className="h-4 w-4" strokeWidth={2.25} aria-hidden="true" />
          </div>
        </div>

        {/* Accessible range control */}
        <input
          type="range"
          min={5}
          max={95}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label={`Before and after comparison slider for ${title}`}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      {(title || subtitle) && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-4">
          <div>
            <h3 className="font-display text-base font-bold text-[#1E293B]">{title}</h3>
            {subtitle && <p className="mt-0.5 text-sm text-[#64748B]">{subtitle}</p>}
          </div>
          <span className="text-xs font-medium text-[#0077B6] tabular-nums">
            Drag slider ({position}% shown)
          </span>
        </div>
      )}
    </div>
  );
};
