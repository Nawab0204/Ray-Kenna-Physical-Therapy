import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { useClinic } from '../context/ClinicContext';
import { AppointmentEnquiryForm } from './AppointmentEnquiryForm';
import { CLINIC_INFO } from '../data/clinicConfig';

export const AppointmentModal: React.FC = () => {
  const { enquiryModalOpen, closeEnquiryModal, preselectedTreatment } = useClinic();

  useEffect(() => {
    if (!enquiryModalOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeEnquiryModal();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [enquiryModalOpen, closeEnquiryModal]);

  if (!enquiryModalOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="appointment-modal-title"
      className="fixed inset-0 z-50 bg-[#071E34]/65 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeEnquiryModal();
      }}
    >
      <div className="bg-white rounded-3xl border border-[#D9E6F2] max-w-xl w-full p-6 sm:p-8 shadow-2xl my-auto">
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#D9E6F2]">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#0A5C99]">
              {CLINIC_INFO.businessName} · Letterkenny
            </p>
            <h2
              id="appointment-modal-title"
              className="font-display text-xl sm:text-2xl font-semibold text-[#071E34] mt-1"
            >
              Request an Appointment
            </h2>
          </div>
          <button
            type="button"
            onClick={closeEnquiryModal}
            aria-label="Close appointment enquiry modal"
            className="p-2 rounded-xl text-[#475569] hover:text-[#071E34] hover:bg-[#EEF5FA] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="pt-5">
          <AppointmentEnquiryForm defaultTreatment={preselectedTreatment} compact />
        </div>
      </div>
    </div>
  );
};
