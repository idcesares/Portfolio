const artworkNames = ['passage', 'confluence', 'field-notes', 'learning-loop'] as const;

export type MembraneArtwork = (typeof artworkNames)[number];

const artworkPath = (artwork: MembraneArtwork) => `/assets/membrane-visuals/${artwork}`;

export function getMembraneCoverArtwork(src: string | ImageMetadata) {
	return typeof src === 'string'
		? artworkNames.find((artwork) => src === `${artworkPath(artwork)}-light.svg`)
		: undefined;
}

export function getMembraneArtworkStyle(artwork: MembraneArtwork) {
	const path = artworkPath(artwork);
	return `--artwork-light: url("${path}-light.svg"); --artwork-dark: url("${path}-dark.svg")`;
}
