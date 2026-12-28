import { cross, draw, readPhoto, type Box, type Brought, type Layout } from './osmosis.mjs';

/** Points along the longer side of each photograph. */
export const DETAIL = 48;

export interface PhotoPoints { w: number; h: number; pixels: string }

const W = 640;
const PASSAGE = 128;

/** Both photographs at the same height, with the passage between them. */
export function photoLayout(ratioA: number, ratioB: number): Layout {
	const h = (W - PASSAGE) / (ratioA + ratioB);
	const box = (x: number, w: number): Box => ({ x, y: 0, w, h });
	return { stack: false, W, H: h, A: box(0, h * ratioA), S: box(h * ratioA, PASSAGE), B: box(h * ratioA + PASSAGE, h * ratioB), pad: 0 };
}

/** The same drawing on the server and in the browser, from the same points. */
export function photoPassage(points: [PhotoPoints, PhotoPoints], ratios: [number, number]) {
	const [a, b] = points.map(({ w, h, pixels }) => readPhoto(Uint8Array.from(atob(pixels), (ch) => ch.charCodeAt(0)), w, h));
	const crossing = cross(a, b);
	const layout = photoLayout(...ratios);
	return {
		a, b, crossing, layout,
		draw: (at: number, brought: Brought[] = []) => draw('passage', a, b, crossing, layout, { at, is: [1, 0, 0, 1, 0] }, brought).over,
	};
}

/** A plain Portuguese name for a color, so the page can say what crossed. */
export function colorName([l, a, b]: [number, number, number]): string {
	const chroma = Math.hypot(a, b);
	const hue = (Math.atan2(b, a) * 180 / Math.PI + 360) % 360;
	const gray = l > 0.88 ? 'branco' : l > 0.66 ? 'cinza-claro' : l > 0.36 ? 'cinza' : 'preto';
	if (chroma < 0.022) return gray;
	const name = hue < 12 || hue >= 345 ? (l < 0.45 ? 'bordô' : 'rosa')
		: hue < 38 ? (l < 0.42 ? 'bordô' : 'vermelho')
		: hue < 66 ? (l < 0.55 ? 'marrom' : 'laranja')
		: hue < 105 ? (l < 0.5 ? 'marrom' : chroma < 0.06 ? 'bege' : 'amarelo')
		: hue < 165 ? 'verde'
		: hue < 215 ? 'verde-azulado'
		: hue < 285 ? 'azul' : 'roxo';
	// Below this the eye reads a gray with a hint of color, not the color itself.
	if (chroma < 0.05) return `${gray} puxado para o ${name}`;
	return l < 0.32 && name !== 'bordô' && name !== 'marrom' ? `${name} bem escuro` : name;
}
