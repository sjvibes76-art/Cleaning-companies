import React from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { BLOG_POSTS } from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { ResilientImage } from '../components/ResilientImage';

interface BlogPageProps {
  activeSlug?: string;
  onNavigate: (path: string) => void;
}

export const BlogPage: React.FC<BlogPageProps> = ({ activeSlug, onNavigate }) => {
  const activePost = activeSlug
    ? BLOG_POSTS.find((p) => p.slug === activeSlug)
    : undefined;

  if (activePost) {
    return (
      <div>
        <PageHero
          eyebrow={`${activePost.category} · ${activePost.readTime} · ${activePost.publishedAt}`}
          title={activePost.title}
          subtitle={`By ${activePost.author}`}
        >
          <button
            type="button"
            onClick={() => onNavigate('/blog')}
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#0077B6] border border-[#CAF0F8] hover:bg-[#CAF0F8]/30"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to all guides</span>
          </button>
        </PageHero>

        <article className="bg-white py-12 lg:py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
              <ResilientImage
                src={activePost.image}
                alt={activePost.title}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>

            <p className="mt-8 text-lg leading-relaxed text-[#1E293B]">
              {activePost.excerpt}
            </p>

            <div className="mt-8 space-y-8">
              {activePost.sections.map((sec) => (
                <section key={sec.heading}>
                  <h2 className="font-display text-2xl font-bold text-[#0077B6]">
                    {sec.heading}
                  </h2>
                  {sec.paragraphs.map((para) => (
                    <p key={para} className="mt-3 text-base leading-relaxed text-[#64748B]">
                      {para}
                    </p>
                  ))}
                  {sec.bullets && (
                    <ul className="mt-4 space-y-2.5 rounded-2xl bg-[#F0F9FF] p-5 border border-[#CAF0F8]">
                      {sec.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-sm text-[#1E293B]">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0077B6]" aria-hidden="true" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            <div className="mt-12 rounded-2xl bg-[#0077B6] p-7 text-white flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Rather have our crew handle the checklist?
                </h3>
                <p className="mt-1 text-sm text-white/85">
                  Get a transparent instant quote in 60 seconds.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/quote')}
                className="shrink-0 rounded-full bg-[#FFB703] px-6 py-3 text-sm font-bold text-[#1E293B] hover:bg-[#E5A300]"
              >
                Get a Free Quote
              </button>
            </div>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div>
      <PageHero
        eyebrow="Cleaning Tips & Checklists"
        title="Practical Home & Office Care Guides"
        subtitle="Pro checklists, move-out walkthrough guides, and eco-friendly care routines from our Austin training team."
      />

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.slug}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100">
                  <ResilientImage
                    src={post.image}
                    alt={post.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="text-xs text-[#64748B]">
                    <span className="font-semibold text-[#0077B6]">{post.category}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>{post.publishedAt}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h2 className="mt-2 font-display text-xl font-bold text-[#1E293B]">
                    {post.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#64748B]">
                    {post.excerpt}
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/blog/${post.slug}`)}
                    className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[#0077B6] hover:text-[#005F92]"
                  >
                    <span>Read full guide</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
