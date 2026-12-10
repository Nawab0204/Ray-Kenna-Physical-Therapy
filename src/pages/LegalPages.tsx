import React from 'react';
import { Link } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { CLINIC_INFO } from '../data/clinicConfig';
import { useConsent } from '../context/ConsentContext';

interface LegalDocProps {
  title: string;
  description: string;
  path: string;
  children: React.ReactNode;
}

const LegalDocShell: React.FC<LegalDocProps> = ({ title, description, path, children }) => (
  <>
    <SeoHead
      title={`${title} | Ray Kenna Physical Therapy`}
      description={description}
      path={path}
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: title, path },
      ]}
    />

    <PageHero
      kicker="Clinic Governance"
      title={title}
      subtitle={`Draft documentation for ${CLINIC_INFO.businessName} · Subject to clinic approval.`}
      image={CLINIC_INFO.images.clinicInterior}
      imageAlt="Illustrative clinic setting"
      breadcrumbs={[{ label: title }]}
    />

    <section className="py-12 lg:py-16 bg-[#F7FAFC]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-[#D9E6F2] p-6 sm:p-10 space-y-5 text-sm sm:text-[15px] text-[#475569] leading-relaxed">
          {children}
        </div>
      </div>
    </section>
  </>
);

export const PrivacyPolicyPage: React.FC = () => (
  <LegalDocShell
    title="Privacy Policy"
    description="EU GDPR privacy notice for Ray Kenna Physical Therapy, Letterkenny, County Donegal, Ireland."
    path="/privacy-policy"
  >
    <p className="text-xs text-[#475569]">
      Draft for legal review · EU GDPR &amp; Irish Data Protection Act 2018.
    </p>
    <h2 className="font-display text-xl font-semibold text-[#071E34]">1. Data Controller</h2>
    <p>
      {CLINIC_INFO.businessName}, {CLINIC_INFO.address.full}. Tel: {CLINIC_INFO.telephone}. Email:{' '}
      {CLINIC_INFO.email}.
    </p>
    <h2 className="font-display text-xl font-semibold text-[#071E34]">2. Data Minimisation</h2>
    <p>
      Our enquiry form collects only your name, telephone, email, preferred date, preferred
      contact method, and optional treatment preference. Do not enter sensitive medical history.
    </p>
    <h2 className="font-display text-xl font-semibold text-[#071E34]">3. Purpose &amp; Rights</h2>
    <p>
      Used solely to reply to your scheduling enquiry. You have full GDPR rights of access,
      rectification, erasure, and complaint to the Data Protection Commission (Ireland) via{' '}
      {CLINIC_INFO.email}.
    </p>
  </LegalDocShell>
);

export const CookiePolicyPage: React.FC = () => {
  const { openPreferences } = useConsent();
  return (
    <LegalDocShell
      title="Cookie Policy"
      description="Cookie and storage practices for Ray Kenna Physical Therapy."
      path="/cookie-policy"
    >
      <h2 className="font-display text-xl font-semibold text-[#071E34]">Essential Storage</h2>
      <p>
        Stores your cookie choice locally. Optional analytics remain off until explicitly accepted.
      </p>
      <button
        type="button"
        onClick={openPreferences}
        className="rounded-xl bg-[#0A5C99] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#071E34] transition-colors cursor-pointer"
      >
        Manage Cookie Preferences
      </button>
    </LegalDocShell>
  );
};

export const TermsPage: React.FC = () => (
  <LegalDocShell
    title="Website Terms & Healthcare Disclaimer"
    description="Terms of use and healthcare information disclaimer for Ray Kenna Physical Therapy."
    path="/terms"
  >
    <h2 className="font-display text-xl font-semibold text-[#071E34]">Educational Content</h2>
    <p>
      Treatment guides and articles provide general education only and do not constitute individual
      medical diagnosis or a guaranteed recovery outcome.
    </p>
    <h2 className="font-display text-xl font-semibold text-[#071E34]">Not for Emergencies</h2>
    <p>
      For urgent or emergency medical symptoms, contact 112 / 999 or your GP immediately. Online
      enquiries do not confirm a booking until verified by {CLINIC_INFO.practitioner}.
    </p>
  </LegalDocShell>
);

export const AccessibilityStatementPage: React.FC = () => (
  <LegalDocShell
    title="Accessibility Statement"
    description="Physical and digital accessibility information for Ray Kenna Physical Therapy, Letterkenny."
    path="/accessibility"
  >
    <h2 className="font-display text-xl font-semibold text-[#071E34]">Clinic Facilities</h2>
    <ul className="list-disc pl-5 space-y-1">
      {CLINIC_INFO.accessibility.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
    <h2 className="font-display text-xl font-semibold text-[#071E34]">Digital Access (WCAG 2.2 AA)</h2>
    <p>
      Designed for keyboard navigation, visible focus states, screen-reader landmarks, clear
      contrast, and reduced-motion support. Need assistance? Call{' '}
      <a href={CLINIC_INFO.telephoneHref} className="text-[#0A5C99] font-semibold underline">
        {CLINIC_INFO.telephone}
      </a>{' '}
      or visit <Link to="/contact" className="text-[#0A5C99] underline">Contact</Link>.
    </p>
  </LegalDocShell>
);
