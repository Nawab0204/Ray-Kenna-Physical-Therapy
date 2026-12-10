import React from 'react';
import { SeoHead } from '../components/SeoHead';
import { PageHero } from '../components/PageHero';
import { CLINIC_INFO } from '../data/clinicConfig';
import { ReviewsSection } from '../components/ReviewsSection';
import { FinalConversionSection } from '../components/FinalConversionSection';

export const ReviewsPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Patient Reviews & Reputation | Ray Kenna Physical Therapy Letterkenny"
        description="Verified reputation overview for Ray Kenna Physical Therapy in Letterkenny, Co. Donegal."
        path="/reviews"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Reviews', path: '/reviews' },
        ]}
      />

      <PageHero
        kicker="Clinic Reputation"
        title="Patient Reviews"
        subtitle="Supplied 5.0-star Google rating from 2 reviews and ~1,000 Facebook followers."
        image={CLINIC_INFO.images.donegalArea}
        imageAlt="Illustrative County Donegal Woodland landscape"
        breadcrumbs={[{ label: 'Reviews' }]}
      />

      <ReviewsSection compact />
      <FinalConversionSection />
    </>
  );
};
