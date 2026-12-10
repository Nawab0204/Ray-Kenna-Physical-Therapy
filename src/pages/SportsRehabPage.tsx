import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldAlert } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { SafeImage } from '../components/SafeImage';
import { CLINIC_INFO } from '../data/clinicConfig';
import { TREATMENTS } from '../data/treatments';
import { useClinic } from '../context/ClinicContext';
import { FinalConversionSection } from '../components/FinalConversionSection';

const SPORT_CARDS = [
  {
    title: 'Rugby & Field Sports',
    body: 'Hamstring, groin, shoulder & ankle recovery.',
    image: CLINIC_INFO.images.sportsRehab,
  },
  {
    title: 'Running & Endurance',
    body: 'Achilles, calf, knee & hip load pacing.',
    image: CLINIC_INFO.images.donegalRunner,
  },
  {
    title: 'Studio & Strength Rehab',
    body: 'Controlled thoracic, lumbar & joint mobility.',
    image: CLINIC_INFO.images.heroStudio,
  },
];

export const SportsRehabPage: React.FC = () => {
  const { openEnquiryModal } = useClinic();

  return (
    <>
      <SeoHead
        title="Sports Injury Rehabilitation in Letterkenny | Ray Kenna Physical Therapy"
        description="Assessment-led sports injury rehabilitation in Letterkenny, Co. Donegal for rugby, running, golf, and active lifestyles."
        path="/sports-rehabilitation"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Sports Injury Rehabilitation', path: '/sports-rehabilitation' },
        ]}
      />

      <PageHero
        kicker="Donegal Sport & Performance"
        title="Sports Injury Rehabilitation"
        subtitle="Assessment-led movement recovery helping local athletes return to activity when clinically appropriate."
        image={CLINIC_INFO.images.sportsRehab}
        imageAlt="Illustrative rugby and running athletes training in County Donegal"
        breadcrumbs={[{ label: 'Sports Injury Rehabilitation' }]}
      >
        <button
          type="button"
          onClick={() => openEnquiryModal('I.I.P.T. Physical Therapy')}
          className="inline-flex items-center gap-2 rounded-xl bg-[#38BDF8] px-6 py-3.5 text-sm font-semibold text-[#071E34] hover:bg-white transition-colors cursor-pointer"
        >
          <span>Request Sports Assessment</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </PageHero>

      <section className="py-16 lg:py-22 bg-[#F7FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SPORT_CARDS.map((card) => (
              <div
                key={card.title}
                className="bg-white rounded-3xl border border-[#D9E6F2] overflow-hidden shadow-[0_8px_24px_-16px_rgba(7,30,52,0.08)]"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <SafeImage
                    src={card.image}
                    alt={card.title}
                    fallbackTitle={card.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 space-y-1">
                  <h2 className="font-display text-lg font-semibold text-[#071E34]">{card.title}</h2>
                  <p className="text-xs text-[#475569]">{card.body}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-3xl border border-[#D9E6F2] p-7 sm:p-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h2 className="font-display text-2xl font-semibold text-[#071E34]">
                All 6 Modalities Supporting Recovery
              </h2>
              <span className="text-xs text-[#475569]">Confirmed clinic services only</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {TREATMENTS.map((m) => (
                <Link
                  key={m.slug}
                  to={m.path}
                  className="flex items-center gap-3 rounded-2xl border border-[#D9E6F2] p-3.5 hover:border-[#0A5C99] hover:bg-[#EEF5FA]/50 transition-colors"
                >
                  <img
                    src={m.image}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-xl object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-[#071E34] truncate">{m.title}</p>
                    <p className="text-xs text-[#475569] truncate">{m.summary}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#0A5C99] shrink-0" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#D9E6F2] bg-white p-5 flex items-start gap-3 text-xs text-[#475569]">
            <ShieldAlert className="w-5 h-5 text-[#0A5C99] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="leading-relaxed">
              Suspected concussion, fractures, or acute joint instability require urgent medical
              evaluation. Educational guidance only—no club endorsement implied.
            </p>
          </div>
        </div>
      </section>

      <FinalConversionSection treatmentContext="I.I.P.T. Physical Therapy" />
    </>
  );
};
