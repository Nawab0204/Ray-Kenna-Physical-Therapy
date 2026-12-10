import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Phone, ShieldAlert, UserCheck } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { HeroSlider } from '../components/HeroSlider';
import { CLINIC_INFO } from '../data/clinicConfig';
import { TREATMENTS } from '../data/treatments';
import { CONDITIONS, ConditionItem } from '../data/conditions';
import { useClinic } from '../context/ClinicContext';
import { useConsent } from '../context/ConsentContext';
import { SafeImage } from '../components/SafeImage';
import { TreatmentVisual } from '../components/TreatmentVisual';
import { ReviewsSection } from '../components/ReviewsSection';
import { ClinicLocationSection } from '../components/ClinicLocationSection';
import { FaqAccordion } from '../components/FaqAccordion';
import { FinalConversionSection } from '../components/FinalConversionSection';

const JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Contact the Clinic',
    summary: 'Call +353 87 996 4294 or send a quick online request.',
    image: CLINIC_INFO.images.clinicInterior,
  },
  {
    step: '02',
    title: 'Initial Assessment',
    summary: 'Structured movement screening and symptom history.',
    image: CLINIC_INFO.images.differentialDiagnosis,
  },
  {
    step: '03',
    title: 'Personalised Planning',
    summary: 'Tailored hands-on care or GP referral if indicated.',
    image: CLINIC_INFO.images.manualTherapy,
  },
  {
    step: '04',
    title: 'Recovery & Follow-up',
    summary: 'Guided pacing confirmed directly by Ray Kenna.',
    image: CLINIC_INFO.images.hero,
  },
];

