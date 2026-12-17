import React, { useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteData';
import { PageHero } from '../components/PageHero';

interface FaqPageProps {
  onNavigate: (path: string) => void;
}

const CATEGORIES = ['All', 'Pricing', 'Supplies & Eco', 'Pets & Access', 'Scheduling', 'Safety'] as const;

export const FaqPage: React.FC<FaqPageProps> = ({ onNavigate }) => {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [query, setQuery] = useState('');
  const [openQuestion, setOpenQuestion] = useState<string | null>(FAQ_ITEMS[0]?.question ?? null);

  const filtered = FAQ_ITEMS.filter((item) => {
    const matchesCat = category === 'All' || item.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <div>
      <PageHero
        eyebrow="Help & Answers"
        title="Frequently Asked Questions"
        subtitle="Clear answers about transparent USD pricing, eco-friendly supplies, pets, home entry, cancellations, and safety."
      >
        <div className="max-w-md relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#64748B]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search frequently asked questions"
            placeholder="Search questions (pets, oven, cancellation...)"
            className="w-full rounded-full border border-slate-300 bg-white py-3 pr-4 pl-10 text-sm text-[#1E293B] focus:border-[#0077B6] focus:outline-none"
          />
        </div>
      </PageHero>

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 pb-8">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  category === cat
                    ? 'bg-[#0077B6] text-white'
                    : 'bg-[#F0F9FF] text-[#1E293B] hover:bg-[#CAF0F8]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {filtered.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-[#F0F9FF] p-8 text-center">
                <p className="text-sm font-medium text-[#1E293B]">
                  No FAQ entries matched &ldquo;{query}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setCategory('All');
                  }}
                  className="mt-3 text-sm font-semibold text-[#0077B6] underline"
                >
                  Clear search filters
                </button>
              </div>
            ) : (
              filtered.map((item) => {
                const isOpen = openQuestion === item.question;
                return (
                  <div
                    key={item.question}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenQuestion(isOpen ? null : item.question)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left hover:bg-[#F0F9FF]/60"
                    >
                      <div>
                        <span className="block text-xs font-semibold text-[#0077B6]">
                          {item.category}
                        </span>
                        <span className="mt-0.5 block font-display text-base font-bold text-[#1E293B]">
                          {item.question}
                        </span>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#0077B6] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-slate-100 bg-[#F0F9FF]/40 px-6 py-4 text-sm leading-relaxed text-[#64748B]">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          <div className="mt-12 rounded-2xl bg-[#F0F9FF] p-7 border border-[#CAF0F8] flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-xl font-bold text-[#0077B6]">
                Still have a specific question?
              </h2>
              <p className="mt-1 text-sm text-[#64748B]">
                Our Austin support desk is happy to help Monday through Saturday.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="shrink-0 rounded-full bg-[#FFB703] px-6 py-3 text-sm font-bold text-[#1E293B] hover:bg-[#E5A300]"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
