import React, { useEffect, useState } from 'react';
import { MessageSquare, Phone, Sparkles } from 'lucide-react';
import { BRAND_CONFIG } from '../data/siteData';

interface FloatingActionsProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const FloatingActions: React.FC<FloatingActionsProps> = ({ currentPath, onNavigate }) => {
  const isQuotePage = currentPath === '/quote';
  const isHomePage = currentPath === '/' || currentPath === '';
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolledPastHero(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [currentPath]);

  const showDesktopFloating = !isQuotePage && (!isHomePage || scrolledPastHero);

  return (
    <>
      {/* Desktop Floating Quote Button (appears after hero on Home, or on interior pages) */}
      {showDesktopFloating && (
        <div className="no-print fixed right-6 bottom-6 z-40 hidden md:block">
          <button
            type="button"
            onClick={() => onNavigate('/quote')}
            className="inline-flex items-center gap-2 rounded-full bg-[#FFB703] px-5 py-3 text-sm font-bold text-[#1E293B] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E5A300] focus-visible:outline-2 focus-visible:outline-[#0077B6]"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Get a Free Quote</span>
          </button>
        </div>
      )}

      {/* Mobile Compact Floating Call/Text & Quote Bar (kept <= 52px so header + bar < 15% mobile height) */}
      <div className="no-print fixed right-0 bottom-0 left-0 z-40 border-t border-slate-200 bg-white/95 px-3 py-1.5 backdrop-blur-sm md:hidden">
        <div className="mx-auto flex max-w-md items-center gap-2">
          <a
            href={BRAND_CONFIG.phoneHref}
            className="flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full border border-[#0077B6]/30 bg-[#F0F9FF] px-3 text-xs font-semibold text-[#0077B6]"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Call</span>
          </a>
          <a
            href={BRAND_CONFIG.smsHref}
            className="flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full border border-[#0077B6]/30 bg-[#F0F9FF] px-3 text-xs font-semibold text-[#0077B6]"
          >
            <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Text</span>
          </a>
          <button
            type="button"
            onClick={() => onNavigate('/quote')}
            className="flex h-10 flex-[1.5] items-center justify-center rounded-full bg-[#FFB703] px-4 text-xs font-bold text-[#1E293B] hover:bg-[#E5A300]"
          >
            Get Free Quote
          </button>
        </div>
      </div>
    </>
  );
};
