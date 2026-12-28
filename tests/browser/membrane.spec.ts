import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

// Every page template on the site, as the Membrane suite does for its own pages.
const PAGES = [
  '/',
  '/about/',
  '/research/',
  '/blog/',
  '/work/',
  '/temas/',
  '/temas/ia-na-educacao/',
  '/temas/aprendizagem-criativa/',
  '/dev/',
  '/contact/',
  '/tech-signal/',
  '/deals/',
  '/meme/',
  '/blog/base64-encoder-decoder/',
  '/blog/the-membrane/',
  '/work/papert-mindstorms-construcionismo-aprendizagem-criativa/',
  '/rota-que-nao-existe/',
];

// Keep the cookie card and the dev overlay out of page-level checks.
test.beforeEach(async ({ context }) => {
  await context.addInitScript(() => {
    try { localStorage.setItem('cookie-consent', 'denied'); } catch { /* Storage is optional. */ }
  });
});

async function open(page: Page, path: string) {
  await page.goto(path, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => document.fonts.status === 'loaded');
}

for (const theme of ['light', 'dark'] as const) {
  for (const path of PAGES) {
    test(`axe: ${path} in ${theme} mode has no WCAG A/AA violations`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' });
      await open(page, path);
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .exclude('astro-dev-toolbar')
        // Third-party video embeds are outside the site's control.
        .exclude('iframe')
        .analyze();
      const violations = results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`);
      expect(violations).toEqual([]);
    });
  }
}

for (const path of PAGES) {
  test(`${path} has no horizontal overflow at phone width`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await open(page, path);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test('fonts are the Membrane self-hosted files, with no third-party font requests', async ({ page }) => {
  const fontRequests: string[] = [];
  page.on('request', (request) => {
    if (request.resourceType() === 'font' || /fonts\.(googleapis|gstatic)\.com/.test(request.url())) fontRequests.push(request.url());
  });
  await open(page, '/blog/base64-encoder-decoder/');
  const families = await page.evaluate(() =>
    [...document.fonts].filter((face) => face.status === 'loaded').map((face) => face.family.replace(/"/g, '')),
  );
  expect(families).toEqual(expect.arrayContaining(['Fraunces', 'Instrument Sans']));
  expect(fontRequests.length).toBeGreaterThan(0);
  for (const url of fontRequests) expect(new URL(url).origin).toBe(new URL(page.url()).origin);
  // The metric-matched fallbacks stay in every stack.
  const stack = await page.evaluate(() => getComputedStyle(document.body).fontFamily);
  expect(stack).toContain('Instrument Sans Fallback');
});

test('the library is the global layer: components render with Membrane styles', async ({ page }) => {
  await open(page, '/');
  await expect(page.locator('.mp-navbar')).toHaveCSS('position', 'sticky');
  await expect(page.locator('.mp-navbar__link[aria-current="page"]')).toHaveText('Início');
  await expect(page.locator('.mp-button').first()).toHaveCSS('border-radius', /\d+px/);
  expect(await page.evaluate(() => typeof window.MembranePalette?.toast)).toBe('function');
});

test('theme toggle follows the OS until pressed, then persists the choice', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await open(page, '/');
  const html = page.locator('html');
  const toggle = page.getByRole('button', { name: 'Tema escuro', exact: true });
  await expect(html).not.toHaveAttribute('data-theme', /.+/);
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await toggle.click();
  await expect(html).toHaveAttribute('data-theme', 'light');
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await page.reload();
  await expect(html).toHaveAttribute('data-theme', 'light');
});

test('project artwork follows the theme and real covers take precedence', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await open(page, '/dev/');

  const research = page.locator('#project-greenrisk .mp-card__media');
  const product = page.locator('#project-fetchpath .mp-card__media');
  await expect(research).toHaveAttribute('aria-hidden', 'true');
  await expect(research).toHaveCSS('background-image', /field-notes-dark\.svg/);
  await expect(product).toHaveCSS('background-image', /passage-dark\.svg/);

  await page.getByRole('button', { name: 'Tema escuro', exact: true }).click();
  await expect(research).toHaveCSS('background-image', /field-notes-light\.svg/);
  await expect(product).toHaveCSS('background-image', /passage-light\.svg/);

  const cover = page.locator('#project-membrane-design-system .mp-card__media');
  await expect(cover).toHaveCSS('background-image', 'none');
  await expect(cover.locator('img')).toHaveAttribute('src', '/assets/blog_imgs/membrane-palette.webp');
});

test('the homepage Passage artwork follows the theme and keeps the portrait separate', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.emulateMedia({ colorScheme: 'dark' });
  await open(page, '/');

  const artwork = page.locator('.home-hero__artwork');
  await expect(artwork).toBeVisible();
  await expect(artwork).toHaveAttribute('aria-hidden', 'true');
  await expect(artwork).toHaveCSS('background-image', /passage-website-left-dark\.svg/);
  await expect(page.getByRole('img', { name: "Retrato de Isaac D'Césares" })).toBeVisible();

  await page.getByRole('button', { name: 'Tema escuro', exact: true }).click();
  await expect(artwork).toHaveCSS('background-image', /passage-website-left-light\.svg/);
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(artwork).toBeHidden();
});

test('the project index jumps to highlights and category sections', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await open(page, '/dev/');

  const index = page.getByRole('navigation', { name: 'Trilhas de projetos' });
  await index.getByRole('link', { name: /Em destaque/ }).press('Enter');
  await expect(page).toHaveURL(/#destaques$/);
  await expect(page.locator('#featured-title')).toBeInViewport();

  await index.getByRole('link', { name: /Produtos e ferramentas/ }).press('Enter');
  await expect(page).toHaveURL(/#product$/);
  await expect(page.locator('#product-title')).toBeInViewport();
});

test('search opens with "/", closes with Escape and returns focus', async ({ page }) => {
  await open(page, '/blog/');
  const dialog = page.getByRole('dialog', { name: 'Busca' });
  await page.locator('body').press('/');
  await expect(dialog).toBeVisible();
  await expect(page.getByRole('searchbox', { name: 'Buscar em posts e projetos' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();

  const button = page.getByRole('button', { name: 'Abrir busca', exact: true });
  await button.click();
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(button).toBeFocused();
});

test('code blocks use the Membrane block and confirm copying with a toast', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await open(page, '/blog/base64-encoder-decoder/');
  const block = page.locator('.mp-code-block').first();
  await expect(block).toHaveAttribute('data-theme', 'dark');
  await expect(block.locator('pre')).toHaveAttribute('tabindex', '0');
  await block.getByRole('button', { name: 'Copiar código' }).click();
  await expect(page.locator('.mp-toast')).toContainText('Código copiado');
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied.length).toBeGreaterThan(0);
});

test('article prompts wrap and copy in full, and Markdown tables use Membrane at phone width', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page, '/work/5-ias-para-estudantes-universitarios-em-2025/');

  const article = page.locator('article.mp-prose');
  const prompts = article.locator('.mp-code-block[data-wrap]');
  await expect(prompts).toHaveCount(5);
  for (const prompt of await prompts.all()) {
    await expect(prompt.getByRole('button', { name: 'Copiar texto' })).toBeVisible();
    const pre = prompt.locator('pre');
    await expect(pre).toHaveCSS('white-space', 'pre-wrap');
    expect(await pre.evaluate((element) => element.scrollWidth - element.clientWidth)).toBeLessThanOrEqual(0);
  }

  const calculator = prompts.filter({ hasText: 'Crie uma calculadora básica' });
  const original = await calculator.locator('code').textContent();
  expect(original).toContain('na parte superior da interface.');
  await calculator.getByRole('button', { name: 'Copiar texto' }).press('Enter');
  await expect(page.locator('.mp-toast')).toContainText('Texto copiado');
  // Windows converts LF to CRLF when writing text to the system clipboard.
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied.replace(/\r\n/g, '\n')).toBe(original);

  await expect(article.locator('.mp-table-wrap > table.mp-table')).toHaveCount(2);
  const region = article.getByRole('region', { name: 'Tabela: Tarefa, Ferramenta, Limite' });
  await expect(region).toHaveAttribute('tabindex', '0');
  const table = region.getByRole('table');
  await expect(table).toHaveCSS('display', 'table');
  await expect(table.getByRole('columnheader', { name: 'Limite' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test('content stays visible when scripts fail to load', async ({ page }) => {
  await page.route('**/*', (route) => (route.request().resourceType() === 'script' ? route.abort() : route.continue()));
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  for (const section of await page.locator('[data-animate]').all()) {
    await expect(section).toHaveCSS('opacity', '1');
  }
});
