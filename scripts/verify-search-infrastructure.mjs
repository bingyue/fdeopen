/** Read-only search/HTML audit. Usage: node scripts/verify-search-infrastructure.mjs BASE ORIGIN OUTPUT [china] */
import { chromium } from 'playwright';
import { writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
const [
  base = 'http://127.0.0.1:3215',
  canonicalOrigin = base,
  output = '.data/seo-audit/local.json',
  kind = 'open',
] = process.argv.slice(2);
const routes =
  kind === 'china'
    ? [
        '/',
        '/about',
        '/book',
        '/follow',
        '/knowledge',
        '/knowledge/00-overview',
        '/knowledge/faq/what-is-fde',
        '/cases',
        '/learn',
        '/enterprise',
        '/community/join',
        '/events',
        '/events/waic-2026-shanghai',
      ]
    : [
        '/',
        '/about',
        '/book',
        '/follow',
        '/knowledge',
        '/knowledge/what-is-fde',
        '/cases',
        '/articles/mechanical-quoting-deep-dive',
        '/community',
        '/practice',
        '/enterprise',
      ];
const agents = [
  'Googlebot',
  'bingbot',
  'Baiduspider',
  'OAI-SearchBot',
  'ChatGPT-User',
  'PerplexityBot',
  'Perplexity-User',
  'Claude-SearchBot',
  'Claude-User',
];
const report = {
  checkedAt: new Date().toISOString(),
  base,
  canonicalOrigin,
  kind,
  pages: [],
  discovery: [],
  crawlers: [],
  issues: [],
};
const browser = await chromium.launch({ headless: true });
try {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 1440, height: 1000 },
  });
  const page = await context.newPage();
  for (const route of routes) {
    try {
      const response = await page.goto(base + route, { waitUntil: 'load', timeout: 45000 });
      const result = await page.evaluate(() => {
        const all = [...document.querySelectorAll('script[type="application/ld+json"]')];
        const schemas = all.map((script) => {
          try {
            return JSON.parse(script.textContent);
          } catch {
            return { error: 'Invalid JSON' };
          }
        });
        const nodes = schemas.flatMap((schema) =>
          Array.isArray(schema) ? schema : schema['@graph'] || [schema],
        );
        const main = document.querySelector('main');
        return {
          title: document.title,
          description: document.querySelector('meta[name="description"]')?.content,
          h1: [...document.querySelectorAll('h1')].map((node) => node.textContent.trim()),
          canonical: [...document.querySelectorAll('link[rel="canonical"]')].map(
            (node) => node.href,
          ),
          robots: [...document.querySelectorAll('meta[name="robots"]')].map((node) => node.content),
          schemaTypes: nodes.map((node) => node['@type']),
          invalidSchema: nodes.some((node) => node.error),
          mainVisible:
            !!main &&
            getComputedStyle(main).display !== 'none' &&
            main.innerText.trim().length > 50,
          visibleTextLength: main?.innerText.trim().length || 0,
          pendingSkeleton: !!document.querySelector('[aria-label="正在加载内容"]'),
          ecosystemLinks: [...document.querySelectorAll('a[href]')]
            .map((a) => a.href)
            .filter((href) => /fdeopen.com|fdechina.ai|weixin.qq.com|book_11842501/.test(href)),
        };
      });
      result.route = route;
      result.status = response.status();
      for (const [ok, reason] of [
        [result.status === 200, 'HTTP status'],
        [result.title && result.description, 'missing metadata'],
        [result.h1.length === 1, 'H1 count'],
        [
          result.canonical.length === 1 &&
            result.canonical[0] === canonicalOrigin + (route === '/' ? '/' : route),
          'canonical',
        ],
        [result.mainVisible && !result.pendingSkeleton, 'no-JS visible content'],
        [!result.invalidSchema, 'invalid JSON-LD'],
      ])
        if (!ok) report.issues.push({ route, reason });
      report.pages.push(result);
    } catch (error) {
      report.issues.push({ route, reason: error.message });
    }
  }
  for (const route of ['/llms.txt', '/robots.txt', '/sitemap.xml']) {
    const response = await context.request.get(base + route);
    const body = await response.text();
    report.discovery.push({
      route,
      status: response.status(),
      contentType: response.headers()['content-type'],
      xRobots: response.headers()['x-robots-tag'],
      length: body.length,
      sitemapUrls: route.endsWith('.xml') ? (body.match(/<loc>/g) || []).length : undefined,
      preview: body.slice(0, 1200),
    });
    if (
      response.status() !== 200 ||
      (route.endsWith('.txt') && !response.headers()['content-type']?.startsWith('text/plain'))
    )
      report.issues.push({ route, reason: 'discovery response' });
  }
  const blocksAllCrawling = report.discovery.some(
    (entry) => entry.route === '/robots.txt' && /^Disallow: \/\s*$/m.test(entry.preview),
  );
  if (blocksAllCrawling)
    for (const result of report.pages)
      if (!result.robots.some((value) => value.includes('noindex')))
        report.issues.push({ route: result.route, reason: 'preview must retain noindex metadata' });
  for (const agent of agents) {
    const response = await context.request.get(base + '/about', {
      headers: { 'User-Agent': agent },
    });
    const body = await response.text();
    report.crawlers.push({
      agent,
      status: response.status(),
      containsH1: /<h1[\s>]/.test(body),
      xRobots: response.headers()['x-robots-tag'],
    });
    if (response.status() !== 200 || !/<h1[\s>]/.test(body))
      report.issues.push({ route: '/about', reason: `${agent}: crawler response` });
  }
  await context.close();
} finally {
  await browser.close();
}
await mkdir(path.dirname(output), { recursive: true });
await writeFile(output, JSON.stringify(report, null, 2) + '\n');
console.log(
  JSON.stringify(
    {
      base,
      pages: report.pages.length,
      discovery: report.discovery.map((item) => ({
        route: item.route,
        status: item.status,
        contentType: item.contentType,
      })),
      crawlers: report.crawlers.length,
      issues: report.issues,
    },
    null,
    2,
  ),
);
if (report.issues.length) process.exitCode = 1;
