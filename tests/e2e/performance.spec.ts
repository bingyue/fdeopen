import { test, expect } from '@playwright/test';

test('public navigation prefetches only after intent and still works on click', async ({
  page,
}) => {
  const requests: string[] = [];
  page.on('request', (request) => {
    if (request.url().includes('_rsc=')) requests.push(request.url());
  });
  await page.goto('/projects', { waitUntil: 'networkidle' });
  const insights = page
    .locator('.desktop-nav')
    .getByRole('link', { name: '前线观察', exact: true });
  expect(requests.filter((url) => new URL(url).pathname === '/insights')).toHaveLength(0);
  await insights.hover();
  await expect.poll(() => requests.some((url) => new URL(url).pathname === '/insights')).toBe(true);
  await insights.click();
  await expect(page).toHaveURL(/\/insights$/);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('a resting page does not repeatedly reload', async ({ page }) => {
  const documents: string[] = [];
  page.on('request', (request) => {
    if (request.isNavigationRequest() && request.frame() === page.mainFrame())
      documents.push(request.url());
  });
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(5000);
  expect(documents).toHaveLength(1);
});
