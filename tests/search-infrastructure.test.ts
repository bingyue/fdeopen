import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { isSearchIndexable } from '@/lib/config';
import { llmsText, siteSchema, serializeSchema } from '@/lib/search-infrastructure';
import { bookStructuredData } from '@/lib/marketing/seo';
import { brand } from '@/lib/brand';
import robots from '@/app/robots';
import { GET } from '@/app/llms.txt/route';

beforeEach(() => {
  vi.stubEnv('NODE_ENV', 'production');
  vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://fdeopen.com');
  vi.stubEnv('SEARCH_INDEXING', 'on');
});
afterEach(() => vi.unstubAllEnvs());
it('keeps staging origins and explicit indexing opt-outs out of search', () => {
  vi.stubEnv('APP_MODE', 'postgres');
  expect(isSearchIndexable()).toBe(true);
  vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://preview.fdeopen.com');
  expect(isSearchIndexable()).toBe(false);
  vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://fdeopen.com');
  vi.stubEnv('SEARCH_INDEXING', 'off');
  expect(isSearchIndexable()).toBe(false);
  expect(robots().rules).toMatchObject({ disallow: '/' });
  expect(GET().headers.get('X-Robots-Tag')).toContain('noindex');
});
it('serves a real plain-text index with the knowledge and brand links', async () => {
  vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://fdeopen.com');
  vi.stubEnv('APP_MODE', 'postgres');
  const response = GET();
  expect(response.headers.get('Content-Type')).toBe('text/plain; charset=utf-8');
  const text = await response.text();
  expect(text.startsWith('# FDE前线')).toBe(true);
  expect(text).not.toContain('<html');
  expect(text).toContain('https://fdeopen.com/knowledge/what-is-fde');
  expect(text).toContain('https://fdechina.ai');
  expect(text).toContain(brand.statisticsAsOf);
  expect(llmsText()).toContain('9787302729556');
});
it('allows public content and media images but excludes private/action surfaces', () => {
  vi.stubEnv('APP_MODE', 'postgres');
  expect(robots().rules).toMatchObject({ userAgent: '*', allow: ['/', '/api/media/assets/'] });
  expect(robots().rules).toMatchObject({
    disallow: expect.arrayContaining(['/admin', '/dashboard', '/api/', '/auth/', '/recover']),
  });
  vi.stubEnv('APP_MODE', 'demo');
  expect(robots().rules).toMatchObject({ disallow: '/' });
  expect(GET().headers.get('X-Robots-Tag')).toContain('noindex');
});
it('links distinct website identities and one shared book, without invented events', () => {
  vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://fdeopen.com');
  const entities = siteSchema()['@graph'];
  expect(entities.map((entity) => entity['@type'])).toEqual(['Organization', 'WebSite']);
  expect(entities[0].sameAs).toContain(brand.officialAccountUrl);
  expect(bookStructuredData()['@id']).toBe('urn:isbn:9787302729556');
  expect(bookStructuredData().subjectOf.map((page) => page.url)).toContain(
    'https://fdechina.ai/book',
  );
  expect(serializeSchema({ name: '</script>' })).not.toContain('<');
});
