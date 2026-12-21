import type { MetadataRoute } from 'next';

const ROUTES = ['', '/services', '/work', '/work/saltwave-skincare', '/about', '/contact', '/free-audit', '/store-check', '/terms', '/privacy', '/cookies', '/refunds'];

export default function sitemap(): MetadataRoute.Sitemap {
  const site = process.env.SITE_URL ?? 'http://localhost:3000';
  return ROUTES.map((route) => ({ url: `${site}${route}`, lastModified: new Date() }));
}
