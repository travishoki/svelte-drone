import { CENTER_LINE_DROP, SCENE_HEIGHT, SCENE_MAX_WIDTH, SCENE_WIDTH } from './layout.constants';

/**
 * How many pixels one unit of the layout is on a screen `screenWidth` by `screenHeight`
 * pixels: the scene's frame is as big as fits, up to SCENE_MAX_WIDTH wide. On a tall screen
 * it fills the width; on a wide one, the height.
 */
export function sceneUnit(screenWidth: number, screenHeight = Infinity) {
	const fitsHeight = (screenHeight * SCENE_WIDTH) / SCENE_HEIGHT;
	return Math.min(screenWidth, SCENE_MAX_WIDTH, fitsHeight) / SCENE_WIDTH;
}

/**
 * The CSS for the game's height: the screen's, less the room kept at the bottom for the
 * on-screen buttons on touchscreens (`--touch-controls`, set in layout.css).
 */
export const GAME_HEIGHT_CSS = 'calc(100dvh - var(--touch-controls))';

/**
 * The CSS for one unit, matching sceneUnit for the game's width and height. The page sets
 * it as the `--unit` custom property, which units() uses.
 */
export const UNIT_CSS = `calc(min(100vw, ${SCENE_MAX_WIDTH}px, ${GAME_HEIGHT_CSS} * ${SCENE_WIDTH / SCENE_HEIGHT}) / ${SCENE_WIDTH})`;

/** Turns a size in units into a CSS length, e.g. 0.2 → "calc(var(--unit) * 0.2)". */
export function units(size: number) {
	return `calc(var(--unit) * ${size})`;
}

/**
 * A CSS position `size` units below the scene's center line (above it if negative), from
 * the top of the screen. The center line is placed so the scene's frame is centered on the
 * screen.
 */
export function fromCenterLine(size: number) {
	return `calc(50% + ${units(CENTER_LINE_DROP + size)})`;
}
