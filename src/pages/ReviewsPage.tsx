import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { TESTIMONIALS, type TestimonialItem } from '../data/siteData';
import { PageHero } from '../components/PageHero';

interface ReviewsPageProps {
  onNavigate: (path: string) => void;
}

const PLATFORMS: ('All' | TestimonialItem['platform'])[] = [
  'All',
  'Google',
  'Nextdoor',
  'Yelp',
  'Thumbtack',
];

export const ReviewsPage: React.FC<ReviewsPageProps> = ({ onNavigate }) => {
  const [platform, setPlatform] = useState<'All' | TestimonialItem['platform']>('All');

  const filtered =
    platform === 'All'
      ? TESTIMONIALS
      : TESTIMONIALS.filter((t) => t.platform === platform);

  return (
    <div>
      <PageHero
        eyebrow="4,800+ Verified 5-Star Ratings"
        title="What Austin Families & Offices Say"
        subtitle="Read verified feedback across residential recurring cleans, deep cleans, move-outs, and commercial facilities."
      >
        {/* Rating Badges Strip */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { name: 'Google Reviews', score: '4.9 / 5.0', count: '2,410 reviews' },
            { name: 'Nextdoor Favorite', score: '4.9 / 5.0', count: '1,120 recommendations' },
            { name: 'Yelp Verified', score: '4.8 / 5.0', count: '680 reviews' },
            { name: 'Thumbtack Top Pro', score: '5.0 / 5.0', count: '590 reviews' },
          ].map((badge) => (
            <div
              key={badge.name}
              className="rounded-2xl border border-[#CAF0F8] bg-white p-4 shadow-xs"
            >
              <div className="text-xs font-semibold text-[#0077B6]">{badge.name}</div>
              <div className="mt-1 flex items-center gap-2">
                <span className="font-display text-xl font-extrabold text-[#1E293B] tabular-nums">
                  {badge.score}
                </span>
                <div className="flex text-[#FFB703]" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
              </div>
              <div className="mt-0.5 text-xs text-[#64748B]">{badge.count}</div>
            </div>
          ))}
        </div>
      </PageHero>

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-slate-200">
            <div className="flex flex-wrap gap-2">
              {PLATFORMS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPlatform(p)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    platform === p
                      ? 'bg-[#0077B6] text-white'
                      : 'bg-[#F0F9FF] text-[#1E293B] hover:bg-[#CAF0F8]'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/quote')}
              className="rounded-full bg-[#FFB703] px-6 py-2.5 text-sm font-bold text-[#1E293B] hover:bg-[#E5A300]"
            >
              Get Your Free Quote
            </button>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((rev) => (
              <article
                key={rev.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5 text-[#FFB703]" aria-label={`${rev.rating} stars`}>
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
        </div>
      </section>
    </div>
  );
};
