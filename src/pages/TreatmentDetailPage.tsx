import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight, Calendar, CheckCircle2, Phone } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { TreatmentData, TREATMENTS } from '../data/treatments';
import { TreatmentVisual } from '../components/TreatmentVisual';
import { SafeImage } from '../components/SafeImage';
import { FaqAccordion } from '../components/FaqAccordion';
import { CLINIC_INFO } from '../data/clinicConfig';
import { useClinic } from '../context/ClinicContext';
import { FinalConversionSection } from '../components/FinalConversionSection';
import { NotFoundPage } from './NotFoundPage';

export const TreatmentDetailPage: React.FC<{ slug: string }> = ({ slug }) => {
  const { openEnquiryModal } = useClinic();
  const treatment: TreatmentData | undefined = TREATMENTS.find((t) => t.slug === slug);

  if (!treatment) {
    return <NotFoundPage />;
  }

  const related = TREATMENTS.filter((t) => treatment.relatedSlugs.includes(t.slug));

  return (
    <>
      <SeoHead
        title={treatment.seoTitle}
        description={treatment.seoDescription}
        path={treatment.path}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Treatments & Services', path: '/treatments' },
          { name: treatment.title, path: treatment.path },
        ]}
        serviceSchema={{
          name: treatment.title,
          description: treatment.seoDescription,
          serviceType: treatment.title,
        }}
        faqItems={treatment.faqs}
      />

      <section className="relative bg-[#071E34] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img
            src={treatment.image}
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

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <Breadcrumbs
            items={[
              { label: 'Treatments', to: '/treatments' },
              { label: treatment.title },
            ]}
            dark
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-mono-tabular font-semibold tracking-wider text-[#38BDF8]">
                Service {treatment.indexLabel} · Letterkenny, Co. Donegal
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white">
                {treatment.title}
              </h1>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                {treatment.heroSubheading}
              </p>
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={() => openEnquiryModal(treatment.title)}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#38BDF8] px-6 py-3.5 text-sm font-semibold text-[#071E34] hover:bg-white transition-colors cursor-pointer"
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  <span>Enquire About {treatment.shortTitle}</span>
                </button>
                <a
                  href={CLINIC_INFO.telephoneHref}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors font-mono-tabular"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                  <span>{CLINIC_INFO.telephone}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden border border-white/20 shadow-2xl">
                <TreatmentVisual treatment={treatment} />
              </div>
              <p className="text-xs text-slate-300 mt-2.5">{treatment.imageCaption}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-22 bg-[#F7FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-8">
              <div className="bg-white rounded-3xl border border-[#D9E6F2] p-7 sm:p-8 space-y-3">
                <h2 className="font-display text-2xl font-semibold text-[#071E34]">
                  How It Works
                </h2>
                {treatment.overview.map((p) => (
                  <p key={p} className="text-[15px] text-[#475569] leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-3xl overflow-hidden border border-[#D9E6F2] aspect-[4/3]">
                  <SafeImage
                    src={CLINIC_INFO.images.clinicInterior}
                    alt="Illustrative private physical therapy suite"
                    fallbackTitle="Clinic Suite"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-3xl overflow-hidden border border-[#D9E6F2] aspect-[4/3]">
                  <SafeImage
                    src={CLINIC_INFO.images.hero}
                    alt="Illustrative guided movement rehabilitation"
                    fallbackTitle="Movement Care"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="bg-white rounded-3xl border border-[#D9E6F2] p-7 sm:p-8 space-y-4">
                <h2 className="font-display text-2xl font-semibold text-[#071E34]">
                  What Sessions Involve
                </h2>
                <ul className="space-y-3">
                  {treatment.whatItInvolves.map((step, i) => (
                    <li key={step} className="flex items-start gap-3 text-[15px] text-[#475569]">
                      <span className="font-mono-tabular text-xs font-semibold text-[#0D9488] mt-1 shrink-0">
                        0{i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-3xl border border-[#D9E6F2] p-6 space-y-3">
                  <h2 className="font-display text-lg font-semibold text-[#071E34]">
                    Common Reasons Considered
                  </h2>
                  <ul className="space-y-2 text-sm text-[#475569]">
                    {treatment.commonReasons.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white rounded-3xl border border-[#D9E6F2] p-6 space-y-3">
                  <h2 className="font-display text-lg font-semibold text-[#071E34]">
                    Role in Recovery
                  </h2>
                  <ul className="space-y-2 text-sm text-[#475569]">
                    {treatment.potentialBenefits.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-white rounded-3xl border border-[#D9E6F2] p-7 sm:p-8 space-y-3">
                <div className="flex items-center gap-2.5">
                  <AlertTriangle className="w-5 h-5 text-[#0A5C99] shrink-0" aria-hidden="true" />
                  <h2 className="font-display text-xl font-semibold text-[#071E34]">
                    Precautions &amp; Expectations
                  </h2>
                </div>
                <ul className="space-y-2 text-sm text-[#475569]">
                  {treatment.limitationsAndPrecautions.map((item) => (
                    <li key={item}>· {item}</li>
                  ))}
                  {treatment.whatPatientsMayExpect.map((item) => (
                    <li key={item}>· {item}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <h2 className="font-display text-2xl font-semibold text-[#071E34]">
                  {treatment.shortTitle} FAQs
                </h2>
                <FaqAccordion items={treatment.faqs} />
              </div>
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-white rounded-3xl border border-[#D9E6F2] p-6 space-y-4 sticky top-24 shadow-[0_12px_36px_-18px_rgba(7,30,52,0.1)]">
                <p className="text-xs font-semibold text-[#0A5C99]">Book Assessment</p>
                <h3 className="font-display text-xl font-semibold text-[#071E34]">
                  Discuss {treatment.shortTitle}
                </h3>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Appointments recommended. Suitability is always confirmed at your assessment.
                </p>
                <button
                  type="button"
                  onClick={() => openEnquiryModal(treatment.title)}
                  className="w-full py-3.5 px-4 rounded-xl bg-[#0A5C99] text-white text-sm font-semibold hover:bg-[#071E34] transition-colors cursor-pointer"
                >
                  Request an Appointment
                </button>
                <a
                  href={CLINIC_INFO.telephoneHref}
                  className="block w-full py-3 px-4 rounded-xl border border-[#D9E6F2] text-center text-sm font-semibold text-[#071E34] hover:bg-[#EEF5FA] font-mono-tabular"
                >
                  Call {CLINIC_INFO.telephone}
                </a>

                <div className="pt-4 border-t border-[#D9E6F2] space-y-2.5">
                  <p className="text-xs font-semibold text-[#071E34]">Related Services</p>
                  {related.map((rel) => (
                    <Link
                      key={rel.slug}
                      to={rel.path}
                      className="flex items-center gap-3 p-2 rounded-xl hover:bg-[#EEF5FA] transition-colors"
                    >
                      <img
                        src={rel.image}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-lg object-cover shrink-0"
                      />
                      <span className="text-xs font-semibold text-[#071E34] flex-1">
                        {rel.title}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#0A5C99]" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <FinalConversionSection treatmentContext={treatment.title} />
    </>
  );
};
