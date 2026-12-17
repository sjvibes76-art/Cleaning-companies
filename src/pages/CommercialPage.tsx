import React, { useState } from 'react';
import {
  Building2,
  Check,
  CheckCircle2,
  Dumbbell,
  GraduationCap,
  ShieldCheck,
  ShoppingBag,
  Stethoscope,
} from 'lucide-react';
import { IMAGES } from '../data/siteData';
import { calculateCommercialEstimate, type CommercialEstimateInput } from '../utils/pricing';
import { formatUSPhone, validateEmail, validateUSPhone } from '../utils/validation';
import { PageHero } from '../components/PageHero';
import { ResilientImage } from '../components/ResilientImage';

const SECTORS: {
  id: CommercialEstimateInput['facilityType'];
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  detail: string;
}[] = [
  {
    id: 'office',
    name: 'Corporate Offices',
    icon: Building2,
    detail: 'Workstations, conference glass, lobbies, breakrooms, and restrooms.',
  },
  {
    id: 'clinic',
    name: 'Medical & Dental Clinics',
    icon: Stethoscope,
    detail: 'EPA-registered exam room sanitizing, waiting areas, and reception desks.',
  },
  {
    id: 'gym',
    name: 'Gyms & Fitness Studios',
    icon: Dumbbell,
    detail: 'Rubber floor sanitizing, locker rooms, mirrors, and high-touch equipment.',
  },
  {
    id: 'retail',
    name: 'Retail & Showrooms',
    icon: ShoppingBag,
    detail: 'Streak-free storefront glass, fitting rooms, and polished sales floors.',
  },
  {
    id: 'school',
    name: 'Schools & Daycares',
    icon: GraduationCap,
    detail: 'Non-toxic classroom disinfection, cafeterias, and hallway floor care.',
  },
];

