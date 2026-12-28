import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('cookie-consent', 'denied'));
});

test('the drawing between the photographs is complete without scripts', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false });
  try {
    await page.goto('/about/');
    const piece = page.locator('.photo-osmosis');
    expect(await piece.locator('.osmosis-thread').count()).toBeGreaterThan(10);
    await expect(piece.getByRole('img')).toHaveCount(2);
    await expect(piece.getByRole('button')).toHaveCount(0);
  } finally {
    await page.close();
  }
});

test('a touch or a key sends a color to look for its match', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/about/');
  const piece = page.locator('.photo-osmosis');
  const status = piece.getByRole('status');
  const first = piece.getByRole('button', { name: 'Chamar uma cor da primeira foto' });
  await expect(status).toBeEmpty();
  await first.click({ position: { x: 20, y: 20 } });
  await expect(status).toContainText('Você chamou um');
  const rings = await piece.locator('.osmosis-ring').count();
  expect(rings).toBeGreaterThan(0);
  await piece.getByRole('button', { name: 'Chamar uma cor da segunda foto' }).press('Enter');
  expect(await piece.locator('.osmosis-ring').count()).toBeGreaterThan(rings);
});

test('the threads cross as the reader arrives and then rest', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/about/');
  const threads = page.locator('.photo-osmosis .osmosis-thread');
  await expect(threads).toHaveCount(0);
  await page.locator('.photo-osmosis__stage').scrollIntoViewIfNeeded();
  await expect.poll(() => threads.count(), { timeout: 10_000 }).toBeGreaterThan(10);
  // A finished thread is one line with no dashes left.
  await expect(page.locator('.photo-osmosis [stroke-dasharray]')).toHaveCount(0, { timeout: 10_000 });
});

for (const width of [280, 412, 984]) {
  test(`the photographs keep their proportions and fit at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/about/');
    for (const photo of await page.locator('.photo-osmosis img').all()) {
      const { width: w, height: h } = (await photo.boundingBox())!;
      expect(w / h).toBeCloseTo(575 / 1024, 1);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}
