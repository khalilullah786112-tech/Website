// ─── Root Sitemap — returns a sitemap index pointing to all sub-sitemaps ─────
import type { MetadataRoute } from 'next';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://agrcalcindia.com';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/tool-sitemap.xml`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/state-sitemap.xml`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/blog-sitemap.xml`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_URL}/image-sitemap.xml`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.5 },
  ];
}
