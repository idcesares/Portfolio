import { expect, test, type Page } from '@playwright/test';

test.use({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });

test('the consent prompt leaves keyboard focus visible on first visit', async ({ page }) => {
  await page.goto('/');
  const card = page.locator('.cc-card[data-visible]');
  await expect(card).toBeVisible();
  const link = page.getByRole('link', { name: /Ler o blog/ }).first();
  for (let i = 0; i < 20 && !await link.evaluate(el => el === document.activeElement); i++) {
    await page.keyboard.press('Tab');
  }
  await expect(link).toBeFocused();
  await expect.poll(() => link.evaluate(el =>
    el.getBoundingClientRect().bottom < document.querySelector('.cc-card')!.getBoundingClientRect().top
  )).toBe(true);
  await expect(link).toBeInViewport({ ratio: 1 });
});

async function dismissConsent(page: Page) {
  await page.addInitScript(() => localStorage.setItem('cookie-consent', 'denied'));
}

test('the classroom example carries the chosen resource into the lesson prompt', async ({ page }) => {
  await dismissConsent(page);
  await page.goto('/');
  const activity = page.locator('[data-activity]:visible');
  await expect(activity).toContainText('duas notícias');
  await page.getByRole('radio', { name: 'Papel' }).press('ArrowRight');
  await expect(activity).toContainText('fonte original');
  // The pill's label is what a pointer reaches; the native radio sits behind it.
  await page.locator('.theme-feature label', { hasText: 'Projetor' }).click();
  await expect(page.getByRole('radio', { name: 'Projetor' })).toBeChecked();
  await expect(activity).toContainText('manchete');
  await page.getByRole('link', { name: 'Montar o pedido à IA' }).click();
  await expect(page).toHaveURL(/\/temas\/ia-na-educacao\/\?recurso=projetor#simulador$/);
  await expect(page.locator('#lesson-recursos')).toHaveValue('Projetor e computador do professor');
  const result = page.locator('[data-prompt-part="recursos"]');
  await expect(result).toContainText('Projetor');
  await page.locator('#lesson-recursos').selectOption({ index: 0 });
  await expect(result).toContainText('Dois textos impressos');
  await page.goto('/temas/ia-na-educacao/?recurso=desconhecido#simulador');
  await expect(result).toContainText('Dois textos impressos');
});

test('without scripts all three classroom activities remain readable', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false });
  try {
    await page.goto('/');
    await expect(page.locator('[data-activity]:visible')).toHaveCount(3);
    // The project questions further down keep their radios: they work without scripts.
    await expect(page.locator('.theme-feature').getByRole('radio')).toHaveCount(0);
    await page.getByRole('link', { name: 'Montar o pedido à IA' }).click();
    await expect(page.locator('[data-prompt-part="recursos"]')).toContainText('Dois textos impressos');
  } finally {
    await page.close();
  }
});

test('mobile nav exposes the active destination and scrolls both ways', async ({ page }) => {
  await dismissConsent(page);
  await page.goto('/contact/');
  const nav = page.locator('.mp-navbar__nav');
  const previous = nav.getByLabel('Mostrar links anteriores');
  const next = nav.getByLabel('Mostrar próximos links');
  // Seven links take three pages of three: two presses go from one end to the other.
  await expect(nav.locator('[aria-current]')).toBeInViewport({ ratio: 1 });
  await previous.click();
  await previous.click();
  await expect(nav.getByText('Início')).toBeInViewport({ ratio: 1 });
  await expect(previous).toBeDisabled();
  await next.click();
  await next.click();
  await expect(nav.getByText('Contato')).toBeInViewport({ ratio: 1 });
  await expect(next).toBeDisabled();
  // Just below 390px, rounding the widest label used to drop a whole slot.
  await page.setViewportSize({ width: 375, height: 812 });
  await page.evaluate(() => document.fonts.ready);
  await previous.click();
  await previous.click();
  await expect(nav.getByText('Início')).toBeInViewport({ ratio: 1 });
  await expect(nav.getByText('Pesquisa')).toBeInViewport({ ratio: 1 });
});

for (const path of ['/work/', '/blog/']) {
  test(`filters survive article navigation and reset from zero results on ${path}`, async ({ page }) => {
    await dismissConsent(page);
    await page.goto(path + '?ref=nav');
    const field = page.locator('#local-search');
    await field.fill(path === '/work/' ? 'blockchain' : 'IA');
    await page.locator('#sort-select').selectOption('oldest');
    const filtered = page.url();
    const items = page.locator('[data-filterable-item]:visible');
    const count = await items.count();
    await items.first().locator('a').first().click();
    await page.waitForURL(url => url.pathname !== path);
    await page.goBack();
    await expect(page).toHaveURL(filtered);
    await expect(items).toHaveCount(count);
    await expect(page.locator('#sort-select')).toHaveValue('oldest');
    await field.fill('zzzzzzz');
    await expect(page.getByRole('status')).toContainText('Tente outra palavra');
    await page.getByText('Limpar filtros').click();
    await expect(field).toBeFocused();
    await expect(page).toHaveURL(path + '?ref=nav');
    await expect(items.first()).toBeVisible();
    await page.locator('#advanced-toggle').click();
    const category = page.locator('#category-select');
    await category.selectOption({ index: 1 });
    const tag = await category.inputValue();
    await page.reload();
    await expect(category).toBeVisible();
    await expect(category).toHaveValue(tag);
  });
}

