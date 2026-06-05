// /tool-sitemap.xml — all tool pages in all 9 languages
import { NextResponse } from 'next/server';
import { LANGUAGES } from '@/types';
import { allTools } from '@/data/tools';

export const dynamic = 'force-static';
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://agrcalcindia.com';

export function GET() {
  const urls: string[] = [];

  for (const lang of LANGUAGES) {
    // Tools listing
    urls.push(`
      <url>
        <loc>${SITE_URL}/${lang.code}/tools</loc>
        <changefreq>weekly</changefreq>
        <priority>0.8</priority>
        ${LANGUAGES.map(l => `<xhtml:link rel="alternate" hreflang="${l.code}" href="${SITE_URL}/${l.code}/tools"/>`).join('\n        ')}
      </url>`);

    // Individual tool pages
    for (const tool of allTools) {
      urls.push(`
      <url>
        <loc>${SITE_URL}/${lang.code}/tool/${tool.slug}</loc>
        <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
        <changefreq>monthly</changefreq>
        <priority>0.7</priority>
        ${LANGUAGES.map(l => `<xhtml:link rel="alternate" hreflang="${l.code}" href="${SITE_URL}/${l.code}/tool/${tool.slug}"/>`).join('\n        ')}
      </url>`);
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('')}
</urlset>`;

  return new NextResponse(xml, {
    headers: { 'Content-Type': 'application/xml', 'Cache-Control': 'public, max-age=3600, s-maxage=3600' },
  });
}
