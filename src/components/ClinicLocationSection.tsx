import React from 'react';
import { Accessibility, CreditCard, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicConfig';
import { SafeImage } from './SafeImage';
import { useConsent } from '../context/ConsentContext';

export const ClinicLocationSection: React.FC = () => {
  const { trackEvent } = useConsent();
  const embedKey = import.meta.env.VITE_GOOGLE_MAPS_EMBED_KEY as string | undefined;

  const googleEmbedSrc = embedKey
    ? `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(
        embedKey
      )}&q=2+Woodlands+Grove,Woodland,Letterkenny,F92+R82T,Ireland`
    : `https://maps.google.com/maps?q=2+Woodlands+Grove,+Woodland,+Letterkenny,+Co.+Donegal,+F92+R82T,+Ireland&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  return (
    <section id="location" className="py-20 lg:py-24 bg-[#F7FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold tracking-wider text-[#0A5C99]">
            Location &amp; Access
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#071E34] mt-2">
            2 Woodlands Grove, Letterkenny
          </h2>
          <p className="text-[15px] text-[#475569] mt-2">
            Wheelchair-accessible parking and ground-floor entry · Eircode F92 R82T.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 bg-white rounded-3xl border border-[#D9E6F2] p-7 sm:p-8 flex flex-col justify-between space-y-6 shadow-[0_10px_30px_-18px_rgba(7,30,52,0.08)]">
            <div className="space-y-6">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#0A5C99] shrink-0 mt-0.5" aria-hidden="true" />
                <address className="not-italic text-sm sm:text-base text-[#071E34] leading-relaxed">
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

              <div className="space-y-3 pt-4 border-t border-[#D9E6F2]">
                <a
                  href={CLINIC_INFO.telephoneHref}
                  onClick={() => trackEvent('telephone_click', { source: 'location_card' })}
                  className="flex items-center gap-3 text-sm font-semibold text-[#071E34] hover:text-[#0A5C99] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#0A5C99] shrink-0" aria-hidden="true" />
                  <span className="font-mono-tabular">{CLINIC_INFO.telephone}</span>
                </a>
                <a
                  href={CLINIC_INFO.emailHref}
                  onClick={() => trackEvent('email_click', { source: 'location_card' })}
                  className="flex items-center gap-3 text-sm font-semibold text-[#071E34] hover:text-[#0A5C99] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#0A5C99] shrink-0" aria-hidden="true" />
                  <span>{CLINIC_INFO.email}</span>
                </a>
              </div>

              <div className="pt-4 border-t border-[#D9E6F2] space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#071E34]">
                  <Accessibility className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
                  <span>Accessibility</span>
                </div>
                <p className="text-xs text-[#475569] leading-relaxed">
                  {CLINIC_INFO.accessibility.join(' · ')}
                </p>
              </div>

              <div className="pt-4 border-t border-[#D9E6F2] space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#071E34]">
                  <CreditCard className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
                  <span>Payments</span>
                </div>
                <p className="text-xs text-[#475569]">{CLINIC_INFO.paymentMethods.join(' · ')}</p>
              </div>
            </div>

            <a
              href={CLINIC_INFO.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('directions_click', { source: 'location_card' })}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0A5C99] px-5 py-3.5 text-xs font-semibold text-white hover:bg-[#071E34] transition-colors whitespace-nowrap"
            >
              <Navigation className="w-4 h-4" aria-hidden="true" />
              <span>Get Directions (F92 R82T)</span>
            </a>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="bg-white rounded-3xl border border-[#D9E6F2] overflow-hidden flex-1 min-h-[300px] flex flex-col shadow-[0_10px_30px_-18px_rgba(7,30,52,0.08)]">
              <div className="px-5 py-3.5 border-b border-[#D9E6F2] flex items-center justify-between gap-2 text-xs text-[#475569]">
                <span>Google Maps · Eircode F92 R82T</span>
                <a
                  href={CLINIC_INFO.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0A5C99] font-semibold hover:underline"
                >
                  Open full map
                </a>
              </div>
              <iframe
                title="Map showing 2 Woodlands Grove, Woodland, Letterkenny, Co. Donegal, F92 R82T"
                src={googleEmbedSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full flex-1 min-h-[270px] border-0"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-3xl overflow-hidden border border-[#D9E6F2] relative h-44">
                <SafeImage
                  src={CLINIC_INFO.images.donegalArea}
                  alt="Illustrative County Donegal woodland landscape near Letterkenny"
                  fallbackTitle="Letterkenny, Co. Donegal"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071E34]/85 to-transparent p-4 text-white">
                  <p className="text-xs font-semibold">Serving Donegal</p>
                  <p className="text-[11px] text-slate-200">Illustrative Woodland scenery</p>
                </div>
              </div>
              <div className="rounded-3xl overflow-hidden border border-[#D9E6F2] relative h-44">
                <SafeImage
                  src={CLINIC_INFO.images.clinicInterior}
                  alt="Illustrative calm private clinic lounge setting"
                  fallbackTitle="Calm Clinic Environment"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071E34]/85 to-transparent p-4 text-white">
                  <p className="text-xs font-semibold">Calm Setting</p>
                  <p className="text-[11px] text-slate-200">Illustrative clinic atmosphere</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
