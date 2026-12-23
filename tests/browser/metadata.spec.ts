import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

for (const path of [
  '/',
  '/about/',
  '/publications/',
  '/work/',
  '/tech-signal/',
  '/work/papert-mindstorms-construcionismo-aprendizagem-criativa/',
  '/work/learnchain-educacao-festival-ufrj-2024/',
  '/work/ia-personalizacao-educacao/',
]) {
  test(`metadata remains in the parsed document head on ${path}`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator('head > meta[name="description"]')).toHaveCount(1);
    await expect(page.locator('head > meta[name="description"]')).toHaveAttribute('content', /\S/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
    await expect(page.locator('head > meta[property="og:locale"]')).toHaveAttribute('content', 'pt_BR');
    await expect(page.locator('head > link[rel="canonical"]')).toHaveAttribute('href', 'https://www.dcesares.dev' + path);
    await expect(page.locator('head > meta[property="og:title"]')).toHaveCount(1);
    await expect(page.locator('head > title')).toHaveCount(1);
    await expect(page.locator('body vercel-speed-insights')).toHaveCount(1);
    await expect(page.locator('head vercel-speed-insights')).toHaveCount(0);
  });
}

test('the Person JSON-LD matches the role in PROFILE.md and does not claim a finished UFRJ degree', async ({ page }) => {
  const profile = readFileSync(new URL('../../design-system/PROFILE.md', import.meta.url), 'utf8');
  const role = profile.match(/\*\*Current role \(pt-BR\):\*\*\s*(.+)/)?.[1]?.trim();
  expect(role).toBeTruthy();

  await page.goto('/');
  const person = await page.evaluate(() => {
    for (const script of document.querySelectorAll('script[type="application/ld+json"]')) {
      const data = JSON.parse(script.textContent ?? 'null');
      const node = (Array.isArray(data) ? data : [data]).find((item) => item?.['@type'] === 'Person');
      if (node) return node;
    }
    return null;
  });
  expect(person).not.toBeNull();
  expect(person.jobTitle).toBe(role);
  expect(role!.endsWith(person.worksFor.name)).toBe(true);
  expect(JSON.stringify(person.alumniOf ?? [])).not.toMatch(/UFRJ/);
  await expect(page.locator('head > meta[name="description"]')).toHaveAttribute('content', /desenvolvedor/);
  await expect(page.locator('head > meta[name="description"]')).not.toHaveAttribute('content', /construtor/);
});


for (const [path, type] of [
  ['/blog/base64-encoder-decoder/', 'BlogPosting'],
  ['/work/papert-mindstorms-construcionismo-aprendizagem-criativa/', 'CreativeWork'],
]) {
  test(`${type} identifies the visible author and license`, async ({ page }) => {
    await page.goto(path);
    const entry = await page.locator('head script[type="application/ld+json"]').evaluateAll(
      (scripts, type) => scripts.map((script) => JSON.parse(script.textContent!)).find((node) => node['@type'] === type),
      type,
    );
    const byline = page.locator('main a[rel~="author"]');
    await expect(byline).toBeVisible();
    await expect(byline).toHaveText(entry.author.name);
    await expect(byline).toHaveAttribute('href', '/about/');
    expect(entry.author.url).toBe(new URL('/about/', entry.url).href);
    expect(entry.author['@id']).toBe(entry.author.url + '#person');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', entry.url);
    await expect(page.locator('footer a[rel~="license"]')).toHaveAttribute('href', entry.license);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /max-image-preview:large/);
  });
}

test('profile links and the machine-readable identity agree', async ({ page }) => {
  await page.goto('/about/');
  const nodes = await page.locator('head script[type="application/ld+json"]').evaluateAll(
    (scripts) => scripts.map((script) => JSON.parse(script.textContent!)),
  );
  const people = nodes.filter((node) => node['@type'] === 'Person');
  expect(people).toHaveLength(1);
  const [person] = people;
  expect(person['@id']).toBe('https://www.dcesares.dev/about/#person');
  expect(person.sameAs).toEqual(expect.arrayContaining([
    'https://art.dcesares.dev/',
    'https://www.instagram.com/idcesares/',
    'https://www.instagram.com/dcesares.art/',
    'https://github.com/idcesares',
    'https://www.linkedin.com/in/isaacdcesares',
    'https://www.youtube.com/@idcesares/',
    'https://twitter.com/idcesares',
    'https://orcid.org/0000-0002-4048-1561',
    'https://lattes.cnpq.br/7316333885330908',
  ]));
  expect(person.identifier.map((id: { propertyID: string }) => id.propertyID)).toEqual(['ORCID', 'Lattes']);
  const profile = nodes.find((node) => node['@type'] === 'ProfilePage');
  expect(profile.mainEntity['@id']).toBe(person['@id']);
  expect(profile.url).toBe(person.url);
  const links = await page.locator('footer a[rel~="me"]').evaluateAll((anchors) => anchors.map((a) => a.getAttribute('href')));
  expect(links.sort()).toEqual(person.sameAs.sort());
});

test('both AI guides respect the content license', async ({ request }) => {
  for (const path of ['/llms.txt', '/llms-full.txt']) {
    const response = await request.get(path);
    expect(response.ok()).toBe(true);
    const body = await response.text();
    expect(body).toContain('https://creativecommons.org/licenses/by-nc/4.0/');
    expect(body).not.toContain('Uso comercial: Permitido');
    if (path === '/llms-full.txt') expect(body).toContain('/blog/base64-encoder-decoder/');
  }
});

test('the art project credits the canonical portfolio identity', async ({ page }) => {
  await page.goto('/dev/#creative');
  const work = await page.locator('head script[type="application/ld+json"]').evaluateAll(
    scripts => scripts.map(script => JSON.parse(script.textContent!)).find(node => node.url === 'https://art.dcesares.dev/'),
  );
  expect(work['@type']).toBe('ImageGallery');
  expect(work.image).toBe('https://www.dcesares.dev/assets/art-gallery.webp');
  expect(work.creator).toEqual({ '@id': 'https://www.dcesares.dev/about/#person' });
  await expect(page.locator('#project-art h3')).toHaveText(work.name);
  await expect(page.locator('#project-art .mp-card__body')).toHaveText(work.description);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://www.dcesares.dev/dev/');
});
