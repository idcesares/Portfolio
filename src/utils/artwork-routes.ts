import { readFileSync } from 'node:fs';
import type { MembraneArtwork } from './membrane-artwork';

// Read the synced curves once at prerender time. Both themes share the same
// geometry. Select by starting point so the order of the SVG layers is immaterial.
function paths(name: MembraneArtwork) {
	const svg = readFileSync(`public/assets/membrane-visuals/${name}-light.svg`, 'utf8');
	const curves = Array.from(svg.matchAll(/<path\b[^>]*\sd="([^"]+)"/g), match => match[1]);
	return (start: string) => {
		const curve = curves.find(d => d.startsWith(start));
		if (!curve) throw new Error(`Missing motion path ${start} in ${name}`);
		return curve;
	};
}

const passage = paths('passage');
const confluence = paths('confluence');

export const artworkRoutes = {
	// The middle route continues along the stepped line after the boundary.
	passage: [passage('M66 364') + passage('M420 302').slice('M420 302'.length)],
	confluence: ['M92 147', 'M58 305', 'M116 467'].map(confluence),
	'field-notes': [paths('field-notes')('M146 377')],
	'learning-loop': [paths('learning-loop')('M164 401')],
} satisfies Record<MembraneArtwork, string[]>;
