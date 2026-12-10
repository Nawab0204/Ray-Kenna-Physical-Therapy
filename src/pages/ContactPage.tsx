import React from 'react';
import { Accessibility, CreditCard, ExternalLink, Mail, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { AppointmentEnquiryForm } from '../components/AppointmentEnquiryForm';
import { SafeImage } from '../components/SafeImage';
import { CLINIC_INFO } from '../data/clinicConfig';
import { useClinic } from '../context/ClinicContext';
import { useConsent } from '../context/ConsentContext';

export const ContactPage: React.FC = () => {
  const { settings } = useClinic();
  const { trackEvent } = useConsent();

  const embedKey = import.meta.env.VITE_GOOGLE_MAPS_EMBED_KEY as string | undefined;
  const googleEmbedSrc = embedKey
    ? `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(
        embedKey
      )}&q=2+Woodlands+Grove,Woodland,Letterkenny,F92+R82T,Ireland`
    : `https://maps.google.com/maps?q=2+Woodlands+Grove,+Woodland,+Letterkenny,+Co.+Donegal,+F92+R82T,+Ireland&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  return (
    <>
      <SeoHead
        title="Contact & Appointment Enquiries | Ray Kenna Physical Therapy Letterkenny"
        description="Request an appointment or contact Ray Kenna Physical Therapy at 2 Woodlands Grove, Woodland, Letterkenny, Co. Donegal, F92 R82T."
        path="/contact"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact & Appointment Enquiries', path: '/contact' },
        ]}
      />

      <PageHero
        kicker="Appointments Recommended · Letterkenny"
        title="Contact & Enquiries"
        subtitle="2 Woodlands Grove, Woodland, Letterkenny · F92 R82T · +353 87 996 4294."
        image={CLINIC_INFO.images.donegalArea}
        imageAlt="Illustrative County Donegal Woodland landscape"
        breadcrumbs={[{ label: 'Contact & Appointment Enquiries' }]}
      />

      <section id="enquiry" className="py-16 lg:py-22 bg-[#F7FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="bg-white rounded-3xl border border-[#D9E6F2] p-6 sm:p-8 space-y-6 shadow-[0_10px_30px_-18px_rgba(7,30,52,0.08)]">
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[#071E34]">
                    Appointment Enquiry
                  </h2>
                  <p className="text-sm text-[#475569] mt-1">
                    {settings.appointmentsPolicy}. {settings.openingHoursNotice}
                  </p>
                </div>
                <AppointmentEnquiryForm />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-3xl overflow-hidden border border-[#D9E6F2] h-44">
                  <SafeImage src={CLINIC_INFO.images.clinicInterior} alt="Illustrative clinic space" className="w-full h-full object-cover" />
                </div>
                <div className="rounded-3xl overflow-hidden border border-[#D9E6F2] h-44">
                  <SafeImage src={CLINIC_INFO.images.heroStudio} alt="Illustrative rehabilitation studio" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>

            <aside className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-3xl border border-[#D9E6F2] p-6 sm:p-7 space-y-5 shadow-[0_10px_30px_-18px_rgba(7,30,52,0.08)]">
                <h2 className="font-display text-xl font-semibold text-[#071E34]">
                  Clinic Details
                </h2>
                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#0A5C99] shrink-0 mt-0.5" aria-hidden="true" />
                    <address className="not-italic text-[#071E34] leading-relaxed">
                      <strong>{CLINIC_INFO.businessName}</strong>
                      <br />
                      {CLINIC_INFO.address.street}, {CLINIC_INFO.address.town}
                      <br />
                      {CLINIC_INFO.address.county} ·{' '}
                      <span className="font-mono-tabular font-semibold">
                        {CLINIC_INFO.address.eircode}
                      </span>
                    </address>
                  </div>

                  <a
                    href={CLINIC_INFO.telephoneHref}
                    onClick={() => trackEvent('telephone_click', { source: 'contact_page' })}
                    className="flex items-center gap-3 font-semibold text-[#071E34] hover:text-[#0A5C99]"
                  >
                    <Phone className="w-5 h-5 text-[#0A5C99] shrink-0" aria-hidden="true" />
                    <span className="font-mono-tabular">{CLINIC_INFO.telephone}</span>
                  </a>

                  <a
                    href={CLINIC_INFO.emailHref}
                    onClick={() => trackEvent('email_click', { source: 'contact_page' })}
                    className="flex items-center gap-3 font-semibold text-[#071E34] hover:text-[#0A5C99]"
                  >
                    <Mail className="w-5 h-5 text-[#0A5C99] shrink-0" aria-hidden="true" />
                    <span>{CLINIC_INFO.email}</span>
                  </a>

                  {settings.messengerUrl ? (
                    <a
                      href={settings.messengerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 font-semibold text-[#0A5C99] hover:underline"
                    >
                      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                      <span>Verified Facebook Messenger</span>
                    </a>
                  ) : (
                    <a
                      href={settings.facebookPageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-xs text-[#475569] hover:text-[#0A5C99]"
                    >
                      <ExternalLink className="w-4 h-4 shrink-0 text-[#0A5C99]" aria-hidden="true" />
                      <span>Facebook: {CLINIC_INFO.facebookPageName}</span>
                    </a>
                  )}
                </div>

                <div className="pt-4 border-t border-[#D9E6F2] space-y-1.5 text-xs text-[#475569]">
                  <div className="flex items-center gap-2 font-semibold text-[#071E34]">
                    <Accessibility className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
                    <span>Accessibility</span>
                  </div>
                  <p>{CLINIC_INFO.accessibility.join(' · ')}</p>
                </div>

                <div className="pt-4 border-t border-[#D9E6F2] space-y-1.5 text-xs text-[#475569]">
                  <div className="flex items-center gap-2 font-semibold text-[#071E34]">
                    <CreditCard className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
                    <span>Accepted Payments</span>
                  </div>
                  <p>{CLINIC_INFO.paymentMethods.join(' · ')}</p>
                </div>

                <a
                  href={CLINIC_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('directions_click', { source: 'contact_page' })}
                  className="inline-flex items-center justify-center gap-2 w-full rounded-xl bg-[#071E34] px-5 py-3 text-xs font-semibold text-white hover:bg-[#0A5C99] transition-colors"
                >
                  <Navigation className="w-4 h-4" aria-hidden="true" />
                  <span>Get Google Maps Directions</span>
                </a>
              </div>

              <div className="bg-white rounded-3xl border border-[#D9E6F2] overflow-hidden">
                <iframe
                  title="Map for Ray Kenna Physical Therapy, F92 R82T"
                  src={googleEmbedSrc}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-64 border-0"
                />
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
};
