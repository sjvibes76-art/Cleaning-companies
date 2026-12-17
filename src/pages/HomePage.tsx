import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  BadgeCheck,
  CalendarCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Leaf,
  MapPin,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  BLOG_POSTS,
  BRAND_CONFIG,
  GALLERY_ITEMS,
  IMAGES,
  PRICING_TIERS,
  SERVICE_AREAS,
  SERVICES,
  TESTIMONIALS,
} from '../data/siteData';
import { calculateQuoteEstimate, type ServiceTypeId } from '../utils/pricing';
import { isServiceAreaZip, validateZipCode } from '../utils/validation';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { ResilientImage } from '../components/ResilientImage';
import { ScrollReveal } from '../components/ScrollReveal';
import { WaveDivider } from '../components/WaveDivider';

export interface QuickQuotePrefill {
  zip: string;
  serviceType: ServiceTypeId;
  bedrooms: number;
  bathrooms: number;
}

interface HomePageProps {
  onNavigate: (path: string) => void;
  onStartQuote: (prefill: QuickQuotePrefill) => void;
}

const AnimatedCounter: React.FC<{ target: number; suffix?: string; label: string }> = ({
  target,
  suffix = '+',
  label,
}) => {
  const [count, setCount] = useState(target);
  const hasAnimated = useRef(false);
  const elRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 900;
          const start = performance.now();
          const step = (now: number) => {
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(target * eased));
            if (progress < 1) {
              requestAnimationFrame(step);
            }
          };
          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={elRef} className="rounded-2xl bg-white p-5 shadow-xs border border-slate-200/70">
      <div className="font-display text-3xl font-extrabold text-[#0077B6] tabular-nums">
        {count.toLocaleString('en-US')}
        {suffix}
      </div>
      <div className="mt-1 text-sm font-medium text-[#64748B]">{label}</div>
    </div>
  );
};

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onStartQuote }) => {
  const [zip, setZip] = useState('78701');
  const [zipError, setZipError] = useState('');
  const [serviceType, setServiceType] = useState<ServiceTypeId>('standard');
  const [bedrooms, setBedrooms] = useState(3);
  const [bathrooms, setBathrooms] = useState(2);

  const [sliderIndex, setSliderIndex] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  const quickEstimate = calculateQuoteEstimate({
    serviceType,
    bedrooms,
    bathrooms,
    frequency: 'onetime',
    extras: [],
  });

  const handleHeroSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateZipCode(zip)) {
      setZipError('Enter a valid 5-digit US ZIP code.');
      return;
    }
    setZipError('');
    onStartQuote({ zip: zip.trim(), serviceType, bedrooms, bathrooms });
  };

  const activeGallery = GALLERY_ITEMS[sliderIndex] ?? GALLERY_ITEMS[0];
  const visibleTestimonials = [
    TESTIMONIALS[testimonialIndex % TESTIMONIALS.length],
    TESTIMONIALS[(testimonialIndex + 1) % TESTIMONIALS.length],
    TESTIMONIALS[(testimonialIndex + 2) % TESTIMONIALS.length],
  ];

  return (
    <div>
      {/* 1. HERO SECTION WITH FLOATING QUOTE CARD */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F0F9FF] via-white to-[#CAF0F8]/35">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#0077B6]">
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Serving {BRAND_CONFIG.serviceRegion}</span>
              </div>

              <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-[#0077B6] text-balance sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
                {BRAND_CONFIG.tagline}
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#64748B] sm:text-lg">
                Reliable residential and commercial cleaning across {BRAND_CONFIG.cityState}. Enjoy transparent instant pricing, eco-friendly products, and vetted W-2 teams backed by our 100% guarantee.
              </p>

              {/* Trust Points */}
              <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { icon: ShieldCheck, label: 'Insured ($2M)' },
                  { icon: BadgeCheck, label: 'Bonded Teams' },
                  { icon: Award, label: 'Background-Checked' },
                  { icon: Sparkles, label: '100% Guaranteed' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-3 py-2.5 text-xs font-semibold text-[#1E293B] shadow-xs"
                  >
                    <item.icon className="h-4 w-4 shrink-0 text-[#0077B6]" aria-hidden="true" />
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>

              {/* Hero Image Showcase */}
              <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200/80 shadow-md">
                <ResilientImage
                  src={IMAGES.heroLiving}
                  alt="Bright sunlit modern home living room and kitchen cleaned by BrightHome"
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>
            </div>

            {/* Right Floating Instant Quote Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-xl font-bold text-[#0077B6]">
                    Instant Cleaning Quote
                  </h2>
                  <span className="text-xs font-semibold text-[#0077B6]">
                    60-Sec Estimate
                  </span>
                </div>
                <p className="mt-1 text-sm text-[#64748B]">
                  See your transparent USD price before you book.
                </p>

                <form onSubmit={handleHeroSubmit} noValidate className="mt-5 space-y-4">
                  <div>
                    <label htmlFor="hero-zip" className="block text-sm font-medium text-[#1E293B]">
                      Home ZIP Code
                    </label>
                    <input
                      id="hero-zip"
                      type="text"
                      inputMode="numeric"
                      maxLength={5}
                      value={zip}
                      onChange={(e) => {
                        setZip(e.target.value.replace(/\D/g, '').slice(0, 5));
                        if (zipError) setZipError('');
                      }}
                      placeholder="78701"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#1E293B] focus:border-[#0077B6] focus:outline-none focus:ring-2 focus:ring-[#CAF0F8] tabular-nums"
                    />
                    {zipError ? (
                      <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                        {zipError}
                      </p>
                    ) : (
                      zip.length === 5 && (
                        <p className="mt-1 text-xs text-[#0077B6]">
                          {isServiceAreaZip(zip)
                            ? `Great news — crews are available in ${zip}!`
                            : `We focus on Austin metro, but contact us for ${zip} availability.`}
                        </p>
                      )
                    )}
                  </div>

                  <div>
                    <label htmlFor="hero-service" className="block text-sm font-medium text-[#1E293B]">
                      Service Type
                    </label>
                    <select
                      id="hero-service"
                      value={serviceType}
                      onChange={(e) => setServiceType(e.target.value as ServiceTypeId)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#1E293B] focus:border-[#0077B6] focus:outline-none focus:ring-2 focus:ring-[#CAF0F8]"
                    >
                      {SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.id}>
                          {svc.shortTitle}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="hero-beds" className="block text-sm font-medium text-[#1E293B]">
                        Bedrooms
                      </label>
                      <select
                        id="hero-beds"
                        value={bedrooms}
                        onChange={(e) => setBedrooms(Number(e.target.value))}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#1E293B] focus:border-[#0077B6] focus:outline-none focus:ring-2 focus:ring-[#CAF0F8]"
                      >
                        {[1, 2, 3, 4, 5, 6].map((n) => (
                          <option key={n} value={n}>
                            {n} {n === 1 ? 'Bedroom' : 'Bedrooms'}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="hero-baths" className="block text-sm font-medium text-[#1E293B]">
                        Bathrooms
                      </label>
                      <select
                        id="hero-baths"
                        value={bathrooms}
                        onChange={(e) => setBathrooms(Number(e.target.value))}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#1E293B] focus:border-[#0077B6] focus:outline-none focus:ring-2 focus:ring-[#CAF0F8]"
                      >
                        {[1, 1.5, 2, 2.5, 3, 3.5, 4, 5].map((n) => (
                          <option key={n} value={n}>
                            {n} {n === 1 ? 'Bath' : 'Baths'}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="flex items-center justify-between rounded-xl bg-[#F0F9FF] px-4 py-3">
                    <div>
                      <span className="block text-xs font-medium text-[#64748B]">
                        Estimated starting price
                      </span>
                      <span className="text-xs text-[#64748B]">
                        Save up to 20% with recurring plans
                      </span>
                    </div>
                    <span className="font-display text-2xl font-extrabold text-[#0077B6] tabular-nums">
                      ${quickEstimate.estimatedTotal}
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#FFB703] px-6 py-3.5 text-sm font-bold text-[#1E293B] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E5A300]"
                  >
                    Get My Price
                  </button>

                  <p className="text-center text-xs text-[#64748B]">
                    No credit card required to view options · Free 24h rescheduling
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SERVICES OVERVIEW CARDS */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#0077B6]">Our Cleaning Services</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0077B6] text-balance sm:text-4xl">
                Tailored care for every home and workplace
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="inline-flex items-center gap-1.5 self-start rounded-full border border-[#0077B6]/30 px-5 py-2.5 text-sm font-semibold text-[#0077B6] transition-colors hover:bg-[#F0F9FF] sm:self-auto"
            >
              <span>Explore All Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <ScrollReveal className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {SERVICES.map((svc, idx) => (
              <div
                key={svc.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <ResilientImage
                    src={svc.image}
                    alt={svc.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#64748B]">
                    <span className="font-semibold text-[#0077B6] tabular-nums">
                      0{idx + 1} · From ${svc.startingPrice}
                    </span>
                    <span>{svc.estimatedDuration}</span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#1E293B]">
                    {svc.shortTitle}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#64748B]">
                    {svc.summary}
                  </p>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onNavigate(`/services/${svc.slug}`)}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-[#0077B6] hover:text-[#005F92]"
                    >
                      <span>View checklist</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* 8th Grid Card: Custom Commercial / Quote CTA */}
            <div className="flex flex-col justify-between rounded-2xl bg-[#0077B6] p-6 text-white shadow-sm">
              <div>
                <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-[#CAF0F8]">
                  Need Something Custom?
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-white">
                  Build your custom clean in 60 seconds
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/85">
                  Combine inside oven, fridge, interior windows, or multi-suite commercial scheduling into one clear quote.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/quote')}
                className="mt-6 w-full rounded-full bg-[#FFB703] px-5 py-3 text-sm font-bold text-[#1E293B] transition-colors hover:bg-[#E5A300]"
              >
                Customize My Quote
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <WaveDivider from="white" to="sky" />

      {/* 3. HOW IT WORKS IN 3 STEPS */}
      <section className="bg-[#F0F9FF] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold text-[#0077B6]">Simple 3-Step Process</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0077B6] text-balance sm:text-4xl">
              How BrightHome works
            </h2>
            <p className="mt-3 text-base text-[#64748B]">
              Skip phone tag and surprise hourly bills. Book online in under a minute.
            </p>
          </div>

          <ScrollReveal className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                step: '01',
                icon: CalendarCheck,
                title: 'Book Online',
                desc: 'Choose your home size, preferred date, and optional extras with instant upfront pricing.',
              },
              {
                step: '02',
                icon: Sparkles,
                title: 'We Clean',
                desc: 'Our insured, background-checked 2–3 person crew arrives on time with eco-friendly supplies.',
              },
              {
                step: '03',
                icon: Check,
                title: 'You Relax',
                desc: 'Walk into a spotless home backed by our 24-hour 100% Satisfaction Guarantee.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#CAF0F8] bg-white p-7 shadow-xs transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#CAF0F8]/70 text-[#0077B6]">
                    <item.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span className="font-display text-2xl font-extrabold text-[#CAF0F8] tabular-nums">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-[#1E293B]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{item.desc}</p>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* 4. INTERACTIVE BEFORE & AFTER SLIDER */}
      <section className="bg-[#F0F9FF] pb-16 lg:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-[#0077B6]">Visible Results</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0077B6] text-balance sm:text-4xl">
                See the BrightHome transformation
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#64748B]">
                Drag the slider to compare pre-clean buildup with our post-clean finish across kitchens, baths, and move-out spaces.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {GALLERY_ITEMS.slice(0, 4).map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSliderIndex(idx)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                      sliderIndex === idx
                        ? 'bg-[#0077B6] text-white'
                        : 'bg-white text-[#1E293B] border border-slate-200 hover:bg-[#CAF0F8]/40'
                    }`}
                  >
                    {item.category}
                  </button>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-[#CAF0F8] bg-white p-5">
                <p className="text-xs font-semibold text-[#0077B6]">
                  {activeGallery.location} · {activeGallery.serviceUsed}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
                  {activeGallery.summary}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('/gallery')}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0077B6] hover:text-[#005F92]"
                >
                  <span>Open Full Before &amp; After Gallery</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <BeforeAfterSlider
                title={activeGallery.title}
                subtitle={`${activeGallery.location} · Completed in ${activeGallery.duration}`}
                afterImage={activeGallery.afterImage}
                beforeTreatment={activeGallery.beforeTreatment}
              />
            </div>
          </div>
        </div>
      </section>

      <WaveDivider from="sky" to="white" />

      {/* 5. WHY CHOOSE US + ANIMATED COUNTERS */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-md">
                <ResilientImage
                  src={IMAGES.teamCleaners}
                  alt="Smiling uniformed BrightHome cleaners carrying eco-friendly supplies"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3 sm:gap-4">
                <AnimatedCounter target={12400} label="Homes Cleaned" />
                <AnimatedCounter target={4800} label="5-Star Reviews" />
                <AnimatedCounter target={12} label="Years in Austin" />
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="text-sm font-semibold text-[#0077B6]">Why Families Trust Us</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0077B6] text-balance sm:text-4xl">
                Consistent, safe care from real local employees
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#64748B]">
                Unlike gig marketplaces that dispatch random contractors, every BrightHome cleaner is a trained, insured W-2 team member using hospital-grade HEPA tools and plant-derived cleaners.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  {
                    icon: Leaf,
                    title: 'Eco-Friendly Products',
                    desc: 'EPA Safer Choice formulas safe for babies, dogs, cats, and natural stone.',
                    bg: 'bg-[#D8F3DC]/65',
                  },
                  {
                    icon: ShieldCheck,
                    title: 'Vetted W-2 Cleaners',
                    desc: '7-year criminal background checks, reference screening, and $2M insurance.',
                    bg: 'bg-[#CAF0F8]/65',
                  },
                  {
                    icon: Clock,
                    title: 'Flexible Scheduling',
                    desc: 'Easy online rescheduling and zero long-term lock-in contracts.',
                    bg: 'bg-[#CAF0F8]/65',
                  },
                  {
                    icon: Award,
                    title: 'Satisfaction Guarantee',
                    desc: 'Spot something missed? Notify us within 24 hours and we re-clean free.',
                    bg: 'bg-[#D8F3DC]/65',
                  },
                ].map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs"
                  >
                    <div
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${pillar.bg} text-[#0077B6]`}
                    >
                      <pillar.icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-3 font-display text-base font-bold text-[#1E293B]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">{pillar.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <WaveDivider from="white" to="sky" />

      {/* 6. PRICING / PACKAGES PREVIEW */}
      <section className="bg-[#F0F9FF] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold text-[#0077B6]">Upfront USD Pricing</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0077B6] text-balance sm:text-4xl">
              Clear packages built for your home
            </h2>
            <p className="mt-3 text-base text-[#64748B]">
              Save 20% with Weekly, 15% with Bi-Weekly, or 10% with Monthly recurring visits.
            </p>
          </div>

          <ScrollReveal className="mt-10 grid gap-6 lg:grid-cols-3">
            {PRICING_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`flex flex-col rounded-2xl bg-white p-7 transition-all duration-200 hover:-translate-y-1 ${
                  tier.popular
                    ? 'border-2 border-[#0077B6] shadow-lg'
                    : 'border border-slate-200 shadow-xs'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-[#1E293B]">{tier.name}</h3>
                  {tier.popular && (
                    <span className="rounded-full bg-[#CAF0F8] px-3 py-1 text-xs font-bold text-[#005F92]">
                      Most Popular
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm text-[#64748B]">{tier.subtitle}</p>
                <div className="mt-5 flex items-baseline gap-1.5">
                  <span className="text-sm font-medium text-[#64748B]">From</span>
                  <span className="font-display text-4xl font-extrabold text-[#0077B6] tabular-nums">
                    ${tier.basePrice}
                  </span>
                </div>

                <ul className="mt-6 flex-1 space-y-3 border-t border-slate-100 pt-5">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-[#1E293B]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0077B6]" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() =>
                    onStartQuote({
                      zip: '78701',
                      serviceType: tier.id,
                      bedrooms: 2,
                      bathrooms: 2,
                    })
                  }
                  className={`mt-7 w-full rounded-full px-5 py-3 text-sm font-bold transition-colors ${
                    tier.popular
                      ? 'bg-[#FFB703] text-[#1E293B] hover:bg-[#E5A300]'
                      : 'bg-[#0077B6] text-white hover:bg-[#005F92]'
                  }`}
                >
                  Book {tier.name}
                </button>
              </div>
            ))}
          </ScrollReveal>

          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => onNavigate('/pricing')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0077B6] hover:text-[#005F92]"
            >
              <span>Compare all packages &amp; recurring discounts</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <WaveDivider from="sky" to="white" />

      {/* 7. SERVICE AREAS & TESTIMONIALS */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Service Areas Strip */}
          <div className="rounded-2xl border border-[#CAF0F8] bg-[#F0F9FF] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div>
                <p className="text-sm font-semibold text-[#0077B6]">Local Coverage</p>
                <h2 className="mt-1 font-display text-2xl font-bold text-[#1E293B]">
                  Proudly serving Greater Austin neighborhoods
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/areas')}
                className="self-start rounded-full bg-[#0077B6] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#005F92] md:self-auto"
              >
                Check Your ZIP Code
              </button>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICE_AREAS.map((area) => (
                <div key={area.city} className="rounded-xl bg-white p-4 border border-slate-200/70">
                  <h3 className="font-display text-sm font-bold text-[#0077B6]">{area.city}</h3>
                  <p className="mt-1 text-xs text-[#64748B]">
                    {area.neighborhoods.slice(0, 4).join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonials Slider */}
          <div className="mt-16">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-semibold text-[#0077B6]">Client Reviews</p>
                <h2 className="mt-1 font-display text-3xl font-bold text-[#0077B6]">
                  Rated 4.9/5 across Austin homes &amp; offices
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setTestimonialIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                  }
                  aria-label="Previous testimonials"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-[#1E293B] hover:bg-[#F0F9FF]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length)}
                  aria-label="Next testimonials"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-[#1E293B] hover:bg-[#F0F9FF]"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {visibleTestimonials.map((rev) => (
                <article
                  key={rev.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-0.5 text-[#FFB703]" aria-label={`${rev.rating} out of 5 stars`}>
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                        ))}
                      </div>
                      <span className="text-xs font-medium text-[#64748B]">
                        {rev.platform} · {rev.date}
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-[#1E293B]">
                      &ldquo;{rev.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <div className="font-display text-sm font-bold text-[#0077B6]">{rev.name}</div>
                    <div className="text-xs text-[#64748B]">
                      {rev.city} · {rev.service}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() => onNavigate('/reviews')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0077B6] hover:text-[#005F92]"
              >
                <span>Read all verified client reviews</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 8. LATEST BLOG POSTS & FINAL CTA BANNER */}
      <section className="bg-[#F0F9FF] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold text-[#0077B6]">Cleaning Tips &amp; Checklists</p>
              <h2 className="mt-1 font-display text-3xl font-bold text-[#0077B6]">
                Latest from our cleaning experts
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/blog')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0077B6] hover:text-[#005F92]"
            >
              <span>Browse All Guides</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <article
                key={post.slug}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <ResilientImage
                    src={post.image}
                    alt={post.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="text-xs text-[#64748B]">
                    <span className="font-semibold text-[#0077B6]">{post.category}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#1E293B]">
                    {post.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#64748B]">
                    {post.excerpt}
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/blog/${post.slug}`)}
                    className="mt-4 inline-flex items-center gap-1 self-start text-sm font-semibold text-[#0077B6] hover:text-[#005F92]"
                  >
                    <span>Read article</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Final CTA Banner */}
          <div className="mt-16 rounded-2xl bg-[#0077B6] px-6 py-12 text-center text-white shadow-lg sm:px-12">
            <h2 className="font-display text-3xl font-extrabold text-white text-balance sm:text-4xl">
              Come Home to a Spotless Space
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base text-white/90">
              Lock in your instant quote today with zero hidden fees, eco-safe supplies, and our 100% Satisfaction Guarantee.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/quote')}
                className="rounded-full bg-[#FFB703] px-7 py-3.5 text-sm font-bold text-[#1E293B] shadow-md transition-colors hover:bg-[#E5A300]"
              >
                Get a Free Quote
              </button>
              <a
                href={BRAND_CONFIG.phoneHref}
                className="rounded-full border border-white/40 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/20 tabular-nums"
              >
                Call {BRAND_CONFIG.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
