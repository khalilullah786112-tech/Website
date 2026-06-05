import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { isValidLang, LANGUAGES } from '@/types';
import type { Lang } from '@/types';
import { buildUrl } from '@/lib/utils';
import { getLatestPosts, blogCategories } from '@/data/blog';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { BreadcrumbSchema } from '@/components/seo/Schemas';
import { AdPlaceholder } from '@/components/layout/AdPlaceholder';
import { Calendar, Clock, User, ArrowRight, BookOpen } from 'lucide-react';

interface Props { params: Promise<{ lang: string }> }

export const revalidate = 300;

export async function generateStaticParams() {
  return LANGUAGES.map((l) => ({ lang: l.code }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isValidLang(lang)) return {};
  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://agrcalcindia.com';
  const canonicalUrl = `${SITE_URL}/${lang}/blog`;
  const title = 'Agriculture Blog — Farming Tips, Guides & Government Scheme News | AgrCalcIndia';
  const description = 'Read expert agriculture guides, crop tips, government scheme updates, and farming technology news for Indian farmers. PM Kisan, crop cultivation, organic farming guides.';
  return {
    title,
    description,
    keywords: ['agriculture blog', 'PM Kisan', 'farming guide', 'crop tips', 'government scheme', 'Indian farmers', 'organic farming', 'agriculture news India'],
    alternates: {
      canonical: canonicalUrl,
      languages: Object.fromEntries(LANGUAGES.map((l) => [l.code, `${SITE_URL}/${l.code}/blog`])),
    },
    openGraph: {
      title,
      description,
      type: 'website',
      url: canonicalUrl,
      siteName: 'AgrCalcIndia',
      locale: lang,
      images: [{ url: `${SITE_URL}/api/og?title=Agriculture+Blog&lang=${lang}`, width: 1200, height: 630, alt: 'AgrCalcIndia Agriculture Blog' }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      site: '@AgrCalcIndia',
      images: [`${SITE_URL}/api/og?title=Agriculture+Blog&lang=${lang}`],
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  };
}

export default async function BlogListingPage({ params }: Props) {
  const { lang } = await params;
  if (!isValidLang(lang)) notFound();
  const validLang = lang as Lang;
  const posts = getLatestPosts(20);

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: `/${validLang}` },
          { name: 'Blog', url: buildUrl(validLang, '/blog') },
        ]}
      />
      <div className="container py-8 md:py-12">
        <Breadcrumbs lang={validLang} items={[{ label: 'Blog' }]} />

        <div className="mt-6 mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-primary-light flex items-center justify-center">
              <BookOpen size={20} className="text-primary" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground text-balance">Agriculture Blog</h1>
          </div>
          <p className="text-lg text-muted text-pretty max-w-2xl">
            Expert guides, crop tips, government scheme updates, and farming technology news for Indian farmers.
          </p>
        </div>

        {/* Category filter */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-8 whitespace-nowrap scrollbar-hide">
          <Link
            href={buildUrl(validLang, '/blog')}
            className="px-4 py-2 rounded-full text-sm font-medium bg-primary text-white shrink-0"
          >
            All Articles
          </Link>
          {blogCategories.map((cat) => (
            <Link
              key={cat.slug}
              href={buildUrl(validLang, `/blog/category/${cat.slug}`)}
              className="px-4 py-2 rounded-full text-sm font-medium bg-surface border border-border text-foreground hover:bg-primary-light hover:text-primary transition-colors shrink-0"
            >
              {cat.label}
            </Link>
          ))}
        </div>

        <AdPlaceholder label="Advertisement" height={90} className="mb-8" />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Articles grid */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={buildUrl(validLang, `/blog/${post.slug}`)}
                  className="card overflow-hidden group h-full flex flex-col"
                >
                  <div className="aspect-[16/9] overflow-hidden relative">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="badge badge-green text-xs">{post.categoryLabel}</span>
                      <span className="text-xs text-muted flex items-center gap-1"><Clock size={11} /> {post.readTime}</span>
                    </div>
                    <h2 className="font-bold text-foreground group-hover:text-primary transition-colors mb-2 text-balance leading-snug flex-1">
                      {post.title}
                    </h2>
                    <p className="text-sm text-muted text-pretty line-clamp-2 mb-3">{post.excerpt}</p>
                    <div className="flex items-center gap-3 text-xs text-muted mt-auto pt-3 border-t border-border">
                      <span className="flex items-center gap-1"><User size={11} /> {post.author.split(',')[0]}</span>
                      <span className="flex items-center gap-1">
                        <Calendar size={11} />
                        {new Date(post.publishDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <AdPlaceholder label="Advertisement" height={250} />

            <div className="card p-5">
              <h3 className="font-bold text-foreground mb-4">Categories</h3>
              <div className="space-y-2">
                {blogCategories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={buildUrl(validLang, `/blog/category/${cat.slug}`)}
                    className="flex items-center justify-between py-2 border-b border-border last:border-0 text-sm text-foreground hover:text-primary transition-colors group"
                  >
                    <span className="group-hover:underline">{cat.label}</span>
                    <ArrowRight size={14} className="text-muted" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-primary rounded-2xl p-5 text-white">
              <h3 className="font-bold mb-2">Calculate for Free</h3>
              <p className="text-sm text-green-100 mb-4">100+ agriculture tools for Indian farmers</p>
              <Link
                href={buildUrl(validLang, '/tools')}
                className="inline-flex items-center gap-1 bg-white text-primary font-semibold px-4 py-2 rounded-lg text-sm hover:bg-green-50 transition-colors"
              >
                Explore Tools <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>

        <AdPlaceholder label="Advertisement" height={90} className="mt-10" />
      </div>
    </>
  );
}
