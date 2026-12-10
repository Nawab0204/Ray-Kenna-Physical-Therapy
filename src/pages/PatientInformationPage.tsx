import React from 'react';
import { Link } from 'react-router-dom';
import { Accessibility, ArrowRight, CalendarCheck, CreditCard, FileText, MapPin } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { SafeImage } from '../components/SafeImage';
import { CLINIC_INFO } from '../data/clinicConfig';
import { useClinic } from '../context/ClinicContext';
import { FinalConversionSection } from '../components/FinalConversionSection';

export const PatientInformationPage: React.FC = () => {
  const { settings } = useClinic();

  return (
    <>
      <SeoHead
        title="Patient Information | Ray Kenna Physical Therapy Letterkenny"
        description="Appointments, wheelchair accessibility, accepted payments, and directions for Ray Kenna Physical Therapy in Letterkenny, Co. Donegal."
        path="/patient-information"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Patient Information', path: '/patient-information' },
        ]}
      />

      <PageHero
        kicker="Practical Clinic Guide"
        title="Patient Information"
        subtitle="Visiting 2 Woodlands Grove, Woodland, Letterkenny · F92 R82T."
        image={CLINIC_INFO.images.clinicInterior}
        imageAlt="Illustrative calm private healthcare lounge"
        breadcrumbs={[{ label: 'Patient Information' }]}
      />

      <section className="py-16 lg:py-22 bg-[#F7FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-3xl border border-[#D9E6F2] overflow-hidden flex flex-col">
              <div className="h-44 overflow-hidden">
                <SafeImage
                  src={CLINIC_INFO.images.hero}
                  alt="Illustrative physical therapy clinic visit"
                  fallbackTitle="Appointments"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 space-y-2">
                <CalendarCheck className="w-5 h-5 text-[#0A5C99]" aria-hidden="true" />
                <h2 className="font-display text-xl font-semibold text-[#071E34]">
                  Appointments &amp; Scheduling
                </h2>
                <p className="text-sm text-[#475569]">
                  {settings.appointmentsPolicy}. {settings.openingHoursNotice}
                </p>
                <Link
                  to="/your-first-appointment"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A5C99] hover:underline pt-1"
                >
                  <span>Your first visit guide</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-[#D9E6F2] overflow-hidden flex flex-col">
              <div className="h-44 overflow-hidden">
                <SafeImage
                  src={CLINIC_INFO.images.donegalArea}
                  alt="Illustrative Woodland Letterkenny area"
                  fallbackTitle="Access & Location"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 space-y-2">
                <Accessibility className="w-5 h-5 text-[#0A5C99]" aria-hidden="true" />
                <h2 className="font-display text-xl font-semibold text-[#071E34]">
                  Accessibility &amp; Facilities
                </h2>
                <p className="text-sm text-[#475569]">{CLINIC_INFO.accessibility.join(' · ')}.</p>
                <Link
                  to="/accessibility"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A5C99] hover:underline pt-1"
                >
                  <span>Accessibility statement</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-[#D9E6F2] p-6 space-y-2">
              <CreditCard className="w-5 h-5 text-[#0A5C99]" aria-hidden="true" />
              <h2 className="font-display text-xl font-semibold text-[#071E34]">Accepted Payments</h2>
              <p className="text-sm text-[#475569]">{CLINIC_INFO.paymentMethods.join(' · ')}.</p>
            </div>

            <div className="bg-white rounded-3xl border border-[#D9E6F2] p-6 space-y-2">
              <MapPin className="w-5 h-5 text-[#0A5C99]" aria-hidden="true" />
              <h2 className="font-display text-xl font-semibold text-[#071E34]">Directions &amp; Eircode</h2>
              <p className="text-sm text-[#475569]">
                {CLINIC_INFO.address.full} ·{' '}
                <a
                  href={CLINIC_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0A5C99] font-semibold hover:underline"
                >
                  Google Maps →
                </a>
              </p>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-[#D9E6F2] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-[#0A5C99] shrink-0" aria-hidden="true" />
              <p className="text-sm font-semibold text-[#071E34]">
                Read our Health &amp; Recovery Resource Articles
              </p>
            </div>
            <Link
              to="/resources"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#071E34] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0A5C99] transition-colors whitespace-nowrap"
            >
              <span>Browse Resources</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <FinalConversionSection />
    </>
  );
};
