import React, { useEffect } from 'react';
import { CLINIC_INFO } from '../data/clinicConfig';

interface BreadcrumbItem {
  name: string;
  path: string;
}

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  breadcrumbs?: BreadcrumbItem[];
  serviceSchema?: {
    name: string;
    description: string;
    serviceType: string;
  };
  faqItems?: { question: string; answer: string }[];
  noIndex?: boolean;
}

export const SeoHead: React.FC<SeoHeadProps> = ({
  title,
  description,
  path,
  type = 'website',
  breadcrumbs,
  serviceSchema,
  faqItems,
  noIndex = false,
}) => {
  useEffect(() => {
    const origin = window.location.origin;
    const canonicalUrl = `${origin}${path === '/' ? '/' : path}`;

    document.title = title;

    const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
      let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('name', 'description', description);
    setMeta('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:type', type);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('property', 'og:site_name', CLINIC_INFO.businessName);
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);

    let canonicalEl = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalUrl);

    const graph: Record<string, unknown>[] = [
      {
        '@type': ['LocalBusiness', 'MedicalBusiness', 'Organization'],
        '@id': `${origin}/#clinic`,
        name: CLINIC_INFO.businessName,
        description:
          'Physical therapy clinic in Letterkenny, County Donegal offering I.I.P.T. physical therapy, shockwave therapy, faradic electrotherapy, remedial massage therapy, dry needling, and differential diagnosis.',
        url: origin,
        telephone: CLINIC_INFO.telephone,
        email: CLINIC_INFO.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: CLINIC_INFO.address.street,
          addressLocality: CLINIC_INFO.address.town,
          addressRegion: CLINIC_INFO.address.county,
          postalCode: CLINIC_INFO.address.eircode,
          addressCountry: 'IE',
        },
        areaServed: [
          { '@type': 'City', name: 'Letterkenny' },
          { '@type': 'AdministrativeArea', name: 'County Donegal' },
        ],
        paymentAccepted: CLINIC_INFO.paymentMethods.join(', '),
        sameAs: [CLINIC_INFO.facebookSearchUrl],
      },
      {
        '@type': 'Person',
        '@id': `${origin}/#practitioner`,
        name: CLINIC_INFO.practitioner,
        jobTitle: 'Physical Therapist',
        worksFor: { '@id': `${origin}/#clinic` },
      },
      {
        '@type': 'WebSite',
        '@id': `${origin}/#website`,
        url: origin,
        name: CLINIC_INFO.businessName,
        inLanguage: 'en-IE',
        publisher: { '@id': `${origin}/#clinic` },
      },
    ];

    if (breadcrumbs && breadcrumbs.length > 0) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: `${origin}${crumb.path}`,
        })),
      });
    }

    if (serviceSchema) {
      graph.push({
        '@type': 'Service',
        name: serviceSchema.name,
        serviceType: serviceSchema.serviceType,
        description: serviceSchema.description,
        provider: { '@id': `${origin}/#clinic` },
        areaServed: {
          '@type': 'AdministrativeArea',
          name: 'Letterkenny, County Donegal',
        },
      });
    }

    if (faqItems && faqItems.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: faqItems.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      });
    }

    let ldEl = document.head.querySelector('script[data-rk-jsonld="true"]') as HTMLScriptElement | null;
    if (!ldEl) {
      ldEl = document.createElement('script');
      ldEl.type = 'application/ld+json';
      ldEl.setAttribute('data-rk-jsonld', 'true');
      document.head.appendChild(ldEl);
    }
    ldEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
  }, [title, description, path, type, breadcrumbs, serviceSchema, faqItems, noIndex]);

  return null;
};
