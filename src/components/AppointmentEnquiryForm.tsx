import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Loader2, Phone } from 'lucide-react';
import { TREATMENTS } from '../data/treatments';
import { CLINIC_INFO } from '../data/clinicConfig';
import { useConsent } from '../context/ConsentContext';

interface AppointmentEnquiryFormProps {
  defaultTreatment?: string;
  onSubmitted?: () => void;
  compact?: boolean;
}

interface FormState {
  fullName: string;
  telephone: string;
  email: string;
  preferredDate: string;
  preferredContactMethod: 'Telephone' | 'Email';
  treatmentPreference: string;
  privacyAccepted: boolean;
  website: string;
}

export const AppointmentEnquiryForm: React.FC<AppointmentEnquiryFormProps> = ({
  defaultTreatment = '',
  onSubmitted,
  compact = false,
}) => {
  const { trackEvent } = useConsent();
  const [formStartedAt] = useState<number>(() => Date.now());
  const [form, setForm] = useState<FormState>({
    fullName: '',
    telephone: '',
    email: '',
    preferredDate: '',
    preferredContactMethod: 'Telephone',
    treatmentPreference: defaultTreatment,
    privacyAccepted: false,
    website: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmation, setConfirmation] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    if (defaultTreatment) {
      setForm((prev) => ({ ...prev, treatmentPreference: defaultTreatment }));
    }
  }, [defaultTreatment]);

  const todayMin = new Date().toISOString().split('T')[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (form.fullName.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!/^[+\d\s().-]{7,24}$/.test(form.telephone.trim())) {
      setErrorMsg('Please enter a valid telephone number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!form.preferredDate) {
      setErrorMsg('Please select a preferred appointment date.');
      return;
    }
    if (!form.privacyAccepted) {
      setErrorMsg('Please confirm the privacy acknowledgement before submitting.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, formStartedAt }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(
          data.error || 'Unable to submit right now. Please call +353 87 996 4294 directly.'
        );
        return;
      }
      trackEvent('appointment_enquiry_submitted', {
        preferred_contact: form.preferredContactMethod,
      });
      setConfirmation({
        referenceId: data.referenceId,
        message: data.message,
      });
      if (onSubmitted) onSubmitted();
    } catch {
      setErrorMsg('Network error. Please call +353 87 996 4294.');
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmation) {
    return (
      <div className="bg-[#EEF5FA] border border-[#0A5C99]/30 rounded-2xl p-6 space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#0D9488] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="font-display text-lg font-semibold text-[#071E34]">
              Enquiry Received — Pending Confirmation
            </h3>
            <p className="text-sm text-[#475569] mt-1 leading-relaxed">{confirmation.message}</p>
            <p className="text-xs font-mono-tabular text-[#071E34] mt-3">
              Reference: {confirmation.referenceId}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setConfirmation(null);
            setForm({
              fullName: '',
              telephone: '',
              email: '',
              preferredDate: '',
              preferredContactMethod: 'Telephone',
              treatmentPreference: '',
              privacyAccepted: false,
              website: '',
            });
          }}
          className="text-xs font-semibold text-[#0A5C99] hover:underline cursor-pointer"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={compact ? 'space-y-4' : 'space-y-5'}>
      <div className="bg-[#EEF5FA] border border-[#D9E6F2] rounded-xl px-4 py-3 text-xs text-[#475569]">
        Contact &amp; scheduling details only—do not include sensitive medical history. Not for
        emergencies.
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="rk-website-hp">Website</label>
        <input
          id="rk-website-hp"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="rk-fullName" className="block text-xs font-semibold text-[#071E34] mb-1.5">
            Full Name <span className="text-[#0A5C99]">*</span>
          </label>
          <input
            id="rk-fullName"
            type="text"
            required
            maxLength={100}
            autoComplete="name"
            placeholder="Your full name"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            className="w-full rounded-xl border border-[#D9E6F2] bg-white px-3.5 py-2.5 text-sm text-[#071E34] focus:border-[#0A5C99] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="rk-telephone" className="block text-xs font-semibold text-[#071E34] mb-1.5">
            Telephone Number <span className="text-[#0A5C99]">*</span>
          </label>
          <input
            id="rk-telephone"
            type="tel"
            required
            maxLength={24}
            autoComplete="tel"
            placeholder="+353 87 000 0000"
            value={form.telephone}
            onChange={(e) => setForm({ ...form, telephone: e.target.value })}
            className="w-full rounded-xl border border-[#D9E6F2] bg-white px-3.5 py-2.5 text-sm text-[#071E34] focus:border-[#0A5C99] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="rk-email" className="block text-xs font-semibold text-[#071E34] mb-1.5">
            Email Address <span className="text-[#0A5C99]">*</span>
          </label>
          <input
            id="rk-email"
            type="email"
            required
            maxLength={120}
            autoComplete="email"
            placeholder="name@example.ie"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full rounded-xl border border-[#D9E6F2] bg-white px-3.5 py-2.5 text-sm text-[#071E34] focus:border-[#0A5C99] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="rk-preferredDate" className="block text-xs font-semibold text-[#071E34] mb-1.5">
            Preferred Date <span className="text-[#0A5C99]">*</span>
          </label>
          <input
            id="rk-preferredDate"
            type="date"
            required
            min={todayMin}
            value={form.preferredDate}
            onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
            className="w-full rounded-xl border border-[#D9E6F2] bg-white px-3.5 py-2.5 text-sm text-[#071E34] focus:border-[#0A5C99] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <span className="block text-xs font-semibold text-[#071E34] mb-1.5">
            Preferred Contact <span className="text-[#0A5C99]">*</span>
          </span>
          <div className="grid grid-cols-2 gap-2">
            {(['Telephone', 'Email'] as const).map((method) => (
              <button
                key={method}
                type="button"
                onClick={() => setForm({ ...form, preferredContactMethod: method })}
                className={`py-2.5 px-3 text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
                  form.preferredContactMethod === method
                    ? 'bg-[#071E34] text-white border-[#071E34]'
                    : 'bg-white text-[#475569] border-[#D9E6F2] hover:border-[#0A5C99]'
                }`}
              >
                {method}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="rk-treatment" className="block text-xs font-semibold text-[#071E34] mb-1.5">
            Service Preference
          </label>
          <select
            id="rk-treatment"
            value={form.treatmentPreference}
            onChange={(e) => setForm({ ...form, treatmentPreference: e.target.value })}
            className="w-full rounded-xl border border-[#D9E6F2] bg-white px-3.5 py-2.5 text-sm text-[#071E34] focus:border-[#0A5C99] focus:outline-none"
          >
            <option value="">Unsure — advise at assessment</option>
            {TREATMENTS.map((t) => (
              <option key={t.slug} value={t.title}>
                {t.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <label className="flex items-start gap-2.5 cursor-pointer pt-1">
        <input
          type="checkbox"
          checked={form.privacyAccepted}
          onChange={(e) => setForm({ ...form, privacyAccepted: e.target.checked })}
          className="mt-0.5 h-4 w-4 accent-[#0A5C99] shrink-0 cursor-pointer"
        />
        <span className="text-xs text-[#475569] leading-relaxed">
          I agree to my contact details being used solely to reply to this appointment enquiry (
          <Link to="/privacy-policy" className="text-[#0A5C99] underline underline-offset-2">
            Privacy Policy
          </Link>
          ). Enquiries are not confirmed bookings until verified by the clinic.
        </span>
      </label>

      {errorMsg && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0A5C99] px-6 py-3 text-sm font-semibold text-white hover:bg-[#071E34] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {submitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
          {submitting ? 'Sending…' : 'Send Appointment Enquiry'}
        </button>

        <a
          href={CLINIC_INFO.telephoneHref}
          onClick={() => trackEvent('telephone_click', { source: 'enquiry_form' })}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#071E34] hover:text-[#0A5C99]"
        >
          <Phone className="w-3.5 h-3.5 text-[#0A5C99]" aria-hidden="true" />
          <span className="font-mono-tabular">{CLINIC_INFO.telephone}</span>
        </a>
      </div>
    </form>
  );
};
