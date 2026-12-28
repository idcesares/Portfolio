/** Types for the parts of the Osmosis engine the site uses. */
export interface Point {
	x: number;
	y: number;
	/** OKLab color, or [1 - ink, 0, 0] for a letter. */
	c: [number, number, number];
	css?: string;
	ch?: string;
	weight?: number;
	/** Where a letter falls along the passage, from 0 to 1. */
	v?: number;
}
export interface Material {
	kind: 'photo' | 'word';
	cells: Point[];
	picks: Point[];
	w: number;
	h: number;
}
export interface Pair { a: Point; b: Point }
export interface Crossing { pairs: Pair[]; left: [Point[], Point[]] }
export interface Box { x: number; y: number; w: number; h: number }
export interface Layout { stack: boolean; W: number; H: number; A: Box; B: Box; S: Box; pad: number }
/** A color someone called. Without `b`, it found nothing like it and stops in the middle. */
export interface Brought { a: Point; b?: Point; side: 0 | 1; t: number }
export interface DrawState {
	/** 0: each on its own side. 1: everything has crossed. */
	at: number;
	/** Threads, light, relief, what found no match, exchanged mats. */
	is: [number, number, number, number, number];
}

export function readPhoto(px: ArrayLike<number>, w: number, h: number, many?: number): Material;
export function readWord(text: string): Material;
export function partner(p: Point, other: Material, used: Point[]): Point | null;
export function cross(a: Material, b: Material): Crossing;
export function seat(x: Crossing, W: number): Crossing;
export function draw(id: string, a: Material, b: Material, x: Crossing, L: Layout, state: DrawState, brought?: Brought[]): { under: string; over: string };
