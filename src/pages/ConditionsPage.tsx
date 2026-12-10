import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldAlert } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { SafeImage } from '../components/SafeImage';
import { CLINIC_INFO } from '../data/clinicConfig';
import { CONDITIONS, ConditionItem } from '../data/conditions';
import { useClinic } from '../context/ClinicContext';
import { FinalConversionSection } from '../components/FinalConversionSection';

export const ConditionsPage: React.FC = () => {
  const { openEnquiryModal } = useClinic();
  const [filter, setFilter] = useState<'All' | ConditionItem['category']>('All');

  const visible =
    filter === 'All' ? CONDITIONS : CONDITIONS.filter((c) => c.category === filter);

  return (
    <>
      <SeoHead
        title="Conditions & Symptoms | Ray Kenna Physical Therapy Letterkenny"
        description="Explore common reasons people seek physical therapy in Letterkenny: back discomfort, neck and shoulder pain, tendon symptoms, and sports injuries."
        path="/conditions"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Conditions & Symptoms', path: '/conditions' },
        ]}
      />

      <PageHero
        kicker="Educational Guide"
        title="Conditions & Symptoms"
        subtitle="Common movement complaints assessed at our Letterkenny clinic."
        image={CLINIC_INFO.images.differentialDiagnosis}
        imageAlt="Illustrative musculoskeletal joint screening"
        breadcrumbs={[{ label: 'Conditions & Symptoms' }]}
      />

      <section className="py-16 lg:py-22 bg-[#F7FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { img: CLINIC_INFO.images.manualTherapy, label: 'Neck & Shoulder Assessment' },
              { img: CLINIC_INFO.images.shockwave, label: 'Tendon & Soft-Tissue Care' },
              { img: CLINIC_INFO.images.remedialMassage, label: 'Muscular Tension Release' },
            ].map((photo) => (
              <div key={photo.label} className="rounded-3xl overflow-hidden border border-[#D9E6F2] relative h-44">
                <SafeImage
                  src={photo.img}
                  alt={photo.label}
                  fallbackTitle={photo.label}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071E34]/85 to-transparent p-4 text-white text-xs font-semibold">
                  {photo.label}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5 bg-white p-1.5 rounded-2xl border border-[#D9E6F2] w-fit">
            {(
              ['All', 'Spine & Posture', 'Upper Limb', 'Lower Limb & Tendon', 'Sports & Activity'] as const
            ).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-xl transition-colors cursor-pointer ${
                  filter === cat ? 'bg-[#071E34] text-white' : 'text-[#475569] hover:text-[#071E34]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visible.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-3xl border border-[#D9E6F2] p-6 flex flex-col justify-between space-y-4 hover:border-[#0A5C99]/50 transition-colors"
              >
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-[#0D9488]">{item.category}</p>
                  <h2 className="font-display text-xl font-semibold text-[#071E34]">{item.title}</h2>
                  <p className="text-sm text-[#475569] leading-relaxed">{item.summary}</p>
                  <p className="text-xs text-[#475569]/90 pt-1">{item.considerations}</p>
                </div>

                <div className="pt-4 border-t border-[#D9E6F2] flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-[#475569]">{item.commonModalities.join(' · ')}</p>
                  <button
                    type="button"
                    onClick={() => openEnquiryModal()}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0A5C99] hover:underline cursor-pointer"
                  >
                    <span>Book assessment</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="rounded-2xl border border-[#D9E6F2] bg-white p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3 text-xs text-[#475569]">
              <ShieldAlert className="w-5 h-5 text-[#0A5C99] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Treatment depends on individual assessment; listed symptoms do not establish a
                medical diagnosis.
              </span>
            </div>
            <Link
              to="/treatments/differential-diagnosis"
              className="text-xs font-semibold text-[#0A5C99] hover:underline whitespace-nowrap shrink-0"
            >
              How assessment works →
            </Link>
          </div>
        </div>
      </section>

      <FinalConversionSection />
    </>
  );
};
