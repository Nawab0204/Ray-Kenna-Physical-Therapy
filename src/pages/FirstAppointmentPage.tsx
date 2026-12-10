import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { SafeImage } from '../components/SafeImage';
import { CLINIC_INFO } from '../data/clinicConfig';
import { useClinic } from '../context/ClinicContext';
import { FinalConversionSection } from '../components/FinalConversionSection';

const VISIT_STAGES = [
  {
    step: '01',
    title: 'Before You Arrive',
    body: 'Wear loose, comfortable clothing and bring any relevant GP notes or scan reports.',
    image: CLINIC_INFO.images.clinicInterior,
  },
  {
    step: '02',
    title: 'History & Screening',
    body: 'Share your symptoms, goals, and medical screening context in a calm setting.',
    image: CLINIC_INFO.images.differentialDiagnosis,
  },
  {
    step: '03',
    title: 'Movement Assessment',
    body: 'Structured joint and soft-tissue checks clarify mechanical drivers.',
    image: CLINIC_INFO.images.manualTherapy,
  },
  {
    step: '04',
    title: 'Agreed Care Plan',
    body: 'Plain-English findings and agreed next steps confirmed directly with Ray.',
    image: CLINIC_INFO.images.hero,
  },
];

export const FirstAppointmentPage: React.FC = () => {
  const { openEnquiryModal } = useClinic();

  return (
    <>
      <SeoHead
        title="Your First Appointment | Ray Kenna Physical Therapy Letterkenny"
        description="What to expect at your first physical therapy appointment in Letterkenny, Co. Donegal."
        path="/your-first-appointment"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Patient Information', path: '/patient-information' },
          { name: 'Your First Appointment', path: '/your-first-appointment' },
        ]}
      />

      <PageHero
        kicker="New Patient Guide"
        title="Your First Appointment"
        subtitle="Simple, unhurried steps from arrival to agreed care plan."
        image={CLINIC_INFO.images.differentialDiagnosis}
        imageAlt="Illustrative initial physical therapy movement assessment"
        breadcrumbs={[
          { label: 'Patient Information', to: '/patient-information' },
          { label: 'Your First Appointment' },
        ]}
      />

      <section className="py-16 lg:py-22 bg-[#F7FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VISIT_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="bg-white rounded-3xl border border-[#D9E6F2] overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <SafeImage
                    src={stage.image}
                    alt={stage.title}
                    fallbackTitle={stage.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 space-y-1.5">
                  <span className="font-mono-tabular text-xs font-semibold text-[#0D9488]">
                    Step {stage.step}
                  </span>
                  <h2 className="font-display text-lg font-semibold text-[#071E34]">{stage.title}</h2>
                  <p className="text-xs text-[#475569] leading-relaxed">{stage.body}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-3xl border border-[#D9E6F2] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#475569] flex-1">
              {[
                'Loose, comfortable clothing',
                'Any scan reports or GP letters',
                'List of regular medications',
                'Card or NFC mobile payment',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => openEnquiryModal()}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0A5C99] px-5 py-3 text-sm font-semibold text-white hover:bg-[#071E34] transition-colors cursor-pointer"
              >
                <span>Request Appointment</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <Link to="/faq" className="text-sm font-semibold text-[#0A5C99] hover:underline">
                FAQs →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FinalConversionSection />
    </>
  );
};
