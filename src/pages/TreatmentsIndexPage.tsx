import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { CLINIC_INFO } from '../data/clinicConfig';
import { TREATMENTS } from '../data/treatments';
import { TreatmentVisual } from '../components/TreatmentVisual';
import { useClinic } from '../context/ClinicContext';
import { FinalConversionSection } from '../components/FinalConversionSection';

export const TreatmentsIndexPage: React.FC = () => {
  const { openEnquiryModal } = useClinic();
  const marquee = TREATMENTS[0];
  const secondary = TREATMENTS[1];
  const rest = TREATMENTS.slice(2);

  return (
    <>
      <SeoHead
        title="Treatments & Services | Ray Kenna Physical Therapy Letterkenny"
        description="Explore all 6 clinical services: I.I.P.T. Physical Therapy, Shockwave Therapy, Faradic Electrotherapy, Remedial Massage, Dry Needling, and Differential Diagnosis."
        path="/treatments"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Treatments & Services', path: '/treatments' },
        ]}
      />

      <PageHero
        kicker="All Six Clinical Services · Letterkenny"
        title="Treatments & Services"
        subtitle="Assessment-led care across six confirmed physical therapy modalities."
        image={CLINIC_INFO.images.heroStudio}
        imageAlt="Illustrative modern physical therapy and movement studio"
        breadcrumbs={[{ label: 'Treatments & Services' }]}
      />

      <section className="py-16 lg:py-22 bg-[#F7FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {marquee && (
              <article className="lg:col-span-2 group bg-white rounded-3xl border border-[#D9E6F2] overflow-hidden grid grid-cols-1 md:grid-cols-12 shadow-[0_12px_36px_-18px_rgba(7,30,52,0.1)] hover:border-[#0A5C99]/50 transition-all">
                <Link
                  to={marquee.path}
                  className="md:col-span-7 block min-h-[260px] md:min-h-[340px] bg-[#EEF5FA] overflow-hidden"
                >
                  <div className="w-full h-full group-hover:scale-[1.03] transition-transform duration-500">
                    <TreatmentVisual treatment={marquee} />
                  </div>
                </Link>
                <div className="md:col-span-5 p-7 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <span className="text-xs font-mono-tabular text-[#0D9488] font-semibold">
                      {marquee.indexLabel}. Service
                    </span>
                    <h2 className="font-display text-2xl font-semibold text-[#071E34]">
                      <Link to={marquee.path} className="hover:text-[#0A5C99] transition-colors">
                        {marquee.title}
                      </Link>
                    </h2>
                    <p className="text-sm text-[#475569] leading-relaxed">{marquee.summary}</p>
                    <ul className="space-y-1.5 pt-2 text-xs text-[#475569]">
                      {marquee.commonReasons.slice(0, 2).map((reason) => (
                        <li key={reason} className="flex items-start gap-2">
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-[#0D9488] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-4 border-t border-[#D9E6F2] flex items-center justify-between gap-3">
                    <Link
                      to={marquee.path}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A5C99] hover:text-[#071E34]"
                    >
                      <span>View details</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => openEnquiryModal(marquee.title)}
                      className="text-xs font-semibold px-3.5 py-2 rounded-xl border border-[#D9E6F2] text-[#071E34] hover:bg-[#EEF5FA] cursor-pointer"
                    >
                      Enquire
                    </button>
                  </div>
                </div>
              </article>
            )}

            {secondary && (
              <article className="lg:col-span-1 group bg-white rounded-3xl border border-[#D9E6F2] overflow-hidden flex flex-col shadow-[0_12px_36px_-18px_rgba(7,30,52,0.1)] hover:border-[#0A5C99]/50 transition-all">
                <Link
                  to={secondary.path}
                  className="block aspect-[16/10] bg-[#EEF5FA] overflow-hidden"
                >
                  <div className="w-full h-full group-hover:scale-[1.03] transition-transform duration-500">
                    <TreatmentVisual treatment={secondary} />
                  </div>
                </Link>
                <div className="p-7 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <span className="text-xs font-mono-tabular text-[#0D9488] font-semibold">
                      {secondary.indexLabel}. Service
                    </span>
                    <h2 className="font-display text-xl font-semibold text-[#071E34]">
                      <Link to={secondary.path} className="hover:text-[#0A5C99] transition-colors">
                        {secondary.title}
                      </Link>
                    </h2>
                    <p className="text-sm text-[#475569] leading-relaxed">{secondary.summary}</p>
                    <ul className="space-y-1 pt-1 text-xs text-[#475569]">
                      {secondary.commonReasons.slice(0, 2).map((reason) => (
                        <li key={reason} className="flex items-start gap-2">
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-[#0D9488] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#D9E6F2] flex items-center justify-between gap-3">
                    <Link
                      to={secondary.path}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A5C99] hover:text-[#071E34]"
                    >
                      <span>View details</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => openEnquiryModal(secondary.title)}
                      className="text-xs font-semibold px-3.5 py-2 rounded-xl border border-[#D9E6F2] text-[#071E34] hover:bg-[#EEF5FA] cursor-pointer"
                    >
                      Enquire
                    </button>
                  </div>
                </div>
              </article>
            )}

            <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
              {rest.map((t) => (
                <article
                  key={t.slug}
                  className="group bg-white rounded-2xl border border-[#D9E6F2] overflow-hidden grid grid-cols-1 sm:grid-cols-12 shadow-[0_8px_24px_-16px_rgba(7,30,52,0.08)] hover:border-[#0A5C99]/50 transition-all"
                >
                  <Link
                    to={t.path}
                    className="sm:col-span-5 block min-h-[200px] bg-[#EEF5FA] overflow-hidden"
                  >
                    <div className="w-full h-full group-hover:scale-[1.03] transition-transform duration-500">
                      <TreatmentVisual treatment={t} />
                    </div>
                  </Link>
                  <div className="sm:col-span-7 p-6 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <span className="text-xs font-mono-tabular text-[#0D9488] font-semibold">
                        {t.indexLabel}. Service
                      </span>
                      <h2 className="font-display text-lg font-semibold text-[#071E34]">
                        <Link to={t.path} className="hover:text-[#0A5C99] transition-colors">
                          {t.title}
                        </Link>
                      </h2>
                      <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                        {t.summary}
                      </p>
                      <ul className="space-y-1 pt-1 text-xs text-[#475569]">
                        {t.commonReasons.slice(0, 2).map((reason) => (
                          <li key={reason} className="flex items-start gap-2">
                            <CheckCircle2
                              className="w-3.5 h-3.5 text-[#0D9488] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{reason}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-3 border-t border-[#D9E6F2] flex items-center justify-between gap-3">
                      <Link
                        to={t.path}
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0A5C99] hover:text-[#071E34]"
                      >
                        <span>View details</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => openEnquiryModal(t.title)}
                        className="text-xs font-semibold px-3 py-1.5 rounded-xl border border-[#D9E6F2] text-[#071E34] hover:bg-[#EEF5FA] cursor-pointer"
                      >
                        Enquire
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#D9E6F2] bg-white px-6 py-4 text-xs text-[#475569]">
            Educational overview prepared for practitioner review. No cure or outcome timeframe is
            guaranteed.
          </div>
        </div>
      </section>

      <FinalConversionSection />
    </>
  );
};
