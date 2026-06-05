import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isValidLang, LANGUAGES } from '@/types';
import type { Lang } from '@/types';
import { getTranslation, get } from '@/lib/utils';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Analytics } from '@/components/analytics/Analytics';
import { AiAssistantWidget } from '@/components/ai/AiAssistantWidget';
import '../globals.css';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://agrcalcindia.com';

interface Props {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}

export async function generateStaticParams() {
  return LANGUAGES.map((l) => ({ lang: l.code }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLang(lang)) return {};
  const t = getTranslation(lang as Lang);
  const title = get(t, 'meta.default_title');
  const description = get(t, 'meta.default_desc');
  const url = `${SITE_URL}/${lang}`;

  return {
    title: { default: title, template: `%s — AgrCalcIndia` },
    description,
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: url,
      languages: Object.fromEntries(LANGUAGES.map((l) => [l.code, `${SITE_URL}/${l.code}`])),
    },
    openGraph: {
      title,
      description,
      url,
      siteName: 'AgrCalcIndia',
      locale: lang,
      type: 'website',
      images: [{ url: `${SITE_URL}/api/og?lang=${lang}`, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${SITE_URL}/api/og?lang=${lang}`],
    },
    verification: {
      google: process.env.NEXT_PUBLIC_GSC_VERIFICATION,
      other: {
        ...(process.env.NEXT_PUBLIC_BING_VERIFICATION
          ? { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_VERIFICATION }
          : {}),
      },
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  };
}

export default async function LangLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!isValidLang(lang)) notFound();

  const validLang = lang as Lang;
  const langMeta = LANGUAGES.find((l) => l.code === validLang);
  const dir = langMeta?.dir ?? 'ltr';

  return (
    <html lang={validLang} dir={dir}>
      <body>
        <Analytics
          ga4Id={process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID}
          clarityId={process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID}
        />
        <AnnouncementBar lang={validLang} />
        <Header lang={validLang} currentPath={`/${validLang}`} />
        <main>{children}</main>
        <Footer lang={validLang} />
        <AiAssistantWidget lang={validLang} />
      </body>
    </html>
  );
}
