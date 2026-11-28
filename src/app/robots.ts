import type { MetadataRoute } from 'next';
import { siteUrl, isSearchIndexable } from '@/lib/config';
export const dynamic = 'force-dynamic';
export default function robots(): MetadataRoute.Robots {
  const indexable = isSearchIndexable();
  return {
    rules: {
      userAgent: '*',
      allow: indexable ? ['/', '/api/media/assets/'] : undefined,
      disallow: !indexable
        ? '/'
        : [
            '/admin',
            '/dashboard',
            '/api/',
            '/login',
            '/auth/',
            '/submit',
            '/search',
            '/unsubscribe',
            '/recover',
            '/welcome',
          ],
    },
    sitemap: indexable ? siteUrl() + '/sitemap.xml' : undefined,
  };
}
