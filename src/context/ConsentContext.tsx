import React, { createContext, useContext, useEffect, useState } from 'react';

export interface ConsentPreferences {
  essential: true;
  analytics: boolean;
  savedAt: string | null;
}

interface ConsentContextValue {
  preferences: ConsentPreferences;
  bannerOpen: boolean;
  preferencesOpen: boolean;
  openPreferences: () => void;
  closePreferences: () => void;
  acceptAll: () => void;
  rejectNonEssential: () => void;
  savePreferences: (analytics: boolean) => void;
  trackEvent: (eventName: string, params?: Record<string, string>) => void;
}

const STORAGE_KEY = 'rk_clinic_consent_v1';

const ConsentContext = createContext<ConsentContextValue | undefined>(undefined);

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const ConsentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [preferences, setPreferences] = useState<ConsentPreferences>({
    essential: true,
    analytics: false,
    savedAt: null,
  });
  const [bannerOpen, setBannerOpen] = useState(false);
  const [preferencesOpen, setPreferencesOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as ConsentPreferences;
        setPreferences({
          essential: true,
          analytics: Boolean(parsed.analytics),
          savedAt: parsed.savedAt || new Date().toISOString(),
        });
        setBannerOpen(false);
      } else {
        setBannerOpen(true);
      }
    } catch {
      setBannerOpen(true);
    }
  }, []);

  useEffect(() => {
    if (!preferences.analytics) return;
    const gaId = import.meta.env.VITE_GA4_MEASUREMENT_ID as string | undefined;
    if (!gaId || gaId.trim() === '') return;

    const existing = document.querySelector(`script[data-ga-id="${gaId}"]`);
    if (existing) return;

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
    script.setAttribute('data-ga-id', gaId);
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
    window.gtag('js', new Date());
    window.gtag('config', gaId, { anonymize_ip: true });
  }, [preferences.analytics]);

  const persist = (analytics: boolean) => {
    const next: ConsentPreferences = {
      essential: true,
      analytics,
      savedAt: new Date().toISOString(),
    };
    setPreferences(next);
    setBannerOpen(false);
    setPreferencesOpen(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors in private browsing
    }
  };

  const trackEvent = (eventName: string, params?: Record<string, string>) => {
    if (!preferences.analytics) return;
    if (typeof window.gtag === 'function') {
      // Never include PII or clinical terms
      window.gtag('event', eventName, params || {});
    }
  };

  return (
    <ConsentContext.Provider
      value={{
        preferences,
        bannerOpen,
        preferencesOpen,
        openPreferences: () => setPreferencesOpen(true),
        closePreferences: () => setPreferencesOpen(false),
        acceptAll: () => persist(true),
        rejectNonEssential: () => persist(false),
        savePreferences: (analytics) => persist(analytics),
        trackEvent,
      }}
    >
      {children}
    </ConsentContext.Provider>
  );
};

export function useConsent(): ConsentContextValue {
  const ctx = useContext(ConsentContext);
  if (!ctx) throw new Error('useConsent must be used within ConsentProvider');
  return ctx;
}
