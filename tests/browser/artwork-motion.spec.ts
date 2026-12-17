import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('cookie-consent', 'denied'));
  await page.emulateMedia({ reducedMotion: 'no-preference' });
});

test('Passage crosses once, settles and can be replayed from the portrait link', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const artwork = page.locator('.home-hero__artwork');
  const trace = artwork.locator('.art-trace');
  await expect(trace).toHaveCount(0);
  await artwork.hover();
  await expect(trace).toHaveAttribute('aria-hidden', 'true');
  await expect(trace).toHaveAttribute('preserveAspectRatio', 'xMaxYMid slice');
  const [before, middle, after] = await trace.evaluate(svg => {
    const animations = svg.getAnimations({ subtree: true });
    const tip = svg.querySelector('.tip')!;
    const sample = (time: number) => {
      for (const animation of animations) {
        animation.pause();
        animation.currentTime = time;
      }
      const style = getComputedStyle(tip);
      return { stroke: style.stroke, offset: parseFloat(style.strokeDashoffset) };
    };
    const samples = [sample(400), sample(800), sample(1300)];
    animations.forEach(animation => animation.play());
    return samples;
  });
  expect(middle.offset).toBeLessThan(before.offset);
  expect(after.offset).toBeLessThan(middle.offset);
  expect(after.stroke).not.toBe(before.stroke);
  await expect(trace).toHaveCount(0);
  await page.mouse.move(1, 1);
  await page.keyboard.press('Tab');
  await page.locator('.home-hero__crop').focus();
  await expect(trace).toBeVisible();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(trace).toHaveCount(0);
  await artwork.hover();
  await expect(trace).toHaveCount(0);
  await page.mouse.move(1, 1);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await artwork.hover();
  await expect(trace).toBeVisible();
});

test('the four motifs respond on their own paths and leave image covers still', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/dev/', { waitUntil: 'domcontentloaded' });
  for (const [selector, name, lines, rings] of [
    ['.page-hero__art', 'passage', 1, 1],
    ['#project-padline', 'confluence', 3, 1],
    ['#project-greenrisk', 'field-notes', 1, 2],
    ['#project-prof-gpt', 'learning-loop', 1, 0],
  ] as const) {
    const host = page.locator(selector);
    await host.hover();
    const trace = host.locator('[data-trace="' + name + '"]');
    await expect(trace.locator('.route')).toHaveCount(lines);
    await expect(trace.locator('circle')).toHaveCount(rings);
    await expect(trace).toHaveCSS('pointer-events', 'none');
  }
  const photo = page.locator('#project-membrane-design-system');
  await photo.hover();
  await expect(photo.locator('.art-trace')).toHaveCount(0);
});

test('work artwork preserves the stretched link and the accessible cover', async ({ page }) => {
  await page.goto('/work/', { waitUntil: 'domcontentloaded' });
  const card = page.locator('.content-preview__artwork').first();
  await card.hover({ force: true });
  await expect(card.locator('.art-trace')).toHaveAttribute('preserveAspectRatio', 'xMidYMid slice');
  await card.click({ force: true });
  await expect(page).toHaveURL(/impacto-da-blockchain-na-educacao/);
  const cover = page.getByRole('img', { name: /ciclo de aprendizagem/ });
  await cover.hover();
  await expect(cover.locator('[data-trace="learning-loop"]')).toBeVisible();
});

test.describe('on a phone', () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 844 } });

  test('a tap plays the artwork without adding a tab stop', async ({ page }) => {
    await page.goto('/dev/', { waitUntil: 'domcontentloaded' });
    const art = page.locator('#project-greenrisk [data-artwork]');
    await art.tap();
    await expect(art.locator('.art-trace')).toBeVisible();
    await expect(art).not.toHaveAttribute('tabindex', /.+/);
    await expect(page.locator('.page-hero__art')).toBeHidden();
  });
});
