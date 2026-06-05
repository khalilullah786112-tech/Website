import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { isValidLang, LANGUAGES } from '@/types';
import type { Lang } from '@/types';
import { buildUrl } from '@/lib/utils';
import { getBlogPostsByCategory, blogCategories } from '@/data/blog';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { BreadcrumbSchema } from '@/components/seo/Schemas';
import { AdPlaceholder } from '@/components/layout/AdPlaceholder';
import { Calendar, Clock, User } from 'lucide-react';

interface Props {
  params: Promise<{ lang: string; category: string }>;
}

export async function generateStaticParams() {
  const params: { lang: string; category: string }[] = [];
  for (const lang of LANGUAGES) {
    for (const cat of blogCategories) {
      params.push({ lang: lang.code, category: cat.slug });
    }
  }
  return params;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, category } = await params;
  if (!isValidLang(lang)) return {};
  const cat = blogCategories.find((c) => c.slug === category);
  if (!cat) return {};
  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://agrcalcindia.com';
  const canonicalUrl = `${SITE_URL}/${lang}/blog/category/${category}`;
  const title = `${cat.label} Articles — Agriculture Blog | AgrCalcIndia`;
  return {
    title,
    description: cat.description,
    keywords: [cat.label, 'agriculture blog', 'Indian farmers', 'farming guide', 'India'],
    alternates: {
      canonical: canonicalUrl,
      languages: Object.fromEntries(LANGUAGES.map((l) => [l.code, `${SITE_URL}/${l.code}/blog/category/${category}`])),
    },
    openGraph: {
      title,
      description: cat.description,
      type: 'website',
      url: canonicalUrl,
      siteName: 'AgrCalcIndia',
      locale: lang,
      images: [{ url: `${SITE_URL}/api/og?title=${encodeURIComponent(cat.label)}&lang=${lang}`, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: cat.description,
      site: '@AgrCalcIndia',
    },
    robots: { index: true, follow: true },
  };
}

export default async function BlogCategoryPage({ params }: Props) {
  const { lang, category } = await params;
  if (!isValidLang(lang)) notFound();
  const validLang = lang as Lang;

  const cat = blogCategories.find((c) => c.slug === category);
  if (!cat) notFound();

  const posts = getBlogPostsByCategory(category);

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: `/${validLang}` },
          { name: 'Blog', url: buildUrl(validLang, '/blog') },
          { name: cat.label, url: buildUrl(validLang, `/blog/category/${category}`) },
        ]}
      />
      <div className="container py-8 md:py-12">
        <Breadcrumbs
          lang={validLang}
          items={[
            { label: 'Blog', href: buildUrl(validLang, '/blog') },
            { label: cat.label },
          ]}
        />

        <div className="mt-6 mb-8">
          <span className="badge badge-green mb-3">{cat.label}</span>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground text-balance mb-3">{cat.label}</h1>
          <p className="text-lg text-muted text-pretty max-w-2xl">{cat.description}</p>
        </div>

        <AdPlaceholder label="Advertisement" height={90} className="mb-8" />

        {posts.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-muted">No articles in this category yet. Check back soon.</p>
            <Link href={buildUrl(validLang, '/blog')} className="mt-4 btn-primary inline-flex">
              View All Articles
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={buildUrl(validLang, `/blog/${post.slug}`)}
                className="card overflow-hidden group h-full flex flex-col"
              >
                <div className="aspect-[16/9] overflow-hidden relative">
                  <Image src={post.image} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center gap-2 mb-2">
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
        )}

        <AdPlaceholder label="Advertisement" height={90} className="mt-10" />
      </div>
    </>
  );
}
