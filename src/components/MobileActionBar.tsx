import React from 'react';
import { Calendar, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicConfig';
import { useClinic } from '../context/ClinicContext';
import { useConsent } from '../context/ConsentContext';

export const MobileActionBar: React.FC = () => {
  const { openEnquiryModal } = useClinic();
  const { trackEvent } = useConsent();

  return (
    <div
      aria-label="Quick clinic contact actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-30 h-[52px] bg-white border-t border-slate-200 px-3 flex items-center gap-2.5 shadow-lg"
    >
      <a
        href={CLINIC_INFO.telephoneHref}
        onClick={() => trackEvent('telephone_click', { source: 'mobile_bottom_bar' })}
        className="flex-1 h-9 inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-[#071E34] hover:bg-[#F7FAFC] whitespace-nowrap"
      >
        <Phone className="w-3.5 h-3.5 text-[#0A5C99]" aria-hidden="true" />
        <span>Call Clinic</span>
      </a>
      <button
        type="button"
        onClick={() => openEnquiryModal()}
        className="flex-1 h-9 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0A5C99] text-xs font-semibold text-white hover:bg-[#071E34] whitespace-nowrap cursor-pointer"
      >
        <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Book Appointment</span>
      </button>
    </div>
  );
};
