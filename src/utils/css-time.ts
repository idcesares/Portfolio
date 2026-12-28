/**
 * Reads a CSS time, such as a Membrane duration token, in milliseconds.
 * Minifiers rewrite "600ms" as ".6s", so the unit has to be read, not assumed.
 * Anything that is not a time reads as 0, which means "no motion".
 */
export function cssTime(value: string): number {
	const match = /^\s*([+-]?(?:\d+\.?\d*|\.\d+))\s*(ms|s)\s*$/i.exec(value);
	if (!match) return 0;
	const amount = Number(match[1]);
	return match[2].toLowerCase() === 's' ? amount * 1000 : amount;
}
