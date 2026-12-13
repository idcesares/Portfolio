import { expect, test } from '@playwright/test';

test('work listing prioritizes its first cover and serves covers through the image optimizer', async ({ page }) => {
  await page.goto('/work/', { waitUntil: 'domcontentloaded' });
  const images = page.locator('[data-filterable-item] .mp-card__media img');
  await expect(images.first()).toHaveAttribute('fetchpriority', 'high');
  await expect(images.first()).toHaveAttribute('loading', 'eager');
  await expect(images.nth(1)).not.toHaveAttribute('fetchpriority', /.+/);
  const sources = await images.evaluateAll(els => els.map(el => (el as HTMLImageElement).currentSrc || (el as HTMLImageElement).src));
  const origin = new URL(page.url()).origin;
  expect(sources.filter(src => new URL(src).origin !== origin)).toEqual([]);
});

test('a failed remote cover uses local artwork without announcing the original photo', async ({ page }) => {
  await page.route('**/*', route => {
    const url = decodeURIComponent(route.request().url());
    if (route.request().resourceType() === 'image' && url.includes('ytimg.com')) {
      return route.abort();
    }
    return route.continue();
  });
  await page.goto('/work/');
  const cover = page.locator('img[data-remote-cover]').first();
  await cover.scrollIntoViewIfNeeded();
  await expect(cover).toHaveAttribute('src', '/assets/membrane-visuals/field-notes-light.svg');
  await expect(cover).toHaveAttribute('alt', '');
  await expect.poll(() => cover.evaluate(image => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
});
