import React from 'react';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  children?: React.ReactNode;
}

export const PageHero: React.FC<PageHeroProps> = ({ eyebrow, title, subtitle, children }) => {
  return (
    <section className="bg-[#F0F9FF] border-b border-[#CAF0F8]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#0077B6]">{eyebrow}</p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0077B6] text-balance sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#64748B] sm:text-lg">{subtitle}</p>
          {children && <div className="mt-6">{children}</div>}
        </div>
      </div>
    </section>
  );
};
