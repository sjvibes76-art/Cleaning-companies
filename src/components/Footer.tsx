import React from 'react';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND_CONFIG, SERVICE_AREAS } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (path: string) => void;
  onOpenDiscountModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenDiscountModal }) => {
  const nav = (path: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#0077B6] pb-20 text-white md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand & Contact */}
          <div>
            <a
              href={BRAND_CONFIG.logoHref || '#/'}
              aria-label={`${BRAND_CONFIG.businessName} Home`}
              onClick={(e) => {
                const href = (BRAND_CONFIG.logoHref || '#/').trim();
                if (!/^https?:\/\//i.test(href)) {
                  e.preventDefault();
                  onNavigate(href.replace(/^#/, '') || '/');
                }
              }}
              className="inline-block rounded-lg focus-visible:outline-2 focus-visible:outline-white"
            >
              <BrandLogo inverted />
            </a>
            <p className="mt-4 text-sm leading-relaxed text-white/90">
              {BRAND_CONFIG.tagline} Trusted residential and commercial cleaning teams serving{' '}
              {BRAND_CONFIG.serviceRegion}.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-white/90">
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#CAF0F8]" aria-hidden="true" />
                <a href={BRAND_CONFIG.phoneHref} className="hover:underline tabular-nums">
                  {BRAND_CONFIG.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#CAF0F8]" aria-hidden="true" />
                <a href={`mailto:${BRAND_CONFIG.email}`} className="hover:underline">
                  {BRAND_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#CAF0F8]" aria-hidden="true" />
                <span>{BRAND_CONFIG.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#CAF0F8]" aria-hidden="true" />
                <span>{BRAND_CONFIG.hours}</span>
              </li>
            </ul>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-display text-base font-bold text-white">Services &amp; Pricing</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/90">
              <li>
                <a href="#/services" onClick={nav('/services')} className="hover:text-[#CAF0F8] hover:underline">
                  All Cleaning Services
                </a>
              </li>
              <li>
                <a href="#/pricing" onClick={nav('/pricing')} className="hover:text-[#CAF0F8] hover:underline">
                  Packages &amp; Recurring Plans
                </a>
              </li>
              <li>
                <a href="#/quote" onClick={nav('/quote')} className="hover:text-[#CAF0F8] hover:underline">
                  Instant Quote &amp; Booking
                </a>
              </li>
              <li>
                <a href="#/commercial" onClick={nav('/commercial')} className="hover:text-[#CAF0F8] hover:underline">
                  Commercial &amp; Office Cleaning
                </a>
              </li>
              <li>
                <a href="#/gallery" onClick={nav('/gallery')} className="hover:text-[#CAF0F8] hover:underline">
                  Before &amp; After Gallery
                </a>
              </li>
              <li>
                <a href="#/tools" onClick={nav('/tools')} className="hover:text-[#CAF0F8] hover:underline">
                  Cost Calculator &amp; Checklist
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Company & Resources */}
          <div>
            <h3 className="font-display text-base font-bold text-white">Company</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/90">
              <li>
                <a href="#/about" onClick={nav('/about')} className="hover:text-[#CAF0F8] hover:underline">
                  About Us &amp; Eco Commitment
                </a>
              </li>
              <li>
                <a href="#/reviews" onClick={nav('/reviews')} className="hover:text-[#CAF0F8] hover:underline">
                  Customer Reviews
                </a>
              </li>
              <li>
                <a href="#/blog" onClick={nav('/blog')} className="hover:text-[#CAF0F8] hover:underline">
                  Cleaning Tips &amp; Guides
                </a>
              </li>
              <li>
                <a href="#/faq" onClick={nav('/faq')} className="hover:text-[#CAF0F8] hover:underline">
                  Frequently Asked Questions
                </a>
              </li>
              <li>
                <a href="#/careers" onClick={nav('/careers')} className="hover:text-[#CAF0F8] hover:underline">
                  Careers (We&apos;re Hiring)
                </a>
              </li>
              <li>
                <a href="#/contact" onClick={nav('/contact')} className="hover:text-[#CAF0F8] hover:underline">
                  Contact Support
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Service Areas & Offer */}
          <div>
            <h3 className="font-display text-base font-bold text-white">Service Areas</h3>
            <ul className="mt-4 space-y-2 text-sm text-white/90">
              {SERVICE_AREAS.slice(0, 5).map((area) => (
                <li key={area.city}>
                  <a href="#/areas" onClick={nav('/areas')} className="hover:text-[#CAF0F8] hover:underline">
                    {area.city}
                  </a>
                </li>
              ))}
              <li>
                <a href="#/areas" onClick={nav('/areas')} className="font-semibold text-[#CAF0F8] hover:underline">
                  View all covered ZIP codes
                </a>
              </li>
            </ul>

            <div className="mt-6 rounded-2xl bg-[#005F92] p-4">
              <p className="text-sm font-semibold text-white">New to BrightHome?</p>
              <p className="mt-1 text-xs text-white/85">Claim 10% off your first residential clean.</p>
              <button
                type="button"
                onClick={onOpenDiscountModal}
                className="mt-3 rounded-full bg-[#FFB703] px-4 py-2 text-xs font-bold text-[#1E293B] hover:bg-[#E5A300]"
              >
                Unlock 10% Off
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar with Social Icons and Legal */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/20 pt-8 text-xs text-white/85 md:flex-row">
          <p>
            © {new Date().getFullYear()} {BRAND_CONFIG.businessName}. All rights reserved. {BRAND_CONFIG.insuranceCoverage}.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <a href="#/legal" onClick={nav('/legal')} className="hover:text-white hover:underline">
              Privacy Policy
            </a>
            <a href="#/legal" onClick={nav('/legal')} className="hover:text-white hover:underline">
              Terms of Service
            </a>
            <a href="#/legal" onClick={nav('/legal')} className="hover:text-white hover:underline">
              CCPA Privacy Notice
            </a>
            <a href="#/legal" onClick={nav('/legal')} className="hover:text-white hover:underline">
              Cancellation Policy
            </a>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#/reviews"
              onClick={nav('/reviews')}
              aria-label="BrightHome Google Reviews"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                <path d="M12 2a10 10 0 1 0 9.54 13h-9.54v-3.5h9.9A10 10 0 0 0 12 2z" />
              </svg>
            </a>
            <a
              href="#/contact"
              onClick={nav('/contact')}
              aria-label="BrightHome Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
            </a>
            <a
              href="#/contact"
              onClick={nav('/contact')}
              aria-label="BrightHome Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
