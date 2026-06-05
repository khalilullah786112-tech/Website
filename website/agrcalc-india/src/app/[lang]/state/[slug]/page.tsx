import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { isValidLang, LANGUAGES } from '@/types';
import type { Lang } from '@/types';
import { buildUrl } from '@/lib/utils';
import { statesData, getStateBySlug } from '@/data/states';
import { getStateEnhancedBySlug } from '@/data/states/enhanced';
import { getToolBySlug } from '@/data/tools';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { BreadcrumbSchema, FAQSchema } from '@/components/seo/Schemas';
import { AdPlaceholder } from '@/components/layout/AdPlaceholder';
import { ToolCalculator } from '@/components/tools/ToolCalculator';
import {
  MapPin, Leaf, Cloud, Sprout, CheckCircle, IndianRupee, Calendar, ArrowRight,
  GraduationCap, Droplets, Layers, BarChart3, BookOpen, ExternalLink
} from 'lucide-react';

// ISR: revalidate state pages every hour
export const revalidate = 3600;

interface Props {
  params: Promise<{ lang: string; slug: string }>;
}

export async function generateStaticParams() {
  const params: { lang: string; slug: string }[] = [];
  for (const lang of LANGUAGES) {
    for (const state of statesData) {
      params.push({ lang: lang.code, slug: state.slug });
    }
  }
  return params;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isValidLang(lang)) return {};
  const state = getStateBySlug(slug);
  if (!state) return {};
  const enhanced = getStateEnhancedBySlug(slug);
  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://agrcalcindia.com';
  const canonicalUrl = `${SITE_URL}/${lang}/state/${slug}`;
  const title = `${state.name} Agriculture Tools, Land Converters & Farming Guide | AgrCalcIndia`;
  const description = `Free agriculture calculators and land unit converters for ${state.name} farmers. Convert ${state.localUnits.join(', ')}. Climate, soil types, MSP prices, agriculture universities & government schemes for ${state.name}.`;
  return {
    title,
    description,
    keywords: [state.name, ...state.localUnits, ...state.majorCrops, 'agriculture', 'farming', 'calculator', 'MSP', 'India', ...(enhanced?.soilTypes.slice(0, 2) ?? [])],
    alternates: {
      canonical: canonicalUrl,
      languages: Object.fromEntries(LANGUAGES.map((l) => [l.code, `${SITE_URL}/${l.code}/state/${slug}`])),
    },
    openGraph: {
      title,
      description,
      type: 'website',
      url: canonicalUrl,
      siteName: 'AgrCalcIndia',
      locale: lang,
      images: [{ url: `${SITE_URL}/api/og?title=${encodeURIComponent(state.name + ' Agriculture')}&lang=${lang}`, width: 1200, height: 630, alt: title }],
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

export default async function StatePage({ params }: Props) {
  const { lang, slug } = await params;
  if (!isValidLang(lang)) notFound();
  const state = getStateBySlug(slug);
  if (!state) notFound();

  const validLang = lang as Lang;
  const enhanced = getStateEnhancedBySlug(slug);
  const featuredTool = state.tools[0] ? getToolBySlug(state.tools[0].slug) : null;

  const stateFaqs = [
    {
      q: `What land units are used in ${state.name}?`,
      a: `${state.name} commonly uses ${state.localUnits.join(', ')} as local land measurement units.`,
    },
    {
      q: `What are the major crops in ${state.name}?`,
      a: `Major crops in ${state.name} include ${state.majorCrops.join(', ')}.`,
    },
    {
      q: `What is the climate of ${state.name} for agriculture?`,
      a: enhanced?.climate ?? `${state.name} has a ${state.farmingZone} farming zone suited for ${state.majorCrops.slice(0, 3).join(', ')}.`,
    },
    {
      q: `What type of soil is found in ${state.name}?`,
      a: enhanced ? `${state.name} has ${enhanced.soilTypes.join(', ')}.` : `${state.name} has diverse soils suited to its major crops.`,
    },
    {
      q: `Which government schemes are available for ${state.name} farmers?`,
      a: `${state.name} farmers can benefit from schemes like ${state.govSchemes.join(', ')}.`,
    },
    {
      q: `What is MSP for crops in ${state.name}?`,
      a: enhanced?.mspCrops
        ? `2024–25 MSP rates for ${state.name}: ${enhanced.mspCrops.map(c => `${c.crop}: ${c.msp2024} ${c.unit}`).join('; ')}.`
        : `MSP (Minimum Support Price) rates are announced by the Government of India before each sowing season.`,
    },
  ];

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: `/${validLang}` },
          { name: 'States', url: buildUrl(validLang, '/states') },
          { name: state.name, url: buildUrl(validLang, `/state/${slug}`) },
        ]}
      />
      <FAQSchema faqs={stateFaqs} />

      {/* State Hero */}
      <div className="bg-gradient-to-br from-primary to-primary-dark text-white py-10 md:py-14">
        <div className="container">
          <Breadcrumbs
            lang={validLang}
            items={[
              { label: 'States', href: buildUrl(validLang, '/states') },
              { label: state.name },
            ]}
          />
          <div className="mt-4 flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
              <MapPin size={28} className="text-white" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-balance">{state.name} Agriculture</h1>
              <p className="text-green-100 mt-2 text-pretty max-w-2xl">{state.description}</p>
              <div className="flex flex-wrap gap-2 mt-3">
                {state.localUnits.map((unit) => (
                  <span key={unit} className="bg-white/20 border border-white/30 rounded-full px-3 py-1 text-xs font-medium">
                    {unit}
                  </span>
                ))}
              </div>
              {enhanced && (
                <div className="flex flex-wrap gap-4 mt-4 text-sm text-green-100">
                  {enhanced.annualRainfall && (
                    <span className="flex items-center gap-1"><Droplets size={14} /> {enhanced.annualRainfall} rainfall</span>
                  )}
                  {enhanced.netSownArea && (
                    <span className="flex items-center gap-1"><Layers size={14} /> {enhanced.netSownArea} sown</span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="container py-8 md:py-12 space-y-10">
        <AdPlaceholder label="Advertisement" height={90} />

        {/* State Tools */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-6">{state.name} Land Converters</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {state.tools.map((st) => {
              const tool = getToolBySlug(st.slug);
              return (
                <Link
                  key={st.slug}
                  href={buildUrl(validLang, `/tool/${st.slug}`)}
                  className="card p-5 group hover:border-primary hover:shadow-lg transition-all"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary-light flex items-center justify-center shrink-0">
                      <Sprout size={18} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground group-hover:text-primary transition-colors text-sm leading-snug text-balance">
                        {st.name}
                      </h3>
                      {st.description && (
                        <p className="text-xs text-muted mt-1 text-pretty">{st.description}</p>
                      )}
                      {tool && (
                        <p className="text-xs text-primary font-semibold mt-2">
                          {tool.fromUnit} → {tool.toUnit}
                        </p>
                      )}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Featured Calculator */}
        {featuredTool && (
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Try: {featuredTool.name}</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ToolCalculator tool={featuredTool} />
              <div className="space-y-4">
                <div className="card p-5">
                  <h3 className="font-bold text-foreground mb-3">About {state.name} Land Units</h3>
                  <p className="text-sm text-muted text-pretty leading-relaxed">{state.description}</p>
                </div>
                <div className="card p-5">
                  <h3 className="font-bold text-foreground mb-3">Major Crops</h3>
                  <div className="flex flex-wrap gap-2">
                    {state.majorCrops.map((crop) => (
                      <span key={crop} className="badge badge-green">{crop}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        <AdPlaceholder label="Advertisement" height={250} />

        {/* Climate & Soil — Enhanced */}
        {enhanced && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Climate */}
            <section className="card p-6">
              <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <Cloud size={20} className="text-primary" />
                Climate of {state.name}
              </h2>
              <p className="text-sm text-muted text-pretty leading-relaxed mb-3">{enhanced.climate}</p>
              {enhanced.annualRainfall && (
                <div className="bg-blue-50 rounded-xl p-3 flex items-center gap-3">
                  <Droplets size={18} className="text-blue-600 shrink-0" />
                  <div>
                    <p className="text-xs text-muted">Annual Rainfall</p>
                    <p className="font-semibold text-foreground text-sm">{enhanced.annualRainfall}</p>
                  </div>
                </div>
              )}
            </section>

            {/* Soil Types */}
            <section className="card p-6">
              <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <Layers size={20} className="text-primary" />
                Soil Types in {state.name}
              </h2>
              <ul className="space-y-2">
                {enhanced.soilTypes.map((soil, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span className="text-sm text-foreground">{soil}</span>
                  </li>
                ))}
              </ul>
              {enhanced.netSownArea && (
                <p className="text-xs text-muted mt-3 border-t border-border pt-3">
                  Net Sown Area: <strong className="text-foreground">{enhanced.netSownArea}</strong>
                </p>
              )}
            </section>
          </div>
        )}

        {/* MSP Prices */}
        {enhanced?.mspCrops && enhanced.mspCrops.length > 0 && (
          <section className="card p-6">
            <h2 className="text-xl font-bold text-foreground mb-2 flex items-center gap-2">
              <BarChart3 size={20} className="text-primary" />
              MSP 2024–25 for {state.name} Crops
            </h2>
            <p className="text-sm text-muted mb-4">Minimum Support Prices announced by Government of India for 2024–25 season</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-2 pr-4 font-semibold text-foreground whitespace-nowrap">Crop</th>
                    <th className="text-right py-2 pr-4 font-semibold text-foreground whitespace-nowrap">MSP</th>
                    <th className="text-left py-2 font-semibold text-foreground whitespace-nowrap">Unit</th>
                  </tr>
                </thead>
                <tbody>
                  {enhanced.mspCrops.map((row, i) => (
                    <tr key={i} className="border-b border-border last:border-0 hover:bg-surface">
                      <td className="py-2 pr-4 font-medium text-foreground whitespace-nowrap">{row.crop}</td>
                      <td className="py-2 pr-4 text-right font-bold text-primary whitespace-nowrap">
                        ₹{row.msp2024.toLocaleString('en-IN')}
                      </td>
                      <td className="py-2 text-muted whitespace-nowrap">{row.unit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-muted mt-3">
              * MSP rates as per CACP recommendations. Check latest rates at{' '}
              <a href="https://agricoop.nic.in" target="_blank" rel="noopener noreferrer"
                className="text-primary hover:underline inline-flex items-center gap-1">
                agricoop.nic.in <ExternalLink size={10} />
              </a>
            </p>
          </section>
        )}

        {/* Agriculture Universities */}
        {enhanced?.agricultureUniversities && enhanced.agricultureUniversities.length > 0 && (
          <section className="card p-6">
            <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
              <GraduationCap size={20} className="text-primary" />
              Agriculture Universities in {state.name}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {enhanced.agricultureUniversities.map((uni, i) => (
                <div key={i} className="bg-surface rounded-xl p-4 border border-border">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-primary-light flex items-center justify-center shrink-0">
                      <GraduationCap size={16} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-sm text-balance leading-snug">{uni.name}</h3>
                      <p className="text-xs text-muted mt-0.5">{uni.location}</p>
                      {uni.website && (
                        <a href={uni.website} target="_blank" rel="noopener noreferrer"
                          className="text-xs text-primary hover:underline mt-1 inline-flex items-center gap-1">
                          Visit Website <ExternalLink size={10} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Crop Calendar */}
        {state.cropCalendar && state.cropCalendar.length > 0 && (
          <section className="card p-6">
            <h2 className="text-xl font-bold text-foreground mb-5 flex items-center gap-2">
              <Calendar size={20} className="text-primary" />
              {state.name} Crop Calendar
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {state.cropCalendar.map((entry) => (
                <div key={entry.season} className="bg-surface rounded-xl p-4 border border-border">
                  <div className="flex items-center gap-2 mb-2">
                    <Leaf size={15} className="text-primary" />
                    <span className="font-semibold text-sm text-foreground">{entry.season}</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {entry.crops.map((crop) => (
                      <span key={crop} className="text-xs bg-white border border-border rounded-full px-2 py-0.5">{crop}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Government Schemes */}
        <section className="bg-orange-50 rounded-2xl p-6">
          <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
            <IndianRupee size={20} className="text-accent" />
            Government Schemes for {state.name} Farmers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {state.govSchemes.map((scheme) => (
              <div key={scheme} className="flex items-start gap-2 bg-white rounded-xl p-3 border border-orange-100">
                <CheckCircle size={16} className="text-green-600 shrink-0 mt-0.5" />
                <span className="text-sm font-medium text-foreground">{scheme}</span>
              </div>
            ))}
          </div>
          <Link
            href={buildUrl(validLang, '/tool/pm-kisan-eligibility-checker')}
            className="inline-flex items-center gap-2 mt-4 text-sm font-semibold text-accent hover:underline"
          >
            Check PM Kisan Eligibility <ArrowRight size={14} />
          </Link>
        </section>

        {/* District Info */}
        {enhanced?.districtInfo && (
          <section className="card p-6">
            <h2 className="text-xl font-bold text-foreground mb-3 flex items-center gap-2">
              <BookOpen size={20} className="text-primary" />
              District Agriculture Guide — {state.name}
            </h2>
            <p className="text-sm text-muted text-pretty leading-relaxed">{enhanced.districtInfo}</p>
          </section>
        )}

        {/* FAQ */}
        <section className="card p-6">
          <h2 className="text-xl font-bold text-foreground mb-4">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {stateFaqs.map((faq, i) => (
              <div key={i} className="border-b border-border last:border-0 pb-4 last:pb-0">
                <h3 className="font-semibold text-foreground mb-1 text-balance">{faq.q}</h3>
                <p className="text-sm text-muted text-pretty">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Internal linking to other states */}
        <section>
          <h2 className="text-xl font-bold text-foreground mb-4">Explore Other States</h2>
          <div className="flex flex-wrap gap-2">
            {statesData
              .filter((s) => s.slug !== slug)
              .slice(0, 10)
              .map((s) => (
                <Link
                  key={s.slug}
                  href={buildUrl(validLang, `/state/${s.slug}`)}
                  className="px-4 py-2 rounded-full text-sm font-medium bg-surface border border-border hover:bg-primary-light hover:text-primary hover:border-primary transition-colors"
                >
                  {s.name}
                </Link>
              ))}
            <Link
              href={buildUrl(validLang, '/states')}
              className="px-4 py-2 rounded-full text-sm font-semibold text-primary border border-primary hover:bg-primary-light transition-colors"
            >
              View All 20 States →
            </Link>
          </div>
        </section>

        <AdPlaceholder label="Advertisement" height={90} />
      </div>
    </>
  );
}