export const CommercialPage: React.FC = () => {
  const [facilityType, setFacilityType] = useState<CommercialEstimateInput['facilityType']>('office');
  const [sqFt, setSqFt] = useState(3500);
  const [visitsPerWeek, setVisitsPerWeek] = useState(3);

  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const commercialQuote = calculateCommercialEstimate({ facilityType, sqFt, visitsPerWeek });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (companyName.trim().length < 2) nextErrors.companyName = 'Enter your business name.';
    if (contactName.trim().length < 2) nextErrors.contactName = 'Enter your contact name.';
    if (!validateEmail(email)) nextErrors.email = 'Enter a valid business email.';
    if (!validateUSPhone(phone)) nextErrors.phone = 'Enter a valid 10-digit US phone number.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitted(true);
  };

  return (
    <div>
      <PageHero
        eyebrow="Commercial & Janitorial Division"
        title="Spotless Workplaces Across Austin"
        subtitle="Evening and daytime commercial care for offices, medical clinics, fitness studios, retail storefronts, and schools—backed by $2M COI coverage."
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-md">
                <ResilientImage
                  src={IMAGES.commercialOffice}
                  alt="Spotless modern corporate office conference room cleaned by BrightHome"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl font-bold text-[#0077B6]">
                Consistent crews &amp; custom facility checklists
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#64748B]">
                Every commercial account gets an assigned supervisor, color-coded microfiber cross-contamination prevention, and digital walkthrough inspections.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-[#1E293B]">
                {[
                  'Certificate of Insurance (COI) issued within 24 hours ($2M aggregate)',
                  'After-hours, early morning, or weekend scheduling with alarm/key security',
                  'Green Seal & EPA Safer Choice disinfectants safe for staff and patients',
                  'Paper goods and soap dispenser restocking management included',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0077B6]" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Industries Grid */}
          <div className="mt-16">
            <h2 className="font-display text-2xl font-bold text-[#1E293B]">
              Facilities We Serve
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {SECTORS.map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => setFacilityType(sec.id)}
                  className={`rounded-2xl border p-5 text-left transition-all ${
                    facilityType === sec.id
                      ? 'border-[#0077B6] bg-[#F0F9FF] shadow-sm'
                      : 'border-slate-200 bg-white hover:border-[#0077B6]/40'
                  }`}
                >
                  <sec.icon className="h-6 w-6 text-[#0077B6]" aria-hidden="true" />
                  <h3 className="mt-3 font-display text-base font-bold text-[#1E293B]">
                    {sec.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">{sec.detail}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Estimator + Custom Quote Request Form */}
          <div className="mt-16 grid gap-8 lg:grid-cols-12">
            <div className="rounded-2xl border border-[#CAF0F8] bg-[#F0F9FF] p-7 lg:col-span-5">
              <h2 className="font-display text-xl font-bold text-[#0077B6]">
                Commercial Budget Estimator
              </h2>
              <p className="mt-1 text-sm text-[#64748B]">
                Adjust facility size and weekly frequency for a ballpark USD range.
              </p>

              <div className="mt-6 space-y-5">
                <div>
                  <label htmlFor="comm-type" className="block text-sm font-semibold text-[#1E293B]">
                    Facility Type
                  </label>
                  <select
                    id="comm-type"
                    value={facilityType}
                    onChange={(e) =>
                      setFacilityType(e.target.value as CommercialEstimateInput['facilityType'])
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-[#1E293B]"
                  >
                    {SECTORS.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <div className="flex justify-between text-sm font-semibold text-[#1E293B]">
                    <label htmlFor="comm-sqft">Approximate Square Footage</label>
                    <span className="text-[#0077B6] tabular-nums">
                      {sqFt.toLocaleString('en-US')} sq ft
                    </span>
                  </div>
                  <input
                    id="comm-sqft"
                    type="range"
                    min={1000}
                    max={25000}
                    step={500}
                    value={sqFt}
                    onChange={(e) => setSqFt(Number(e.target.value))}
                    className="mt-2 w-full accent-[#0077B6]"
                  />
                </div>

                <div>
                  <label htmlFor="comm-visits" className="block text-sm font-semibold text-[#1E293B]">
                    Visits Per Week: {visitsPerWeek}x / week
                  </label>
                  <div className="mt-2 grid grid-cols-5 gap-2">
                    {[1, 2, 3, 5, 7].map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setVisitsPerWeek(v)}
                        className={`rounded-xl py-2 text-xs font-bold ${
                          visitsPerWeek === v
                            ? 'bg-[#0077B6] text-white'
                            : 'bg-white text-[#1E293B] border border-slate-200'
                        }`}
                      >
                        {v}x
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-white p-5 border border-slate-200">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-medium text-[#64748B]">Est. per visit</span>
                    <span className="font-display text-2xl font-extrabold text-[#0077B6] tabular-nums">
                      ${commercialQuote.perVisit}
                    </span>
                  </div>
                  <div className="mt-2 flex items-baseline justify-between border-t border-slate-100 pt-2">
                    <span className="text-xs font-medium text-[#64748B]">Est. monthly total</span>
                    <span className="font-display text-lg font-bold text-[#1E293B] tabular-nums">
                      ${commercialQuote.monthlyEstimate.toLocaleString('en-US')}/mo
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs lg:col-span-7">
              {submitted ? (
                <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#D8F3DC] text-[#0077B6]">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-[#0077B6]">
                    Commercial Proposal Request Received
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-[#64748B]">
                    Thank you, {contactName}. We have logged your custom walkthrough request for{' '}
                    <span className="font-semibold text-[#1E293B]">{companyName}</span> ({sqFt.toLocaleString('en-US')} sq ft, {visitsPerWeek}x/week).
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setCompanyName('');
                      setContactName('');
                      setEmail('');
                      setPhone('');
                      setNotes('');
                    }}
                    className="mt-6 rounded-full bg-[#FFB703] px-6 py-3 text-sm font-bold text-[#1E293B] hover:bg-[#E5A300]"
                  >
                    Submit Another Facility Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-xl font-bold text-[#1E293B]">
                      Request a Custom Walkthrough &amp; Quote
                    </h2>
                    <ShieldCheck className="h-5 w-5 text-[#0077B6]" aria-hidden="true" />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="comm-company" className="block text-sm font-semibold text-[#1E293B]">
                        Company / Facility Name
                      </label>
                      <input
                        id="comm-company"
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="Austin Dental Group"
                        className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                      />
                      {errors.companyName && (
                        <p role="alert" className="mt-1 text-xs text-red-600">{errors.companyName}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="comm-contact" className="block text-sm font-semibold text-[#1E293B]">
                        Your Name
                      </label>
                      <input
                        id="comm-contact"
                        type="text"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Claire Bennett"
                        className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                      />
                      {errors.contactName && (
                        <p role="alert" className="mt-1 text-xs text-red-600">{errors.contactName}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="comm-email" className="block text-sm font-semibold text-[#1E293B]">
                        Work Email
                      </label>
                      <input
                        id="comm-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="claire@company.com"
                        className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1 text-xs text-red-600">{errors.email}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="comm-phone" className="block text-sm font-semibold text-[#1E293B]">
                        Phone Number
                      </label>
                      <input
                        id="comm-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(formatUSPhone(e.target.value))}
                        placeholder="(555) 123-4567"
                        className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm tabular-nums"
                      />
                      {errors.phone && (
                        <p role="alert" className="mt-1 text-xs text-red-600">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="comm-notes" className="block text-sm font-semibold text-[#1E293B]">
                      Cleaning Scope &amp; Preferred Walkthrough Times
                    </label>
                    <textarea
                      id="comm-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="3 restrooms, 12 workstations, breakroom; prefer Tuesday/Thursday evenings."
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="rounded-full bg-[#FFB703] px-7 py-3.5 text-sm font-bold text-[#1E293B] hover:bg-[#E5A300]"
                  >
                    Request Custom Commercial Quote
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
