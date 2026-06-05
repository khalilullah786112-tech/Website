// /blog-sitemap.xml — all blog pages + database-driven articles
import { NextResponse } from 'next/server';
import { LANGUAGES } from '@/types';
import { blogPosts, blogCategories } from '@/data/blog';
import prisma from '@/lib/db';

export const dynamic = 'force-dynamic';
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://agrcalcindia.com';

export async function GET() {
  const urls: string[] = [];

  // Fetch DB articles (published only)
  let dbArticles: { slug: string; updatedAt: Date }[] = [];
  try {
    dbArticles = await prisma.article.findMany({
      where: { status: 'published' },
      select: { slug: true, updatedAt: true },
      orderBy: { updatedAt: 'desc' },
    });
  } catch {
    // DB not connected — fall back to static data only
  }

  for (const lang of LANGUAGES) {
    // Blog listing
    urls.push(`
      <url>
        <loc>${SITE_URL}/${lang.code}/blog</loc>
        <changefreq>daily</changefreq>
        <priority>0.8</priority>
        ${LANGUAGES.map(l => `<xhtml:link rel="alternate" hreflang="${l.code}" href="${SITE_URL}/${l.code}/blog"/>`).join('\n        ')}
      </url>`);

    // Category pages
    for (const cat of blogCategories) {
      urls.push(`
      <url>
        <loc>${SITE_URL}/${lang.code}/blog/category/${cat.slug}</loc>
        <changefreq>weekly</changefreq>
        <priority>0.6</priority>
      </url>`);
    }

    // Static blog posts
    for (const post of blogPosts) {
      urls.push(`
      <url>
        <loc>${SITE_URL}/${lang.code}/blog/${post.slug}</loc>
        <lastmod>${new Date(post.publishDate).toISOString().split('T')[0]}</lastmod>
        <changefreq>monthly</changefreq>
        <priority>0.7</priority>
        ${LANGUAGES.map(l => `<xhtml:link rel="alternate" hreflang="${l.code}" href="${SITE_URL}/${l.code}/blog/${post.slug}"/>`).join('\n        ')}
      </url>`);
    }

    // DB articles (not duplicating static ones)
    const staticSlugs = new Set(blogPosts.map(p => p.slug));
    for (const article of dbArticles) {
      if (!staticSlugs.has(article.slug)) {
        urls.push(`
      <url>
        <loc>${SITE_URL}/${lang.code}/blog/${article.slug}</loc>
        <lastmod>${article.updatedAt.toISOString().split('T')[0]}</lastmod>
        <changefreq>monthly</changefreq>
        <priority>0.7</priority>
      </url>`);
      }
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:news="http://www.google.com/schemas/sitemap-news/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('')}
</urlset>`;

  return new NextResponse(xml, {
    headers: { 'Content-Type': 'application/xml', 'Cache-Control': 'public, max-age=300, s-maxage=300' },
  });
}
