import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { isValidLang, LANGUAGES } from '@/types';
import type { Lang } from '@/types';
import { buildUrl } from '@/lib/utils';
import { BreadcrumbSchema } from '@/components/seo/Schemas';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { AdPlaceholder } from '@/components/layout/AdPlaceholder';
import { Sprout, Users, Globe, Zap, Target, Heart, CheckCircle } from 'lucide-react';

interface Props { params: Promise<{ lang: string }> }

export async function generateStaticParams() {
  return LANGUAGES.map((l) => ({ lang: l.code }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLang(lang)) return {};
  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://agrcalcindia.com';
  const canonicalUrl = `${SITE_URL}/${lang}/about`;
  const title = 'About AgrCalcIndia — Free Agriculture Tools for 140 Million Indian Farmers';
  const description = "AgrCalcIndia provides free, accurate, and multilingual agriculture calculators to every Indian farmer. Land converters, crop profit tools, PM Kisan guides, and 100+ farming tools in 9 languages.";
  return {
    title,
    description,
    keywords: ['about AgrCalcIndia', 'agriculture tools India', 'free farm calculator', 'Indian farmer tools', 'multilingual agriculture'],
    alternates: {
      canonical: canonicalUrl,
      languages: Object.fromEntries(LANGUAGES.map((l) => [l.code, `${SITE_URL}/${l.code}/about`])),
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

export default async function AboutPage({ params }: Props) {
  const { lang } = await params;
  if (!isValidLang(lang)) notFound();
  const validLang = lang as Lang;

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: `/${validLang}` },
          { name: 'About', url: buildUrl(validLang, '/about') },
        ]}
      />

      <div className="container py-8 md:py-12">
        <Breadcrumbs lang={validLang} items={[{ label: 'About' }]} />

        {/* Hero */}
        <div className="mt-8 text-center max-w-3xl mx-auto mb-14">
          <div className="w-16 h-16 rounded-2xl bg-primary mx-auto flex items-center justify-center mb-6">
            <Sprout size={32} className="text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground text-balance mb-4">
            About AgrCalcIndia
          </h1>
          <p className="text-lg text-muted text-pretty leading-relaxed">
            India's most comprehensive agriculture calculators and farming tools platform — built for every Indian farmer, in their own language.
          </p>
        </div>

        <AdPlaceholder label="Advertisement" height={90} className="mb-12" />

        {/* Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="card p-8">
            <div className="w-12 h-12 rounded-xl bg-primary-light flex items-center justify-center mb-4">
              <Target size={24} className="text-primary" />
            </div>
            <h2 className="text-xl font-bold text-foreground mb-3">Our Mission</h2>
            <p className="text-muted text-pretty leading-relaxed">
              To empower every Indian farmer with free, accurate, and easy-to-use agriculture calculators — accessible in 9 regional languages, covering all 20 major farming states.
            </p>
          </div>
          <div className="card p-8">
            <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center mb-4">
              <Heart size={24} className="text-orange-600" />
            </div>
            <h2 className="text-xl font-bold text-foreground mb-3">Why We Built This</h2>
            <p className="text-muted text-pretty leading-relaxed">
              Indian farmers lose time and money due to incorrect land measurements and lack of access to accurate calculation tools. AgrCalcIndia solves this with a single trusted platform.
            </p>
          </div>
        </div>

        {/* What we offer */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6 text-center">What AgrCalcIndia Offers</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { icon: Globe, title: '9 Indian Languages', desc: 'Full platform available in Hindi, Urdu, Bengali, Marathi, Gujarati, Punjabi, Tamil, Telugu, and English.' },
              { icon: Users, title: '20 States Covered', desc: 'State-specific land unit converters for all major Indian states with regional measurement systems.' },
              { icon: Zap, title: '100+ Free Tools', desc: 'Land converters, crop calculators, financial tools, and government scheme checkers — all free forever.' },
              { icon: CheckCircle, title: 'Verified Accuracy', desc: 'All conversion factors verified against ICAR standards, state revenue department records, and agriculture research.' },
              { icon: Sprout, title: 'Government Schemes', desc: 'PM Kisan eligibility, PM Fasal Bima calculator, agriculture subsidy estimator, and more.' },
              { icon: Target, title: 'Agriculture Blog', desc: 'Expert-written guides on government schemes, crop management, fertilizer use, and modern farming techniques.' },
            ].map((item) => (
              <div key={item.title} className="card p-6">
                <div className="w-10 h-10 rounded-xl bg-primary-light flex items-center justify-center mb-3">
                  <item.icon size={20} className="text-primary" />
                </div>
                <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted text-pretty">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="bg-gradient-to-br from-primary to-primary-dark rounded-2xl p-8 text-white text-center mb-12">
          <h2 className="text-2xl font-bold mb-8">AgrCalcIndia in Numbers</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: '100+', label: 'Free Tools' },
              { value: '20', label: 'States Covered' },
              { value: '9', label: 'Languages' },
              { value: '40+', label: 'Land Converters' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl md:text-4xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-green-200 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Start Calculating for Free</h2>
          <p className="text-muted mb-6">No registration. No fees. Just accurate results.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href={buildUrl(validLang, '/tools')} className="btn-primary text-base py-3 px-8">
              Browse All Tools
            </Link>
            <Link href={buildUrl(validLang, '/contact')} className="btn-secondary text-base py-3 px-8">
              Contact Us
            </Link>
          </div>
        </div>

        <AdPlaceholder label="Advertisement" height={90} className="mt-12" />
      </div>
    </>
  );
}
