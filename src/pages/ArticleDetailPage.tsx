import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Info } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useClinic } from '../context/ClinicContext';
import { SafeImage } from '../components/SafeImage';
import { FinalConversionSection } from '../components/FinalConversionSection';
import { NotFoundPage } from './NotFoundPage';

export const ArticleDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { articles } = useClinic();
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return <NotFoundPage />;
  }

  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <>
      <SeoHead
        title={`${article.title} | Ray Kenna Physical Therapy`}
        description={article.summary}
        path={`/resources/${article.slug}`}
        type="article"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Resources', path: '/resources' },
          { name: article.title, path: `/resources/${article.slug}` },
        ]}
      />

      <article className="bg-[#F7FAFC]">
        <header className="relative bg-[#071E34] text-white py-14 lg:py-20 overflow-hidden">
          <div className="absolute inset-0 opacity-30">
            <img
              src={article.image}
              alt=""
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(120deg, rgba(7,30,52,0.92) 0%, rgba(10,92,153,0.72) 100%)',
              }}
            />
          </div>
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <Breadcrumbs
              items={[
                { label: 'Resources', to: '/resources' },
                { label: article.title },
              ]}
              dark
            />
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
              <span className="text-[#38BDF8] font-semibold">{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white">
              {article.title}
            </h1>
            <p className="text-base text-slate-200 leading-relaxed">{article.summary}</p>
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-8">
          <div className="rounded-2xl border border-[#D9E6F2] bg-white px-4 py-3 flex items-start gap-2.5 text-xs text-[#475569]">
            <Info className="w-4 h-4 text-[#0A5C99] shrink-0 mt-0.5" aria-hidden="true" />
            <span>{article.reviewStatus}. Not a substitute for individual clinical assessment.</span>
          </div>

          <div className="rounded-3xl overflow-hidden border border-[#D9E6F2] aspect-[16/9]">
            <SafeImage
              src={article.image}
              alt={article.title}
              fallbackTitle={article.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="rounded-3xl border border-[#D9E6F2] bg-white p-6 space-y-3">
            <h2 className="font-display text-lg font-semibold text-[#071E34]">Key Points</h2>
            <ul className="space-y-2 text-sm text-[#475569]">
              {article.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-3xl border border-[#D9E6F2] p-6 sm:p-8 space-y-6">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-2">
                <h2 className="font-display text-xl font-semibold text-[#071E34]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p) => (
                  <p key={p} className="text-[15px] text-[#475569] leading-relaxed">
                    {p}
                  </p>
                ))}
              </section>
            ))}
            <p className="pt-4 border-t border-[#D9E6F2] text-xs text-[#475569]">
              {article.referencesNote}
            </p>
          </div>

          <Link
            to="/resources"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A5C99] hover:text-[#071E34]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>All resources</span>
          </Link>
        </div>
      </article>

      <section className="py-12 bg-white border-t border-[#D9E6F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="font-display text-2xl font-semibold text-[#071E34]">Related Guides</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/resources/${item.slug}`}
                className="rounded-3xl border border-[#D9E6F2] bg-[#F7FAFC] overflow-hidden hover:border-[#0A5C99] transition-colors flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <SafeImage
                    src={item.image}
                    alt={item.title}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 space-y-1.5">
                  <p className="text-xs font-semibold text-[#0D9488]">{item.category}</p>
                  <h3 className="font-display text-base font-semibold text-[#071E34]">{item.title}</h3>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0A5C99]">
                    <span>Read</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalConversionSection />
    </>
  );
};
