import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, X } from 'lucide-react';
import { useConsent } from '../context/ConsentContext';

export const CookieConsentBanner: React.FC = () => {
  const {
    preferences,
    bannerOpen,
    preferencesOpen,
    openPreferences,
    closePreferences,
    acceptAll,
    rejectNonEssential,
    savePreferences,
  } = useConsent();

  const [analyticsDraft, setAnalyticsDraft] = useState(preferences.analytics);

  if (!bannerOpen && !preferencesOpen) return null;

  return (
    <>
      {bannerOpen && !preferencesOpen && (
        <aside
          aria-label="Cookie consent notice"
          className="fixed bottom-16 md:bottom-5 left-4 right-4 md:left-auto md:right-6 md:max-w-lg z-40 bg-white border border-[#D9E6F2] rounded-2xl shadow-lg p-5 text-[#071E34]"
        >
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#0A5C99] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-3 text-sm">
              <div>
                <p className="font-display font-semibold text-[#071E34]">Privacy &amp; Cookies</p>
                <p className="text-[#475569] text-xs leading-relaxed mt-1">
                  Essential storage keeps this site working. Analytics remain off without consent.{' '}
                  <Link to="/cookie-policy" className="text-[#0A5C99] underline underline-offset-2">
                    Cookie Policy
                  </Link>
                  .
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={rejectNonEssential}
                  className="px-3.5 py-2 text-xs font-semibold rounded-xl border border-[#D9E6F2] text-[#071E34] hover:bg-[#EEF5FA] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Reject Non-Essential
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAnalyticsDraft(preferences.analytics);
                    openPreferences();
                  }}
                  className="px-3.5 py-2 text-xs font-semibold rounded-xl border border-[#D9E6F2] text-[#475569] hover:text-[#071E34] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Preferences
                </button>
                <button
                  type="button"
                  onClick={acceptAll}
                  className="px-4 py-2 text-xs font-semibold rounded-xl bg-[#071E34] text-white hover:bg-[#0A5C99] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Accept All
                </button>
              </div>
            </div>
          </div>
        </aside>
      )}

      {preferencesOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-prefs-title"
          className="fixed inset-0 z-50 bg-[#071E34]/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-3xl border border-[#D9E6F2] max-w-md w-full p-6 shadow-xl">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#D9E6F2]">
              <h2 id="cookie-prefs-title" className="font-display text-lg font-semibold text-[#071E34]">
                Cookie Preferences
              </h2>
              <button
                type="button"
                onClick={closePreferences}
                aria-label="Close cookie preferences"
                className="p-2 rounded-xl text-[#475569] hover:text-[#071E34] hover:bg-[#EEF5FA] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4 py-5 text-sm">
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#D9E6F2]">
                <div>
                  <p className="font-semibold text-[#071E34]">Strictly Necessary</p>
                  <p className="text-xs text-[#475569] mt-1">
                    Stores your cookie choice and supports site security. Always active.
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#0D9488] whitespace-nowrap shrink-0">
                  Active
                </span>
              </div>

              <label className="flex items-start justify-between gap-4 cursor-pointer">
                <div>
                  <span className="font-semibold text-[#071E34] block">Analytics</span>
                  <span className="text-xs text-[#475569] mt-1 block">
                    Anonymous visit metrics only—never health or identity data.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={analyticsDraft}
                  onChange={(e) => setAnalyticsDraft(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#0A5C99] cursor-pointer"
                />
              </label>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={rejectNonEssential}
                className="px-4 py-2 text-xs font-semibold rounded-xl border border-[#D9E6F2] text-[#071E34] hover:bg-[#EEF5FA] cursor-pointer"
              >
                Reject Non-Essential
              </button>
              <button
                type="button"
                onClick={() => savePreferences(analyticsDraft)}
                className="px-4 py-2 text-xs font-semibold rounded-xl bg-[#0A5C99] text-white hover:bg-[#071E34] transition-colors cursor-pointer"
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
