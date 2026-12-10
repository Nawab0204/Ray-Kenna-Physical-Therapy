import React, { Component, ErrorInfo, ReactNode } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ConsentProvider } from './context/ConsentContext';
import { ClinicProvider } from './context/ClinicContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { TreatmentsIndexPage } from './pages/TreatmentsIndexPage';
import { TreatmentDetailPage } from './pages/TreatmentDetailPage';
import { SportsRehabPage } from './pages/SportsRehabPage';
import { ConditionsPage } from './pages/ConditionsPage';
import { PatientInformationPage } from './pages/PatientInformationPage';
import { FirstAppointmentPage } from './pages/FirstAppointmentPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { FaqPage } from './pages/FaqPage';
import { ContactPage } from './pages/ContactPage';
import {
  AccessibilityStatementPage,
  CookiePolicyPage,
  PrivacyPolicyPage,
  TermsPage,
} from './pages/LegalPages';
import { AdminPage } from './pages/AdminPage';
import { NotFoundPage } from './pages/NotFoundPage';

interface ErrorBoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Application render error:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F7FAFC] flex items-center justify-center p-6 text-center">
          <div className="max-w-md bg-white border border-[#D9E6F2] rounded-3xl p-8 space-y-4">
            <h1 className="font-display text-2xl font-semibold text-[#071E34]">
              Something went wrong
            </h1>
            <p className="text-sm text-[#475569]">
              Please refresh the page or call Ray Kenna Physical Therapy directly on +353 87 996
              4294.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="rounded-xl bg-[#0A5C99] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  return (
    <AppErrorBoundary>
      <ConsentProvider>
        <ClinicProvider>
          <BrowserRouter>
            <Layout>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/treatments" element={<TreatmentsIndexPage />} />
                <Route
                  path="/treatments/physical-therapy"
                  element={<TreatmentDetailPage slug="physical-therapy" />}
                />
                <Route
                  path="/treatments/shockwave-therapy"
                  element={<TreatmentDetailPage slug="shockwave-therapy" />}
                />
                <Route
                  path="/treatments/faradic-electrotherapy"
                  element={<TreatmentDetailPage slug="faradic-electrotherapy" />}
                />
                <Route
                  path="/treatments/remedial-massage-therapy"
                  element={<TreatmentDetailPage slug="remedial-massage-therapy" />}
                />
                <Route
                  path="/treatments/dry-needling"
                  element={<TreatmentDetailPage slug="dry-needling" />}
                />
                <Route
                  path="/treatments/differential-diagnosis"
                  element={<TreatmentDetailPage slug="differential-diagnosis" />}
                />
                <Route path="/sports-rehabilitation" element={<SportsRehabPage />} />
                <Route path="/conditions" element={<ConditionsPage />} />
                <Route path="/patient-information" element={<PatientInformationPage />} />
                <Route path="/your-first-appointment" element={<FirstAppointmentPage />} />
                <Route path="/reviews" element={<ReviewsPage />} />
                <Route path="/resources" element={<ResourcesPage />} />
                <Route path="/resources/:slug" element={<ArticleDetailPage />} />
                <Route path="/faq" element={<FaqPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                <Route path="/cookie-policy" element={<CookiePolicyPage />} />
                <Route path="/terms" element={<TermsPage />} />
                <Route path="/accessibility" element={<AccessibilityStatementPage />} />
                <Route path="/admin" element={<AdminPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Layout>
          </BrowserRouter>
        </ClinicProvider>
      </ConsentProvider>
    </AppErrorBoundary>
  );
}
