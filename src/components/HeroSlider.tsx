import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Calendar, ChevronLeft, ChevronRight, Pause, Phone, Play } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicConfig';
import { useClinic } from '../context/ClinicContext';
import { useConsent } from '../context/ConsentContext';

interface HeroSlide {
  id: string;
  tabLabel: string;
  tabMeta: string;
  kicker: string;
  headline: string;
  subtext: string;
  image: string;
  alt: string;
  secondaryLabel: string;
  secondaryPath: string;
}

const SLIDE_DURATION_MS = 6200;

const SLIDES: HeroSlide[] = [
  {
    id: 'movement',
    tabLabel: 'Physical Therapy',
    tabMeta: 'I.I.P.T. & Rehabilitation',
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
    tabMeta: 'Rugby, Running & Sport',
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
    tabMeta: 'Targeted Clinical Care',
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
    tabMeta: '2 Woodlands Grove',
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
  const [hovered, setHovered] = useState(false);
  const [manuallyPaused, setManuallyPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const isPaused = hovered || manuallyPaused || reducedMotion;

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const current = SLIDES[index];
  const prevSlide = () => setIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  const nextSlide = () => setIndex((prev) => (prev + 1) % SLIDES.length);

  return (
    <section
      aria-label="Featured clinic showcase"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="bg-white border-b border-[#D9E6F2]"
    >
      {/* Full-Bleed Architectural Hero Slider Canvas */}
      <div className="relative w-full min-h-[520px] sm:min-h-[580px] lg:min-h-[640px] bg-[#071E34] text-white overflow-hidden flex flex-col justify-between">
        {/* Background Crossfading Clinical Photography */}
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <AnimatePresence initial={false} mode="sync">
            <motion.img
              key={current.id}
              src={current.image}
              alt={current.alt}
              referrerPolicy="no-referrer"
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          </AnimatePresence>

          {/* Left-to-right Marine Navy Scrim + Soft Bottom Vignette */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(95deg, rgba(7,30,52,0.94) 0%, rgba(7,30,52,0.78) 44%, rgba(7,30,52,0.22) 100%)',
            }}
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(0deg, rgba(7,30,52,0.88) 0%, rgba(7,30,52,0.25) 32%, transparent 65%)',
            }}
          />
        </div>

        {/* Main Hero Editorial Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex items-center py-12 sm:py-16 lg:py-20">
          <div className="w-full flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl space-y-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-4"
                >
                  <p className="text-xs font-semibold tracking-wider text-[#38BDF8]">
                    {current.kicker}
                  </p>
                  <h1 className="font-display text-[clamp(2.15rem,4.3vw,3.75rem)] font-bold tracking-tight leading-[1.06] text-white">
                    {current.headline}
                  </h1>
                  <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
                    {current.subtext}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={() => openEnquiryModal()}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#38BDF8] px-6 py-3.5 text-sm font-semibold text-[#071E34] hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-lg shadow-sky-950/25"
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  <span>Book an Appointment</span>
                </button>
                <Link
                  to={current.secondaryPath}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 backdrop-blur-xs px-5 py-3.5 text-sm font-semibold text-white hover:bg-white/20 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{current.secondaryLabel}</span>
                  <ArrowRight className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                </Link>
                <a
                  href={CLINIC_INFO.telephoneHref}
                  onClick={() => trackEvent('telephone_click', { source: 'hero_cta' })}
                  className="hidden sm:inline-flex items-center gap-2 rounded-xl border border-white/20 bg-[#071E34]/45 px-4 py-3.5 text-sm font-mono-tabular font-semibold text-white hover:border-[#38BDF8] hover:text-[#38BDF8] transition-colors whitespace-nowrap shrink-0"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                  <span>{CLINIC_INFO.telephone}</span>
                </a>
              </div>
            </div>

            {/* Direct Slider Arrows & Pause Control */}
            <div className="flex items-center gap-2 self-start lg:self-end shrink-0">
              <span className="text-xs font-mono-tabular text-slate-300 mr-1.5">
                0{index + 1} / 0{SLIDES.length}
              </span>
              <button
                type="button"
                aria-label={manuallyPaused ? 'Play hero slideshow' : 'Pause hero slideshow'}
                onClick={() => setManuallyPaused((p) => !p)}
                className="w-10 h-10 rounded-full border border-white/25 bg-[#071E34]/55 backdrop-blur-xs flex items-center justify-center text-white hover:bg-white hover:text-[#071E34] transition-colors cursor-pointer"
              >
                {manuallyPaused ? (
                  <Play className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Pause className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                aria-label="Previous slide"
                onClick={prevSlide}
                className="w-10 h-10 rounded-full border border-white/25 bg-[#071E34]/55 backdrop-blur-xs flex items-center justify-center text-white hover:bg-white hover:text-[#071E34] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={nextSlide}
                className="w-10 h-10 rounded-full border border-white/25 bg-[#071E34]/55 backdrop-blur-xs flex items-center justify-center text-white hover:bg-white hover:text-[#071E34] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Slide Selector Bar */}
        <div className="relative z-20 border-t border-white/15 bg-[#071E34]/72 backdrop-blur-md">
          <div
            role="tablist"
            aria-label="Hero slides"
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 grid grid-cols-2 lg:grid-cols-4 gap-2.5"
          >
            {SLIDES.map((s, idx) => {
              const active = idx === index;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setIndex(idx)}
                  className={`group relative text-left rounded-xl p-2.5 flex items-center gap-3 overflow-hidden transition-all cursor-pointer border ${
                    active
                      ? 'bg-white/15 border-white/30 text-white'
                      : 'bg-white/[0.04] border-white/10 text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <img
                    src={s.image}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="w-11 h-9 rounded-lg object-cover shrink-0 border border-white/15"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`font-mono-tabular text-[11px] font-semibold ${
                          active ? 'text-[#38BDF8]' : 'text-slate-400'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span className="text-xs font-semibold truncate">{s.tabLabel}</span>
                    </div>
                    <p className="text-[11px] text-slate-300/85 truncate hidden sm:block mt-0.5">
                      {s.tabMeta}
                    </p>
                  </div>

                  {active && (
                    <motion.span
                      key={`${s.id}-${isPaused ? 'paused' : 'running'}`}
                      initial={{ scaleX: isPaused ? 1 : 0 }}
                      animate={{ scaleX: 1 }}
                      transition={
                        isPaused
                          ? { duration: 0 }
                          : { duration: SLIDE_DURATION_MS / 1000, ease: 'linear' }
                      }
                      style={{ transformOrigin: 'left' }}
                      className="absolute bottom-0 inset-x-0 h-0.5 bg-[#38BDF8]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Crisp 4-Column Clinic Trust Strip */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#D9E6F2]">
          <div className="lg:pr-6">
            <p className="font-display text-sm font-bold text-[#071E34]">
              Letterkenny, Co. Donegal
            </p>
            <p className="text-xs text-[#475569] mt-0.5">2 Woodlands Grove · F92 R82T</p>
          </div>
          <div className="lg:px-6">
            <p className="font-display text-sm font-bold text-[#071E34]">5.0 Google Rating</p>
            <p className="text-xs text-[#475569] mt-0.5">From 2 supplied reviews</p>
          </div>
          <div className="lg:px-6">
            <p className="font-display text-sm font-bold text-[#071E34]">
              All 6 Clinical Services
            </p>
            <p className="text-xs text-[#475569] mt-0.5">Assessment-led personalised care</p>
          </div>
          <div className="lg:pl-6">
            <p className="font-display text-sm font-bold text-[#071E34]">Wheelchair Accessible</p>
            <p className="text-xs text-[#475569] mt-0.5">
              Parking, entrance &amp; toilet facilities
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
