import { SCENE_MAX_WIDTH, SCENE_WIDTH } from './layout.constants';

/**
 * How many pixels one unit of the layout is on a screen `screenWidth` pixels wide: the
 * scene fills the screen's width, up to SCENE_MAX_WIDTH.
 */
export function sceneUnit(screenWidth: number) {
	return Math.min(screenWidth, SCENE_MAX_WIDTH) / SCENE_WIDTH;
}

/**
 * The CSS for one unit, matching sceneUnit. The page sets it as the `--unit` custom
 * property, which units() uses.
 */
export const UNIT_CSS = `calc(min(100vw, ${SCENE_MAX_WIDTH}px) / ${SCENE_WIDTH})`;

/** Turns a size in units into a CSS length, e.g. 0.2 → "calc(var(--unit) * 0.2)". */
export function units(size: number) {
	return `calc(var(--unit) * ${size})`;
}
