import React from 'react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { CLINIC_INFO } from '../data/clinicConfig';
import { useClinic } from '../context/ClinicContext';
import { FaqAccordion } from '../components/FaqAccordion';
import { SafeImage } from '../components/SafeImage';
import { FinalConversionSection } from '../components/FinalConversionSection';

export const FaqPage: React.FC = () => {
  const { faqs } = useClinic();

  return (
    <>
      <SeoHead
        title="Frequently Asked Questions | Ray Kenna Physical Therapy Letterkenny"
        description="Direct answers on appointments, initial assessments, shockwave therapy, dry needling, accessibility, and payments in Letterkenny, Donegal."
        path="/faq"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Frequently Asked Questions', path: '/faq' },
        ]}
        faqItems={faqs.map((f) => ({ question: f.question, answer: f.answer }))}
      />

      <PageHero
        kicker="Patient Questions"
        title="Frequently Asked Questions"
        subtitle="Quick, clear answers about booking, clinic access, and treatments."
        image={CLINIC_INFO.images.clinicInterior}
        imageAlt="Illustrative calm private physical therapy reception lounge"
        breadcrumbs={[{ label: 'Frequently Asked Questions' }]}
      />

      <section className="py-16 lg:py-22 bg-[#F7FAFC]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-3xl overflow-hidden border border-[#D9E6F2] h-36">
              <SafeImage src={CLINIC_INFO.images.manualTherapy} alt="Physical therapy care" className="w-full h-full object-cover" />
            </div>
            <div className="rounded-3xl overflow-hidden border border-[#D9E6F2] h-36">
              <SafeImage src={CLINIC_INFO.images.shockwave} alt="Shockwave therapy room" className="w-full h-full object-cover" />
            </div>
            <div className="rounded-3xl overflow-hidden border border-[#D9E6F2] h-36">
              <SafeImage src={CLINIC_INFO.images.dryNeedling} alt="Dry needling clinical tray" className="w-full h-full object-cover" />
            </div>
          </div>

          <FaqAccordion items={faqs} />

          <div className="bg-white rounded-2xl border border-[#D9E6F2] p-5 text-xs sm:text-sm text-[#475569]">
            For fees or scheduling availability, call{' '}
            <strong className="text-[#071E34] font-mono-tabular">+353 87 996 4294</strong> or email{' '}
            <strong className="text-[#071E34]">rayjkenna@gmail.com</strong>.
          </div>
        </div>
      </section>

      <FinalConversionSection />
    </>
  );
};
