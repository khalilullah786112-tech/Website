import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { isValidLang, LANGUAGES } from '@/types';
import type { Lang } from '@/types';
import { getTranslation, get, buildUrl } from '@/lib/utils';
import { allTools, categoryLabels } from '@/data/tools';
import type { ToolCategory } from '@/data/tools';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { BreadcrumbSchema } from '@/components/seo/Schemas';
import { AdPlaceholder } from '@/components/layout/AdPlaceholder';
import { Calculator, Ruler, Sprout, IndianRupee, CheckCircle } from 'lucide-react';

interface Props { params: Promise<{ lang: string }> }

const categoryIcons: Record<ToolCategory, React.ElementType> = {
  land: Ruler,
  agriculture: Sprout,
  financial: IndianRupee,
  government: CheckCircle,
  state: Calculator,
};

const categoryColors: Record<ToolCategory, string> = {
  land: 'bg-green-50 border-green-200 text-green-700',
  agriculture: 'bg-yellow-50 border-yellow-200 text-yellow-700',
  financial: 'bg-blue-50 border-blue-200 text-blue-700',
  government: 'bg-orange-50 border-orange-200 text-orange-700',
  state: 'bg-purple-50 border-purple-200 text-purple-700',
};

export const revalidate = 86400;

export async function generateStaticParams() {
  return LANGUAGES.map((l) => ({ lang: l.code }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLang(lang)) return {};
  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://agrcalcindia.com';
  const canonicalUrl = `${SITE_URL}/${lang}/tools`;
  const title = 'Free Agriculture Calculators & Tools for Indian Farmers | AgrCalcIndia';
  const description = 'Browse 100+ free agriculture calculators, land unit converters (Bigha, Acre, Hectare), crop profit tools, fertilizer calculators, and government scheme tools for Indian farmers.';
  return {
    title,
    description,
    keywords: ['agriculture calculator', 'land converter', 'bigha to acre', 'crop profit calculator', 'fertilizer calculator', 'government scheme', 'Indian farmers', 'free farming tools'],
    alternates: {
      canonical: canonicalUrl,
      languages: Object.fromEntries(LANGUAGES.map((l) => [l.code, `${SITE_URL}/${l.code}/tools`])),
    },
    openGraph: {
      title,
      description,
      type: 'website',
      url: canonicalUrl,
      siteName: 'AgrCalcIndia',
      locale: lang,
      images: [{ url: `${SITE_URL}/api/og?title=Agriculture+Tools&lang=${lang}`, width: 1200, height: 630, alt: 'AgrCalcIndia Free Agriculture Tools' }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      site: '@AgrCalcIndia',
    },
    robots: { index: true, follow: true },
  };
}

export default async function ToolsListingPage({ params }: Props) {
  const { lang } = await params;
  if (!isValidLang(lang)) notFound();
  const validLang = lang as Lang;

  const categories: ToolCategory[] = ['land', 'agriculture', 'financial', 'government'];
  const toolsByCategory = categories.map((cat) => ({
    category: cat,
    tools: allTools.filter((t) => t.category === cat),
  }));

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: `/${validLang}` },
          { name: 'Tools', url: buildUrl(validLang, '/tools') },
        ]}
      />
      <div className="container py-8 md:py-12">
        <Breadcrumbs lang={validLang} items={[{ label: 'Tools' }]} />

        <div className="mt-6 mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground text-balance mb-3">
            Agriculture Tools & Calculators
          </h1>
          <p className="text-lg text-muted text-pretty max-w-3xl">
            100+ free calculators for land conversion, crop planning, financial analysis, and government scheme eligibility — trusted by Indian farmers.
          </p>
        </div>

        <AdPlaceholder label="Advertisement" height={90} className="mb-8" />

        {/* Category navigation */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => {
            const Icon = categoryIcons[cat];
            return (
              <a
                key={cat}
                href={`#${cat}`}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border transition-colors hover:shadow-sm ${categoryColors[cat]}`}
              >
                <Icon size={15} />
                {categoryLabels[cat]}
              </a>
            );
          })}
        </div>

        {/* Tools by category */}
        <div className="space-y-12">
          {toolsByCategory.map(({ category, tools }) => {
            const Icon = categoryIcons[category];
            const colorClass = categoryColors[category];
            return (
              <section key={category} id={category}>
                <div className="flex items-center gap-3 mb-5">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${colorClass}`}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <h2 className="text-xl md:text-2xl font-bold text-foreground">{categoryLabels[category]}</h2>
                    <p className="text-sm text-muted">{tools.length} tools available</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                  {tools.map((tool) => (
                    <Link
                      key={tool.slug}
                      href={buildUrl(validLang, `/tool/${tool.slug}`)}
                      className={`p-4 rounded-xl border hover:shadow-md transition-all group ${colorClass}`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-white/70 flex items-center justify-center shrink-0">
                          <Icon size={16} />
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-semibold text-sm leading-snug group-hover:underline text-balance">
                            {tool.name}
                          </h3>
                          <p className="text-xs opacity-70 mt-1">{tool.fromUnit} → {tool.toUnit}</p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        <AdPlaceholder label="Advertisement" height={90} className="mt-10" />
      </div>
    </>
  );
}
