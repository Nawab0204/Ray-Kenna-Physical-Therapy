import React, { createContext, useContext, useEffect, useState } from 'react';
import { CLINIC_FAQS, FAQItem } from '../data/faqs';
import { ARTICLES, ArticleData } from '../data/articles';
import { CLINIC_INFO } from '../data/clinicConfig';

export interface ClinicPublicSettings {
  openingHoursNotice: string;
  appointmentsPolicy: string;
  facebookPageUrl: string;
  messengerUrl: string;
  googleMapsUrl: string;
}

interface ClinicContextValue {
  faqs: FAQItem[];
  articles: ArticleData[];
  settings: ClinicPublicSettings;
  enquiryModalOpen: boolean;
  preselectedTreatment: string;
  openEnquiryModal: (treatment?: string) => void;
  closeEnquiryModal: () => void;
  refreshPublicData: () => Promise<void>;
}

const defaultSettings: ClinicPublicSettings = {
  openingHoursNotice: CLINIC_INFO.openingHoursNotice,
  appointmentsPolicy: CLINIC_INFO.appointmentsPolicy,
  facebookPageUrl: CLINIC_INFO.facebookSearchUrl,
  messengerUrl: (import.meta.env.VITE_FACEBOOK_MESSENGER_URL as string) || '',
  googleMapsUrl: CLINIC_INFO.mapsDirectionsUrl,
};

const ClinicContext = createContext<ClinicContextValue | undefined>(undefined);

export const ClinicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [faqs, setFaqs] = useState<FAQItem[]>(CLINIC_FAQS);
  const [articles, setArticles] = useState<ArticleData[]>(ARTICLES);
  const [settings, setSettings] = useState<ClinicPublicSettings>(defaultSettings);
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [preselectedTreatment, setPreselectedTreatment] = useState('');

  const refreshPublicData = async () => {
    try {
      const res = await fetch('/api/public/clinic-data');
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data.faqs) && data.faqs.length > 0) setFaqs(data.faqs);
      if (Array.isArray(data.articles) && data.articles.length > 0) setArticles(data.articles);
      if (data.settings) setSettings((prev) => ({ ...prev, ...data.settings }));
    } catch {
      // Fallback to bundled initial records silently
    }
  };

  useEffect(() => {
    refreshPublicData();
  }, []);

  const openEnquiryModal = (treatment = '') => {
    setPreselectedTreatment(treatment);
    setEnquiryModalOpen(true);
  };

  const closeEnquiryModal = () => {
    setEnquiryModalOpen(false);
  };

  return (
    <ClinicContext.Provider
      value={{
        faqs,
        articles,
        settings,
        enquiryModalOpen,
        preselectedTreatment,
        openEnquiryModal,
        closeEnquiryModal,
        refreshPublicData,
      }}
    >
      {children}
    </ClinicContext.Provider>
  );
};

export function useClinic(): ClinicContextValue {
  const ctx = useContext(ClinicContext);
  if (!ctx) throw new Error('useClinic must be used within ClinicProvider');
  return ctx;
}
