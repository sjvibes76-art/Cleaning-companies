import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { BRAND_CONFIG } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const PRIMARY_LINKS = [
  { label: 'Services', path: '/services' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'Commercial', path: '/commercial' },
  { label: 'Gallery', path: '/gallery' },
];

const MORE_LINKS = [
  { label: 'About Us', path: '/about' },
  { label: 'Service Areas', path: '/areas' },
  { label: 'Reviews', path: '/reviews' },
  { label: 'Cleaning Tips Blog', path: '/blog' },
  { label: 'Cost & Checklist Tools', path: '/tools' },
  { label: 'FAQ', path: '/faq' },
  { label: 'Careers', path: '/careers' },
  { label: 'Contact', path: '/contact' },
];

export const Header: React.FC<HeaderProps> = ({ currentPath, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMoreOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handleLinkClick = (path: string) => {
    setMobileOpen(false);
    setMoreOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Linked Brand Logo */}
        <a
          href={BRAND_CONFIG.logoHref || '#/'}
          aria-label={`${BRAND_CONFIG.businessName} Home`}
          onClick={(e) => {
            const href = (BRAND_CONFIG.logoHref || '#/').trim();
            if (!/^https?:\/\//i.test(href)) {
              e.preventDefault();
              handleLinkClick(href.replace(/^#/, '') || '/');
            }
          }}
          className="rounded-lg focus-visible:outline-2 focus-visible:outline-[#0077B6]"
        >
          <BrandLogo />
        </a>

        {/* Zone 2: Clean Single-Line Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
          {PRIMARY_LINKS.map((item) => {
            const active = currentPath === item.path || currentPath.startsWith(`${item.path}/`);
            return (
              <a
                key={item.path}
                href={`#${item.path}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.path);
                }}
                className={`whitespace-nowrap shrink-0 text-sm font-medium transition-colors hover:text-[#0077B6] ${
                  active ? 'text-[#0077B6] underline decoration-2 underline-offset-8' : 'text-[#1E293B]'
                }`}
              >
                {item.label}
              </a>
            );
          })}

          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setMoreOpen((prev) => !prev)}
              aria-expanded={moreOpen}
              aria-haspopup="menu"
              className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 text-sm font-medium text-[#1E293B] transition-colors hover:text-[#0077B6]"
            >
              <span>Company &amp; Tools</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-150 ${moreOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            {moreOpen && (
              <div
                role="menu"
                className="absolute left-0 mt-3 w-56 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl"
              >
                {MORE_LINKS.map((item) => {
                  const active = currentPath === item.path;
                  return (
                    <a
                      key={item.path}
                      role="menuitem"
                      href={`#${item.path}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(item.path);
                      }}
                      className={`block rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                        active
                          ? 'bg-[#F0F9FF] text-[#0077B6]'
                          : 'text-[#1E293B] hover:bg-[#F0F9FF] hover:text-[#0077B6]'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: Phone & Primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={BRAND_CONFIG.phoneHref}
            className="hidden items-center gap-1.5 whitespace-nowrap shrink-0 text-sm font-semibold text-[#0077B6] hover:text-[#005F92] sm:inline-flex"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span className="tabular-nums">{BRAND_CONFIG.phone}</span>
          </a>

          <button
            type="button"
            onClick={() => handleLinkClick('/quote')}
            className="hidden whitespace-nowrap shrink-0 rounded-full bg-[#FFB703] px-5 py-2.5 text-sm font-bold text-[#1E293B] shadow-xs transition-colors hover:bg-[#E5A300] sm:inline-flex"
          >
            Get a Free Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-[#1E293B] hover:bg-[#F0F9FF] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-b border-slate-200 bg-white px-4 py-4 shadow-lg lg:hidden">
          <nav aria-label="Mobile navigation" className="mx-auto max-w-md space-y-1">
            {[...PRIMARY_LINKS, ...MORE_LINKS].map((item) => {
              const active = currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={`#${item.path}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.path);
                  }}
                  className={`block rounded-xl px-4 py-2.5 text-sm font-medium ${
                    active
                      ? 'bg-[#F0F9FF] font-semibold text-[#0077B6]'
                      : 'text-[#1E293B] hover:bg-[#F0F9FF]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="pt-3">
              <button
                type="button"
                onClick={() => handleLinkClick('/quote')}
                className="w-full rounded-full bg-[#FFB703] px-5 py-3 text-sm font-bold text-[#1E293B] hover:bg-[#E5A300]"
              >
                Get a Free Quote
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
