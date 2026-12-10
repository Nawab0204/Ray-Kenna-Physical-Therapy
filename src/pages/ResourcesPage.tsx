import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { CLINIC_INFO } from '../data/clinicConfig';
import { useClinic } from '../context/ClinicContext';
import { SafeImage } from '../components/SafeImage';
import { FinalConversionSection } from '../components/FinalConversionSection';

const CATEGORIES = ['All', 'First Visit & Care', 'Treatment Guides', 'Back & Neck', 'Sports Recovery'] as const;

export const ResourcesPage: React.FC = () => {
  const { articles } = useClinic();
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      const catMatch = category === 'All' || a.category === category;
      const textMatch =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [articles, category, query]);

  return (
    <>
      <SeoHead
        title="Health & Recovery Resources | Ray Kenna Physical Therapy Letterkenny"
        description="Patient guides on physical therapy assessments, shockwave therapy, dry needling, remedial massage, and sports recovery."
        path="/resources"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Health & Recovery Resources', path: '/resources' },
        ]}
      />

      <PageHero
        kicker="Patient Education Hub"
        title="Health & Recovery Resources"
        subtitle="Short, practical guides drafted for practitioner review."
        image={CLINIC_INFO.images.donegalRunner}
        imageAlt="Illustrative coastal road runner in County Donegal"
        breadcrumbs={[{ label: 'Health & Recovery Resources' }]}
      />

      <section className="py-16 lg:py-22 bg-[#F7FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5 bg-white p-1.5 rounded-2xl border border-[#D9E6F2]">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-xl transition-colors whitespace-nowrap cursor-pointer ${
                    category === cat ? 'bg-[#071E34] text-white' : 'text-[#475569] hover:text-[#071E34]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className="w-4 h-4 text-[#475569] absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                aria-label="Search recovery articles"
                placeholder="Search guides…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full rounded-2xl border border-[#D9E6F2] bg-white pl-10 pr-4 py-2.5 text-sm text-[#071E34] focus:border-[#0A5C99] focus:outline-none"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="bg-white rounded-3xl border border-[#D9E6F2] p-10 text-center space-y-2">
              <p className="font-display text-lg font-semibold text-[#071E34]">No matching guides</p>
              <p className="text-sm text-[#475569]">Clear your filter to view all resources.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((article) => (
                <article
                  key={article.slug}
                  className="group bg-white rounded-3xl border border-[#D9E6F2] overflow-hidden flex flex-col hover:border-[#0A5C99]/50 transition-colors shadow-[0_8px_24px_-16px_rgba(7,30,52,0.08)]"
                >
                  <Link
                    to={`/resources/${article.slug}`}
                    className="block aspect-[16/10] bg-[#EEF5FA] overflow-hidden"
                  >
                    <SafeImage
                      src={article.image}
                      alt={article.title}
                      fallbackTitle={article.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </Link>
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs text-[#475569]">
                        <span className="font-semibold text-[#0D9488]">{article.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h2 className="font-display text-lg font-semibold text-[#071E34] leading-snug">
                        <Link to={`/resources/${article.slug}`} className="hover:text-[#0A5C99]">
                          {article.title}
                        </Link>
                      </h2>
                      <p className="text-xs text-[#475569] leading-relaxed">{article.summary}</p>
                    </div>

                    <div className="pt-3 border-t border-[#D9E6F2] flex items-center justify-between gap-2">
                      <Link
                        to={`/resources/${article.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A5C99] hover:text-[#071E34]"
                      >
                        <span>Read guide</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                      <span className="text-[11px] text-[#475569]">Draft</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <FinalConversionSection />
    </>
  );
};
