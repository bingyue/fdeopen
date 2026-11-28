import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  knowledgeEntries,
  knowledgeSources,
  findKnowledgeEntry,
  knowledgePath,
} from '@/lib/knowledge/content';
import { knowledgeSchema, knowledgeMetadata, serializeKnowledgeSchema } from '@/lib/knowledge/seo';
import sitemap from '@/app/sitemap';
import robots from '@/app/robots';

vi.mock('@/lib/db', () => ({ db: async () => ({ query: async () => [] }) }));
afterEach(() => vi.unstubAllEnvs());

describe('public knowledge content and discovery', () => {
  it('has unique, sourced articles with valid related questions and links', () => {
    expect(knowledgeEntries).toHaveLength(8);
    expect(new Set(knowledgeEntries.map((entry) => entry.slug)).size).toBe(8);
    for (const entry of knowledgeEntries) {
      expect(entry.answer.length).toBeGreaterThan(80);
      expect(entry.sections.length).toBeGreaterThanOrEqual(2);
      expect(entry.evidence.length).toBeGreaterThan(0);
      for (const evidence of entry.evidence)
        expect(knowledgeSources[evidence.source]?.url).toMatch(/^https:\/\//);
      for (const slug of entry.related) {
        expect(findKnowledgeEntry(slug)).toBeDefined();
        expect(slug).not.toBe(entry.slug);
      }
      for (const link of entry.links) expect(link.href).toMatch(/^(\/[^/]|https:\/\/)/);
      expect(new Date(entry.updatedAt).toISOString()).toContain(entry.updatedAt);
    }
    expect(findKnowledgeEntry('unknown-question')).toBeUndefined();
  });

  it('keeps structured answers identical to visible answers and canonical URLs', () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://fdeopen.com');
    for (const entry of knowledgeEntries) {
      const schema = JSON.parse(serializeKnowledgeSchema(knowledgeSchema(entry)));
      const faq = schema['@graph'].find((node: { '@type': string }) => node['@type'] === 'FAQPage');
      expect(faq.mainEntity[0].name).toBe(entry.question);
      expect(faq.mainEntity[0].acceptedAnswer.text).toBe(entry.answer);
      expect(faq.url).toBe('https://fdeopen.com' + knowledgePath(entry.slug));
      expect(knowledgeMetadata(entry).alternates?.canonical).toBe(knowledgePath(entry.slug));
      const article = schema['@graph'].find(
        (node: { '@type': string }) => node['@type'] === 'Article',
      );
      expect(article.citation).toEqual(
        entry.evidence.map((item) => knowledgeSources[item.source].url),
      );
      expect(article.dateModified).toBe(entry.updatedAt);
    }
    expect(serializeKnowledgeSchema({ text: '</script><script>alert(1)</script>' })).not.toContain(
      '<',
    );
  });

  it('includes the hub and all eight articles in production sitemap and permits crawling', async () => {
    vi.stubEnv('NODE_ENV', 'production');
    vi.stubEnv('SEARCH_INDEXING', 'on');
    vi.stubEnv('APP_MODE', 'postgres');
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://fdeopen.com');
    const urls = (await sitemap()).map((entry) => entry.url);
    expect(urls).toContain('https://fdeopen.com/knowledge');
    for (const entry of knowledgeEntries)
      expect(urls).toContain('https://fdeopen.com' + knowledgePath(entry.slug));
    expect(new Set(urls).size).toBe(urls.length);
    expect(robots().rules).toMatchObject({ userAgent: '*', allow: ['/', '/api/media/assets/'] });
    expect(robots().sitemap).toBe('https://fdeopen.com/sitemap.xml');
  });

  it('keeps demo previews out of search indexes', async () => {
    vi.stubEnv('APP_MODE', 'demo');
    expect(await sitemap()).toEqual([]);
    expect(robots().rules).toMatchObject({ disallow: '/' });
  });
});
