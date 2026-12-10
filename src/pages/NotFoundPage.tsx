import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Phone } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { CLINIC_INFO } from '../data/clinicConfig';

export const NotFoundPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Page Not Found | Ray Kenna Physical Therapy"
        description="The requested page could not be found."
        path="/404"
        noIndex
      />

      <section className="py-20 lg:py-28 bg-[#F7FAFC]">
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <p className="font-mono-tabular text-sm font-semibold text-[#0A5C99]">404 · Page Not Found</p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#071E34]">
            Page not found.
          </h1>
          <p className="text-base text-[#475569]">
            Return to the homepage or call the clinic directly.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0A5C99] px-5 py-3 text-sm font-semibold text-white hover:bg-[#071E34] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Return Home</span>
            </Link>
            <a
              href={CLINIC_INFO.telephoneHref}
              className="inline-flex items-center gap-2 rounded-xl border border-[#D9E6F2] bg-white px-5 py-3 text-sm font-semibold text-[#071E34] hover:bg-[#EEF5FA] font-mono-tabular"
            >
              <Phone className="w-4 h-4 text-[#0A5C99]" aria-hidden="true" />
              <span>{CLINIC_INFO.telephone}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
