// /state-sitemap.xml — all state pages in all 9 languages
import { NextResponse } from 'next/server';
import { LANGUAGES } from '@/types';
import { statesData } from '@/data/states';

export const dynamic = 'force-static';
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://agrcalcindia.com';

export function GET() {
  const urls: string[] = [];

  for (const lang of LANGUAGES) {
    // States listing
    urls.push(`
      <url>
        <loc>${SITE_URL}/${lang.code}/states</loc>
        <changefreq>monthly</changefreq>
        <priority>0.7</priority>
        ${LANGUAGES.map(l => `<xhtml:link rel="alternate" hreflang="${l.code}" href="${SITE_URL}/${l.code}/states"/>`).join('\n        ')}
      </url>`);

    // Individual state pages
    for (const state of statesData) {
      urls.push(`
      <url>
        <loc>${SITE_URL}/${lang.code}/state/${state.slug}</loc>
        <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
        <changefreq>monthly</changefreq>
        <priority>0.65</priority>
        ${LANGUAGES.map(l => `<xhtml:link rel="alternate" hreflang="${l.code}" href="${SITE_URL}/${l.code}/state/${state.slug}"/>`).join('\n        ')}
      </url>`);
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('')}
</urlset>`;

  return new NextResponse(xml, {
    headers: { 'Content-Type': 'application/xml', 'Cache-Control': 'public, max-age=86400, s-maxage=86400' },
  });
}
