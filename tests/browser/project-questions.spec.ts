import { expect, test } from '@playwright/test';

test.use({ javaScriptEnabled: false });

test('each featured question brings its drawing and its links, without scripts', async ({ page }) => {
  await page.goto('/');
  const figure = page.locator('.project-questions');
  const shown = figure.locator('.mp-figure__reading > :visible');
  const drawing = figure.locator('svg [data-view]:visible');

  await expect(shown).toHaveCount(1);
  await expect(shown).toContainText('segunda leitura');
  await expect(drawing).toHaveAttribute('data-view', '1');

  await figure.getByRole('radio', { name: 'GreenRisk' }).press('ArrowRight');
  await expect(figure.getByRole('radio', { name: 'Padline' })).toBeChecked();
  await expect(shown).toContainText('só com um link');
  await expect(drawing).toHaveAttribute('data-view', '2');
  await expect(shown.getByRole('link', { name: 'Sobre o projeto Padline' })).toHaveAttribute('href', '/dev/#project-padline');

  await figure.locator('label', { hasText: 'The Membrane' }).click();
  await expect(shown).toContainText('vira mapa');
  await expect(drawing).toHaveAttribute('data-view', '3');
  await expect(figure.getByRole('link')).toHaveCount(2);
});

test('choosing a question never moves the page', async ({ page }) => {
  for (const width of [280, 412, 984]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const figure = page.locator('.project-questions');
    const height = () => figure.evaluate((el) => el.getBoundingClientRect().height);
    const before = await height();
    for (const name of ['Padline', 'The Membrane', 'GreenRisk']) {
      await figure.locator('label', { hasText: name }).click();
      expect(await height()).toBe(before);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
});
