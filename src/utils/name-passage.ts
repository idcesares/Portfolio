import { cross, draw, readWord, seat, type Box, type Layout, type Material } from './osmosis.mjs';

const W = 420;
const ROW = 64;
const PASSAGE = 176;
const box = (y: number, h: number): Box => ({ x: 0, y, w: W, h });
const layout: Layout = { stack: true, W, H: ROW * 2 + PASSAGE, A: box(0, ROW), S: box(ROW, PASSAGE), B: box(ROW + PASSAGE, ROW), pad: 0 };

export const NAME_VIEWBOX = `0 0 ${W} ${layout.H}`;

const escape = (text: string) => text.replace(/[&<>"]/g, (ch) => `&#${ch.charCodeAt(0)};`);

// Every letter gets the same room, so the page needs no font measurements to place it.
function row(name: Material, y: number, tone: 'human' | 'digital'): string {
	const room = Math.min(46, (W * 0.94) / name.cells.length);
	const start = (W - room * name.cells.length) / 2;
	name.cells.forEach((letter, index) => { letter.v = (start + room * (index + 0.5)) / W; });
	return name.cells
		.map(({ ch = '', v = 0 }) => `<text class="osmosis-letter" x="${(v * W).toFixed(1)}" y="${y}" font-size="${(room * 0.98).toFixed(1)}" style="fill:var(--color-${tone}-text)">${escape(ch)}</text>`)
		.join('');
}

/** Two names, one above the other. The letters both have meet in the middle. */
export function namePassage(mine: string, yours: string) {
	const a = readWord(mine);
	const b = readWord(yours);
	const names = row(a, ROW - 16, 'human') + row(b, layout.H - 18, 'digital');
	const crossing = seat(cross(a, b), W);
	const shared = [...crossing.pairs]
		.sort((p, q) => (p.a.v ?? 0) - (q.a.v ?? 0))
		.map(({ a: letter }) => (letter.ch ?? '').toLocaleLowerCase('pt-BR'));
	return {
		shared,
		draw: (at: number) => names + draw('names', a, b, crossing, layout, { at, is: [1, 0, 0, 1, 0] }).over,
	};
}

/** What crossed, in a sentence. */
export function tellShared(shared: string[]): string {
	if (!shared.length) return 'Nenhuma letra em comum. A gente começa por outra coisa.';
	const letters = new Intl.ListFormat('pt-BR').format(shared.map((ch) => ch.toLocaleUpperCase('pt-BR')));
	return shared.length === 1 ? `Uma letra em comum: ${letters}.` : `${shared.length} letras em comum: ${letters}.`;
}
