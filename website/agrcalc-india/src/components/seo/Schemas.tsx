import type { Lang } from '@/types';

interface BreadcrumbItem { name: string; url: string }

export function BreadcrumbSchema({ items }: { items: BreadcrumbItem[] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `https://agrcalcindia.com${item.url}`,
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function WebSiteSchema({ lang }: { lang: Lang }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'AgrCalcIndia',
    alternateName: 'AgrCalcIndia.com',
    url: 'https://agrcalcindia.com',
    description: "India's most comprehensive free agriculture calculators, land converters, crop profit tools, and farming guides for Indian farmers.",
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: `https://agrcalcindia.com/${lang}/tools?q={search_term_string}` },
      'query-input': 'required name=search_term_string',
    },
    inLanguage: lang,
    publisher: {
      '@type': 'Organization',
      name: 'AgrCalcIndia',
      url: 'https://agrcalcindia.com',
      logo: { '@type': 'ImageObject', url: 'https://agrcalcindia.com/logo.svg' },
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function OrganizationSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'AgrCalcIndia',
    alternateName: 'AgrCalcIndia.com',
    url: 'https://agrcalcindia.com',
    logo: { '@type': 'ImageObject', url: 'https://agrcalcindia.com/logo.svg' },
    description: 'Free agriculture calculators, land converters, crop profit tools and government scheme guides for Indian farmers in 9 languages.',
    contactPoint: { '@type': 'ContactPoint', email: 'contact@agrcalcindia.com', contactType: 'customer support', availableLanguage: ['English', 'Hindi', 'Marathi', 'Telugu', 'Tamil', 'Gujarati', 'Punjabi', 'Bengali', 'Urdu'] },
    sameAs: ['https://twitter.com/AgrCalcIndia'],
    foundingDate: '2024',
    areaServed: 'IN',
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function FAQSchema({ faqs }: { faqs: { q: string; a: string }[] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function HowToSchema({
  name,
  description,
  steps,
}: {
  name: string;
  description: string;
  steps: string[];
}) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name,
    description,
    step: steps.map((step, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      text: step,
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function ArticleSchema({
  title,
  description,
  author,
  publishDate,
  url,
  image,
  modifiedDate,
}: {
  title: string;
  description: string;
  author: string;
  publishDate: string;
  url: string;
  image?: string;
  modifiedDate?: string;
}) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    ...(image ? { image: { '@type': 'ImageObject', url: image, width: 1200, height: 630 } } : {}),
    author: { '@type': 'Person', name: author },
    publisher: {
      '@type': 'Organization',
      name: 'AgrCalcIndia',
      url: 'https://agrcalcindia.com',
      logo: { '@type': 'ImageObject', url: 'https://agrcalcindia.com/logo.svg' },
    },
    datePublished: new Date(publishDate).toISOString(),
    dateModified: new Date(modifiedDate ?? publishDate).toISOString(),
    mainEntityOfPage: { '@type': 'WebPage', '@id': `https://agrcalcindia.com${url}` },
    inLanguage: 'en-IN',
    isAccessibleForFree: true,
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
