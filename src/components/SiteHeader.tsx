import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, MapPin, Menu, Phone, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { CLINIC_INFO } from '../data/clinicConfig';
import { TREATMENTS } from '../data/treatments';
import { useClinic } from '../context/ClinicContext';
import { useConsent } from '../context/ConsentContext';

export const SiteHeader: React.FC = () => {
  const { openEnquiryModal } = useClinic();
  const { trackEvent } = useConsent();
  const location = useLocation();
  const [treatmentsOpen, setTreatmentsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setTreatmentsOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setTreatmentsOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setTreatmentsOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium whitespace-nowrap shrink-0 transition-colors py-1 border-b-2 ${
      isActive
        ? 'text-[#0A5C99] border-[#0A5C99]'
        : 'text-[#071E34]/80 border-transparent hover:text-[#0A5C99] hover:border-[#0A5C99]/35'
    }`;

  return (
    <>
      <div className="bg-[#071E34] text-slate-200 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 truncate">
            <MapPin className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" aria-hidden="true" />
            <span className="truncate">
              2 Woodlands Grove, Letterkenny, Co. Donegal · F92 R82T
            </span>
          </div>
          <a
            href={CLINIC_INFO.telephoneHref}
            onClick={() => trackEvent('telephone_click', { source: 'top_bar' })}
            className="inline-flex items-center gap-1.5 font-mono-tabular text-white hover:text-[#38BDF8] transition-colors whitespace-nowrap shrink-0"
          >
            <Phone className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
            <span>{CLINIC_INFO.telephone}</span>
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-6">
          <Link to="/" className="whitespace-nowrap shrink-0" aria-label="Ray Kenna Physical Therapy Home">
            <BrandLogo variant="dark" />
          </Link>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5 xl:gap-6">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>

            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                aria-expanded={treatmentsOpen}
                aria-haspopup="true"
                onClick={() => setTreatmentsOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors py-1 border-b-2 cursor-pointer ${
                  location.pathname.startsWith('/treatments')
                    ? 'text-[#0A5C99] border-[#0A5C99]'
                    : 'text-[#071E34]/80 border-transparent hover:text-[#0A5C99]'
                }`}
              >
                <span>Treatments</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    treatmentsOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {treatmentsOpen && (
                <div
                  role="menu"
                  className="absolute left-0 top-full mt-3 w-80 bg-white rounded-2xl border border-slate-200 shadow-xl p-2 z-40"
                >
                  <Link
                    to="/treatments"
                    role="menuitem"
                    className="block px-3.5 py-2.5 rounded-lg text-xs font-semibold text-[#0A5C99] hover:bg-[#F7FAFC] border-b border-slate-100 mb-1"
                  >
                    View All 6 Services →
                  </Link>
                  {TREATMENTS.map((t) => (
                    <Link
                      key={t.slug}
                      to={t.path}
                      role="menuitem"
                      className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-[#F7FAFC] transition-colors"
                    >
                      <img
                        src={t.image}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-lg object-cover shrink-0"
                      />
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-[#071E34] truncate">
                          {t.title}
                        </span>
                        <span className="block text-xs text-slate-500 truncate">{t.summary}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <NavLink to="/sports-rehabilitation" className={navLinkClass}>
              Sports Rehab
            </NavLink>
            <NavLink to="/patient-information" className={navLinkClass}>
              Patient Info
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => openEnquiryModal()}
              className="hidden sm:inline-flex items-center justify-center rounded-xl bg-[#0A5C99] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#071E34] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Book an Appointment
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-slate-200 text-[#071E34] hover:bg-[#F7FAFC] cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="lg:hidden bg-white border-t border-slate-200 max-h-[calc(100vh-5rem)] overflow-y-auto px-4 py-5 space-y-1"
          >
            <Link to="/" className="block py-3 px-3 rounded-lg text-base font-semibold text-[#071E34] hover:bg-[#F7FAFC]">
              Home
            </Link>
            <Link to="/about" className="block py-3 px-3 rounded-lg text-base font-semibold text-[#071E34] hover:bg-[#F7FAFC]">
              About Ray Kenna
            </Link>
            <div className="py-2 px-3">
              <Link to="/treatments" className="block py-1.5 text-base font-semibold text-[#0A5C99]">
                All 6 Treatments &amp; Services
              </Link>
              <div className="pl-3 mt-1 space-y-1 border-l border-slate-200">
                {TREATMENTS.map((t) => (
                  <Link
                    key={t.slug}
                    to={t.path}
                    className="block py-2 px-2 text-sm text-slate-600 hover:text-[#071E34]"
                  >
                    {t.title}
                  </Link>
                ))}
              </div>
            </div>
            <Link to="/sports-rehabilitation" className="block py-3 px-3 rounded-lg text-base font-semibold text-[#071E34] hover:bg-[#F7FAFC]">
              Sports Rehabilitation
            </Link>
            <Link to="/conditions" className="block py-3 px-3 rounded-lg text-base font-semibold text-[#071E34] hover:bg-[#F7FAFC]">
              Conditions &amp; Symptoms
            </Link>
            <Link to="/patient-information" className="block py-3 px-3 rounded-lg text-base font-semibold text-[#071E34] hover:bg-[#F7FAFC]">
              Patient Information
            </Link>
            <Link to="/resources" className="block py-3 px-3 rounded-lg text-base font-semibold text-[#071E34] hover:bg-[#F7FAFC]">
              Health &amp; Recovery Resources
            </Link>
            <Link to="/faq" className="block py-3 px-3 rounded-lg text-base font-semibold text-[#071E34] hover:bg-[#F7FAFC]">
              FAQs
            </Link>
            <Link to="/contact" className="block py-3 px-3 rounded-lg text-base font-semibold text-[#071E34] hover:bg-[#F7FAFC]">
              Contact &amp; Enquiries
            </Link>

            <div className="pt-4 mt-3 border-t border-slate-200 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openEnquiryModal();
                }}
                className="w-full py-3.5 px-4 rounded-xl bg-[#0A5C99] text-white text-sm font-semibold text-center cursor-pointer"
              >
                Book an Appointment
              </button>
              <a
                href={CLINIC_INFO.telephoneHref}
                className="w-full py-3 px-4 rounded-xl border border-slate-200 bg-[#F7FAFC] text-[#071E34] text-sm font-semibold text-center"
              >
                Call {CLINIC_INFO.telephone}
              </a>
            </div>
          </nav>
        )}
      </header>
    </>
  );
};
