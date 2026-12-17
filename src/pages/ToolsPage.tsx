import React, { useState } from 'react';
import { Calculator, CheckSquare, Printer, RotateCcw, Square } from 'lucide-react';
import { PRINTABLE_CHECKLIST_ROOMS, RECURRING_TIERS, SERVICES } from '../data/siteData';
import { calculateQuoteEstimate, type FrequencyId, type ServiceTypeId } from '../utils/pricing';
import { PageHero } from '../components/PageHero';

interface ToolsPageProps {
  onStartQuote: (prefill: {
    serviceType: ServiceTypeId;
    bedrooms: number;
    bathrooms: number;
    frequency: FrequencyId;
  }) => void;
}

export const ToolsPage: React.FC<ToolsPageProps> = ({ onStartQuote }) => {
  // Cost Estimator State
  const [serviceType, setServiceType] = useState<ServiceTypeId>('standard');
  const [bedrooms, setBedrooms] = useState(3);
  const [bathrooms, setBathrooms] = useState(2);
  const [frequency, setFrequency] = useState<FrequencyId>('biweekly');

  const estimate = calculateQuoteEstimate({
    serviceType,
    bedrooms,
    bathrooms,
    frequency,
    extras: [],
  });

  // Printable Checklist State
  const [checklistType, setChecklistType] = useState<'All' | 'Standard' | 'Deep'>('All');
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const toggleItem = (id: string) => {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const allFilteredItems = PRINTABLE_CHECKLIST_ROOMS.flatMap((room) =>
    room.items.filter((i) => checklistType === 'All' || i.type === checklistType)
  );
  const completedCount = allFilteredItems.filter((i) => checkedItems[i.id]).length;

  return (
    <div>
      <PageHero
        eyebrow="Free Homeowner Planning Tools"
        title="Cleaning Cost Estimator & Printable Checklist"
        subtitle="Estimate your cleaning budget in seconds or print our room-by-room homeowner checklist for your next reset."
      />

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          {/* 1. Cleaning Cost Estimator */}
          <div className="no-print rounded-2xl border border-[#CAF0F8] bg-[#F0F9FF] p-6 sm:p-8">
            <div className="flex items-center gap-2.5 text-[#0077B6]">
              <Calculator className="h-6 w-6" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold">
                Quick Cleaning Cost Estimator
              </h2>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-center">
              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
                <div>
                  <label htmlFor="tool-service" className="block text-sm font-semibold text-[#1E293B]">
                    Cleaning Type
                  </label>
                  <select
                    id="tool-service"
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value as ServiceTypeId)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#1E293B]"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.shortTitle}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="tool-freq" className="block text-sm font-semibold text-[#1E293B]">
                    Frequency
                  </label>
                  <select
                    id="tool-freq"
                    value={frequency}
                    onChange={(e) => setFrequency(e.target.value as FrequencyId)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#1E293B]"
                  >
                    {RECURRING_TIERS.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.label} ({f.badge})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <div className="flex justify-between text-sm font-semibold text-[#1E293B]">
                    <label htmlFor="tool-beds">Bedrooms</label>
                    <span className="text-[#0077B6] tabular-nums">{bedrooms}</span>
                  </div>
                  <input
                    id="tool-beds"
                    type="range"
                    min={1}
                    max={6}
                    value={bedrooms}
                    onChange={(e) => setBedrooms(Number(e.target.value))}
                    className="mt-2 w-full accent-[#0077B6]"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-sm font-semibold text-[#1E293B]">
                    <label htmlFor="tool-baths">Bathrooms</label>
                    <span className="text-[#0077B6] tabular-nums">{bathrooms}</span>
                  </div>
                  <input
                    id="tool-baths"
                    type="range"
                    min={1}
                    max={5}
                    step={0.5}
                    value={bathrooms}
                    onChange={(e) => setBathrooms(Number(e.target.value))}
                    className="mt-2 w-full accent-[#0077B6]"
                  />
                </div>
              </div>

              <div className="rounded-2xl bg-white p-6 border border-slate-200 shadow-xs lg:col-span-4">
                <div className="text-xs font-semibold text-[#64748B]">Estimated Price Per Visit</div>
                <div className="mt-1 font-display text-4xl font-extrabold text-[#0077B6] tabular-nums">
                  ${estimate.estimatedTotal}
                </div>
                <div className="mt-2 text-xs text-[#64748B] tabular-nums">
                  Est. {estimate.estimatedHours} hrs · {estimate.teamSize} cleaners
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onStartQuote({ serviceType, bedrooms, bathrooms, frequency })
                  }
                  className="mt-5 w-full rounded-full bg-[#FFB703] px-5 py-3 text-sm font-bold text-[#1E293B] hover:bg-[#E5A300]"
                >
                  Book With This Estimate
                </button>
              </div>
            </div>
          </div>

          {/* 2. Interactive Printable Cleaning Checklist */}
          <div>
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#0077B6]">
                  Printable Home Cleaning Checklist
                </h2>
                <p className="mt-1 text-sm text-[#64748B] tabular-nums">
                  Completed {completedCount} of {allFilteredItems.length} tasks
                </p>
              </div>

              <div className="no-print flex flex-wrap items-center gap-2">
                {(['All', 'Standard', 'Deep'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setChecklistType(t)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold ${
                      checklistType === t
                        ? 'bg-[#0077B6] text-white'
                        : 'bg-[#F0F9FF] text-[#1E293B] hover:bg-[#CAF0F8]'
                    }`}
                  >
                    {t} Tasks
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setCheckedItems({})}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 px-4 py-2 text-xs font-semibold text-[#1E293B] hover:bg-slate-50"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#FFB703] px-4 py-2 text-xs font-bold text-[#1E293B] hover:bg-[#E5A300]"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Print Checklist</span>
                </button>
              </div>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {PRINTABLE_CHECKLIST_ROOMS.map((room) => {
                const visibleItems = room.items.filter(
                  (i) => checklistType === 'All' || i.type === checklistType
                );
                return (
                  <div
                    key={room.room}
                    className="rounded-2xl border border-slate-200 bg-white p-6"
                  >
                    <h3 className="font-display text-lg font-bold text-[#0077B6]">{room.room}</h3>
                    <ul className="mt-4 space-y-3">
                      {visibleItems.map((item) => {
                        const checked = !!checkedItems[item.id];
                        return (
                          <li key={item.id}>
                            <button
                              type="button"
                              onClick={() => toggleItem(item.id)}
                              className="flex w-full items-start gap-2.5 text-left text-sm text-[#1E293B]"
                            >
                              {checked ? (
                                <CheckSquare
                                  className="mt-0.5 h-4 w-4 shrink-0 text-[#0077B6]"
                                  aria-hidden="true"
                                />
                              ) : (
                                <Square
                                  className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                                  aria-hidden="true"
                                />
                              )}
                              <span className={checked ? 'line-through text-[#64748B]' : ''}>
                                {item.text}{' '}
                                <span className="text-xs text-[#64748B]">({item.type})</span>
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
