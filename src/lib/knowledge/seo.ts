import type { Metadata, MetadataRoute } from 'next';
import { siteUrl } from '@/lib/config';
import { knowledgeEntries, knowledgePath, knowledgeSources, type KnowledgeEntry } from './content';

export const knowledgeTitle = 'FDE知识百科与常见问题';
export const knowledgeDescription =
  '了解FDE前线部署工程师的职责、学习方法与职业转型，查找FDE中国社区、企业AI服务和专业图书资源。';
const absolute = (path: string) => new URL(path, siteUrl()).href;
export const serializeKnowledgeSchema = (value: unknown) =>
  JSON.stringify(value).replace(/</g, '\\u003c');

export function knowledgeMetadata(entry?: KnowledgeEntry): Metadata {
  const title = entry?.question ?? knowledgeTitle;
  const description = entry?.answer ?? knowledgeDescription;
  const path = entry ? knowledgePath(entry.slug) : '/knowledge';
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      type: entry ? 'article' : 'website',
      locale: 'zh_CN',
      siteName: 'FDE前线',
      ...(entry ? { modifiedTime: entry.updatedAt } : {}),
    },
    twitter: { card: 'summary', title, description },
  };
}

export function knowledgeSitemapEntries(): MetadataRoute.Sitemap {
  return [
    {
      url: absolute('/knowledge'),
      lastModified: knowledgeEntries
        .map((entry) => entry.updatedAt)
        .sort()
        .at(-1),
    },
    ...knowledgeEntries.map((entry) => ({
      url: absolute(knowledgePath(entry.slug)),
      lastModified: entry.updatedAt,
    })),
  ];
}

export function knowledgeSchema(entry?: KnowledgeEntry) {
  const url = absolute(entry ? knowledgePath(entry.slug) : '/knowledge');
  const publisher = {
    '@type': 'Organization',
    '@id': absolute('/#organization'),
    name: 'FDE前线',
    url: absolute('/about'),
  };
  const breadcrumbs = {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumbs`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: '首页', item: absolute('/') },
      { '@type': 'ListItem', position: 2, name: knowledgeTitle, item: absolute('/knowledge') },
      ...(entry ? [{ '@type': 'ListItem', position: 3, name: entry.question, item: url }] : []),
    ],
  };
  if (!entry)
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          '@id': url,
          url,
          name: knowledgeTitle,
          description: knowledgeDescription,
          inLanguage: 'zh-CN',
          publisher,
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: knowledgeEntries.map((item, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: item.question,
              url: absolute(knowledgePath(item.slug)),
            })),
          },
        },
        breadcrumbs,
      ],
    };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'FAQPage',
        '@id': url,
        url,
        name: entry.question,
        inLanguage: 'zh-CN',
        mainEntity: [
          {
            '@type': 'Question',
            name: entry.question,
            acceptedAnswer: { '@type': 'Answer', text: entry.answer, url: `${url}#answer` },
          },
        ],
      },
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: entry.question,
        description: entry.answer,
        mainEntityOfPage: { '@id': url },
        inLanguage: 'zh-CN',
        datePublished: '2026-11-27',
        dateModified: entry.updatedAt,
        author: publisher,
        publisher,
        citation: entry.evidence.map((evidence) => knowledgeSources[evidence.source].url),
      },
      breadcrumbs,
    ],
  };
}
