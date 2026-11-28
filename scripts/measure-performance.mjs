import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
const [label = 'after', base = 'http://127.0.0.1:3221'] = process.argv.slice(2);
if (!/^[a-z-]+$/.test(label) || !['localhost', '127.0.0.1'].includes(new URL(base).hostname))
  throw Error('Local benchmarks only');
const browser = await chromium.launch();
const report = {
  label,
  checkedAt: new Date().toISOString(),
  environment:
    'Production standalone, isolated local PGlite, warm server cache, cold browser cache, no throttling',
  routes: [],
  errors: [],
};
try {
  for (const route of ['/', '/insights', '/articles/beyond-ai-literacy', '/projects', '/about']) {
    await fetch(base + route); // Initialize database and warm the route before measurement.
    const samples = [];
    for (let run = 0; run < 3; run++) {
      const context = await browser.newContext({
        viewport: { width: 390, height: 844 },
        reducedMotion: 'reduce',
      });
      const page = await context.newPage();
      page.on('pageerror', (e) => report.errors.push({ route, message: e.message }));
      await page.addInitScript(() => {
        window.__perf = { lcp: 0, cls: 0, longTasks: 0 };
        for (const type of ['largest-contentful-paint', 'layout-shift', 'longtask'])
          new PerformanceObserver((list) => {
            for (const e of list.getEntries()) {
              if (type === 'largest-contentful-paint') window.__perf.lcp = e.startTime;
              if (type === 'layout-shift' && !e.hadRecentInput) window.__perf.cls += e.value;
              if (type === 'longtask') window.__perf.longTasks += e.duration;
            }
          }).observe({ type, buffered: true });
      });
      const response = await page.goto(base + route, { waitUntil: 'networkidle' });
      await page.waitForTimeout(600);
      samples.push(
        await page.evaluate(() => {
          const nav = performance.getEntriesByType('navigation')[0];
          const resources = performance.getEntriesByType('resource');
          return {
            ttfb: Math.round(nav.responseStart - nav.requestStart),
            lcp: Math.round(window.__perf.lcp),
            cls: window.__perf.cls,
            longTasks: Math.round(window.__perf.longTasks),
            htmlBytes: nav.encodedBodySize,
            resourceBytes: resources.reduce((s, r) => s + r.encodedBodySize, 0),
            jsBytes: resources
              .filter((r) => r.initiatorType === 'script')
              .reduce((s, r) => s + r.encodedBodySize, 0),
            imageBytes: resources
              .filter((r) => r.initiatorType === 'img' || r.name.includes('/_next/image'))
              .reduce((s, r) => s + r.encodedBodySize, 0),
            requests: resources.length,
            rscRequests: resources.filter((r) => r.name.includes('_rsc=')).length,
            overflow: document.documentElement.scrollWidth > innerWidth,
            resources: resources.map((r) => ({
              url: r.name,
              bytes: r.encodedBodySize,
              type: r.initiatorType,
            })),
          };
        }),
      );
      if (response.status() !== 200) report.errors.push({ route, status: response.status() });
      await context.close();
    }
    const median = {};
    for (const key of [
      'ttfb',
      'lcp',
      'cls',
      'longTasks',
      'htmlBytes',
      'resourceBytes',
      'jsBytes',
      'imageBytes',
      'requests',
      'rscRequests',
    ])
      median[key] = samples.map((s) => s[key]).sort((a, b) => a - b)[1];
    report.routes.push({ route, median, samples });
    console.log(route, JSON.stringify(median));
  }
} finally {
  await browser.close();
}
await writeFile(`docs/performance/${label}.json`, JSON.stringify(report, null, 2) + '\n');
console.log('Errors:', report.errors);
if (report.errors.length || report.routes.some((r) => r.samples.some((s) => s.overflow)))
  process.exitCode = 1;
