import { expect, test, type Page } from '@playwright/test';

const POST = '/blog/the-membrane/';

test.beforeEach(async ({ context }) => {
  await context.addInitScript(() => {
    try { localStorage.setItem('cookie-consent', 'denied'); } catch { /* Storage is optional. */ }
  });
});

async function arcReading(page: Page) {
  return page.locator('#o-mesmo-arco .arc-demo__reading:visible').innerText();
}

test('the arc changes its reading with the keyboard', async ({ page }) => {
  await page.goto(POST);
  const arc = page.locator('#o-mesmo-arco');
  await expect(arc.getByRole('radio', { name: 'Só o arco' })).toBeChecked();
  expect(await arcReading(page)).toContain('Ainda não dá para saber');

  await arc.getByRole('radio', { name: 'Só o arco' }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(arc.getByRole('radio', { name: 'Ondas' })).toBeChecked();
  expect(await arcReading(page)).toContain('sol se pondo');
  await expect(arc.locator('svg [data-view="2"]')).toHaveCSS('visibility', 'visible');
  await expect(arc.locator('svg [data-view="3"]')).toHaveCSS('visibility', 'hidden');

  await page.keyboard.press('ArrowRight');
  expect(await arcReading(page)).toContain('guarda-chuva');
  await expect(arc.locator('svg [data-view="3"]')).toHaveCSS('visibility', 'visible');
  await expect(arc.locator('svg [data-view="2"]')).toHaveCSS('visibility', 'hidden');
});

test('the arc moves on each choice and settles complete, with rain stopping on it', async ({ page }) => {
  await page.goto(POST);
  const arc = page.locator('#o-mesmo-arco');
  await arc.scrollIntoViewIfNeeded();
  await arc.getByText('Chuva', { exact: true }).click();
  expect(await arc.evaluate((el) => el.getAnimations({ subtree: true }).length)).toBeGreaterThan(0);
  await expect.poll(() => arc.evaluate((el) => el.getAnimations({ subtree: true }).length), { timeout: 8000 }).toBe(0);
  await expect(arc.locator('.arc-demo__handle')).toHaveCSS('opacity', '1');
  // Nothing falls under the arc: every drop between its ends stops above it.
  const under = await arc.locator('.arc-demo__drop').evaluateAll((drops) =>
    drops.filter((drop) => {
      const box = (drop as SVGGraphicsElement).getBBox();
      const x = box.x;
      return x > 150 && x < 330 && box.y + box.height > 190 - Math.sqrt(Math.max(0, 8100 - (x - 240) ** 2));
    }).length,
  );
  expect(under).toBe(0);
});

test('on the sea the sun ends flush with the horizon, with nothing below it', async ({ page }) => {
  await page.goto(POST);
  const arc = page.locator('#o-mesmo-arco');
  const line = arc.locator('.arc-demo__arc');
  await expect(line).toHaveCSS('stroke-linecap', 'round');
  await arc.getByText('Ondas', { exact: true }).click();
  // The ends are cut flat at the horizon, also while the sun is still rising.
  await expect(line).toHaveCSS('stroke-linecap', 'butt');
  await expect(arc.locator('.arc-demo__passage')).toHaveCSS('stroke-linecap', 'butt');
  await expect(arc.locator('.arc-demo__light')).toHaveCount(0);
  await arc.getByText('Só o arco', { exact: true }).click();
  await expect(line).toHaveCSS('stroke-linecap', 'round');
});

test('the arc times its gestures from the tokens, also as the minified build writes them', async ({ page }) => {
  await page.goto(POST);
  const arc = page.locator('#o-mesmo-arco');
  await arc.scrollIntoViewIfNeeded();
  // The production CSS rewrites 600ms as .6s and 400ms as .4s. The gestures must last as long either way.
  for (const [slower, slow] of [['600ms', '400ms'], ['.6s', '.4s']]) {
    await arc.evaluate((el, [a, b]) => { el.style.setProperty('--duration-slower', a); el.style.setProperty('--duration-slow', b); }, [slower, slow]);
    await arc.getByText('Só o arco', { exact: true }).click();
    await arc.getByText('Ondas', { exact: true }).click();
    const longest = await arc.evaluate((el) => Math.max(0, ...el.getAnimations({ subtree: true }).map((a) => Number(a.effect?.getTiming().duration) || 0)));
    expect(longest, `with --duration-slower: ${slower}`).toBe(1200);
  }
});

test('one idea switches between image, text and interface', async ({ page }) => {
  await page.goto(POST);
  const demo = page.locator('#mesma-ideia');
  await expect(demo.getByRole('img', { name: /Desenho de uma caminhada/ })).toBeVisible();

  await demo.getByText('Texto', { exact: true }).click();
  await expect(demo.getByText('Na primeira curva do caminho tem uma poça.')).toBeVisible();
  await expect(demo.getByRole('img', { name: /Desenho de uma caminhada/ })).toBeHidden();

  await demo.getByText('Interface', { exact: true }).click();
  const keep = demo.getByRole('checkbox', { name: 'Manter a poça no mapa' });
  await expect(keep).toBeVisible();
  await expect(demo.getByText('O mapa deixa a poça de fora.')).toBeVisible();
  await keep.check();
  await expect(demo.getByText('O mapa guarda a poça perto da primeira curva.')).toBeVisible();
  // Kept, the puddle leaves its corner and sits at the first bend of the route.
  await expect.poll(() => demo.locator('.forms-demo__kept').evaluate((g) => getComputedStyle(g).transform)).toContain('0.8');
  // The map's reading leaves with the map.
  await demo.getByText('Texto', { exact: true }).click();
  await expect(demo.getByText('O mapa guarda a poça perto da primeira curva.')).toBeHidden();
});

test('the puddle crosses from one form to the next, and the walk draws itself again', async ({ page }) => {
  await page.goto(POST);
  const demo = page.locator('#mesma-ideia');
  await demo.scrollIntoViewIfNeeded();
  // In the sentence the puddle is the marked word; on the map it waits beside the route.
  await expect(demo.locator('.forms-demo__word')).toHaveText('poça');
  for (const [view, from] of [['Texto', '.forms-demo__word'], ['Interface', '.forms-demo__landing'], ['Imagem', 'svg path.forms-demo__puddle']] as const) {
    await demo.getByText(view, { exact: true }).click();
    const moving = await demo.locator(from).evaluate((el) => el.getAnimations().length);
    expect(moving, `${view}: the puddle travels`).toBeGreaterThan(0);
    await expect.poll(() => demo.evaluate((el) => el.getAnimations({ subtree: true }).length), { timeout: 8000 }).toBe(0);
  }
  // Straight from the drawing to the map works too.
  await demo.getByText('Interface', { exact: true }).click();
  expect(await demo.locator('.forms-demo__route').evaluate((el) => el.getAnimations().length)).toBeGreaterThan(0);
});

test('the idea panel keeps its height, so the text below never moves', async ({ page }) => {
  for (const width of [280, 412, 984]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(POST);
    const demo = page.locator('#mesma-ideia');
    const caption = demo.locator('figcaption');
    const measure = async () => {
      const box = await demo.boundingBox();
      const cap = await caption.boundingBox();
      return [Math.round(box!.height), Math.round(cap!.y - box!.y)];
    };
    const first = await measure();
    for (const view of ['Texto', 'Interface']) {
      await demo.getByText(view, { exact: true }).click();
      expect(await measure(), `${view} at ${width}px`).toEqual(first);
    }
    await demo.getByRole('checkbox', { name: 'Manter a poça no mapa' }).check();
    expect(await measure(), `ticked at ${width}px`).toEqual(first);
  }
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('both interactions still work', async ({ page }) => {
    await page.goto(POST);
    await page.locator('#o-mesmo-arco').getByText('Chuva', { exact: true }).click();
    expect(await arcReading(page)).toContain('guarda-chuva');
    await page.locator('#mesma-ideia').getByText('Texto', { exact: true }).click();
    await expect(page.getByText('Na primeira curva do caminho tem uma poça.')).toBeVisible();
  });
});

test('with reduced motion the drawings change without transitions and videos do not start', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(POST);
  await page.locator('#o-mesmo-arco').getByText('Ondas', { exact: true }).click();
  expect(await page.locator('#o-mesmo-arco').evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0);
  await expect(page.locator('#mesma-ideia .forms-demo__kept')).toHaveCSS('transition-duration', '0s');
  const video = page.locator('#processo video');
  await video.scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  expect(await video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
});
