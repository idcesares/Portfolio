import { expect, test } from '@playwright/test';

// Foldable screens: the old and current outer screens, and the inner screens opened flat.
const sizes = [
  { width: 280, height: 653 },
  { width: 344, height: 882 },
  { width: 412, height: 960 },
  { width: 690, height: 840 },
  { width: 882, height: 1104 },
  { width: 984, height: 1092 },
];

for (const viewport of sizes) {
  test(`about and research fit a ${viewport.width} px foldable screen`, async ({ page }) => {
    await page.setViewportSize(viewport);
    for (const path of ['/about/', '/research/']) {
      await page.goto(path);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport.width);
    }

    // The chapter index sits right under the navbar, whatever its height at this width.
    await page.goto('/about/');
    await page.locator('#talks').scrollIntoViewIfNeeded();
    await page.evaluate(() => window.scrollBy(0, 200));
    const [navBottom, indexTop] = await page.evaluate(() => [
      document.querySelector('.mp-navbar')!.getBoundingClientRect().bottom,
      document.querySelector('.about-index')!.getBoundingClientRect().top,
    ]);
    expect(Math.abs(navBottom - indexTop)).toBeLessThanOrEqual(1);

    // Above the narrow layout, the seven links stay on one line.
    if (viewport.width > 768) {
      const rows = await page.locator('.mp-navbar__links > li').evaluateAll((items) =>
        new Set(items.map((item) => Math.round(item.getBoundingClientRect().top))).size,
      );
      expect(rows).toBe(1);
    }
  });
}

for (const viewport of sizes) {
  test(`the Membrane post and the projects page fit a ${viewport.width} px foldable screen`, async ({ page }) => {
    await page.setViewportSize(viewport);
    for (const path of ['/blog/the-membrane/', '/dev/']) {
      await page.goto(path);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport.width);
    }
  });
}
