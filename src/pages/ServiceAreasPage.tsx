import React, { useState } from 'react';
import { CheckCircle2, MapPin, Search } from 'lucide-react';
import { SERVICE_AREAS } from '../data/siteData';
import { isServiceAreaZip, validateZipCode } from '../utils/validation';
import { PageHero } from '../components/PageHero';

interface ServiceAreasPageProps {
  onBookZip: (zip: string) => void;
}

export const ServiceAreasPage: React.FC<ServiceAreasPageProps> = ({ onBookZip }) => {
  const [zipInput, setZipInput] = useState('');
  const [checkedZip, setCheckedZip] = useState<string | null>(null);
  const [zipError, setZipError] = useState('');

  const handleCheckZip = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateZipCode(zipInput)) {
      setZipError('Please enter a valid 5-digit US ZIP code.');
      setCheckedZip(null);
      return;
    }
    setZipError('');
    setCheckedZip(zipInput.trim());
  };

  const zipCovered = checkedZip ? isServiceAreaZip(checkedZip) : false;

  return (
    <div>
      <PageHero
        eyebrow="Greater Austin Metro Coverage"
        title="Cities, Neighborhoods & ZIP Codes Served"
        subtitle="Check your 5-digit ZIP code below to verify instant online booking availability in your neighborhood."
      >
        <form onSubmit={handleCheckZip} noValidate className="flex max-w-md flex-col gap-2 sm:flex-row">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#64748B]"
              aria-hidden="true"
            />
            <input
              type="text"
              inputMode="numeric"
              maxLength={5}
              value={zipInput}
              onChange={(e) => setZipInput(e.target.value.replace(/\D/g, '').slice(0, 5))}
              aria-label="Check your 5-digit ZIP code"
              placeholder="Enter ZIP (e.g. 78704)"
              className="w-full rounded-full border border-slate-300 bg-white py-3 pr-4 pl-10 text-sm text-[#1E293B] focus:border-[#0077B6] focus:outline-none tabular-nums"
            />
          </div>
          <button
            type="submit"
            className="rounded-full bg-[#FFB703] px-6 py-3 text-sm font-bold text-[#1E293B] hover:bg-[#E5A300]"
          >
            Check ZIP
          </button>
        </form>
        {zipError && <p role="alert" className="mt-2 text-xs font-medium text-red-600">{zipError}</p>}
        {checkedZip && (
          <div className="mt-3 inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2.5 text-sm shadow-xs border border-[#CAF0F8]">
            <CheckCircle2 className="h-4 w-4 text-[#0077B6]" aria-hidden="true" />
            {zipCovered ? (
              <span className="text-[#1E293B]">
                Yes! Crews are available in <strong>{checkedZip}</strong>.{' '}
                <button
                  type="button"
                  onClick={() => onBookZip(checkedZip)}
                  className="font-bold text-[#0077B6] underline"
                >
                  Start instant quote
                </button>
              </span>
            ) : (
              <span className="text-[#64748B]">
                <strong>{checkedZip}</strong> is just outside our standard metro zone—call (555) 123-4567 for custom scheduling.
              </span>
            )}
          </div>
        )}
      </PageHero>

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICE_AREAS.map((area) => (
              <article
                key={area.city}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-transform duration-200 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center gap-2 text-[#0077B6]">
                    <MapPin className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <h2 className="font-display text-xl font-bold">{area.city}</h2>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{area.description}</p>
                  <div className="mt-4">
                    <h3 className="text-xs font-semibold text-[#1E293B]">Neighborhoods</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                      {area.neighborhoods.join(' · ')}
                    </p>
                  </div>
                  <div className="mt-4">
                    <h3 className="text-xs font-semibold text-[#1E293B]">ZIP Codes Covered</h3>
                    <p className="mt-1 text-xs font-medium text-[#0077B6] tabular-nums">
                      {area.zips.join(', ')}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onBookZip(area.zips[0])}
                  className="mt-6 w-full rounded-full bg-[#F0F9FF] px-4 py-2.5 text-sm font-semibold text-[#0077B6] transition-colors hover:bg-[#CAF0F8]"
                >
                  Get Quote for {area.city.split(' ')[0]}
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
