/**
 * The page is laid out around a center line halfway down the screen. Every size here is a
 * fraction of the screen's height (so 0.2 means 20% of it), which keeps the whole scene in
 * proportion on any screen. In CSS, multiply by 100 and use `dvh` units.
 */

/** Height of each LEGO character: one fifth of the screen. */
export const CHARACTER_HEIGHT = 1 / 5;

/** Width of each LEGO character, from the shape of its drawing (188 wide by 342 tall). */
export const CHARACTER_WIDTH = CHARACTER_HEIGHT * (188 / 342);

/** How far above the center line the drone's bottom sits: one character's height. */
export const DRONE_GAP = CHARACTER_HEIGHT;

/** How far below the center line the characters' heads start: half a character's height. */
export const CHARACTER_GAP = CHARACTER_HEIGHT / 2;

/** Width of the drone. Keeps the drone the same size next to the characters as before (224px to 240px). */
export const DRONE_WIDTH = CHARACTER_HEIGHT * (224 / 240);

/** Distance between the centers of neighboring characters (270px to 240px, as before). */
export const FRIEND_SPACING = CHARACTER_HEIGHT * (270 / 240);

/** Size of the trash can: a quarter bigger than a character each way. */
export const TRASH_HEIGHT = CHARACTER_HEIGHT * 1.25;
export const TRASH_WIDTH = CHARACTER_WIDTH * 1.25;

/** Space between the left edge of the screen and the trash can. */
export const TRASH_MARGIN = CHARACTER_WIDTH / 2;

/** How far the middle of the trash can is from the left edge of the screen. */
export const TRASH_CENTER = TRASH_MARGIN + TRASH_WIDTH / 2;

/** Turns a fraction of the screen height into a CSS length, e.g. 0.2 → "20dvh". */
export function dvh(fraction: number) {
	return `${fraction * 100}dvh`;
}
