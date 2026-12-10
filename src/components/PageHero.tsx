import React from 'react';
import { Breadcrumbs } from './Breadcrumbs';

interface PageHeroProps {
  kicker: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  breadcrumbs: { label: string; to?: string }[];
  children?: React.ReactNode;
}

export const PageHero: React.FC<PageHeroProps> = ({
  kicker,
  title,
  subtitle,
  image,
  imageAlt,
  breadcrumbs,
  children,
}) => {
  return (
    <section className="relative bg-[#071E34] text-white overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={image}
          alt={imageAlt}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071E34]/92 via-[#071E34]/78 to-[#071E34]/45" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <Breadcrumbs items={breadcrumbs} dark />
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold tracking-wider text-[#38BDF8]">{kicker}</p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            {title}
          </h1>
          <p className="text-base sm:text-lg text-slate-200 leading-relaxed">{subtitle}</p>
          {children && <div className="pt-2">{children}</div>}
        </div>
      </div>
    </section>
  );
};