export const HomePage: React.FC = () => {
  const { openEnquiryModal, faqs } = useClinic();
  const { trackEvent } = useConsent();
  const [conditionFilter, setConditionFilter] = useState<'All' | ConditionItem['category']>('All');

  const filteredConditions =
    conditionFilter === 'All'
      ? CONDITIONS
      : CONDITIONS.filter((c) => c.category === conditionFilter);

  const marqueeTreatment = TREATMENTS[0];
  const secondaryFeature = TREATMENTS[1];
  const splitGridTreatments = TREATMENTS.slice(2);

  return (
    <>
      <SeoHead
        title="Ray Kenna Physical Therapy | Physical Therapy in Letterkenny, Co. Donegal"
        description="Personalised physical therapy, shockwave therapy, faradic electrotherapy, remedial massage, dry needling, and sports rehabilitation in Letterkenny, Co. Donegal."
        path="/"
        faqItems={faqs.map((f) => ({ question: f.question, answer: f.answer }))}
      />

      {/* B. Architectural Luminous Hero Slider + Trust Strip */}
      <HeroSlider />

      {/* C. Asymmetric Bento Showcase for All 6 Treatments */}
      <section className="py-20 lg:py-24 bg-[#F7FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#0A5C99]">
                Our Six Clinical Modalities
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#071E34] mt-1.5">
                Treatments Tailored to Assessment
              </h2>
            </div>
            <Link
              to="/treatments"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A5C99] hover:text-[#071E34] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore all 6 treatments</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Marquee Feature Card (01 I.I.P.T. Physical Therapy) */}
            {marqueeTreatment && (
              <article className="lg:col-span-2 group bg-white rounded-3xl border border-[#D9E6F2] overflow-hidden grid grid-cols-1 md:grid-cols-12 shadow-[0_12px_36px_-18px_rgba(7,30,52,0.1)] hover:border-[#0A5C99]/50 transition-all">
                <Link
                  to={marqueeTreatment.path}
                  className="md:col-span-7 block min-h-[260px] md:min-h-[340px] overflow-hidden bg-[#EEF5FA]"
                >
                  <div className="w-full h-full group-hover:scale-[1.03] transition-transform duration-500">
                    <TreatmentVisual treatment={marqueeTreatment} />
                  </div>
                </Link>
                <div className="md:col-span-5 p-7 lg:p-8 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <p className="text-xs font-mono-tabular text-[#0D9488] font-semibold">
                      {marqueeTreatment.indexLabel} · Core Clinical Care
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-[#071E34] leading-snug">
                      <Link
                        to={marqueeTreatment.path}
                        className="hover:text-[#0A5C99] transition-colors"
                      >
                        {marqueeTreatment.title}
                      </Link>
                    </h3>
                    <p className="text-sm text-[#475569] leading-relaxed">
                      {marqueeTreatment.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#D9E6F2] flex items-center justify-between gap-4">
                    <Link
                      to={marqueeTreatment.path}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#071E34] group-hover:text-[#0A5C99] transition-colors"
                    >
                      <span>View details</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => openEnquiryModal(marqueeTreatment.title)}
                      className="text-xs font-semibold text-[#0A5C99] hover:text-[#071E34] transition-colors cursor-pointer"
                    >
                      Enquire
                    </button>
                  </div>
                </div>
              </article>
            )}

            {/* Secondary Vertical Feature Card (02 Shockwave Therapy) */}
            {secondaryFeature && (
              <article className="lg:col-span-1 group bg-white rounded-3xl border border-[#D9E6F2] overflow-hidden flex flex-col shadow-[0_12px_36px_-18px_rgba(7,30,52,0.1)] hover:border-[#0A5C99]/50 transition-all">
                <Link
                  to={secondaryFeature.path}
                  className="block aspect-[16/10] lg:aspect-[16/9] overflow-hidden bg-[#EEF5FA]"
                >
                  <div className="w-full h-full group-hover:scale-[1.03] transition-transform duration-500">
                    <TreatmentVisual treatment={secondaryFeature} />
                  </div>
                </Link>
                <div className="p-7 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-2.5">
                    <p className="text-xs font-mono-tabular text-[#0D9488] font-semibold">
                      {secondaryFeature.indexLabel} · Tendon &amp; Soft Tissue
                    </p>
                    <h3 className="font-display text-xl font-semibold text-[#071E34]">
                      <Link
                        to={secondaryFeature.path}
                        className="hover:text-[#0A5C99] transition-colors"
                      >
                        {secondaryFeature.title}
                      </Link>
                    </h3>
                    <p className="text-sm text-[#475569] leading-relaxed">
                      {secondaryFeature.summary}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#D9E6F2] flex items-center justify-between gap-4">
                    <Link
                      to={secondaryFeature.path}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#071E34] group-hover:text-[#0A5C99] transition-colors"
                    >
                      <span>View details</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => openEnquiryModal(secondaryFeature.title)}
                      className="text-xs font-semibold text-[#0A5C99] hover:text-[#071E34] transition-colors cursor-pointer"
                    >
                      Enquire
                    </button>
                  </div>
                </div>
              </article>
            )}

            {/* Services 03–06 in Horizontal Photo-Split Cards */}
            <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
              {splitGridTreatments.map((treatment) => (
                <article
                  key={treatment.slug}
                  className="group bg-white rounded-2xl border border-[#D9E6F2] overflow-hidden grid grid-cols-1 sm:grid-cols-12 shadow-[0_8px_24px_-16px_rgba(7,30,52,0.08)] hover:border-[#0A5C99]/50 transition-all"
                >
                  <Link
                    to={treatment.path}
                    className="sm:col-span-5 block min-h-[190px] overflow-hidden bg-[#EEF5FA]"
                  >
                    <div className="w-full h-full group-hover:scale-[1.03] transition-transform duration-500">
                      <TreatmentVisual treatment={treatment} />
                    </div>
                  </Link>
                  <div className="sm:col-span-7 p-6 flex flex-col justify-between space-y-4">
                    <div className="space-y-1.5">
                      <p className="text-xs font-mono-tabular text-[#0D9488] font-semibold">
                        {treatment.indexLabel} · Letterkenny Clinic
                      </p>
                      <h3 className="font-display text-lg font-semibold text-[#071E34]">
                        <Link
                          to={treatment.path}
                          className="hover:text-[#0A5C99] transition-colors"
                        >
                          {treatment.title}
                        </Link>
                      </h3>
                      <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                        {treatment.summary}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-[#D9E6F2] flex items-center justify-between gap-4">
                      <Link
                        to={treatment.path}
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#071E34] group-hover:text-[#0A5C99] transition-colors"
                      >
                        <span>View details</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => openEnquiryModal(treatment.title)}
                        className="text-xs font-semibold text-[#0A5C99] hover:text-[#071E34] transition-colors cursor-pointer"
                      >
                        Enquire
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* D. Meet Ray Kenna + Clinic Atmosphere Gallery */}
      <section className="py-20 lg:py-24 bg-white border-y border-[#D9E6F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Verified Practitioner Photo Frame */}
              <div className="rounded-3xl border border-[#D9E6F2] bg-[#071E34] text-white p-6 aspect-[4/5] flex flex-col justify-between shadow-[0_18px_40px_-20px_rgba(7,30,52,0.4)]">
                <span className="text-xs font-mono-tabular text-[#38BDF8]">RK · Letterkenny</span>
                <div className="my-auto text-center space-y-3">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center">
                    <UserCheck className="w-8 h-8 text-[#38BDF8]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display text-xl font-semibold text-white">Ray Kenna</p>
                    <p className="text-xs text-slate-300 mt-0.5">Physical Therapist</p>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    Portrait space reserved for Ray Kenna&apos;s verified clinic photograph.
                  </p>
                </div>
                <span className="text-[11px] text-slate-300 border-t border-white/10 pt-3">
                  2 Woodlands Grove · F92 R82T
                </span>
              </div>

              {/* Paired Clinic Photos */}
              <div className="grid grid-rows-2 gap-4">
                <div className="rounded-3xl overflow-hidden border border-[#D9E6F2]">
                  <SafeImage
                    src={CLINIC_INFO.images.clinicInterior}
                    alt="Illustrative calm private physical therapy waiting suite"
                    fallbackTitle="Calm Clinic Space"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-3xl overflow-hidden border border-[#D9E6F2]">
                  <SafeImage
                    src={CLINIC_INFO.images.manualTherapy}
                    alt="Illustrative physical therapy manual shoulder assessment"
                    fallbackTitle="Manual Assessment"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold tracking-wider text-[#0A5C99]">
                Meet Your Practitioner
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#071E34]">
                One-to-One Care in Letterkenny
              </h2>
              <p className="text-base text-[#475569] leading-relaxed">
                Calm, assessment-led physical therapy built around careful listening, clear
                explanations, and practical recovery steps for everyday movement and sport.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="rounded-2xl border border-[#D9E6F2] bg-[#EEF5FA]/70 p-5">
                  <p className="font-display text-sm font-semibold text-[#071E34]">
                    Assessment Before Treatment
                  </p>
                  <p className="text-xs text-[#475569] mt-1.5 leading-relaxed">
                    Every session starts with structured movement screening and history.
                  </p>
                </div>
                <div className="rounded-2xl border border-[#D9E6F2] bg-[#EEF5FA]/70 p-5">
                  <p className="font-display text-sm font-semibold text-[#071E34]">
                    Honest Clinical Scope
                  </p>
                  <p className="text-xs text-[#475569] mt-1.5 leading-relaxed">
                    Clear GP or medical referral whenever clinically appropriate.
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-5">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#071E34] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0A5C99] transition-colors"
                >
                  <span>Get to Know Ray</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href={CLINIC_INFO.telephoneHref}
                  onClick={() => trackEvent('telephone_click', { source: 'about_preview' })}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A5C99] hover:text-[#071E34] transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span className="font-mono-tabular">{CLINIC_INFO.telephone}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* E. Split-Sticky Conditions & Symptoms Directory */}
      <section className="py-20 lg:py-24 bg-[#F7FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Sticky Left Architectural Column */}
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#0A5C99]">
                  Common Presentations
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#071E34] mt-1.5">
                  Conditions &amp; Symptoms We Assess
                </h2>
                <p className="text-sm text-[#475569] mt-3 leading-relaxed">
                  Filter presentations by body region or activity to see what is commonly reviewed
                  during initial appointments.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Filter conditions by region"
                className="flex flex-wrap lg:flex-col gap-1.5 bg-white p-2 rounded-2xl border border-[#D9E6F2]"
              >
                {(
                  [
                    'All',
                    'Spine & Posture',
                    'Upper Limb',
                    'Lower Limb & Tendon',
                    'Sports & Activity',
                  ] as const
                ).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={conditionFilter === cat}
                    onClick={() => setConditionFilter(cat)}
                    className={`px-3.5 py-2.5 text-xs font-semibold rounded-xl text-left transition-colors whitespace-nowrap cursor-pointer ${
                      conditionFilter === cat
                        ? 'bg-[#071E34] text-white'
                        : 'text-[#475569] hover:text-[#071E34] hover:bg-[#EEF5FA]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="rounded-2xl border border-[#D9E6F2] bg-white p-4 space-y-3">
                <div className="flex items-start gap-2.5 text-xs text-[#475569] leading-relaxed">
                  <ShieldAlert className="w-4 h-4 text-[#0A5C99] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Treatment depends on individual assessment; listed symptoms do not establish a
                    diagnosis.
                  </span>
                </div>
                <Link
                  to="/conditions"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A5C99] hover:text-[#071E34] transition-colors"
                >
                  <span>Full conditions guide</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Airy 2-Column Right Directory */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredConditions.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-[#D9E6F2] p-6 flex flex-col justify-between space-y-4 hover:border-[#0A5C99]/50 transition-colors"
                >
                  <div className="space-y-2">
                    <p className="text-[11px] font-semibold text-[#0D9488]">{item.category}</p>
                    <h3 className="font-display text-lg font-semibold text-[#071E34]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openEnquiryModal()}
                    className="pt-3 border-t border-[#D9E6F2] text-left text-xs font-semibold text-[#0A5C99] hover:text-[#071E34] transition-colors cursor-pointer"
                  >
                    Book assessment →
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* F. Sports Rehabilitation High-Contrast Marine Navy Band */}
      <section className="relative py-20 lg:py-24 bg-[#071E34] text-white overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none opacity-40"
          style={{
            backgroundImage:
              'radial-gradient(60% 50% at 80% 20%, rgba(10, 92, 153, 0.55) 0%, transparent 70%), radial-gradient(45% 45% at 15% 85%, rgba(13, 148, 136, 0.3) 0%, transparent 70%)',
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs font-semibold tracking-wider text-[#38BDF8]">
                Donegal Sport &amp; Activity
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                Sports Injury Rehabilitation
              </h2>
              <p className="text-[15px] text-slate-300 leading-relaxed">
                Inspired by local rugby and Donegal endurance sport, helping athletes progress from
                initial assessment back to training when clinically appropriate.
              </p>
              <div className="grid grid-cols-2 gap-3 text-xs font-medium">
                {[
                  'Rugby & Field Sports',
                  'Running & Athletics',
                  'Golf & Rotation',
                  'Strength & Gym',
                ].map((sport) => (
                  <div
                    key={sport}
                    className="border border-white/15 bg-white/[0.04] rounded-xl px-4 py-3 text-slate-100"
                  >
                    {sport}
                  </div>
                ))}
              </div>
              <Link
                to="/sports-rehabilitation"
                className="inline-flex items-center gap-2 rounded-xl bg-[#38BDF8] px-6 py-3.5 text-sm font-semibold text-[#071E34] hover:bg-white transition-colors"
              >
                <span>Explore Sports Rehab</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-3xl overflow-hidden border border-white/15 sm:col-span-2">
                <SafeImage
                  src={CLINIC_INFO.images.sportsRehab}
                  alt="Illustrative rugby and track athletes performing outdoor drills in County Donegal"
                  fallbackTitle="Sports Rehabilitation"
                  className="w-full aspect-[16/9] object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden border border-white/15">
                <SafeImage
                  src={CLINIC_INFO.images.donegalRunner}
                  alt="Illustrative coastal road runner in County Donegal"
                  fallbackTitle="Running Recovery"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden border border-white/15">
                <SafeImage
                  src={CLINIC_INFO.images.heroStudio}
                  alt="Illustrative sports studio lumbar mobility drill"
                  fallbackTitle="Studio Rehabilitation"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* G. Horizontal 4-Stage Patient Journey Timeline */}
      <section className="py-20 lg:py-24 bg-white border-b border-[#D9E6F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#0A5C99]">
                Patient Journey
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#071E34] mt-1.5">
                Four Simple Steps
              </h2>
            </div>
            <Link
              to="/your-first-appointment"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A5C99] hover:text-[#071E34] transition-colors"
            >
              <span>Your first appointment guide</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="relative">
            <div
              className="hidden lg:block absolute top-5 left-[12%] right-[12%] h-px bg-[#D9E6F2]"
              aria-hidden="true"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
              {JOURNEY_STEPS.map((stage) => (
                <div key={stage.step} className="flex flex-col">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-[#071E34] text-white font-mono-tabular text-xs font-semibold flex items-center justify-center ring-4 ring-white">
                      {stage.step}
                    </span>
                    <span className="text-xs font-semibold text-[#0D9488]">Stage {stage.step}</span>
                  </div>

                  <div className="bg-[#F7FAFC] rounded-2xl border border-[#D9E6F2] overflow-hidden flex-1 flex flex-col">
                    <div className="aspect-[16/10] overflow-hidden bg-[#EEF5FA]">
                      <SafeImage
                        src={stage.image}
                        alt={stage.title}
                        fallbackTitle={stage.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <h3 className="font-display text-lg font-semibold text-[#071E34]">
                          {stage.title}
                        </h3>
                        <p className="text-xs text-[#475569] mt-1.5 leading-relaxed">
                          {stage.summary}
                        </p>
                      </div>
                      <div className="pt-3 border-t border-[#D9E6F2] flex items-center gap-1.5 text-[11px] text-[#475569]">
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-[#0D9488] shrink-0"
                          aria-hidden="true"
                        />
                        <span>Confirmed directly by clinic</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* H. Reviews and Reputation */}
      <ReviewsSection />

      {/* I. Clinic Location */}
      <ClinicLocationSection />

      {/* J. Frequently Asked Questions */}
      <section className="py-20 lg:py-24 bg-white border-t border-[#D9E6F2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
            <p className="text-xs font-semibold tracking-wider text-[#0A5C99]">Quick Answers</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#071E34]">
              Frequently Asked Questions
            </h2>
          </div>

          <FaqAccordion items={faqs} />

          <div className="mt-8 text-center">
            <Link
              to="/faq"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A5C99] hover:text-[#071E34] transition-colors"
            >
              <span>All questions</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* K. Final Conversion */}
      <FinalConversionSection />
    </>
  );
};
