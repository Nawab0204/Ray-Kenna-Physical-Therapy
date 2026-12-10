import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { CLINIC_INFO } from '../data/clinicConfig';
import { TREATMENTS } from '../data/treatments';
import { useConsent } from '../context/ConsentContext';

export const SiteFooter: React.FC = () => {
  const { openPreferences, trackEvent } = useConsent();

  return (
    <footer className="bg-[#071E34] text-slate-300 border-t border-white/10 pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" aria-label="Ray Kenna Physical Therapy Home" className="inline-block">
              <BrandLogo variant="light" />
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Physical therapy clinic in Letterkenny, Co. Donegal. Appointments recommended.
            </p>
            <div className="space-y-2.5 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{CLINIC_INFO.address.full}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#38BDF8] shrink-0" aria-hidden="true" />
                <a
                  href={CLINIC_INFO.telephoneHref}
                  onClick={() => trackEvent('telephone_click', { source: 'footer' })}
                  className="font-mono-tabular text-white hover:text-[#38BDF8] transition-colors"
                >
                  {CLINIC_INFO.telephone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#38BDF8] shrink-0" aria-hidden="true" />
                <a
                  href={CLINIC_INFO.emailHref}
                  onClick={() => trackEvent('email_click', { source: 'footer' })}
                  className="text-white hover:text-[#38BDF8] transition-colors"
                >
                  {CLINIC_INFO.email}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h2 className="font-display text-sm font-semibold text-white">All 6 Treatments</h2>
            <ul className="space-y-2.5 text-sm">
              {TREATMENTS.map((t) => (
                <li key={t.slug}>
                  <Link to={t.path} className="hover:text-white transition-colors">
                    {t.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h2 className="font-display text-sm font-semibold text-white">Clinic &amp; Guides</h2>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/about" className="hover:text-white transition-colors">About Ray Kenna</Link></li>
              <li><Link to="/sports-rehabilitation" className="hover:text-white transition-colors">Sports Rehabilitation</Link></li>
              <li><Link to="/conditions" className="hover:text-white transition-colors">Conditions &amp; Symptoms</Link></li>
              <li><Link to="/your-first-appointment" className="hover:text-white transition-colors">First Appointment</Link></li>
              <li><Link to="/reviews" className="hover:text-white transition-colors">Reviews</Link></li>
              <li><Link to="/resources" className="hover:text-white transition-colors">Resources</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">FAQs</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h2 className="font-display text-sm font-semibold text-white">Governance &amp; Social</h2>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/accessibility" className="hover:text-white transition-colors">Accessibility Statement</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/cookie-policy" className="hover:text-white transition-colors">Cookie Policy</Link></li>
              <li><Link to="/terms" className="hover:text-white transition-colors">Website Terms</Link></li>
              <li>
                <button
                  type="button"
                  onClick={openPreferences}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Cookie Preferences
                </button>
              </li>
              <li>
                <a
                  href={CLINIC_INFO.facebookSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#38BDF8] hover:text-white transition-colors"
                >
                  <span>Facebook: {CLINIC_INFO.facebookPageName}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li className="pt-2 border-t border-white/10">
                <Link to="/admin" className="text-xs text-slate-400 hover:text-white transition-colors">
                  Clinic Administration Portal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} {CLINIC_INFO.businessName}. Letterkenny, Co. Donegal.</p>
          <p>Wheelchair-accessible facilities · Credit, debit &amp; NFC payments accepted.</p>
        </div>
      </div>
    </footer>
  );
};
