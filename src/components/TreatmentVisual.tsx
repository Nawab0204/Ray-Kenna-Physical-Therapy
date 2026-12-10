import React from 'react';
import { SafeImage } from './SafeImage';
import { TreatmentData } from '../data/treatments';

interface TreatmentVisualProps {
  treatment: TreatmentData;
  className?: string;
}

export const TreatmentVisual: React.FC<TreatmentVisualProps> = ({
  treatment,
  className = 'w-full h-full object-cover',
}) => {
  return (
    <SafeImage
      src={treatment.image}
      alt={treatment.imageCaption || `${treatment.title} illustrative clinical environment`}
      fallbackTitle={treatment.title}
      className={className}
    />
  );
};
