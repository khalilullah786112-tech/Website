import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isValidLang, LANGUAGES } from '@/types';
import type { Lang } from '@/types';
import { buildUrl } from '@/lib/utils';
import { BreadcrumbSchema } from '@/components/seo/Schemas';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';

interface Props { params: Promise<{ lang: string }> }

export async function generateStaticParams() {
  return LANGUAGES.map((l) => ({ lang: l.code }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLang(lang)) return {};
  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://agrcalcindia.com';
  const canonicalUrl = `${SITE_URL}/${lang}/privacy-policy`;
  return {
    title: 'Privacy Policy | AgrCalcIndia',
    description: 'Read the AgrCalcIndia privacy policy to understand how we collect, use, and protect your personal data when you use our free agriculture tools.',
    alternates: {
      canonical: canonicalUrl,
      languages: Object.fromEntries(LANGUAGES.map((l) => [l.code, `${SITE_URL}/${l.code}/privacy-policy`])),
    },
    robots: { index: true, follow: true },
  };
}

export default async function PrivacyPolicyPage({ params }: Props) {
  const { lang } = await params;
  if (!isValidLang(lang)) notFound();
  const validLang = lang as Lang;

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: `/${validLang}` },
          { name: 'Privacy Policy', url: buildUrl(validLang, '/privacy-policy') },
        ]}
      />
      <div className="container py-8 md:py-12 max-w-4xl">
        <Breadcrumbs lang={validLang} items={[{ label: 'Privacy Policy' }]} />

        <div className="mt-6 mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground text-balance mb-2">Privacy Policy</h1>
          <p className="text-sm text-muted">Last updated: January 1, 2025</p>
        </div>

        <div className="prose max-w-none space-y-8">
          {[
            {
              title: '1. Information We Collect',
              content: 'AgrCalcIndia does not require user registration. We collect minimal data to improve our services. This includes: (a) Usage data via anonymous analytics — pages visited, tools used, session duration. (b) Browser and device information for performance optimization. (c) Contact form submissions when you reach out to us. We do NOT collect personal information without your explicit consent.',
            },
            {
              title: '2. How We Use Your Information',
              content: 'We use collected information solely to: improve calculator accuracy and tool performance, understand which features farmers use most, fix technical issues and bugs, and respond to contact form submissions. We do not sell, rent, or share your data with third parties for commercial purposes.',
            },
            {
              title: '3. Cookies and Tracking',
              content: 'AgrCalcIndia uses cookies for: (a) Language preference storage — to remember your chosen language. (b) Google Analytics — anonymous usage statistics to understand platform usage. (c) Google AdSense — to display relevant advertisements. You can disable cookies in your browser settings. Note that disabling cookies may affect language preference saving.',
            },
            {
              title: '4. Google AdSense',
              content: 'We use Google AdSense to display advertisements. Google may use cookies to serve ads based on your prior visits to our website or other websites. You can opt out of personalized advertising by visiting Google\'s Ads Settings at google.com/settings/ads.',
            },
            {
              title: '5. Third-Party Links',
              content: 'AgrCalcIndia may link to external government websites (PM Kisan portal, ICAR, state agriculture departments) and other resources. We are not responsible for the privacy practices or content of these external sites.',
            },
            {
              title: '6. Data Security',
              content: 'Since we do not store personal user data, your privacy is protected by design. Contact form submissions are encrypted in transit using HTTPS/TLS encryption. We implement industry-standard security measures to protect our platform.',
            },
            {
              title: '7. Children\'s Privacy',
              content: 'AgrCalcIndia does not knowingly collect data from children under 13 years of age. Our platform is intended for adult farmers and agricultural professionals.',
            },
            {
              title: '8. Your Rights',
              content: 'You have the right to: (a) Access any personal data we hold about you. (b) Request deletion of your data. (c) Opt out of analytics tracking. To exercise these rights, contact us at contact@agrcalcindia.com.',
            },
            {
              title: '9. Changes to This Policy',
              content: 'We may update this privacy policy from time to time. We will notify users of significant changes by updating the "Last updated" date at the top of this page.',
            },
            {
              title: '10. Contact Information',
              content: 'For privacy-related queries, contact: Email: contact@agrcalcindia.com — AgrCalcIndia, India.',
            },
          ].map((section) => (
            <section key={section.title}>
              <h2 className="text-xl font-bold text-foreground mb-3">{section.title}</h2>
              <p className="text-muted leading-relaxed text-pretty">{section.content}</p>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
