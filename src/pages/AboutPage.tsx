import React from 'react';
import { Award, CheckCircle2, FileCheck2, HeartHandshake, Leaf, ShieldCheck } from 'lucide-react';
import { BRAND_CONFIG, IMAGES, TEAM_MEMBERS } from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { ResilientImage } from '../components/ResilientImage';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div>
      <PageHero
        eyebrow="Our Story & Standards"
        title={`About ${BRAND_CONFIG.businessName}`}
        subtitle={`Founded in Austin in ${BRAND_CONFIG.foundedYear}, we built a cleaning company that treats both your home and our employees with genuine respect.`}
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-md">
                <ResilientImage
                  src={IMAGES.teamCleaners}
                  alt="BrightHome Cleaning W-2 team members holding eco-friendly supply caddies"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl font-bold text-[#0077B6]">
                Why we never use unvetted gig subcontractors
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#64748B]">
                Most online booking apps act as middlemen sending strangers to your door. At {BRAND_CONFIG.businessName}, every specialist is a trained W-2 employee earning living wages, paid training, and health benefits—which means low turnover and the same familiar crew caring for your home.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  {
                    icon: Leaf,
                    title: 'EPA Safer Choice Eco-Care',
                    desc: 'Non-toxic plant-derived solutions safe for kids, pets, quartz, and sealed hardwood.',
                  },
                  {
                    icon: ShieldCheck,
                    title: '$2M Liability & Bonding',
                    desc: 'Full commercial general liability, dishonesty bond, and workers comp coverage.',
                  },
                  {
                    icon: FileCheck2,
                    title: '7-Point Background Policy',
                    desc: 'Multi-state criminal, SSN trace, reference verification, and in-person skills testing.',
                  },
                  {
                    icon: HeartHandshake,
                    title: '24-Hour Re-Clean Promise',
                    desc: 'If any checklist item falls short, tell us within 24 hours and we make it right free.',
                  },
                ].map((item) => (
                  <div key={item.title} className="rounded-2xl bg-[#F0F9FF] p-4 border border-[#CAF0F8]">
                    <item.icon className="h-5 w-5 text-[#0077B6]" aria-hidden="true" />
                    <h3 className="mt-2 font-display text-sm font-bold text-[#1E293B]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#64748B]">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Leadership Team */}
          <div className="mt-16">
            <h2 className="font-display text-2xl font-bold text-[#1E293B]">
              Local Leadership Team
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {TEAM_MEMBERS.map((member) => (
                <div
                  key={member.name}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#CAF0F8] font-display text-lg font-bold text-[#0077B6]">
                    {member.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#1E293B]">
                    {member.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#0077B6]">{member.role}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{member.bio}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Background Check & Licensing Strip */}
          <div className="mt-16 rounded-2xl bg-[#0077B6] p-8 text-white sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold text-[#CAF0F8]">
                  <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Safety &amp; Licensing Standards</span>
                </div>
                <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                  Our 5-Step Hiring &amp; Home-Security Standard
                </h2>
                <ul className="mt-4 grid gap-2.5 text-sm text-white/90 sm:grid-cols-2">
                  {[
                    '7-year multi-state criminal & sex-offender screening',
                    'In-person ID verification & right-to-work check',
                    '40-hour paid hands-on training in surface care',
                    'Color-coded microfiber cloths to prevent cross-contamination',
                    'Encrypted smart-lock access notes deleted after completion',
                    'Active $2,000,000 general liability & dishonesty bond',
                  ].map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FFB703]" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <button
                  type="button"
                  onClick={() => onNavigate('/quote')}
                  className="rounded-full bg-[#FFB703] px-7 py-3.5 text-sm font-bold text-[#1E293B] hover:bg-[#E5A300]"
                >
                  Book With Confidence
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
