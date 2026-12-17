import React from 'react';
import { BRAND_CONFIG } from '../data/siteData';
import { PageHero } from '../components/PageHero';

export const LegalPage: React.FC = () => {
  return (
    <div>
      <PageHero
        eyebrow="Policies & Compliance"
        title="Privacy Policy, Terms of Service & Cancellation Policy"
        subtitle={`Effective December 2026 · Applicable to United States visitors and clients of ${BRAND_CONFIG.businessName}.`}
      />

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-4xl space-y-10 px-4 sm:px-6 lg:px-8 text-sm leading-relaxed text-[#64748B]">
          <article className="rounded-2xl border border-slate-200 p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-[#0077B6]">
              1. Privacy Policy (US Visitors)
            </h2>
            <p className="mt-3">
              {BRAND_CONFIG.businessName} collects only the contact, property size, and scheduling details you voluntarily enter when requesting a cleaning quote, applying for employment, or contacting customer support. We never sell or rent personal contact details to third-party data brokers.
            </p>
            <p className="mt-2">
              Property entry notes (such as gate or smart-lock instructions) are restricted to your assigned crew and office supervisors solely to complete scheduled services.
            </p>
          </article>

          <article className="rounded-2xl border border-slate-200 p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-[#0077B6]">
              2. CCPA / US State Privacy Rights Notice
            </h2>
            <p className="mt-3">
              Under the California Consumer Privacy Act (CCPA/CPRA) and applicable US state privacy statutes, visitors have the right to request disclosure of personal information collected, request deletion of personal data, and opt out of any promotional communications at any time.
            </p>
            <p className="mt-2">
              To exercise privacy rights, email{' '}
              <a href={`mailto:${BRAND_CONFIG.email}`} className="font-semibold text-[#0077B6] underline">
                {BRAND_CONFIG.email}
              </a>{' '}
              or call {BRAND_CONFIG.phone}. We do not sell personal information.
            </p>
          </article>

          <article className="rounded-2xl border border-slate-200 p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-[#0077B6]">
              3. Terms of Service &amp; Satisfaction Guarantee
            </h2>
            <p className="mt-3">
              Online instant estimates reflect standard conditions for the bedrooms, bathrooms, and add-ons selected. If a home requires substantially heavier restoration upon arrival, our crew lead will confirm adjustments with you before starting work.
            </p>
            <p className="mt-2">
              Every cleaning includes our 24-Hour 100% Satisfaction Guarantee. If any checklist item was missed, report it within 24 hours of service completion and we will re-clean that area at no additional cost.
            </p>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-[#F0F9FF] p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-[#0077B6]">
              4. 24-Hour Cancellation &amp; Lockout Policy
            </h2>
            <p className="mt-3 text-[#1E293B]">
              You may reschedule, pause, or cancel any residential appointment free of charge at least 24 hours prior to your scheduled arrival window. Cancellations or inability for our crew to enter the property with less than 24 hours&apos; notice incur a $45 late-schedule fee to compensate the reserved cleaning team.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
};
