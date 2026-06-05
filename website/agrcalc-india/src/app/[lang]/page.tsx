import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isValidLang } from '@/types';
import type { Lang } from '@/types';
import { getTranslation, get, getHreflangLinks } from '@/lib/utils';
import { HeroSection } from '@/components/home/HeroSection';
import { TrustSection } from '@/components/home/TrustSection';
import { StateSelectorSection } from '@/components/home/StateSelectorSection';
import { PopularToolsSection } from '@/components/home/PopularToolsSection';
import { GovernmentToolsSection } from '@/components/home/GovernmentToolsSection';
import { BlogSection } from '@/components/home/BlogSection';
import { FAQSection } from '@/components/home/FAQSection';
import { AdPlaceholder } from '@/components/layout/AdPlaceholder';
import { BreadcrumbSchema, WebSiteSchema } from '@/components/seo/Schemas';


export const revalidate = 3600;

interface Props { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLang(lang)) return {};
  const t = getTranslation(lang as Lang);
  const hreflangs = getHreflangLinks('/');
  return {
    title: get(t, 'meta.default_title'),
    description: get(t, 'meta.default_desc'),
    alternates: {
      canonical: `/${lang}`,
      languages: Object.fromEntries(hreflangs.map((h) => [h.lang, h.url])),
    },
    openGraph: {
      title: get(t, 'meta.default_title'),
      description: get(t, 'meta.default_desc'),
      type: 'website',
      siteName: 'AgrCalcIndia',
      locale: lang,
      images: [{ url: `${process.env.NEXT_PUBLIC_SITE_URL ?? 'https://agrcalcindia.com'}/api/og?lang=${lang}`, width: 1200, height: 630, alt: get(t, 'meta.default_title') }],
    },
    twitter: {
      card: 'summary_large_image',
      title: get(t, 'meta.default_title'),
      description: get(t, 'meta.default_desc'),
      site: '@AgrCalcIndia',
      images: [`${process.env.NEXT_PUBLIC_SITE_URL ?? 'https://agrcalcindia.com'}/api/og?lang=${lang}`],
    },
    keywords: ['agriculture calculator', 'land converter', 'bigha to acre', 'crop profit', 'PM Kisan', 'Indian farmers', 'farming tools', 'free calculator', 'India'],
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
  };
}

export default async function HomePage({ params }: Props) {
  const { lang } = await params;
  if (!isValidLang(lang)) notFound();
  const validLang = lang as Lang;

  return (
    <>
      <WebSiteSchema lang={validLang} />
      <BreadcrumbSchema items={[{ name: 'Home', url: `/${validLang}` }]} />
      <HeroSection lang={validLang} />
      <TrustSection lang={validLang} />
      <AdPlaceholder label="Advertisement" height={90} className="container my-4" />
      <PopularToolsSection lang={validLang} />
      <StateSelectorSection lang={validLang} />
      <GovernmentToolsSection lang={validLang} />
      <BlogSection lang={validLang} />
      <FAQSection lang={validLang} />
    </>
  );
}
