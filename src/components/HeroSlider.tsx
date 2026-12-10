import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Calendar, ChevronLeft, ChevronRight, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicConfig';
import { useClinic } from '../context/ClinicContext';
import { useConsent } from '../context/ConsentContext';

interface HeroSlide {
  id: string;
  tabLabel: string;
  kicker: string;
  headline: string;
  subtext: string;
  image: string;
  alt: string;
  secondaryLabel: string;
  secondaryPath: string;
}

const SLIDES: HeroSlide[] = [
  {
    id: 'movement',
    tabLabel: 'Physical Therapy',
    kicker: 'Letterkenny, County Donegal · Appointments Recommended',
    headline: 'Move Better. Feel Stronger. Get Back to What Matters.',
    subtext:
      'Personalised physical therapy and movement rehabilitation tailored to your recovery goals.',
    image: CLINIC_INFO.images.heroStudio,
    alt: 'Illustrative sunlit physical therapy and movement rehabilitation studio',
    secondaryLabel: 'Explore Treatments',
    secondaryPath: '/treatments',
  },
  {
    id: 'sports',
    tabLabel: 'Sports Rehab',
    kicker: 'Donegal Rugby, Running & Active Living',
    headline: 'Structured Recovery for Sport & Everyday Life.',
    subtext:
      'Assessment-led rehabilitation helping you rebuild strength and return safely to activity.',
    image: CLINIC_INFO.images.sportsRehab,
    alt: 'Illustrative outdoor rugby and running mobility drills in Donegal',
    secondaryLabel: 'Sports Rehabilitation',
    secondaryPath: '/sports-rehabilitation',
  },
  {
    id: 'modalities',
    tabLabel: 'Shockwave & Needling',
    kicker: 'Six Evidence-Informed Modalities',
    headline: 'Targeted Clinical Care. Grounded in Assessment.',
    subtext:
      'I.I.P.T. Physical Therapy, Shockwave Therapy, Faradic Electrotherapy, Remedial Massage & Dry Needling.',
    image: CLINIC_INFO.images.shockwave,
    alt: 'Illustrative clinical shockwave therapy treatment suite',
    secondaryLabel: 'View All 6 Services',
    secondaryPath: '/treatments',
  },
  {
    id: 'manual',
    tabLabel: 'Hands-On Assessment',
    kicker: '2 Woodlands Grove · F92 R82T',
    headline: 'Unhurried, One-to-One Clinical Precision.',
    subtext:
      'Clear differential screening and gentle hands-on care in an accessible Letterkenny clinic.',
    image: CLINIC_INFO.images.manualTherapy,
    alt: 'Illustrative physical therapy manual shoulder assessment',
    secondaryLabel: 'First Appointment Guide',
    secondaryPath: '/your-first-appointment',
  },
];

export const HeroSlider: React.FC = () => {
  const { openEnquiryModal } = useClinic();
  const { trackEvent } = useConsent();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || reduced) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 6200);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = SLIDES[index];
  const prevSlide = () => setIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  const nextSlide = () => setIndex((prev) => (prev + 1) % SLIDES.length);

  return (
    <section
      aria-label="Featured clinic showcase"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="bg-white border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 lg:pt-12 lg:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2 lg:py-4 space-y-8">
            <div className="space-y-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-4"
                >
                  <p className="text-xs font-semibold tracking-wider text-[#0A5C99]">
                    {current.kicker}
                  </p>
                  <h1 className="font-display text-[clamp(2.2rem,3.9vw,3.55rem)] font-bold tracking-tight leading-[1.07] text-[#071E34]">
                    {current.headline}
                  </h1>
                  <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                    {current.subtext}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={() => openEnquiryModal()}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0A5C99] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#071E34] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  <span>Book an Appointment</span>
                </button>
                <Link
                  to={current.secondaryPath}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-[#071E34] hover:bg-[#F7FAFC] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{current.secondaryLabel}</span>
                  <ArrowRight className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Interactive Slide Switcher */}
            <div className="pt-6 border-t border-slate-200/80 space-y-3">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-slate-500">
                  Featured Focus · <span className="font-mono-tabular text-[#071E34]">0{index + 1} / 0{SLIDES.length}</span>
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Previous slide"
                    onClick={prevSlide}
                    className="p-2 rounded-lg border border-slate-200 text-[#071E34] hover:bg-[#F7FAFC] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next slide"
                    onClick={nextSlide}
                    className="p-2 rounded-lg border border-slate-200 text-[#071E34] hover:bg-[#F7FAFC] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2" role="tablist" aria-label="Hero slides">
                {SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === index}
                    onClick={() => setIndex(idx)}
                    className={`text-left px-3 py-2 rounded-lg border text-xs font-semibold transition-all cursor-pointer truncate ${
                      idx === index
                        ? 'bg-[#EEF5FA] border-[#0A5C99] text-[#0A5C99]'
                        : 'bg-white border-slate-200 text-slate-600 hover:text-[#071E34] hover:border-slate-300'
                    }`}
                  >
                    {s.tabLabel}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Architectural Photographic Viewport */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative rounded-3xl overflow-hidden border border-slate-200 bg-[#EEF5FA] flex-1 min-h-[300px] sm:min-h-[380px] lg:min-h-[480px]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.id}
                  src={current.image}
                  alt={current.alt}
                  referrerPolicy="no-referrer"
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full object-cover absolute inset-0"
                />
              </AnimatePresence>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071E34]/85 via-[#071E34]/35 to-transparent p-5 sm:p-6 flex items-end justify-between gap-4">
                <div className="text-white">
                  <p className="text-xs font-semibold text-[#38BDF8]">{current.tabLabel}</p>
                  <p className="text-xs text-slate-200 mt-0.5">
                    Illustrative clinical &amp; rehabilitation setting
                  </p>
                </div>
                <a
                  href={CLINIC_INFO.telephoneHref}
                  onClick={() => trackEvent('telephone_click', { source: 'hero_card' })}
                  className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-3.5 py-2 text-xs font-mono-tabular font-semibold text-[#071E34] hover:bg-white transition-colors shrink-0"
                >
                  <Phone className="w-3.5 h-3.5 text-[#0A5C99]" aria-hidden="true" />
                  <span>{CLINIC_INFO.telephone}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Crisp 4-Column Clinic Trust Strip */}
        <div className="mt-10 pt-7 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="font-display text-sm font-bold text-[#071E34]">Letterkenny, Co. Donegal</p>
            <p className="text-xs text-slate-500 mt-0.5">2 Woodlands Grove · F92 R82T</p>
          </div>
          <div>
            <p className="font-display text-sm font-bold text-[#071E34]">5.0 Google Rating</p>
            <p className="text-xs text-slate-500 mt-0.5">From 2 supplied reviews</p>
          </div>
          <div>
            <p className="font-display text-sm font-bold text-[#071E34]">All 6 Clinical Services</p>
            <p className="text-xs text-slate-500 mt-0.5">Assessment-led personalised care</p>
          </div>
          <div>
            <p className="font-display text-sm font-bold text-[#071E34]">Wheelchair Accessible</p>
            <p className="text-xs text-slate-500 mt-0.5">Parking, entrance &amp; toilet facilities</p>
          </div>
        </div>
      </div>
    </section>
  );
};
