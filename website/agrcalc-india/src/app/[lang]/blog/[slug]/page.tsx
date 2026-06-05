import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { isValidLang, LANGUAGES } from '@/types';
import type { Lang } from '@/types';
import { buildUrl } from '@/lib/utils';
import { blogPosts, getBlogPostBySlug, getLatestPosts, blogCategories } from '@/data/blog';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { ArticleSchema, BreadcrumbSchema } from '@/components/seo/Schemas';
import { AdPlaceholder } from '@/components/layout/AdPlaceholder';
import { RelatedToolsGrid } from '@/components/tools/RelatedToolsGrid';
import { Calendar, Clock, User, Tag, ArrowRight, BookOpen, Calculator } from 'lucide-react';
import { getRelatedTools, getRelatedStates } from '@/lib/internalLinks';
import { allTools } from '@/data/tools';

// ISR: revalidate blog pages every 5 minutes
export const revalidate = 300;

interface Props {
  params: Promise<{ lang: string; slug: string }>;
}

export async function generateStaticParams() {
  const params: { lang: string; slug: string }[] = [];
  for (const lang of LANGUAGES) {
    for (const post of blogPosts) {
      params.push({ lang: lang.code, slug: post.slug });
    }
  }
  return params;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isValidLang(lang)) return {};
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://agrcalcindia.com';
  const canonicalUrl = `${SITE_URL}/${lang}/blog/${slug}`;
  return {
    title: `${post.title} | AgrCalcIndia`,
    description: post.excerpt,
    keywords: [...post.tags, 'India', 'farmer', 'agriculture', 'farming'],
    authors: [{ name: post.author }],
    alternates: {
      canonical: canonicalUrl,
      languages: Object.fromEntries(LANGUAGES.map((l) => [l.code, `${SITE_URL}/${l.code}/blog/${slug}`])),
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      url: canonicalUrl,
      siteName: 'AgrCalcIndia',
      publishedTime: new Date(post.publishDate).toISOString(),
      modifiedTime: new Date(post.publishDate).toISOString(),
      authors: [post.author],
      locale: lang,
      images: [{ url: post.image, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      site: '@AgrCalcIndia',
      images: [post.image],
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  };
}

export default async function BlogArticlePage({ params }: Props) {
  const { lang, slug } = await params;
  if (!isValidLang(lang)) notFound();

  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const validLang = lang as Lang;
  const relatedPosts = getLatestPosts(4).filter((p) => p.slug !== slug).slice(0, 3);

  // Build content string from post for linking engine
  const contentText = [post.title, post.excerpt, ...post.content, ...(post.tags ?? [])].join(' ');
  const relatedToolLinks = getRelatedTools(contentText, { max: 6 });
  const relatedToolObjects = relatedToolLinks
    .map(link => allTools.find(t => t.slug === link.slug))
    .filter((t): t is NonNullable<typeof t> => t !== null && t !== undefined);
  const relatedStateLinks = getRelatedStates(contentText, { max: 3 });

  return (
    <>
      <ArticleSchema
        title={post.title}
        description={post.excerpt}
        author={post.author}
        publishDate={post.publishDate}
        url={`/${validLang}/blog/${slug}`}
        image={post.image}
        modifiedDate={post.publishDate}
      />
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: `/${validLang}` },
          { name: 'Blog', url: buildUrl(validLang, '/blog') },
          { name: post.title, url: buildUrl(validLang, `/blog/${slug}`) },
        ]}
      />

      <div className="container py-8 md:py-12">
        <Breadcrumbs
          lang={validLang}
          items={[
            { label: 'Blog', href: buildUrl(validLang, '/blog') },
            { label: post.categoryLabel, href: buildUrl(validLang, `/blog/category/${post.category}`) },
            { label: post.title.slice(0, 40) + '…' },
          ]}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-6">
          {/* Article */}
          <article className="lg:col-span-2">
            {/* Meta */}
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <Link
                href={buildUrl(validLang, `/blog/category/${post.category}`)}
                className="badge badge-green"
              >
                {post.categoryLabel}
              </Link>
              <span className="text-sm text-muted flex items-center gap-1">
                <Clock size={13} /> {post.readTime}
              </span>
              <span className="text-sm text-muted flex items-center gap-1">
                <Calendar size={13} />
                {new Date(post.publishDate).toLocaleDateString('en-IN', {
                  day: 'numeric', month: 'long', year: 'numeric'
                })}
              </span>
            </div>

            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground text-balance leading-tight mb-4">
              {post.title}
            </h1>

            <p className="text-lg text-muted text-pretty leading-relaxed mb-6 border-l-4 border-primary pl-4 bg-primary-light rounded-r-lg py-3 pr-3">
              {post.excerpt}
            </p>

            {/* Author */}
            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-border">
              <div className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center">
                <User size={18} className="text-primary" />
              </div>
              <div>
                <p className="font-semibold text-sm text-foreground">{post.author}</p>
                <p className="text-xs text-muted">Agriculture Expert, AgrCalcIndia</p>
              </div>
            </div>

            {/* Featured image */}
            <div className="aspect-video overflow-hidden rounded-2xl mb-8 relative">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* In-content ad */}
            <AdPlaceholder label="Advertisement" height={90} className="mb-8" />

            {/* Content */}
            <div className="prose prose-green max-w-none">
              {post.content.map((paragraph, i) => (
                <p key={i} className="text-base text-foreground leading-relaxed mb-4 text-pretty">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* In-content ad (mid-article) */}
            <AdPlaceholder label="Advertisement" height={250} className="my-8" />

            {/* Tags */}
            <div className="mt-8 pt-6 border-t border-border">
              <div className="flex items-center gap-2 flex-wrap">
                <Tag size={15} className="text-muted shrink-0" />
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-surface border border-border text-muted hover:bg-primary-light hover:text-primary transition-colors cursor-default"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Author bio */}
            <div className="mt-8 bg-surface rounded-2xl p-6 border border-border">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-full bg-primary-light flex items-center justify-center shrink-0">
                  <User size={24} className="text-primary" />
                </div>
                <div>
                  <p className="font-bold text-foreground mb-1">{post.author}</p>
                  <p className="text-xs text-primary font-medium mb-2">Agriculture Content Expert</p>
                  <p className="text-sm text-muted text-pretty">
                    Our editorial team comprises agriculture experts, government scheme specialists,
                    and farming technology writers dedicated to providing accurate and practical
                    information for Indian farmers.
                  </p>
                </div>
              </div>
            </div>

            {/* Related articles */}
            {relatedPosts.length > 0 && (
              <div className="mt-10">
                <h2 className="text-xl font-bold text-foreground mb-5">You May Also Like</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {relatedPosts.map((related) => (
                    <Link
                      key={related.slug}
                      href={buildUrl(validLang, `/blog/${related.slug}`)}
                      className="card overflow-hidden group"
                    >
                      <div className="aspect-[16/9] overflow-hidden relative">
                        <Image
                          src={related.image}
                          alt={related.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-4">
                        <span className="badge badge-green text-xs mb-2 inline-block">{related.categoryLabel}</span>
                        <h3 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors text-balance leading-snug">
                          {related.title}
                        </h3>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </article>

          {/* Sidebar */}
          <aside className="space-y-6">
            <AdPlaceholder label="Advertisement" height={250} />

            {/* Related Tools (auto-generated by internal linking engine) */}
            {relatedToolObjects.length > 0 && (
              <div className="card p-5">
                <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
                  <Calculator size={16} className="text-primary" />
                  Related Calculators
                </h3>
                <RelatedToolsGrid tools={relatedToolObjects} lang={validLang} heading="" />
              </div>
            )}

            {/* Related States */}
            {relatedStateLinks.length > 0 && (
              <div className="card p-5">
                <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
                  <BookOpen size={16} className="text-primary" />
                  State Agriculture Guides
                </h3>
                <div className="space-y-1">
                  {relatedStateLinks.map(link => (
                    <Link
                      key={link.slug}
                      href={buildUrl(validLang, `/state/${link.slug}`)}
                      className="flex items-center justify-between py-2.5 px-2 rounded-lg text-sm text-foreground hover:bg-primary-light hover:text-primary transition-colors group"
                    >
                      <span className="group-hover:underline">{link.text} Agriculture</span>
                      <ArrowRight size={13} className="text-muted shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Categories */}
            <div className="card p-5">
              <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
                <BookOpen size={16} className="text-primary" />
                Categories
              </h3>
              <div className="space-y-1">
                {blogCategories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={buildUrl(validLang, `/blog/category/${cat.slug}`)}
                    className="flex items-center justify-between py-2.5 px-2 rounded-lg text-sm text-foreground hover:bg-primary-light hover:text-primary transition-colors group"
                  >
                    <span className="group-hover:underline">{cat.label}</span>
                    <ArrowRight size={13} className="text-muted shrink-0" />
                  </Link>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="bg-primary rounded-2xl p-5 text-white">
              <h3 className="font-bold mb-2">Free Agriculture Tools</h3>
              <p className="text-sm text-green-100 mb-4">
                100+ calculators for land, crops, and finance — free forever.
              </p>
              <Link
                href={buildUrl(validLang, '/tools')}
                className="inline-flex items-center gap-1 bg-white text-primary font-semibold px-4 py-2 rounded-lg text-sm hover:bg-green-50 transition-colors"
              >
                Explore Tools <ArrowRight size={14} />
              </Link>
            </div>

            <AdPlaceholder label="Advertisement" height={250} />
          </aside>
        </div>
      </div>
    </>
  );
}
