import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isValidLang, LANGUAGES } from '@/types';
import type { Lang } from '@/types';
import { getTranslation, get, getHreflangLinks, buildUrl } from '@/lib/utils';
import { allTools, getToolBySlug, getRelatedTools, categoryLabels } from '@/data/tools';
import { ToolCalculator } from '@/components/tools/ToolCalculator';
import { RelatedToolsGrid } from '@/components/tools/RelatedToolsGrid';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { BreadcrumbSchema, FAQSchema, HowToSchema } from '@/components/seo/Schemas';
import { AdPlaceholder } from '@/components/layout/AdPlaceholder';
import Link from 'next/link';
import { Clock, BookOpen, ArrowRight } from 'lucide-react';
import { getLatestPosts } from '@/data/blog';

// ISR: revalidate tool pages every hour
export const revalidate = 3600;

interface Props {
  params: Promise<{ lang: string; slug: string }>;
}

export async function generateStaticParams() {
  const params: { lang: string; slug: string }[] = [];
  for (const lang of LANGUAGES) {
    for (const tool of allTools) {
      params.push({ lang: lang.code, slug: tool.slug });
    }
  }
  return params;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isValidLang(lang)) return {};
  const tool = getToolBySlug(slug);
  if (!tool) return {};
  const hreflangs = getHreflangLinks(`/tool/${slug}`);
  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://agrcalcindia.com';
  const canonicalUrl = `${SITE_URL}/${lang}/tool/${slug}`;
  const title = `${tool.name} — Free Online Calculator for Indian Farmers | AgrCalcIndia`;
  return {
    title,
    description: tool.description,
    keywords: [tool.name, tool.fromUnit, tool.toUnit, 'India', 'calculator', 'agriculture', 'farming', 'free tool', 'Indian farmers'],
    alternates: {
      canonical: canonicalUrl,
      languages: Object.fromEntries(hreflangs.map((h) => [h.lang, h.url])),
    },
    openGraph: {
      title,
      description: tool.description,
      type: 'website',
      url: canonicalUrl,
      siteName: 'AgrCalcIndia',
      locale: lang,
      images: [{ url: `${SITE_URL}/api/og?title=${encodeURIComponent(tool.name)}&lang=${lang}`, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: tool.description,
      site: '@AgrCalcIndia',
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  };
}

export default async function ToolPage({ params }: Props) {
  const { lang, slug } = await params;
  if (!isValidLang(lang)) notFound();

  const tool = getToolBySlug(slug);
  if (!tool) notFound();

  const validLang = lang as Lang;
  const t = getTranslation(validLang);
  const relatedTools = getRelatedTools(slug);
  const latestPosts = getLatestPosts(3);

  const breadcrumbItems = [
    { label: 'Tools', href: buildUrl(validLang, '/tools') },
    { label: categoryLabels[tool.category], href: buildUrl(validLang, `/tools#${tool.category}`) },
    { label: tool.name },
  ];

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: `/${validLang}` },
          { name: 'Tools', url: buildUrl(validLang, '/tools') },
          { name: tool.name, url: buildUrl(validLang, `/tool/${slug}`) },
        ]}
      />
      <FAQSchema faqs={tool.faqs} />
      <HowToSchema
        name={`How to use ${tool.name}`}
        description={tool.description}
        steps={tool.workedExample.steps}
      />

      <div className="container py-6 md:py-10">
        {/* Breadcrumbs */}
        <Breadcrumbs lang={validLang} items={breadcrumbItems} />

        {/* Header Ad */}
        <AdPlaceholder label="Advertisement" height={90} className="my-4" />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-2">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Tool header */}
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="badge badge-green">{categoryLabels[tool.category]}</span>
                <span className="text-xs text-muted flex items-center gap-1">
                  <Clock size={11} /> Updated 2024
                </span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground text-balance mb-3">{tool.name}</h1>
              <p className="text-base text-muted text-pretty leading-relaxed">{tool.description}</p>
            </div>

            {/* Calculator */}
            <ToolCalculator
              tool={tool}
              calculateLabel={get(t, 'tool.calculate')}
              resetLabel={get(t, 'tool.reset')}
              resultLabel={get(t, 'tool.result')}
              enterValueLabel={get(t, 'tool.enter_value')}
              copyLabel={get(t, 'tool.copy_result')}
            />

            {/* Formula explanation */}
            <div className="card p-6 space-y-3">
              <h2 className="text-xl font-bold text-foreground">{get(t, 'tool.formula')}</h2>
              <div className="bg-surface rounded-xl p-4 border border-border">
                <code className="text-base font-mono text-primary font-bold block mb-2">{tool.formula}</code>
                <p className="text-sm text-muted">
                  To convert {tool.fromUnit} to {tool.toUnit}, multiply by{' '}
                  <strong>{tool.conversionFactor}</strong>.
                </p>
              </div>
            </div>

            {/* In-content Ad */}
            <AdPlaceholder label="Advertisement" height={250} />

            {/* Worked Example */}
            <div className="card p-6 space-y-4">
              <h2 className="text-xl font-bold text-foreground">{get(t, 'tool.example')}</h2>
              <div className="bg-green-50 border border-green-200 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <span className="badge badge-green">Example</span>
                </div>
                <div className="flex items-center gap-3 mb-4 flex-wrap">
                  <div className="bg-white rounded-lg px-4 py-2 border border-green-200">
                    <span className="text-xs text-muted block">Input</span>
                    <span className="text-xl font-bold text-foreground">
                      {tool.workedExample.input} {tool.workedExample.inputUnit}
                    </span>
                  </div>
                  <ArrowRight size={20} className="text-green-600" />
                  <div className="bg-primary rounded-lg px-4 py-2">
                    <span className="text-xs text-green-200 block">Result</span>
                    <span className="text-xl font-bold text-white">
                      {tool.workedExample.output} {tool.workedExample.outputUnit}
                    </span>
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold text-green-700 uppercase tracking-wider mb-2">Step-by-step</p>
                  <ol className="space-y-2">
                    {tool.workedExample.steps.map((step, i) => (
                      <li key={i} className="flex gap-3 text-sm">
                        <span className="w-5 h-5 rounded-full bg-primary text-white text-xs flex items-center justify-center font-bold shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        <span className="text-foreground">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>

            {/* FAQ */}
            <div className="card p-6 space-y-4">
              <h2 className="text-xl font-bold text-foreground">Frequently Asked Questions</h2>
              <div className="space-y-4">
                {tool.faqs.map((faq, i) => (
                  <div key={i} className="border-b border-border last:border-0 pb-4 last:pb-0">
                    <h3 className="font-semibold text-foreground mb-1 text-balance">{faq.q}</h3>
                    <p className="text-sm text-muted text-pretty leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Sidebar Ad */}
            <AdPlaceholder label="Advertisement" height={250} />

            {/* Related Tools */}
            {relatedTools.length > 0 && (
              <div className="card p-5">
                <RelatedToolsGrid tools={relatedTools} lang={validLang} heading={get(t, 'tool.related_tools')} />
              </div>
            )}

            {/* Related Articles */}
            <div className="card p-5">
              <h2 className="text-lg font-bold text-foreground mb-4">{get(t, 'tool.related_articles')}</h2>
              <div className="space-y-4">
                {latestPosts.slice(0, 3).map((post) => (
                  <Link
                    key={post.slug}
                    href={buildUrl(validLang, `/blog/${post.slug}`)}
                    className="flex items-start gap-3 group"
                  >
                    <div className="w-7 h-7 rounded-lg bg-primary-light flex items-center justify-center shrink-0 mt-0.5">
                      <BookOpen size={14} className="text-primary" />
                    </div>
                    <p className="text-sm text-foreground group-hover:text-primary transition-colors leading-snug text-balance">
                      {post.title}
                    </p>
                  </Link>
                ))}
              </div>
            </div>

            {/* All Tools CTA */}
            <div className="bg-primary rounded-2xl p-5 text-white text-center">
              <h3 className="font-bold mb-2">Explore All Tools</h3>
              <p className="text-sm text-green-100 mb-4">100+ agriculture calculators and converters</p>
              <Link
                href={buildUrl(validLang, '/tools')}
                className="inline-flex items-center gap-1 bg-white text-primary font-semibold px-4 py-2 rounded-lg text-sm hover:bg-green-50 transition-colors"
              >
                View All Tools <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>

        {/* Footer Ad */}
        <AdPlaceholder label="Advertisement" height={90} className="mt-8" />
      </div>
    </>
  );
}
