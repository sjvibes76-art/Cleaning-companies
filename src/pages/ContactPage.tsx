import React, { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND_CONFIG, SERVICES } from '../data/siteData';
import { formatUSPhone, validateEmail, validateUSPhone } from '../utils/validation';
import { PageHero } from '../components/PageHero';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceNeeded, setServiceNeeded] = useState(SERVICES[0].name);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = 'Please enter your name.';
    if (!validateEmail(email)) next.email = 'Please enter a valid email address.';
    if (!validateUSPhone(phone)) next.phone = 'Please enter a valid 10-digit US phone number.';
    if (message.trim().length < 8) next.message = 'Please share a brief note about your cleaning needs.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSubmitted(true);
  };

  return (
    <div>
      <PageHero
        eyebrow="Get in Touch"
        title={`Contact ${BRAND_CONFIG.businessName}`}
        subtitle="Questions about scheduling, custom deep cleans, or commercial walk-throughs? Reach our Austin office directly."
      />

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Contact Info & Service Map Placeholder */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-[#CAF0F8] bg-[#F0F9FF] p-6">
                <h2 className="font-display text-xl font-bold text-[#0077B6]">
                  Austin Office &amp; Hours
                </h2>
                <ul className="mt-5 space-y-4 text-sm text-[#1E293B]">
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0077B6]" aria-hidden="true" />
                    <div>
                      <div className="font-semibold">Phone &amp; Text</div>
                      <a href={BRAND_CONFIG.phoneHref} className="text-[#0077B6] hover:underline tabular-nums">
                        {BRAND_CONFIG.phone}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#0077B6]" aria-hidden="true" />
                    <div>
                      <div className="font-semibold">Email</div>
                      <a href={`mailto:${BRAND_CONFIG.email}`} className="text-[#0077B6] hover:underline">
                        {BRAND_CONFIG.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0077B6]" aria-hidden="true" />
                    <div>
                      <div className="font-semibold">Office Address</div>
                      <div className="text-[#64748B]">{BRAND_CONFIG.address}</div>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0077B6]" aria-hidden="true" />
                    <div>
                      <div className="font-semibold">Business Hours</div>
                      <div className="text-[#64748B]">{BRAND_CONFIG.hours}</div>
                    </div>
                  </li>
                </ul>

                <a
                  href={BRAND_CONFIG.phoneHref}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0077B6] px-6 py-3 text-sm font-bold text-white hover:bg-[#005F92]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span className="tabular-nums">Call {BRAND_CONFIG.phone}</span>
                </a>
              </div>

              {/* Clean Stylized Service Map Placeholder */}
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#F0F9FF] p-5">
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-bold text-[#0077B6]">
                    Austin Metro Dispatch Zone
                  </span>
                  <span className="text-xs text-[#64748B]">Travis &amp; Williamson Counties</span>
                </div>
                <svg
                  viewBox="0 0 400 220"
                  className="mt-3 w-full rounded-xl bg-white border border-[#CAF0F8]"
                  role="img"
                  aria-label="Illustration of Austin, TX service coverage map"
                >
                  <rect width="400" height="220" fill="#F8FAFC" />
                  <path d="M0 130 Q120 115 200 140 T400 120" stroke="#CAF0F8" strokeWidth="14" fill="none" />
                  <line x1="205" y1="0" x2="195" y2="220" stroke="#E2E8F0" strokeWidth="5" />
                  <line x1="0" y1="95" x2="400" y2="105" stroke="#E2E8F0" strokeWidth="4" />
                  <circle cx="200" cy="110" r="68" fill="#0077B6" fillOpacity="0.1" stroke="#0077B6" strokeDasharray="4 4" />
                  <circle cx="200" cy="110" r="9" fill="#FFB703" stroke="#0077B6" strokeWidth="3" />
                  <text x="200" y="92" textAnchor="middle" fill="#0077B6" fontSize="12" fontWeight="700">
                    Austin HQ (78701)
                  </text>
                  <text x="115" y="65" textAnchor="middle" fill="#64748B" fontSize="10">Cedar Park</text>
                  <text x="295" y="60" textAnchor="middle" fill="#64748B" fontSize="10">Round Rock</text>
                  <text x="110" y="160" textAnchor="middle" fill="#64748B" fontSize="10">Westlake</text>
                  <text x="295" y="168" textAnchor="middle" fill="#64748B" fontSize="10">South Austin</text>
                </svg>
              </div>
            </div>

            {/* Contact Form */}
            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs lg:col-span-7">
              {submitted ? (
                <div className="py-12 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#D8F3DC] text-[#0077B6]">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-bold text-[#0077B6]">
                    Message Received!
                  </h2>
                  <p className="mt-2 mx-auto max-w-md text-sm text-[#64748B]">
                    Thanks for reaching out, {name}. Our team has received your inquiry regarding{' '}
                    <span className="font-semibold text-[#1E293B]">{serviceNeeded}</span> and will respond shortly during business hours ({BRAND_CONFIG.hours}).
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setPhone('');
                      setMessage('');
                    }}
                    className="mt-6 rounded-full bg-[#FFB703] px-6 py-3 text-sm font-bold text-[#1E293B] hover:bg-[#E5A300]"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <h2 className="font-display text-2xl font-bold text-[#1E293B]">
                    Send Us a Message
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-semibold text-[#1E293B]">
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((p) => ({ ...p, name: '' }));
                        }}
                        placeholder="Jordan Taylor"
                        className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                      />
                      {errors.name && <p role="alert" className="mt-1 text-xs text-red-600">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-semibold text-[#1E293B]">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                        }}
                        placeholder="jordan@example.com"
                        className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                      />
                      {errors.email && <p role="alert" className="mt-1 text-xs text-red-600">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-phone" className="block text-sm font-semibold text-[#1E293B]">
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(formatUSPhone(e.target.value));
                          if (errors.phone) setErrors((p) => ({ ...p, phone: '' }));
                        }}
                        placeholder="(555) 123-4567"
                        className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm tabular-nums"
                      />
                      {errors.phone && <p role="alert" className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                    </div>

                    <div>
                      <label htmlFor="contact-service" className="block text-sm font-semibold text-[#1E293B]">
                        Service Needed
                      </label>
                      <select
                        id="contact-service"
                        value={serviceNeeded}
                        onChange={(e) => setServiceNeeded(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm"
                      >
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.name}>
                            {s.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-semibold text-[#1E293B]">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((p) => ({ ...p, message: '' }));
                      }}
                      placeholder="Tell us about your home or office, preferred dates, or any special requests."
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm"
                    />
                    {errors.message && <p role="alert" className="mt-1 text-xs text-red-600">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    className="rounded-full bg-[#FFB703] px-7 py-3.5 text-sm font-bold text-[#1E293B] hover:bg-[#E5A300]"
                  >
                    Send Message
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
