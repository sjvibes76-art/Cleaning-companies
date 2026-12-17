import React, { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { PRICING_TIERS, QUOTE_EXTRAS, RECURRING_TIERS } from '../data/siteData';
import {
  FREQUENCY_DISCOUNT_RATES,
  type FrequencyId,
  type ServiceTypeId,
} from '../utils/pricing';
import { PageHero } from '../components/PageHero';

interface PricingPageProps {
  onBookTier: (serviceType: ServiceTypeId, frequency: FrequencyId) => void;
  onNavigate: (path: string) => void;
}

export const PricingPage: React.FC<PricingPageProps> = ({ onBookTier, onNavigate }) => {
  const [frequency, setFrequency] = useState<FrequencyId>('biweekly');
  const discountRate = FREQUENCY_DISCOUNT_RATES[frequency] ?? 0;

  return (
    <div>
      <PageHero
        eyebrow="Transparent USD Pricing"
        title="Simple Packages With Recurring Savings"
        subtitle="Pick your cleaning depth and see how much you save with Weekly, Bi-Weekly, or Monthly visits. No contracts or hidden fees."
      >
        <div
          role="tablist"
          aria-label="Cleaning frequency discount selector"
          className="inline-flex flex-wrap gap-2 rounded-2xl bg-white p-1.5 shadow-xs border border-slate-200"
        >
          {RECURRING_TIERS.map((tier) => {
            const active = frequency === tier.id;
            return (
              <button
                key={tier.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setFrequency(tier.id)}
                className={`rounded-xl px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#0077B6] text-white'
                    : 'text-[#1E293B] hover:bg-[#F0F9FF]'
                }`}
              >
                {tier.label}{' '}
                <span className={active ? 'text-[#CAF0F8]' : 'text-[#0077B6]'}>
                  ({tier.badge})
                </span>
              </button>
            );
          })}
        </div>
      </PageHero>

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-3">
            {PRICING_TIERS.map((tier) => {
              const discountedPrice = Math.round(tier.basePrice * (1 - discountRate));
              return (
                <div
                  key={tier.id}
                  className={`flex flex-col rounded-2xl bg-white p-7 transition-all duration-200 hover:-translate-y-1 ${
                    tier.popular
                      ? 'border-2 border-[#0077B6] shadow-xl'
                      : 'border border-slate-200 shadow-xs'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-2xl font-bold text-[#1E293B]">
                      {tier.name}
                    </h2>
                    {tier.popular && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#CAF0F8] px-3 py-1 text-xs font-bold text-[#005F92]">
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Best Value</span>
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-sm text-[#64748B]">{tier.description}</p>

                  <div className="mt-6 flex items-baseline gap-2.5">
                    <span className="font-display text-4xl font-extrabold text-[#0077B6] tabular-nums">
                      ${discountedPrice}
                    </span>
                    {discountRate > 0 && (
                      <span className="text-base font-medium text-slate-400 line-through tabular-nums">
                        ${tier.basePrice}
                      </span>
                    )}
                    <span className="text-xs font-medium text-[#64748B]">
                      starting base (1 bed / 1 bath)
                    </span>
                  </div>

                  {discountRate > 0 && (
                    <div className="mt-2 inline-block self-start rounded-full bg-[#D8F3DC] px-3 py-1 text-xs font-semibold text-[#1E293B]">
                      Includes {Math.round(discountRate * 100)}% {frequency} savings
                    </div>
                  )}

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
                    onClick={() => onBookTier(tier.id, frequency)}
                    className={`mt-8 w-full rounded-full px-6 py-3.5 text-sm font-bold transition-colors ${
                      tier.popular
                        ? 'bg-[#FFB703] text-[#1E293B] hover:bg-[#E5A300]'
                        : 'bg-[#0077B6] text-white hover:bg-[#005F92]'
                    }`}
                  >
                    Book {tier.name}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Recurring Discount Tiers Strip */}
          <div className="mt-16 rounded-2xl bg-[#F0F9FF] p-8 border border-[#CAF0F8]">
            <h2 className="font-display text-2xl font-bold text-[#0077B6]">
              Recurring Plan Discounts
            </h2>
            <p className="mt-2 text-sm text-[#64748B]">
              Lock in a discounted rate with the same trusted cleaning team. Pause, skip, or cancel anytime.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {RECURRING_TIERS.filter((t) => t.id !== 'onetime').map((plan) => (
                <div key={plan.id} className="rounded-2xl bg-white p-5 border border-slate-200/80">
                  <div className="font-display text-lg font-bold text-[#1E293B]">{plan.label}</div>
                  <div className="mt-1 font-display text-2xl font-extrabold text-[#0077B6]">
                    {plan.badge}
                  </div>
                  <p className="mt-1 text-xs text-[#64748B]">{plan.discountLabel}</p>
                </div>
              ))}
            </div>
          </div>

          {/* A La Carte Add-Ons */}
          <div className="mt-14">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#1E293B]">
                  Optional Add-On Extras
                </h2>
                <p className="mt-1 text-sm text-[#64748B]">
                  Add any deep-detail task directly inside our Instant Quote builder.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/quote')}
                className="self-start rounded-full bg-[#FFB703] px-6 py-3 text-sm font-bold text-[#1E293B] hover:bg-[#E5A300]"
              >
                Build Custom Estimate
              </button>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {QUOTE_EXTRAS.map((extra) => (
                <div
                  key={extra.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <div>
                    <div className="font-display text-base font-bold text-[#1E293B]">
                      {extra.label}
                    </div>
                    <p className="mt-1 text-xs text-[#64748B]">{extra.note}</p>
                  </div>
                  <div className="mt-4 font-display text-lg font-extrabold text-[#0077B6] tabular-nums">
                    +${extra.price}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
