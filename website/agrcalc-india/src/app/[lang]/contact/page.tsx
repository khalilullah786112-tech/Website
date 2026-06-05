import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isValidLang, LANGUAGES } from '@/types';
import type { Lang } from '@/types';
import { buildUrl } from '@/lib/utils';
import { BreadcrumbSchema } from '@/components/seo/Schemas';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { ContactForm } from '@/components/layout/ContactForm';
import { Mail, MessageSquare, Clock } from 'lucide-react';

interface Props { params: Promise<{ lang: string }> }

export async function generateStaticParams() {
  return LANGUAGES.map((l) => ({ lang: l.code }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLang(lang)) return {};
  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://agrcalcindia.com';
  const canonicalUrl = `${SITE_URL}/${lang}/contact`;
  const title = 'Contact AgrCalcIndia — Report Issues, Suggest Tools & Get Help';
  const description = 'Contact the AgrCalcIndia team. Report calculator issues, suggest new farming tools, ask agriculture questions, or provide feedback about our services.';
  return {
    title,
    description,
    keywords: ['contact AgrCalcIndia', 'agriculture help', 'farming tool support', 'suggest calculator'],
    alternates: {
      canonical: canonicalUrl,
      languages: Object.fromEntries(LANGUAGES.map((l) => [l.code, `${SITE_URL}/${l.code}/contact`])),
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

export default async function ContactPage({ params }: Props) {
  const { lang } = await params;
  if (!isValidLang(lang)) notFound();
  const validLang = lang as Lang;

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: `/${validLang}` },
          { name: 'Contact', url: buildUrl(validLang, '/contact') },
        ]}
      />
      <div className="container py-8 md:py-12 max-w-5xl">
        <Breadcrumbs lang={validLang} items={[{ label: 'Contact' }]} />

        <div className="mt-6 mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground text-balance mb-3">Contact Us</h1>
          <p className="text-lg text-muted text-pretty max-w-2xl">
            Have a question, found a bug, or want to suggest a new calculator? We'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact info */}
          <div className="space-y-5">
            <div className="card p-6">
              <div className="w-10 h-10 rounded-xl bg-primary-light flex items-center justify-center mb-3">
                <Mail size={20} className="text-primary" />
              </div>
              <h3 className="font-bold text-foreground mb-1">Email Us</h3>
              <a href="mailto:contact@agrcalcindia.com" className="text-primary text-sm hover:underline">
                contact@agrcalcindia.com
              </a>
              <p className="text-xs text-muted mt-1">For general inquiries and partnerships</p>
            </div>

            <div className="card p-6">
              <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center mb-3">
                <Clock size={20} className="text-blue-600" />
              </div>
              <h3 className="font-bold text-foreground mb-1">Response Time</h3>
              <p className="text-sm text-muted">Within 24–48 business hours</p>
              <p className="text-xs text-muted mt-1">Monday–Friday, 9AM–6PM IST</p>
            </div>

            <div className="card p-6">
              <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center mb-3">
                <MessageSquare size={20} className="text-orange-600" />
              </div>
              <h3 className="font-bold text-foreground mb-2">Common Queries</h3>
              <ul className="text-sm text-muted space-y-1">
                <li>• Report incorrect calculation</li>
                <li>• Suggest a new tool</li>
                <li>• Translation corrections</li>
                <li>• Advertising enquiries</li>
              </ul>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-2 card p-8">
            <h2 className="text-xl font-bold text-foreground mb-6">Send us a Message</h2>
            <ContactForm lang={validLang} />
          </div>
        </div>
      </div>
    </>
  );
}
