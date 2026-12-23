// O PROFILE.md é a autoridade factual sobre o Isaac. Estes testes leem o texto dele
// (nada fixo aqui) e impedem que o SEO (JSON-LD, llms.txt, descrições) volte a
// divergir em silêncio quando o perfil ou o código mudarem.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = (path) => readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8');
const profile = read('design-system/PROFILE.md');
const seo = await import('../../src/utils/seo.ts');

const field = (label) => profile.match(new RegExp(`\\*\\*${label}:\\*\\*\\s*(.+)`))?.[1]?.trim();
const role = field('Current role \\(pt-BR\\)');
const ufrj = field('UFRJ public wording \\(pt-BR\\)');

const personNode = () => seo.getSiteStructuredData(new URL('https://example.com')).find((node) => node['@type'] === 'Person');

test('PROFILE.md states the role and the UFRJ wording these tests compare against', () => {
	assert.ok(role, 'não achei "Current role (pt-BR)" no PROFILE.md');
	assert.ok(ufrj, 'não achei "UFRJ public wording (pt-BR)" no PROFILE.md');
});

test('the JSON-LD job title is the role written in PROFILE.md and the organization closes it', () => {
	assert.equal(seo.AUTHOR_JOB_TITLE, role);
	assert.ok(role.endsWith(seo.AUTHOR_ORG), `"${role}" deveria terminar em "${seo.AUTHOR_ORG}"`);
	const person = personNode();
	assert.equal(person.jobTitle, role);
	assert.equal(person.worksFor.name, seo.AUTHOR_ORG);
});

test('the Person node never lists UFRJ as a finished degree: the master\'s is in progress', () => {
	const person = personNode();
	assert.ok(!(person.alumniOf ?? []).some((school) => /UFRJ/.test(school.name)), 'alumniOf diria que o mestrado terminou');
});

test('llms.txt and the about page repeat the role and the UFRJ wording from PROFILE.md', () => {
	const llms = read('src/pages/llms.txt.ts');
	assert.ok(llms.includes(role), 'llms.txt: cargo diferente do PROFILE.md');
	assert.ok(llms.includes(ufrj), 'llms.txt: vínculo com a UFRJ diferente do PROFILE.md');
	const about = read('src/pages/about.astro');
	// Na apresentação em primeira pessoa, a vírgula antes do órgão vira "no".
	const roleInProse = role.replace(`, ${seo.AUTHOR_ORG}`, ` no ${seo.AUTHOR_ORG}`);
	assert.ok(about.includes(role) || about.includes(roleInProse), 'about.astro: cargo diferente do PROFILE.md');
	assert.ok(about.includes(ufrj), 'about.astro: vínculo com a UFRJ diferente do PROFILE.md');
});

test('public descriptions use the current identity and not the retired "construtor"', () => {
	assert.match(seo.SITE_DESCRIPTION, /desenvolvedor/);
	for (const file of ['src/utils/seo.ts', 'src/pages/about.astro', 'src/pages/llms.txt.ts']) {
		assert.doesNotMatch(read(file), /educador e construtor/i, `${file} ainda diz "educador e construtor"`);
	}
});

test('the speaker bios are the approved PROFILE.md blocks, word for word', async () => {
	const { BIOS } = await import('../../src/data/profile.ts');
	const block = (heading) => profile.split(`### ${heading}`)[1]?.trim().split('\n\n')[0].trim();
	assert.equal(BIOS['pt-BR'], block('Short, pt-BR'));
	assert.equal(BIOS.en, block('Short, English'));
});

test('academic records are complete and the footer can mark each one as rel="me"', async () => {
	const { ACADEMIC_IDS } = await import('../../src/data/profile.ts');
	const orcid = ACADEMIC_IDS.find(({ name }) => name === 'ORCID');
	assert.match(orcid.value, /^\d{4}-\d{4}-\d{4}-\d{3}[\dX]$/);
	assert.equal(orcid.url, `https://orcid.org/${orcid.value}`);
	const person = personNode();
	for (const { url } of ACADEMIC_IDS) assert.ok(person.sameAs.includes(url), `${url} fora do sameAs`);
	assert.match(read('src/components/Footer.astro'), /ACADEMIC_IDS\.map/);
});

test('credentials list only finished courses, and none of them is the master\'s', () => {
	const person = personNode();
	assert.ok(person.hasCredential.length > 0);
	assert.ok(!person.hasCredential.some(({ name }) => /Mestrado/i.test(name)), 'o mestrado está em andamento');
});

test('every publication has a year and a reference, and DOIs are well formed', async () => {
	const { PUBLICATIONS } = await import('../../src/data/profile.ts');
	for (const { title, year, reference, doi } of PUBLICATIONS) {
		assert.ok(year > 2000 && year < 2100, `${title}: ano inválido`);
		assert.ok(reference.length > title.length, `${title}: sem referência`);
		if (doi) {
			assert.match(doi, /^10\.\d{4,9}\/\S+$/, `${title}: DOI malformado`);
			assert.ok(reference.includes(doi), `${title}: a referência não traz o DOI`);
		}
	}
	const nodes = seo.getPublicationStructuredData(new URL('https://example.com'));
	assert.equal(new Set(nodes.map((node) => node['@id'])).size, PUBLICATIONS.length, 'âncoras repetidas');
	for (const node of nodes) assert.equal(node.author['@id'], 'https://example.com/about/#person');
});

test('active research fronts have unique anchors, a status and reach llms.txt', async () => {
	const { RESEARCH_FRONTS } = await import('../../src/data/profile.ts');
	assert.ok(RESEARCH_FRONTS.length > 0);
	assert.equal(new Set(RESEARCH_FRONTS.map(({ id }) => id)).size, RESEARCH_FRONTS.length, 'âncoras repetidas');
	for (const { id, name, summary, context } of RESEARCH_FRONTS) {
		assert.match(id, /^[a-z0-9-]+$/, `${name}: âncora inválida`);
		assert.ok(summary && context, `${name}: sem resumo ou contexto`);
		assert.ok(!id.startsWith('pub-'), `${name}: a âncora colide com as publicações`);
	}
	const markdown = seo.getProfileMarkdown('https://example.com');
	for (const { name } of RESEARCH_FRONTS) assert.ok(markdown.includes(name), `${name}: fora do llms.txt`);
	assert.equal(seo.RESEARCH_PATH, '/research/');
});
