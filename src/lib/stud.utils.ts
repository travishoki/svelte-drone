import { GROUND_STUD_HEIGHT, GROUND_STUD_SPACING, GROUND_STUD_WIDTH } from './layout.constants';
import { STUD_HIGHLIGHT, STUD_OVERLAP } from './stud.constants';

/** A rectangle in a drawing's units. */
export type Rect = { x: number; y: number; width: number; height: number };

/** A stud's size and how far apart studs are, in a drawing's units. */
export type StudSize = { width: number; height: number; spacing: number };

/**
 * The ground's stud size in a drawing's own units, so studs drawn on any piece match the
 * ground's. `unit` is how much of the screen's height one unit of the drawing is.
 */
export function studSize(unit: number): StudSize {
	return {
		width: GROUND_STUD_WIDTH / unit,
		height: GROUND_STUD_HEIGHT / unit,
		spacing: GROUND_STUD_SPACING / unit
	};
}

/**
 * Where the middles of `count` studs go along a top whose left edge is at `left`, spaced
 * `spacing` apart, with half a stud of space at each end like the ground's bricks.
 */
export function studCenters(left: number, count: number, spacing: number): number[] {
	return Array.from({ length: count }, (_, i) => left + (i + 0.5) * spacing);
}

/**
 * The rectangles for one stud standing on a top edge at `top`, centered on `x`: the stud
 * itself (reaching a little into the piece below) and its highlight.
 */
export function studRects(x: number, top: number, size: StudSize): { body: Rect; highlight: Rect } {
	const left = x - size.width / 2;
	const studTop = top - size.height;
	return {
		body: { x: left, y: studTop, width: size.width, height: size.height + STUD_OVERLAP },
		highlight: {
			x: left + size.width * STUD_HIGHLIGHT.left,
			y: studTop + size.height * STUD_HIGHLIGHT.top,
			width: size.width * STUD_HIGHLIGHT.width,
			height: size.height * STUD_HIGHLIGHT.height
		}
	};
}
