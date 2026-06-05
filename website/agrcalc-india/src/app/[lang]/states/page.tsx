import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { isValidLang, LANGUAGES } from '@/types';
import type { Lang } from '@/types';
import { buildUrl } from '@/lib/utils';
import { statesData } from '@/data/states';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { BreadcrumbSchema } from '@/components/seo/Schemas';
import { AdPlaceholder } from '@/components/layout/AdPlaceholder';
import { MapPin, Leaf } from 'lucide-react';

interface Props { params: Promise<{ lang: string }> }

export const revalidate = 86400;

export async function generateStaticParams() {
  return LANGUAGES.map((l) => ({ lang: l.code }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLang(lang)) return {};
  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://agrcalcindia.com';
  const canonicalUrl = `${SITE_URL}/${lang}/states`;
  const title = 'State-Wise Agriculture Tools for All Indian States | AgrCalcIndia';
  const description = 'Find state-specific land unit converters and agriculture tools for all Indian states. Tools for UP, Bihar, Punjab, Maharashtra, Gujarat, Rajasthan, Karnataka, Tamil Nadu, and more.';
  return {
    title,
    description,
    keywords: ['state agriculture tools', 'state land converter', 'UP farming', 'Bihar agriculture', 'Punjab farming', 'Maharashtra agriculture', 'India state farming'],
    alternates: {
      canonical: canonicalUrl,
      languages: Object.fromEntries(LANGUAGES.map((l) => [l.code, `${SITE_URL}/${l.code}/states`])),
    },
    openGraph: {
      title,
      description,
      type: 'website',
      url: canonicalUrl,
      siteName: 'AgrCalcIndia',
      locale: lang,
    },
    twitter: {
      card: 'summary',
      title,
      description,
      site: '@AgrCalcIndia',
    },
    robots: { index: true, follow: true },
  };
}

export default async function StatesListingPage({ params }: Props) {
  const { lang } = await params;
  if (!isValidLang(lang)) notFound();
  const validLang = lang as Lang;

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: `/${validLang}` },
          { name: 'States', url: buildUrl(validLang, '/states') },
        ]}
      />
      <div className="container py-8 md:py-12">
        <Breadcrumbs lang={validLang} items={[{ label: 'States' }]} />

        <div className="mt-6 mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground text-balance mb-3">
            State-Wise Agriculture Tools
          </h1>
          <p className="text-lg text-muted text-pretty max-w-3xl">
            Land measurement units vary significantly across Indian states. Select your state for accurate local land converters, farming guides, and scheme information.
          </p>
        </div>

        <AdPlaceholder label="Advertisement" height={90} className="mb-8" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {statesData.map((state) => (
            <Link
              key={state.slug}
              href={buildUrl(validLang, `/state/${state.slug}`)}
              className="card p-5 group hover:border-primary hover:shadow-md transition-all"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary-light flex items-center justify-center shrink-0">
                  <MapPin size={18} className="text-primary" />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="font-bold text-foreground group-hover:text-primary transition-colors text-base leading-snug">
                    {state.name}
                  </h2>
                  <p className="text-xs text-muted mt-0.5">{state.capital}</p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {state.localUnits.slice(0, 3).map((unit) => (
                      <span key={unit} className="text-xs bg-surface border border-border rounded-full px-2 py-0.5 text-muted">
                        {unit}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-border flex items-center justify-between">
                <div className="flex items-center gap-1 text-xs text-muted">
                  <Leaf size={11} className="text-primary" />
                  {state.majorCrops.slice(0, 2).join(', ')}
                </div>
                <span className="text-xs font-semibold text-primary">{state.tools.length} tools →</span>
              </div>
            </Link>
          ))}
        </div>

        <AdPlaceholder label="Advertisement" height={90} className="mt-10" />
      </div>
    </>
  );
}
