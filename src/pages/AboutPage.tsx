import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, UserCheck } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { SafeImage } from '../components/SafeImage';
import { CLINIC_INFO } from '../data/clinicConfig';
import { useClinic } from '../context/ClinicContext';
import { FinalConversionSection } from '../components/FinalConversionSection';

export const AboutPage: React.FC = () => {
  const { openEnquiryModal } = useClinic();

  return (
    <>
      <SeoHead
        title="About Ray Kenna | Physical Therapy Clinic in Letterkenny, Donegal"
        description="Learn about Ray Kenna Physical Therapy in Letterkenny, Co. Donegal—our assessment-led approach, clinic facilities, and official brand identity."
        path="/about"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About Ray Kenna', path: '/about' },
        ]}
      />

      <PageHero
        kicker="Practitioner & Clinic Philosophy"
        title="About Ray Kenna Physical Therapy"
        subtitle="Assessment-led physical therapy in Woodland, Letterkenny, County Donegal."
        image={CLINIC_INFO.images.clinicInterior}
        imageAlt="Illustrative calm private physical therapy clinic space"
        breadcrumbs={[{ label: 'About Ray Kenna' }]}
      />

      <section className="py-16 lg:py-22 bg-white border-b border-[#D9E6F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-3xl border border-[#D9E6F2] bg-[#071E34] text-white p-7 aspect-[4/5] flex flex-col justify-between shadow-[0_18px_40px_-20px_rgba(7,30,52,0.4)]">
                <div className="text-xs text-slate-300 flex items-center justify-between">
                  <span>Practitioner</span>
                  <span className="font-mono-tabular text-[#38BDF8]">Letterkenny</span>
                </div>
                <div className="my-auto text-center space-y-3 py-6">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center">
                    <UserCheck className="w-8 h-8 text-[#38BDF8]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display text-2xl font-semibold">Ray Kenna</p>
                    <p className="text-xs text-slate-300 mt-1">Physical Therapist</p>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    Reserved for a verified portrait photograph supplied by the clinic.
                  </p>
                </div>
                <div className="border-t border-white/10 pt-3 text-[11px] text-slate-300">
                  2 Woodlands Grove · F92 R82T
                </div>
              </div>

              <div className="grid grid-rows-2 gap-4">
                <div className="rounded-3xl overflow-hidden border border-[#D9E6F2]">
                  <SafeImage
                    src={CLINIC_INFO.images.differentialDiagnosis}
                    alt="Illustrative physical therapy knee and hip assessment"
                    fallbackTitle="Clinical Assessment"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-3xl overflow-hidden border border-[#D9E6F2]">
                  <SafeImage
                    src={CLINIC_INFO.images.donegalArea}
                    alt="Illustrative Donegal woodland scenery near Letterkenny"
                    fallbackTitle="Letterkenny, Donegal"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#071E34]">
                Unhurried Care Rooted in Assessment
              </h2>
              <p className="text-[15px] text-[#475569] leading-relaxed">
                Every visit begins with clear listening and structured movement testing—matching
                hands-on therapy or rehabilitation to your goals while advising medical referral
                whenever indicated.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    title: 'Honest Clinical Scope',
                    body: 'Operates transparently as a physical therapy clinic with GP referral when needed.',
                  },
                  {
                    title: 'Verified Facts Only',
                    body: 'Biography and hours publish strictly upon practitioner confirmation.',
                  },
                  {
                    title: 'Wheelchair Accessible',
                    body: 'Accessible car park, clinic entrance, and toilet facilities.',
                  },
                  {
                    title: 'Collaborative Consent',
                    body: 'Every technique explained clearly before treatment starts.',
                  },
                ].map((card) => (
                  <div
                    key={card.title}
                    className="rounded-2xl border border-[#D9E6F2] bg-[#EEF5FA]/70 p-4 space-y-1"
                  >
                    <p className="font-display text-sm font-semibold text-[#071E34]">{card.title}</p>
                    <p className="text-xs text-[#475569] leading-relaxed">{card.body}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => openEnquiryModal()}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0A5C99] px-5 py-3 text-sm font-semibold text-white hover:bg-[#071E34] transition-colors cursor-pointer"
                >
                  <span>Request an Appointment</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href={CLINIC_INFO.telephoneHref}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#071E34] hover:text-[#0A5C99]"
                >
                  <Phone className="w-4 h-4 text-[#0A5C99]" aria-hidden="true" />
                  <span className="font-mono-tabular">{CLINIC_INFO.telephone}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-22 bg-[#F7FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold tracking-wider text-[#0A5C99]">
              Clinic Brand Identity
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#071E34]">
              Official Logo &amp; Coastal Emblem
            </h2>
            <p className="text-sm text-[#475569]">
              Ray Kenna Physical Therapy visual identity pairing the main horizontal Donegal
              branding lockup with the RK Coastal Wellness emblem.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-3xl border border-[#D9E6F2] bg-white p-7 space-y-3 md:col-span-2">
              <p className="text-xs font-medium text-[#475569]">Main Company Logo</p>
              <div className="py-2 flex items-center justify-center bg-white rounded-2xl">
                <img
                  src="/ray-kenna-logo.png"
                  alt="Ray Kenna Physical Therapy main logo"
                  className="max-h-28 w-auto object-contain"
                />
              </div>
            </div>
            <div className="rounded-3xl border border-[#D9E6F2] bg-white p-7 space-y-3">
              <p className="text-xs font-medium text-[#475569]">Browser Tab Emblem</p>
              <div className="py-2 flex items-center gap-4">
                <img
                  src="/rk-emblem.png"
                  alt="RK Coastal Wellness Emblem"
                  className="h-20 w-20 object-contain rounded-full border border-[#D9E6F2]"
                />
                <div className="text-xs text-[#475569] space-y-1">
                  <p className="font-semibold text-[#071E34]">Marine &amp; Coastal Azure</p>
                  <p className="font-mono-tabular">#071E34 · #0A5C99 · #0D9488</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 text-xs text-[#475569]">
            <Link to="/treatments" className="text-[#0A5C99] font-semibold hover:underline">
              Explore all 6 services →
            </Link>
          </div>
        </div>
      </section>

      <FinalConversionSection />
    </>
  );
};
