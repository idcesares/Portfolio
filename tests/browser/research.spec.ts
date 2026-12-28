import { expect, test } from '@playwright/test';

test.use({ javaScriptEnabled: false, viewport: { width: 320, height: 800 } });

test('the archive filter works without scripts and hides empty years', async ({ page }) => {
  await page.goto('/research/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Pesquisa e publicações');
  await expect(page.getByRole('region', { name: 'Pesquisas ativas' }).getByRole('listitem').first()).toBeVisible();

  const archive = page.getByRole('region', { name: 'O que já publiquei' });
  const entries = archive.locator('.entry');
  const total = await entries.count();
  await expect(archive.locator('.entry:visible')).toHaveCount(total);

  // The tile is the label a pointer reaches; the native radio sits behind it.
  await archive.locator('label', { hasText: 'Artigos e resumos' }).click();
  await expect(archive.getByRole('radio', { name: /Artigos e resumos/ })).toBeChecked();
  const papers = archive.locator('.entry[data-type="paper"]');
  await expect(archive.locator('.entry:visible')).toHaveCount(await papers.count());
  // 2026 has software and talks but no paper, so its heading goes away with them.
  await expect(archive.getByRole('heading', { name: '2026' })).toBeHidden();

  await archive.locator('label', { hasText: 'Tudo' }).click();
  await expect(archive.locator('.entry:visible')).toHaveCount(total);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

test('each paper keeps the anchor its ScholarlyArticle @id points to', async ({ page }) => {
  await page.goto('/research/');
  const ids = await page.locator('head script[type="application/ld+json"]').evaluateAll((scripts) =>
    scripts.map((script) => JSON.parse(script.textContent!)).filter((node) => node['@type'] === 'ScholarlyArticle').map((node) => node['@id'] as string),
  );
  expect(ids.length).toBeGreaterThan(0);
  for (const id of ids) await expect(page.locator(`[id="${new URL(id).hash.slice(1)}"]`)).toHaveCount(1);
});
