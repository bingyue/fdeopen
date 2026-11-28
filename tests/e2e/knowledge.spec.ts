import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { knowledgeEntries, knowledgePath } from '../../src/lib/knowledge/content';

test('knowledge answers are visible without JavaScript and match their structured data', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  try {
    const page = await context.newPage();
    expect((await page.goto('/knowledge'))?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('.knowledge-card')).toHaveCount(8);
    for (const entry of knowledgeEntries) {
      expect((await page.goto(knowledgePath(entry.slug)))?.status()).toBe(200);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(entry.question);
      for (const id of ['answer', 'explanation', 'evidence', 'links'])
        await expect(page.locator('#' + id)).toBeVisible();
      await expect(page.locator('#answer p')).toHaveText(entry.answer);
      const schema = JSON.parse(
        (await page.locator('.knowledge-page script[type="application/ld+json"]').textContent())!,
      );
      expect(
        schema['@graph'].find((node: { '@type': string }) => node['@type'] === 'FAQPage')
          .mainEntity[0].acceptedAnswer.text,
      ).toBe(entry.answer);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        'href',
        baseURL + knowledgePath(entry.slug),
      );
    }
    const missing = await page.goto('/knowledge/does-not-exist');
    expect(missing?.status()).toBe(404);
    await expect(page.locator('meta[name="robots"][content*="noindex"]').first()).toHaveCount(1);
  } finally {
    await context.close();
  }
});

test('knowledge navigation, accessibility and narrow screens', async ({ page }) => {
  await page.goto('/knowledge');
  await page.locator('.desktop-nav summary').click();
  await expect(
    page.locator('.desktop-nav').getByRole('link', { name: '知识百科', exact: true }),
  ).toBeVisible();
  await page.keyboard.press('Escape');
  for (const path of ['/knowledge', '/knowledge/what-is-fde']) {
    await page.goto(path);
    const results = await new AxeBuilder({ page })
      .include('.knowledge-page')
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();
    expect(results.violations).toEqual([]);
  }
  for (const width of [390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    for (const path of ['/knowledge', '/knowledge/what-is-fde']) {
      await page.goto(path);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
        true,
      );
    }
  }
});
