import React, { useState } from 'react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/siteData';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { PageHero } from '../components/PageHero';

interface GalleryPageProps {
  onNavigate: (path: string) => void;
}

const CATEGORIES: ('All' | GalleryItem['category'])[] = [
  'All',
  'Kitchen',
  'Bathroom',
  'Living Room',
  'Office',
  'Move-Out',
];

export const GalleryPage: React.FC<GalleryPageProps> = ({ onNavigate }) => {
  const [filter, setFilter] = useState<'All' | GalleryItem['category']>('All');

  const items =
    filter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  return (
    <div>
      <PageHero
        eyebrow="Before & After Transformations"
        title="Real Results Across Austin Homes & Offices"
        subtitle="Filter by room or service type and drag any comparison slider to inspect the difference."
      >
        <div role="tablist" aria-label="Gallery category filter" className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setFilter(cat)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#0077B6] text-white'
                    : 'bg-white text-[#1E293B] border border-slate-200 hover:bg-[#CAF0F8]/50'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </PageHero>

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {items.map((item) => (
              <div key={item.id} className="space-y-3">
                <BeforeAfterSlider
                  title={item.title}
                  subtitle={`${item.location} · ${item.serviceUsed} · ${item.duration}`}
                  afterImage={item.afterImage}
                  beforeTreatment={item.beforeTreatment}
                  compact
                />
                <p className="px-1 text-sm leading-relaxed text-[#64748B]">{item.summary}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-2xl bg-[#F0F9FF] p-8 text-center border border-[#CAF0F8]">
            <h2 className="font-display text-2xl font-bold text-[#0077B6]">
              Ready for your own before-and-after moment?
            </h2>
            <p className="mt-2 text-sm text-[#64748B]">
              Get an instant online price in under 60 seconds with zero obligation.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/quote')}
              className="mt-5 rounded-full bg-[#FFB703] px-7 py-3.5 text-sm font-bold text-[#1E293B] hover:bg-[#E5A300]"
            >
              Get a Free Quote
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
