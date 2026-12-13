import assert from 'node:assert/strict';

const base = process.env.PREVIEW_URL ?? 'http://127.0.0.1:4321';

async function checkImage(src) {
  const url = new URL(src.replaceAll('&amp;', '&'), base);
  assert.equal(url.origin, new URL(base).origin, `Expected a local image for ${src}`);
  const image = await fetch(url);
  assert.equal(image.status, 200, `Missing preview image at ${url.pathname}`);
  assert.match(image.headers.get('content-type') ?? '', /^image\//);
  assert.ok((await image.arrayBuffer()).byteLength > 0);
}

for (const path of ['/', '/about/', '/blog/', '/work/', '/search-data.json', '/rss.xml', '/sitemap-index.xml']) {
  const response = await fetch(new URL(path, base));
  assert.equal(response.status, 200, `${path} should be available`);
  if (path === '/work/' || path === '/blog/') {
    const listing = await response.text();
    const covers = new Set(Array.from(listing.matchAll(/<img\b[^>]*\ssrc="([^"]+)"/g), match => match[1]));
    assert.ok(covers.size, `Expected covers on ${path}`);
    for (const cover of covers) await checkImage(cover);
  }
  if (path === '/search-data.json') assert.ok((await response.json()).length > 0);
}
assert.equal((await fetch(new URL('/assessment-missing-page/', base))).status, 404);
const html = await (await fetch(base)).text();
const imageSrc = html.match(/<img[^>]*src="([^\"]+)"/)?.[1];
assert.ok(imageSrc?.startsWith('/_astro/') || imageSrc?.startsWith('/_image'), 'The Node preview should use local optimized images');
await checkImage(imageSrc);
console.log('Preview routes, search data, 404, local image optimization and listing covers passed.');
