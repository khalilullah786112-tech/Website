import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/_next/', '/admin/'],
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: ['/api/', '/_next/', '/admin/'],
      },
      {
        userAgent: 'Bingbot',
        allow: '/',
        disallow: ['/api/', '/_next/', '/admin/'],
      },
    ],
    sitemap: [
      'https://agrcalcindia.com/sitemap.xml',
      'https://agrcalcindia.com/blog-sitemap.xml',
      'https://agrcalcindia.com/tool-sitemap.xml',
      'https://agrcalcindia.com/state-sitemap.xml',
    ],
    host: 'https://agrcalcindia.com',
  };
}