test('search retries the same query and exposes results past the first eight', async ({ page }) => {
  await dismissConsent(page);
  let attempts = 0;
  await page.route('**/search-data.json', async route => {
    if (++attempts === 1) {
      await new Promise(resolve => setTimeout(resolve, 500));
      return route.fulfill({ status: 503 });
    }
    return route.continue();
  });
  await page.goto('/');
  await page.keyboard.press('/');
  await page.locator('#search-topics').getByText('Educação').click();
  await expect(page.locator('#search-status')).toContainText('Carregando');
  await page.getByText('Tentar novamente').click();
  await expect(page.locator('#search-input')).toHaveValue('Educação');
  await expect(page.locator('#search-status')).toContainText('8 de ');
  await page.getByText('Mostrar mais resultados').click();
  await expect(page.locator('.search-result-item').nth(8)).toBeFocused();
  await page.locator('#search-input').fill('zzzzzzzzzz');
  await expect(page.locator('#search-status')).toContainText('Nada encontrado');
  await expect(page.locator('#search-more')).toBeHidden();
});

test('project demos land below the navbar and lead to working controls', async ({ page }) => {
  await dismissConsent(page);
  await page.goto('/dev/');
  await page.getByText('Ver o Padline em dupla').click();
  await expect(page.locator('#demonstracao')).toBeInViewport();
  await expect(page.locator('#demonstracao button')).toBeEnabled();
  await page.goBack();
  await page.getByText('Simular um pedido ao Prof. GPT').click();
  const heading = page.locator('#lesson-prompt-title');
  await expect(heading).toBeInViewport({ ratio: 1 });
  expect(await heading.evaluate(el => el.getBoundingClientRect().top))
    .toBeGreaterThan(await page.locator('.mp-navbar').evaluate(el => el.getBoundingClientRect().bottom));
  await page.locator('#lesson-turma').selectOption({ index: 1 });
  await expect(page.locator('[data-prompt-part="turma"]')).toContainText('9º ano');
  await expect(page.locator('main a[href^="/blog/"]')).toHaveCount(4);
  await expect(page.locator('main a[href="/blog/ferramentas-criar-imagens-ia/"]')).toBeVisible();
  await expect(page.locator('main a[href="/blog/guia-pratico-criar-imagens-ia/"]')).toBeVisible();
  await page.getByText('Converse comigo sobre uma formação').click();
  await expect(page).toHaveURL(/\/contact\/$/);
});

for (const width of [320, 390, 1440]) {
  test(`Art is reachable through the project index and home at ${width}px`, async ({ page }) => {
    await dismissConsent(page);
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const creative = page.locator('main a[href="/dev/#creative"]');
    await expect(creative).toBeVisible();
    await page.getByRole('link', { name: 'Ver projetos', exact: true }).click();
    await expect(page).toHaveURL(/\/dev\/$/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Projetos em código');
    const index = page.getByRole('navigation', { name: 'Trilhas de projetos' });
    await index.getByRole('link', { name: 'Área criativa' }).press('Enter');
    await expect(page).toHaveURL(/\/dev\/#creative$/);
    await expect(page.locator('#creative-title')).toBeInViewport({ ratio: 1 });
    const project = page.locator('#creative #project-art');
    await expect(project.getByRole('heading')).toBeInViewport();
    const snapshot = project.getByRole('img', { name: /roda de samba/i });
    await expect(snapshot).toBeVisible();
    await expect(snapshot).toHaveAttribute('src', '/assets/art-gallery.webp');
    await expect.poll(() => snapshot.evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    const site = project.locator('a[href="https://art.dcesares.dev/"]');
    await expect(site).toBeVisible();
    await expect(site).toHaveAttribute('rel', /noopener/);
    await expect(project.getByRole('link', { name: /@dcesares\.art/ })).toHaveAttribute('href', 'https://www.instagram.com/dcesares.art/');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await page.goto('/');
    await creative.click();
    await expect(project.getByRole('heading')).toBeInViewport();
  });
}

test('searching the Art domain opens its project card', async ({ page }) => {
  await dismissConsent(page);
  await page.goto('/');
  await page.getByRole('button', { name: 'Abrir busca', exact: true }).click();
  await page.getByRole('searchbox').fill('art.dcesares.dev');
  await page.locator('.search-result-item[href="/dev/#project-art"]').click();
  await expect(page.locator('#project-art h3')).toBeInViewport();
});
