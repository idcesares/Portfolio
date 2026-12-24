#!/usr/bin/env node
// Copies The Membrane distribution into design-system/.
//
// The site is an execution of the Membrane, so it ships the library as is:
// membrane.css (fonts + tokens + base + components), membrane.js (behaviors),
// the Tailwind v4 theme, the self-hosted fonts and the brand marks. The site’s
// artwork is copied from the same upstream revision into public/assets/.
//
//   node scripts/sync-membrane.mjs --from ../The-Membrane
//   node scripts/sync-membrane.mjs --ref <tag or commit>     (via jsDelivr)
//
// Writes design-system/membrane.lock.json with the version and source.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = fileURLToPath(new URL('..', import.meta.url));
const target = join(repoRoot, 'design-system');
const artworkTarget = join(repoRoot, 'public/assets/membrane-visuals');
const REPO = 'idcesares/The-Membrane';
// The repository was called The-Membrane-Palette until 23/12/2026; a checkout
// cloned before the rename keeps that folder name, so both are looked for.
const LOCAL_CHECKOUTS = ['../The-Membrane', '../The-Membrane-Palette'];

const FONTS = ['fraunces', 'instrument-sans', 'jetbrains-mono'].flatMap((family) =>
	['latin', 'latin-ext'].flatMap((subset) =>
		['normal', 'italic'].map((style) => {
			const axis = family === 'fraunces' ? 'opsz' : 'wght';
			return `fonts/${family}-${subset}-${axis}-${style}.woff2`;
		}),
	),
);

const FILES = [
	'membrane.css',
	'llms.txt',
	'DESIGN-SYSTEM.md',
	// PROFILE.md is maintained by the portfolio as its approved factual source.
	'VOICE.md',
	'BRAND-VOICE.md',
	'CHANGELOG.md',
	'components/membrane.js',
	'components/membrane.d.ts',
	'components/manifest.json',
	'tokens/design-tokens.css',
	'tokens/base.css',
	'tokens/membrane-tailwind.css',
	'tokens/tokens.resolved.json',
	'fonts/fonts.css',
	'fonts/OFL-Fraunces.txt',
	'fonts/OFL-Instrument-Sans.txt',
	'fonts/OFL-JetBrains-Mono.txt',
	...FONTS,
	'brand/idcesares-logo-compact-primary.svg',
	'brand/idcesares-logo-wordmark-primary.svg',
	'brand/idcesares-logo-monogram-primary.svg',
	'brand/idcesares-icon-monogram-light.svg',
	'brand/idcesares-icon-monogram-dark.svg',
];

const ARTWORK = ['passage', 'passage-website-left', 'confluence', 'field-notes', 'learning-loop'];
const ARTWORK_FILES = [
	['LICENSE', 'LICENSE.txt'],
	...ARTWORK.flatMap((name) => ['light', 'dark'].map((theme) => {
		const file = `${name}-${theme}.svg`;
		return [`brand/visuals/${file}`, file];
	})),
];

function parseArgs(argv) {
	const args = {};
	for (let i = 0; i < argv.length; i += 1) {
		if (argv[i] === '--from') args.from = argv[++i];
		else if (argv[i] === '--ref') args.ref = argv[++i];
	}
	if (!args.from && !args.ref) {
		const found = LOCAL_CHECKOUTS.map((dir) => resolve(repoRoot, dir)).find((dir) => existsSync(join(dir, 'membrane.css')));
		args.from = found ?? resolve(repoRoot, LOCAL_CHECKOUTS[0]);
	}
	return args;
}

async function readSource({ from, ref }, path) {
	if (from) return readFileSync(join(from, path));
	const url = `https://cdn.jsdelivr.net/gh/${REPO}@${ref}/${path}`;
	const response = await fetch(url);
	if (!response.ok) throw new Error(`${response.status} ${url}`);
	return Buffer.from(await response.arrayBuffer());
}

function gitCommit(dir) {
	try {
		return execFileSync('git', ['-C', dir, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
	} catch {
		return null;
	}
}

const args = parseArgs(process.argv.slice(2));
if (args.from && !existsSync(join(args.from, 'membrane.css'))) {
	console.error(`No Membrane checkout at ${args.from}. Pass --from <dir> or --ref <tag>.`);
	process.exit(1);
}

const sources = await Promise.all([
	...FILES.map(async (path) => [join(target, path), await readSource(args, path)]),
	...ARTWORK_FILES.map(async ([path, file]) => [join(artworkTarget, file), await readSource(args, path)]),
]);

// Replace the managed folders wholesale so files removed upstream disappear here.
for (const dir of ['components', 'tokens', 'fonts', 'brand']) {
	rmSync(join(target, dir), { recursive: true, force: true });
}
rmSync(artworkTarget, { recursive: true, force: true });
for (const [out, contents] of sources) {
	mkdirSync(dirname(out), { recursive: true });
	writeFileSync(out, contents);
}

const manifest = JSON.parse(readFileSync(join(target, 'components/manifest.json'), 'utf8'));
// The package name follows the synced revision (it changed with the repository rename).
const sourcePackage = JSON.parse((await readSource(args, 'package.json')).toString('utf8'));
const lock = {
	package: sourcePackage.name,
	version: manifest.version,
	repository: `https://github.com/${REPO}`,
	ref: args.ref ?? gitCommit(args.from),
	files: sources.length,
};
writeFileSync(join(target, 'membrane.lock.json'), `${JSON.stringify(lock, null, '\t')}\n`);
console.log(`Membrane ${lock.version} (${lock.ref ?? 'local'}) → design-system/ and public artwork (${lock.files} files)`);
