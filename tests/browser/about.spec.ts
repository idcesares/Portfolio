import { expect, test } from '@playwright/test';

test.use({ javaScriptEnabled: false, viewport: { width: 320, height: 800 } });

test('the angle experiment and credentials work with the keyboard without scripts', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/about/');
  const example = page.getByRole('region', { name: 'O que me move' });
  const result = example.getByRole('status');
  await expect(result).toHaveText('Pentágono', { useInnerText: true });
  await example.getByRole('radio', { name: '72°' }).press('ArrowRight');
  await expect(result).toHaveText('Estrela de cinco pontas', { useInnerText: true });
  // A horizontal SVG line has a zero-height bounding box even with a visible stroke.
  await expect(example.locator('svg line')).toHaveCount(5);
  expect(await example.locator('svg').evaluate(svg => svg.getAnimations({ subtree: true }).length)).toBe(0);
  await example.getByRole('radio', { name: '144°' }).press('ArrowLeft');
  await expect(result).toHaveText('Pentágono', { useInnerText: true });

  // The record and the trajectory are plain text: no script, no disclosure to open.
  const record = page.getByRole('region', { name: 'Em poucas linhas' });
  // The machine-readable record below repeats this sentence, so read the panel itself.
  await expect(record.getByRole('definition').filter({ hasText: 'Mestrando em Ciência da Computação no PPGI/UFRJ' })).toBeVisible();
  const trajectory = page.getByRole('region', { name: 'Trajetória' });
  await expect(trajectory.getByText('Especialização em Inovação em Engenharia de Software')).toBeVisible();

  // The chapter index links to every chapter, and the panel's numbers lead to /research/.
  const index = page.getByRole('navigation', { name: 'Nesta página' });
  for (const link of await index.getByRole('link').all()) {
    const hash = await link.getAttribute('href');
    await expect(page.locator(`section[aria-labelledby="${hash!.slice(1)}"]`)).toHaveCount(1);
  }
  for (const link of await record.getByRole('navigation').getByRole('link').all()) {
    expect(await link.getAttribute('href')).toMatch(/^\/research\/#/);
  }

  // The machine view is a native disclosure that shows the same Person node as the head.
  const machine = record.locator('summary', { hasText: 'Ler a ficha como os buscadores leem' });
  const code = record.locator('pre code');
  await expect(code).toBeHidden();
  await machine.press('Enter');
  await expect(code).toBeVisible();
  const shown = JSON.parse(await code.innerText());
  const published = await page.locator('head script[type="application/ld+json"]').evaluateAll(
    (scripts) => scripts.map((script) => JSON.parse(script.textContent!)).find((node) => node['@type'] === 'Person'),
  );
  expect(shown).toEqual(published);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

test('the five strokes pivot together and can reverse mid-turn', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/about/');
  const example = page.getByRole('region', { name: 'O que me move' });
  const drawing = example.locator('svg');
  const frame = await drawing.evaluate(svg => {
    const lines = [...svg.querySelectorAll('line')];
    const positions = () => lines.map(line => {
      const matrix = line.getCTM()!;
      return [new DOMPoint(), new DOMPoint(line.x2.baseVal.value, 0)].map(p => p.matrixTransform(matrix));
    });
    const distance = (a: DOMPoint, b: DOMPoint) => Math.hypot(a.x - b.x, a.y - b.y);
    const [start, end] = positions()[0];
    const stride = distance(start, end);
    document.querySelector<HTMLInputElement>('#turn-144')!.click();
    for (const animation of svg.getAnimations({ subtree: true })) {
      animation.pause();
      animation.currentTime = Number(animation.effect!.getTiming().duration) / 2;
    }
    const during = positions();
    return {
      stride,
      lengths: during.map(([start, end]) => distance(start, end)),
      gaps: during.slice(1).map(([start], i) => distance(start, during[i][1])),
      opening: distance(during[0][0], during[4][1]),
    };
  });
  expect(frame.opening).toBeGreaterThan(1);
  for (const length of frame.lengths) expect(length).toBeCloseTo(frame.stride);
  for (const gap of frame.gaps) expect(gap).toBeCloseTo(0);
  await example.locator('label', { hasText: '72°' }).click();
  await expect(example.getByRole('radio', { name: '72°' })).toBeChecked();
  await expect.poll(() => drawing.evaluate(svg => svg.getAnimations({ subtree: true }).length)).toBe(0);
  await expect(example.getByRole('status')).toHaveText('Pentágono', { useInnerText: true });
});

test('the gallery opens with the photographs in the same order as the essay', async ({ page }) => {
  await page.goto('/about/');
  const chapter = page.getByRole('region', { name: 'Como olho para o mundo' });
  const link = chapter.getByRole('link', { name: 'Montar outro par de fotos' });
  const url = new URL(await link.evaluate((el: HTMLAnchorElement) => el.href));
  expect(url.origin + url.pathname).toBe('https://art.dcesares.dev/diptych');
  const photos = chapter.getByRole('img');
  await expect(photos).toHaveCount(2);
  for (const [index, side] of ['left', 'right'].entries()) {
    const photo = photos.nth(index);
    await expect(photo).toHaveAttribute('src', `/assets/about/${url.searchParams.get(side)}.webp`);
    await photo.scrollIntoViewIfNeeded();
    await expect.poll(() => photo.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  }
});

test.describe('with scripts', () => {
  // The rest of this file runs without them, and copying needs one.
  test.use({ javaScriptEnabled: true });

  test('the speaker bios are the approved ones and copy as plain text', async ({ page, context, browserName }) => {
    test.skip(browserName !== 'chromium', 'clipboard permissions are Chromium-only here');
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.addInitScript(() => localStorage.setItem('cookie-consent', 'denied'));
    await page.goto('/about/');
    const bio = page.getByRole('region', { name: 'Para me apresentar' });
    const portuguese = bio.locator('figure[lang="pt-BR"]');
    await expect(portuguese.locator('pre code')).toContainText('pesquisador, educador e desenvolvedor');
    await portuguese.getByRole('button', { name: 'Copiar bio, Português' }).click();
    // The click returns before the clipboard is written.
    await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toContain("Isaac D'Césares é pesquisador");
    await expect(bio.getByRole('link', { name: 'Baixar retrato' })).toHaveAttribute('download', 'isaac-dcesares.webp');
  });
});
