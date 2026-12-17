import React, { useState } from 'react';
import { CheckCircle2, Heart, ShieldCheck, Sparkles } from 'lucide-react';
import { BRAND_CONFIG, CAREER_POSITIONS } from '../data/siteData';
import { formatUSPhone, validateEmail, validateUSPhone } from '../utils/validation';
import { PageHero } from '../components/PageHero';

export const CareersPage: React.FC = () => {
  const [selectedRole, setSelectedRole] = useState(CAREER_POSITIONS[0].title);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [experience, setExperience] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (fullName.trim().length < 2) next.fullName = 'Please enter your full name.';
    if (!validateEmail(email)) next.email = 'Please enter a valid email address.';
    if (!validateUSPhone(phone)) next.phone = 'Please enter a valid 10-digit US phone number.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSubmitted(true);
  };

  return (
    <div>
      <PageHero
        eyebrow={`Careers at ${BRAND_CONFIG.businessName}`}
        title="Join a Team That Values Your Craft"
        subtitle="W-2 employment, competitive hourly pay plus 100% of tips, paid training, and zero Sunday shifts."
      />

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-3 mb-12">
            {[
              { icon: Sparkles, title: 'Weekly Direct Deposit', desc: '$21-$29/hr plus 100% of client tips.' },
              { icon: Heart, title: 'Paid Time Off & Benefits', desc: 'PTO accrual, paid holidays, and mileage reimbursement.' },
              { icon: ShieldCheck, title: 'Supportive W-2 Culture', desc: 'All eco-safe supplies provided—work in pairs, never alone.' },
            ].map((b) => (
              <div key={b.title} className="rounded-2xl bg-[#F0F9FF] p-5 border border-[#CAF0F8]">
                <b.icon className="h-5 w-5 text-[#0077B6]" aria-hidden="true" />
                <h2 className="mt-2 font-display text-base font-bold text-[#1E293B]">{b.title}</h2>
                <p className="mt-1 text-sm text-[#64748B]">{b.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <h2 className="font-display text-2xl font-bold text-[#0077B6]">Open Positions</h2>
              {CAREER_POSITIONS.map((pos) => (
                <div
                  key={pos.id}
                  className={`rounded-2xl border p-6 transition-colors ${
                    selectedRole === pos.title
                      ? 'border-[#0077B6] bg-[#F0F9FF]/60'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-[#1E293B]">{pos.title}</h3>
                    <span className="text-sm font-bold text-[#0077B6] tabular-nums">{pos.pay}</span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-[#64748B]">{pos.type}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#64748B]">{pos.summary}</p>
                  <button
                    type="button"
                    onClick={() => setSelectedRole(pos.title)}
                    className="mt-4 rounded-full bg-[#0077B6] px-4 py-2 text-xs font-semibold text-white hover:bg-[#005F92]"
                  >
                    Apply for {pos.title}
                  </button>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs lg:col-span-6">
              {submitted ? (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#D8F3DC] text-[#0077B6]">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-bold text-[#0077B6]">
                    Application Submitted!
                  </h2>
                  <p className="mt-2 text-sm text-[#64748B]">
                    Thank you, {fullName}. Our Austin hiring coordinator has received your interest in{' '}
                    <span className="font-semibold text-[#1E293B]">{selectedRole}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFullName('');
                      setEmail('');
                      setPhone('');
                      setExperience('');
                    }}
                    className="mt-6 rounded-full bg-[#FFB703] px-6 py-3 text-sm font-bold text-[#1E293B] hover:bg-[#E5A300]"
                  >
                    Submit Another Application
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <h2 className="font-display text-xl font-bold text-[#1E293B]">
                    Quick Job Application
                  </h2>
                  <div>
                    <label htmlFor="career-role" className="block text-sm font-semibold text-[#1E293B]">
                      Position
                    </label>
                    <select
                      id="career-role"
                      value={selectedRole}
                      onChange={(e) => setSelectedRole(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm"
                    >
                      {CAREER_POSITIONS.map((p) => (
                        <option key={p.id} value={p.title}>
                          {p.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="career-name" className="block text-sm font-semibold text-[#1E293B]">
                      Full Name
                    </label>
                    <input
                      id="career-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                    />
                    {errors.fullName && <p role="alert" className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="career-email" className="block text-sm font-semibold text-[#1E293B]">
                        Email
                      </label>
                      <input
                        id="career-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@example.com"
                        className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                      />
                      {errors.email && <p role="alert" className="mt-1 text-xs text-red-600">{errors.email}</p>}
                    </div>
                    <div>
                      <label htmlFor="career-phone" className="block text-sm font-semibold text-[#1E293B]">
                        Phone
                      </label>
                      <input
                        id="career-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(formatUSPhone(e.target.value))}
                        placeholder="(555) 123-4567"
                        className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm tabular-nums"
                      />
                      {errors.phone && <p role="alert" className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="career-exp" className="block text-sm font-semibold text-[#1E293B]">
                      Relevant Experience &amp; Availability
                    </label>
                    <textarea
                      id="career-exp"
                      rows={3}
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                      placeholder="Have reliable transportation, valid driver's license, and available Mon-Fri."
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#FFB703] px-6 py-3.5 text-sm font-bold text-[#1E293B] hover:bg-[#E5A300]"
                  >
                    Submit Application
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
