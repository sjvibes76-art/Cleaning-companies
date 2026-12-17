import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Tag,
  Users,
} from 'lucide-react';
import { QUOTE_EXTRAS, RECURRING_TIERS, SERVICES } from '../data/siteData';
import {
  calculateQuoteEstimate,
  normalizePromoCode,
  type ExtraId,
  type FrequencyId,
  type ServiceTypeId,
} from '../utils/pricing';
import {
  formatUSPhone,
  generateBookingReference,
  isServiceAreaZip,
  validateEmail,
  validateUSPhone,
  validateZipCode,
} from '../utils/validation';
import { PageHero } from '../components/PageHero';

export interface QuotePrefillState {
  zip?: string;
  serviceType?: ServiceTypeId;
  bedrooms?: number;
  bathrooms?: number;
  frequency?: FrequencyId;
  promoCode?: string;
}

interface QuotePageProps {
  prefill?: QuotePrefillState;
  onNavigate: (path: string) => void;
}

const TIME_WINDOWS = [
  'Morning (8:00 AM - 11:00 AM)',
  'Midday (11:00 AM - 2:00 PM)',
  'Afternoon (2:00 PM - 5:00 PM)',
];

export const QuotePage: React.FC<QuotePageProps> = ({ prefill, onNavigate }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [serviceType, setServiceType] = useState<ServiceTypeId>(prefill?.serviceType ?? 'standard');
  const [bedrooms, setBedrooms] = useState<number>(prefill?.bedrooms ?? 2);
  const [bathrooms, setBathrooms] = useState<number>(prefill?.bathrooms ?? 2);
  const [zip, setZip] = useState<string>(prefill?.zip ?? '78701');

  const [frequency, setFrequency] = useState<FrequencyId>(prefill?.frequency ?? 'biweekly');
  const [extras, setExtras] = useState<ExtraId[]>([]);
  const [preferredDate, setPreferredDate] = useState<string>(() => {
    const d = new Date();
    d.setDate(d.getDate() + 3);
    return d.toISOString().split('T')[0] ?? '2026-12-20';
  });
  const [timeWindow, setTimeWindow] = useState<string>(TIME_WINDOWS[0]);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [instructions, setInstructions] = useState('');
  const [promoCode, setPromoCode] = useState(prefill?.promoCode ?? '');
  const [promoMessage, setPromoMessage] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  const estimate = calculateQuoteEstimate({
    serviceType,
    bedrooms,
    bathrooms,
    frequency,
    extras,
    promoCode,
  });

  const selectedService = SERVICES.find((s) => s.id === serviceType) ?? SERVICES[0];

  const toggleExtra = (id: ExtraId) => {
    setExtras((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleApplyPromo = () => {
    if (normalizePromoCode(promoCode) === 'CLEAN10') {
      setPromoMessage('10% welcome discount (CLEAN10) applied!');
    } else if (!promoCode.trim()) {
      setPromoMessage('');
    } else {
      setPromoMessage('Promo code not recognized. Try CLEAN10 for 10% off your first clean.');
    }
  };

  const validateStepOne = () => {
    const nextErrors: Record<string, string> = {};
    if (!validateZipCode(zip)) {
      nextErrors.zip = 'Please enter a valid 5-digit US ZIP code.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const validateStepTwo = () => {
    const nextErrors: Record<string, string> = {};
    if (!preferredDate) {
      nextErrors.preferredDate = 'Please select a preferred cleaning date.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const validateStepThree = () => {
    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!validateEmail(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!validateUSPhone(phone)) {
      nextErrors.phone = 'Please enter a valid 10-digit US phone number.';
    }
    if (streetAddress.trim().length < 5) {
      nextErrors.streetAddress = 'Please enter your street address.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStepOne()) {
      setStep(2);
    } else if (step === 2 && validateStepTwo()) {
      setStep(3);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStepThree()) return;
    setConfirmedRef(generateBookingReference());
  };

  const handleReset = () => {
    setConfirmedRef(null);
    setStep(1);
    setExtras([]);
    setFullName('');
    setEmail('');
    setPhone('');
    setStreetAddress('');
    setInstructions('');
    setErrors({});
  };

  return (
    <div>
      <PageHero
        eyebrow="Instant Quote & Online Booking"
        title="Customize Your Clean & See Live Pricing"
        subtitle="Select your home size, frequency, and optional extras. Your USD estimate updates live on every change."
      />

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {confirmedRef ? (
            <div
              data-testid="quote-confirmation"
              className="mx-auto max-w-3xl rounded-2xl border border-[#CAF0F8] bg-[#F0F9FF] p-8 shadow-md sm:p-10"
            >
              <div className="flex flex-col items-center text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#D8F3DC] text-[#0077B6]">
                  <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                </div>
                <p className="mt-4 text-sm font-semibold text-[#0077B6]">
                  Booking Request Confirmed · Ref #{confirmedRef}
                </p>
                <h2 className="mt-1 font-display text-3xl font-extrabold text-[#1E293B]">
                  Thank you, {fullName.trim()}!
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#64748B]">
                  We have reserved your preferred window and prepared your cleaning summary below. No payment is charged until after your cleaning is complete.
                </p>
              </div>

              <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="font-display text-base font-bold text-[#0077B6]">
                  Reservation Summary
                </h3>
                <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-[#64748B]">Service</dt>
                    <dd className="font-semibold text-[#1E293B]">{selectedService.name}</dd>
                  </div>
                  <div>
                    <dt className="text-[#64748B]">Home Size</dt>
                    <dd className="font-semibold text-[#1E293B]">
                      {bedrooms} Bed / {bathrooms} Bath · ZIP {zip}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#64748B]">Schedule</dt>
                    <dd className="font-semibold text-[#1E293B]">
                      {preferredDate} · {timeWindow}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#64748B]">Frequency</dt>
                    <dd className="font-semibold text-[#1E293B]">
                      {RECURRING_TIERS.find((f) => f.id === frequency)?.label}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#64748B]">Service Address</dt>
                    <dd className="font-semibold text-[#1E293B]">{streetAddress}</dd>
                  </div>
                  <div>
                    <dt className="text-[#64748B]">Contact</dt>
                    <dd className="font-semibold text-[#1E293B]">
                      {phone} · {email}
                    </dd>
                  </div>
                </dl>

                {extras.length > 0 && (
                  <div className="mt-4 border-t border-slate-100 pt-4 text-sm">
                    <span className="font-medium text-[#64748B]">Selected Extras: </span>
                    <span className="font-semibold text-[#1E293B]">
                      {extras
                        .map((id) => QUOTE_EXTRAS.find((e) => e.id === id)?.label)
                        .filter(Boolean)
                        .join(', ')}
                    </span>
                  </div>
                )}

                <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4">
                  <span className="font-display text-base font-bold text-[#1E293B]">
                    Estimated Total
                  </span>
                  <span className="font-display text-3xl font-extrabold text-[#0077B6] tabular-nums">
                    ${estimate.estimatedTotal}
                  </span>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded-full bg-[#FFB703] px-6 py-3 text-sm font-bold text-[#1E293B] hover:bg-[#E5A300]"
                >
                  Book Another Cleaning
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/')}
                  className="rounded-full border border-[#0077B6]/30 bg-white px-6 py-3 text-sm font-semibold text-[#0077B6] hover:bg-[#CAF0F8]/30"
                >
                  Return to Home
                </button>
              </div>
            </div>
          ) : (
            <div className="grid items-start gap-8 lg:grid-cols-12">
              {/* Multi-Step Form */}
              <div className="lg:col-span-8">
                {/* Step Indicator */}
                <div className="mb-8 flex items-center gap-2 sm:gap-4">
                  {[
                    { num: 1, label: 'Service & Home' },
                    { num: 2, label: 'Extras & Schedule' },
                    { num: 3, label: 'Your Details' },
                  ].map((s) => {
                    const active = step === s.num;
                    const done = step > s.num;
                    return (
                      <button
                        key={s.num}
                        type="button"
                        onClick={() => {
                          if (s.num < step) setStep(s.num as 1 | 2 | 3);
                        }}
                        className={`flex flex-1 items-center gap-2 rounded-2xl border px-3 py-3 text-left text-xs font-semibold transition-colors sm:px-4 sm:text-sm ${
                          active
                            ? 'border-[#0077B6] bg-[#F0F9FF] text-[#0077B6]'
                            : done
                              ? 'border-[#D8F3DC] bg-[#D8F3DC]/40 text-[#1E293B]'
                              : 'border-slate-200 bg-white text-[#64748B]'
                        }`}
                      >
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                            active
                              ? 'bg-[#0077B6] text-white'
                              : done
                                ? 'bg-[#0077B6] text-white'
                                : 'bg-slate-200 text-[#1E293B]'
                          }`}
                        >
                          {done ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : s.num}
                        </span>
                        <span className="truncate">{s.label}</span>
                      </button>
                    );
                  })}
                </div>

                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
                >
                  {step === 1 && (
                    <div className="space-y-6">
                      <div>
                        <h2 className="font-display text-xl font-bold text-[#1E293B]">
                          1. Choose your service &amp; home size
                        </h2>
                        <p className="mt-1 text-sm text-[#64748B]">
                          All supplies, equipment, and insured teams are included.
                        </p>
                      </div>

                      <div>
                        <label
                          htmlFor="quote-service-type"
                          className="block text-sm font-semibold text-[#1E293B]"
                        >
                          Service Type
                        </label>
                        <div className="mt-2 grid gap-3 sm:grid-cols-2">
                          {SERVICES.map((svc) => {
                            const selected = serviceType === svc.id;
                            return (
                              <button
                                key={svc.id}
                                type="button"
                                onClick={() => setServiceType(svc.id)}
                                className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors ${
                                  selected
                                    ? 'border-[#0077B6] bg-[#F0F9FF] text-[#0077B6]'
                                    : 'border-slate-200 bg-white text-[#1E293B] hover:border-slate-300'
                                }`}
                              >
                                <span className="text-sm font-semibold">{svc.shortTitle}</span>
                                <span className="text-xs font-bold tabular-nums">
                                  From ${svc.startingPrice}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-3">
                        <div>
                          <label htmlFor="quote-bedrooms" className="block text-sm font-semibold text-[#1E293B]">
                            Bedrooms
                          </label>
                          <select
                            id="quote-bedrooms"
                            value={bedrooms}
                            onChange={(e) => setBedrooms(Number(e.target.value))}
                            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#1E293B] focus:border-[#0077B6] focus:outline-none focus:ring-2 focus:ring-[#CAF0F8]"
                          >
                            {[1, 2, 3, 4, 5, 6].map((n) => (
                              <option key={n} value={n}>
                                {n} {n === 1 ? 'Bedroom' : 'Bedrooms'}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label htmlFor="quote-bathrooms" className="block text-sm font-semibold text-[#1E293B]">
                            Bathrooms
                          </label>
                          <select
                            id="quote-bathrooms"
                            value={bathrooms}
                            onChange={(e) => setBathrooms(Number(e.target.value))}
                            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#1E293B] focus:border-[#0077B6] focus:outline-none focus:ring-2 focus:ring-[#CAF0F8]"
                          >
                            {[1, 1.5, 2, 2.5, 3, 3.5, 4, 5].map((n) => (
                              <option key={n} value={n}>
                                {n} {n === 1 ? 'Bathroom' : 'Bathrooms'}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label htmlFor="quote-zip" className="block text-sm font-semibold text-[#1E293B]">
                            ZIP Code
                          </label>
                          <input
                            id="quote-zip"
                            type="text"
                            inputMode="numeric"
                            maxLength={5}
                            value={zip}
                            onChange={(e) => {
                              setZip(e.target.value.replace(/\D/g, '').slice(0, 5));
                              if (errors.zip) setErrors((prev) => ({ ...prev, zip: '' }));
                            }}
                            placeholder="78701"
                            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#1E293B] focus:border-[#0077B6] focus:outline-none focus:ring-2 focus:ring-[#CAF0F8] tabular-nums"
                          />
                          {errors.zip ? (
                            <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                              {errors.zip}
                            </p>
                          ) : (
                            zip.length === 5 && (
                              <p className="mt-1 text-xs text-[#0077B6]">
                                {isServiceAreaZip(zip)
                                  ? 'Covered in Greater Austin'
                                  : 'Outside core zone — confirm availability on submit'}
                              </p>
                            )
                          )}
                        </div>
                      </div>

                      <div className="flex justify-end pt-2">
                        <button
                          type="button"
                          onClick={handleNext}
                          className="inline-flex items-center gap-2 rounded-full bg-[#FFB703] px-7 py-3.5 text-sm font-bold text-[#1E293B] hover:bg-[#E5A300]"
                        >
                          <span>Continue to Extras &amp; Date</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-6">
                      <div>
                        <h2 className="font-display text-xl font-bold text-[#1E293B]">
                          2. Frequency, Extras &amp; Preferred Date
                        </h2>
                        <p className="mt-1 text-sm text-[#64748B]">
                          Save up to 20% by selecting a recurring schedule.
                        </p>
                      </div>

                      <div>
                        <span className="block text-sm font-semibold text-[#1E293B]">
                          How often should we clean?
                        </span>
                        <div className="mt-2 grid gap-3 sm:grid-cols-4">
                          {RECURRING_TIERS.map((plan) => {
                            const active = frequency === plan.id;
                            return (
                              <button
                                key={plan.id}
                                type="button"
                                onClick={() => setFrequency(plan.id)}
                                className={`rounded-xl border p-3.5 text-left transition-colors ${
                                  active
                                    ? 'border-[#0077B6] bg-[#F0F9FF] text-[#0077B6]'
                                    : 'border-slate-200 bg-white text-[#1E293B] hover:border-slate-300'
                                }`}
                              >
                                <div className="text-sm font-bold">{plan.label}</div>
                                <div className="mt-0.5 text-xs font-semibold text-[#0077B6]">
                                  {plan.badge}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <span className="block text-sm font-semibold text-[#1E293B]">
                          Optional Add-On Extras
                        </span>
                        <div className="mt-2 grid gap-3 sm:grid-cols-2">
                          {QUOTE_EXTRAS.map((extra) => {
                            const selected = extras.includes(extra.id);
                            return (
                              <button
                                key={extra.id}
                                type="button"
                                onClick={() => toggleExtra(extra.id)}
                                aria-pressed={selected}
                                className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors ${
                                  selected
                                    ? 'border-[#0077B6] bg-[#F0F9FF]'
                                    : 'border-slate-200 bg-white hover:border-slate-300'
                                }`}
                              >
                                <div>
                                  <div className="text-sm font-semibold text-[#1E293B]">
                                    {extra.label}
                                  </div>
                                  <div className="text-xs text-[#64748B]">{extra.note}</div>
                                </div>
                                <span className="ml-3 shrink-0 rounded-full bg-[#CAF0F8]/70 px-2.5 py-1 text-xs font-bold text-[#005F92] tabular-nums">
                                  +${extra.price}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="quote-date" className="block text-sm font-semibold text-[#1E293B]">
                            Preferred Date
                          </label>
                          <div className="relative mt-1.5">
                            <input
                              id="quote-date"
                              type="date"
                              value={preferredDate}
                              onChange={(e) => setPreferredDate(e.target.value)}
                              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#1E293B] focus:border-[#0077B6] focus:outline-none focus:ring-2 focus:ring-[#CAF0F8]"
                            />
                          </div>
                          {errors.preferredDate && (
                            <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                              {errors.preferredDate}
                            </p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="quote-time" className="block text-sm font-semibold text-[#1E293B]">
                            Arrival Window
                          </label>
                          <select
                            id="quote-time"
                            value={timeWindow}
                            onChange={(e) => setTimeWindow(e.target.value)}
                            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#1E293B] focus:border-[#0077B6] focus:outline-none focus:ring-2 focus:ring-[#CAF0F8]"
                          >
                            {TIME_WINDOWS.map((win) => (
                              <option key={win} value={win}>
                                {win}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-[#1E293B] hover:bg-slate-50"
                        >
                          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                          <span>Back</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleNext}
                          className="inline-flex items-center gap-2 rounded-full bg-[#FFB703] px-7 py-3.5 text-sm font-bold text-[#1E293B] hover:bg-[#E5A300]"
                        >
                          <span>Continue to Contact Details</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="space-y-5">
                      <div>
                        <h2 className="font-display text-xl font-bold text-[#1E293B]">
                          3. Contact Details &amp; Special Instructions
                        </h2>
                        <p className="mt-1 text-sm text-[#64748B]">
                          You won&apos;t be charged now—pay only after your home shines.
                        </p>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="quote-name" className="block text-sm font-semibold text-[#1E293B]">
                            Full Name
                          </label>
                          <input
                            id="quote-name"
                            type="text"
                            value={fullName}
                            onChange={(e) => {
                              setFullName(e.target.value);
                              if (errors.fullName) setErrors((p) => ({ ...p, fullName: '' }));
                            }}
                            placeholder="Sarah Jenkins"
                            className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-[#1E293B] focus:border-[#0077B6] focus:outline-none focus:ring-2 focus:ring-[#CAF0F8]"
                          />
                          {errors.fullName && (
                            <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                              {errors.fullName}
                            </p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="quote-email" className="block text-sm font-semibold text-[#1E293B]">
                            Email Address
                          </label>
                          <input
                            id="quote-email"
                            type="email"
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value);
                              if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                            }}
                            placeholder="sarah@example.com"
                            className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-[#1E293B] focus:border-[#0077B6] focus:outline-none focus:ring-2 focus:ring-[#CAF0F8]"
                          />
                          {errors.email && (
                            <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                              {errors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="quote-phone" className="block text-sm font-semibold text-[#1E293B]">
                            Phone Number
                          </label>
                          <input
                            id="quote-phone"
                            type="tel"
                            value={phone}
                            onChange={(e) => {
                              setPhone(formatUSPhone(e.target.value));
                              if (errors.phone) setErrors((p) => ({ ...p, phone: '' }));
                            }}
                            placeholder="(555) 123-4567"
                            className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-[#1E293B] focus:border-[#0077B6] focus:outline-none focus:ring-2 focus:ring-[#CAF0F8] tabular-nums"
                          />
                          {errors.phone && (
                            <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                              {errors.phone}
                            </p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="quote-address" className="block text-sm font-semibold text-[#1E293B]">
                            Street Address
                          </label>
                          <input
                            id="quote-address"
                            type="text"
                            value={streetAddress}
                            onChange={(e) => {
                              setStreetAddress(e.target.value);
                              if (errors.streetAddress)
                                setErrors((p) => ({ ...p, streetAddress: '' }));
                            }}
                            placeholder="1204 Barton Springs Rd, Apt 4B"
                            className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-[#1E293B] focus:border-[#0077B6] focus:outline-none focus:ring-2 focus:ring-[#CAF0F8]"
                          />
                          {errors.streetAddress && (
                            <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                              {errors.streetAddress}
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="quote-notes" className="block text-sm font-semibold text-[#1E293B]">
                          Special Instructions (Entry code, pets, focus areas)
                        </label>
                        <textarea
                          id="quote-notes"
                          rows={3}
                          value={instructions}
                          onChange={(e) => setInstructions(e.target.value)}
                          placeholder="Friendly golden retriever at home; please focus on master bath glass."
                          className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-[#1E293B] focus:border-[#0077B6] focus:outline-none focus:ring-2 focus:ring-[#CAF0F8]"
                        />
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-[#1E293B] hover:bg-slate-50"
                        >
                          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                          <span>Back</span>
                        </button>
                        <button
                          type="submit"
                          className="rounded-full bg-[#FFB703] px-8 py-3.5 text-sm font-bold text-[#1E293B] shadow-md hover:bg-[#E5A300]"
                        >
                          Complete Booking Request
                        </button>
                      </div>
                    </div>
                  )}
                </form>
              </div>

              {/* Live Price Estimate Summary */}
              <aside className="lg:sticky lg:top-24 lg:col-span-4">
                <div className="rounded-2xl border border-[#CAF0F8] bg-[#F0F9FF] p-6 shadow-sm">
                  <h3 className="font-display text-lg font-bold text-[#0077B6]">
                    Live Price Estimate
                  </h3>
                  <p className="mt-0.5 text-xs text-[#64748B]">
                    Updates automatically as you customize your clean
                  </p>

                  <div className="mt-5 space-y-2.5 border-t border-[#CAF0F8] pt-4 text-sm">
                    <div className="flex justify-between">
                      <span className="text-[#64748B]">{selectedService.shortTitle} Base</span>
                      <span className="font-semibold text-[#1E293B] tabular-nums">
                        ${estimate.basePrice}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#64748B]">
                        {bedrooms} Bed / {bathrooms} Bath
                      </span>
                      <span className="font-semibold text-[#1E293B] tabular-nums">
                        +${estimate.roomAdjustment}
                      </span>
                    </div>
                    {extras.length > 0 && (
                      <div className="flex justify-between">
                        <span className="text-[#64748B]">
                          Selected Extras ({extras.length})
                        </span>
                        <span className="font-semibold text-[#1E293B] tabular-nums">
                          +${estimate.extrasTotal}
                        </span>
                      </div>
                    )}
                    {estimate.frequencyDiscountAmount > 0 && (
                      <div className="flex justify-between text-[#0077B6]">
                        <span>
                          {RECURRING_TIERS.find((f) => f.id === frequency)?.label} Savings (
                          {Math.round(estimate.frequencyDiscountRate * 100)}%)
                        </span>
                        <span className="font-bold tabular-nums">
                          -${estimate.frequencyDiscountAmount}
                        </span>
                      </div>
                    )}
                    {estimate.promoDiscountAmount > 0 && (
                      <div className="flex justify-between text-[#0077B6]">
                        <span>Promo Code (CLEAN10)</span>
                        <span className="font-bold tabular-nums">
                          -${estimate.promoDiscountAmount}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Promo Code Input */}
                  <div className="mt-5 border-t border-[#CAF0F8] pt-4">
                    <label htmlFor="quote-promo" className="block text-xs font-semibold text-[#1E293B]">
                      Have a promo code? (Try CLEAN10)
                    </label>
                    <div className="mt-1.5 flex gap-2">
                      <div className="relative flex-1">
                        <Tag
                          className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#64748B]"
                          aria-hidden="true"
                        />
                        <input
                          id="quote-promo"
                          type="text"
                          value={promoCode}
                          onChange={(e) => setPromoCode(e.target.value)}
                          placeholder="CLEAN10"
                          className="w-full rounded-xl border border-slate-300 bg-white py-2 pr-3 pl-8 text-xs font-medium uppercase text-[#1E293B] focus:border-[#0077B6] focus:outline-none"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={handleApplyPromo}
                        className="rounded-xl bg-[#0077B6] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#005F92]"
                      >
                        Apply
                      </button>
                    </div>
                    {promoMessage && (
                      <p className="mt-1.5 text-xs font-medium text-[#0077B6]">{promoMessage}</p>
                    )}
                  </div>

                  {/* Total */}
                  <div className="mt-5 flex items-baseline justify-between border-t border-[#CAF0F8] pt-4">
                    <span className="font-display text-base font-bold text-[#1E293B]">
                      Estimated Total
                    </span>
                    <span
                      data-testid="live-quote-total"
                      className="font-display text-3xl font-extrabold text-[#0077B6] tabular-nums"
                    >
                      ${estimate.estimatedTotal}
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-white p-3 text-xs text-[#64748B] border border-slate-200/60">
                    <div className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#0077B6]" aria-hidden="true" />
                      <span className="tabular-nums">~{estimate.estimatedHours} hrs est.</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-[#0077B6]" aria-hidden="true" />
                      <span>{estimate.teamSize} cleaners</span>
                    </div>
                    <div className="col-span-2 flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#0077B6]" aria-hidden="true" />
                      <span>
                        {preferredDate} · {timeWindow.split(' ')[0]}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-2 text-xs font-medium text-[#64748B]">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-[#0077B6]" aria-hidden="true" />
                    <span>Backed by our 24-hour 100% Satisfaction Guarantee.</span>
                  </div>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
