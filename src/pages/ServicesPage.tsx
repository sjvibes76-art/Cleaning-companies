import React, { useState } from 'react';
import { ArrowRight, Check, CheckSquare, Clock, PlusCircle, Square } from 'lucide-react';
import { QUOTE_EXTRAS, SERVICES } from '../data/siteData';
import type { ServiceTypeId } from '../utils/pricing';
import { PageHero } from '../components/PageHero';
import { ResilientImage } from '../components/ResilientImage';

interface ServicesPageProps {
  activeSlug?: string;
  onNavigate: (path: string) => void;
  onSelectServiceToQuote: (serviceType: ServiceTypeId) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  activeSlug,
  onNavigate,
  onSelectServiceToQuote,
}) => {
  const currentService =
    SERVICES.find((s) => s.slug === activeSlug) ?? SERVICES[0];

  const [checkedTasks, setCheckedTasks] = useState<Record<string, boolean>>({});

  const toggleTask = (key: string) => {
    setCheckedTasks((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div>
      <PageHero
        eyebrow="Residential & Commercial Services"
        title="Detailed Cleaning Checklists for Every Need"
        subtitle="Select any service below to inspect our room-by-room cleaning scope, starting USD rates, add-ons, and common questions."
      />

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Service Switcher Tabs */}
          <div className="flex flex-wrap gap-2 pb-8 border-b border-slate-200">
            {SERVICES.map((svc) => {
              const active = svc.slug === currentService.slug;
              return (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => onNavigate(`/services/${svc.slug}`)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#0077B6] text-white shadow-xs'
                      : 'bg-[#F0F9FF] text-[#1E293B] hover:bg-[#CAF0F8]/70'
                  }`}
                >
                  {svc.shortTitle}
                </button>
              );
            })}
          </div>

          {/* Active Service Details */}
          <div className="mt-10 grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
                <ResilientImage
                  src={currentService.image}
                  alt={currentService.imageAlt}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>

              <div className="mt-8">
                <h2 className="font-display text-2xl font-bold text-[#0077B6] sm:text-3xl">
                  {currentService.name}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#64748B]">
                  {currentService.summary}
                </p>

                <div className="mt-6 rounded-2xl bg-[#F0F9FF] p-5 border border-[#CAF0F8]">
                  <h3 className="font-display text-sm font-bold text-[#0077B6]">
                    Who This Service Is Best For
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#1E293B]">
                    {currentService.whoItsFor}
                  </p>
                </div>

                {/* Room-by-Room Checklist */}
                <div className="mt-8">
                  <h3 className="font-display text-xl font-bold text-[#1E293B]">
                    What&apos;s Included (Interactive Checklist)
                  </h3>
                  <p className="mt-1 text-sm text-[#64748B]">
                    Preview every task our crew completes during this visit.
                  </p>

                  <div className="mt-5 space-y-5">
                    {currentService.checklists.map((group) => (
                      <div
                        key={group.room}
                        className="rounded-2xl border border-slate-200 bg-white p-5"
                      >
                        <h4 className="font-display text-base font-bold text-[#0077B6]">
                          {group.room}
                        </h4>
                        <ul className="mt-3 space-y-2.5">
                          {group.tasks.map((task) => {
                            const key = `${currentService.id}-${group.room}-${task}`;
                            const isChecked = !!checkedTasks[key];
                            return (
                              <li key={key}>
                                <button
                                  type="button"
                                  onClick={() => toggleTask(key)}
                                  className="flex w-full items-start gap-2.5 text-left text-sm text-[#1E293B] hover:text-[#0077B6]"
                                >
                                  {isChecked ? (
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
                                  <span className={isChecked ? 'line-through text-[#64748B]' : ''}>
                                    {task}
                                  </span>
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Sticky Sidebar: Pricing, Add-Ons & Service FAQs */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm font-medium text-[#64748B]">Starting at</span>
                  <span className="font-display text-4xl font-extrabold text-[#0077B6] tabular-nums">
                    ${currentService.startingPrice}
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-2 text-sm text-[#64748B]">
                  <Clock className="h-4 w-4 text-[#0077B6]" aria-hidden="true" />
                  <span>Typical duration: {currentService.estimatedDuration}</span>
                </div>

                <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5 text-sm text-[#1E293B]">
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#0077B6]" aria-hidden="true" />
                    <span>All eco-friendly supplies &amp; HEPA equipment included</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#0077B6]" aria-hidden="true" />
                    <span>Insured, bonded, background-checked W-2 cleaners</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#0077B6]" aria-hidden="true" />
                    <span>24-hour 100% Satisfaction Guarantee</span>
                  </li>
                </ul>

                <button
                  type="button"
                  onClick={() => onSelectServiceToQuote(currentService.id)}
                  className="mt-6 w-full rounded-full bg-[#FFB703] px-6 py-3.5 text-sm font-bold text-[#1E293B] shadow-xs transition-colors hover:bg-[#E5A300]"
                >
                  Book {currentService.shortTitle}
                </button>
              </div>

              {/* Recommended Add-Ons */}
              <div className="rounded-2xl border border-slate-200 bg-[#F0F9FF] p-6">
                <h3 className="font-display text-lg font-bold text-[#0077B6]">
                  Popular Add-Ons for This Service
                </h3>
                <div className="mt-4 space-y-3">
                  {QUOTE_EXTRAS.filter((ex) =>
                    currentService.recommendedAddOns.includes(ex.id)
                  ).map((extra) => (
                    <div
                      key={extra.id}
                      className="flex items-center justify-between rounded-xl bg-white px-4 py-3 border border-slate-200/70"
                    >
                      <div className="flex items-center gap-2.5">
                        <PlusCircle className="h-4 w-4 text-[#0077B6]" aria-hidden="true" />
                        <div>
                          <div className="text-sm font-semibold text-[#1E293B]">{extra.label}</div>
                          <div className="text-xs text-[#64748B]">{extra.note}</div>
                        </div>
                      </div>
                      <span className="font-display text-sm font-bold text-[#0077B6] tabular-nums">
                        +${extra.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Service-Specific FAQs */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-display text-lg font-bold text-[#1E293B]">
                  Service Questions
                </h3>
                <div className="mt-4 space-y-4">
                  {currentService.faqs.map((faq) => (
                    <div key={faq.question} className="border-b border-slate-100 pb-4 last:border-b-0 last:pb-0">
                      <h4 className="text-sm font-bold text-[#0077B6]">{faq.question}</h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">{faq.answer}</p>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/faq')}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#0077B6] hover:text-[#005F92]"
                >
                  <span>View all FAQs</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
