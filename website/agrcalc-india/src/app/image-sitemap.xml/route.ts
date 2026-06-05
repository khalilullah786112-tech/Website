// /image-sitemap.xml — all images from DB uploads
import { NextResponse } from 'next/server';
import prisma from '@/lib/db';

export const dynamic = 'force-dynamic';
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://agrcalcindia.com';

export async function GET() {
  let images: { url: string; altText: string | null; filename: string }[] = [];
  try {
    images = await prisma.image.findMany({
      select: { url: true, altText: true, filename: true },
      orderBy: { uploadedAt: 'desc' },
    });
  } catch {
    // DB not connected — return empty sitemap
  }

  const urls = images.map(img => `
    <url>
      <loc>${SITE_URL}</loc>
      <image:image>
        <image:loc>${img.url.startsWith('http') ? img.url : `${SITE_URL}${img.url}`}</image:loc>
        ${img.altText ? `<image:caption>${img.altText}</image:caption>` : ''}
        <image:title>${img.filename.replace(/\.[^.]+$/, '').replace(/-/g, ' ')}</image:title>
      </image:image>
    </url>`);

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join('')}
</urlset>`;

  return new NextResponse(xml, {
    headers: { 'Content-Type': 'application/xml', 'Cache-Control': 'public, max-age=3600, s-maxage=3600' },
  });
}
