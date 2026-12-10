import React from 'react';
import { Calendar, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicConfig';
import { useClinic } from '../context/ClinicContext';
import { useConsent } from '../context/ConsentContext';

export const FinalConversionSection: React.FC<{ treatmentContext?: string }> = ({
  treatmentContext = '',
}) => {
  const { openEnquiryModal } = useClinic();
  const { trackEvent } = useConsent();

  return (
    <section className="relative py-20 lg:py-24 bg-[#071E34] text-white overflow-hidden">
      <div className="absolute inset-0 opacity-25">
        <img
          src={CLINIC_INFO.images.donegalRunner}
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, rgba(7,30,52,0.92) 0%, rgba(10,92,153,0.68) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <p className="text-xs font-semibold tracking-wider text-[#38BDF8]">
          Appointments Recommended · Letterkenny, Co. Donegal
        </p>
        <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white">
          Take the First Step Towards Better Movement.
        </h2>
        <p className="text-base text-slate-200 max-w-xl mx-auto leading-relaxed">
          Request an assessment with Ray Kenna online or by phone.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            type="button"
            onClick={() => openEnquiryModal(treatmentContext)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#38BDF8] px-6 py-3.5 text-sm font-semibold text-[#071E34] hover:bg-white transition-colors whitespace-nowrap cursor-pointer shadow-lg shadow-sky-950/20"
          >
            <Calendar className="w-4 h-4" aria-hidden="true" />
            <span>Request an Appointment</span>
          </button>
          <a
            href={CLINIC_INFO.telephoneHref}
            onClick={() => trackEvent('telephone_click', { source: 'final_cta' })}
            className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-[#071E34]/50 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/15 transition-colors font-mono-tabular whitespace-nowrap"
          >
            <Phone className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
            <span>{CLINIC_INFO.telephone}</span>
          </a>
        </div>
      </div>
    </section>
  );
};
