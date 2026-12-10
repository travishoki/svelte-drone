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

/**
 * How far the characters are lowered so they stand snug on the ground's bricks: their
 * drawings have a little empty space under the shoes (4 units of their 342), which would
 * otherwise leave them hovering.
 */
export const CHARACTER_DROP = CHARACTER_HEIGHT * (4 / 342);

/** Width of the drone. Keeps the drone the same size next to the characters as before (224px to 240px). */
export const DRONE_WIDTH = CHARACTER_HEIGHT * (224 / 240);

/**
 * How thick the ground is: a row of LEGO bricks across the whole screen that everyone
 * stands on. This is the bricks' height; their studs stick up above it. It's to scale
 * with the characters, as a real minifigure is about four bricks tall.
 */
export const GROUND_HEIGHT = CHARACTER_HEIGHT / 4;

/**
 * The ground's brick drawing (lego-ground.svg) is one 1x4 brick, 320 wide and 96 tall with
 * studs on top that are 48 wide, 17 tall and one every 80. These scale it to the ground's
 * height. Every LEGO piece uses this stud grid: the trash can's lid and the pedestal's top
 * are a whole number of studs wide, with studs this size and this far apart, so all the
 * pieces are the same scale and would fit together.
 */
export const GROUND_STUD_HEIGHT = GROUND_HEIGHT * (17 / 96);
export const GROUND_STUD_WIDTH = GROUND_HEIGHT * (48 / 96);
export const GROUND_STUD_SPACING = GROUND_HEIGHT * (80 / 96);
export const GROUND_BRICK_WIDTH = GROUND_HEIGHT * (320 / 96);

/**
 * Distance between the centers of neighboring characters: one of the ground's 1x4 bricks,
 * so each character stands on a brick of its own. The ground is lined up so they stand in
 * the middle of their bricks (see groundShift in scene.utils.ts).
 */
export const FRIEND_SPACING = GROUND_BRICK_WIDTH;

/** How many studs wide the trash can's lid is. */
export const TRASH_LID_STUDS = 3;

/**
 * Size of the trash can, a little bigger than a character, set so its lid is exactly
 * TRASH_LID_STUDS studs wide (the lid is 203 units of the drawing's 235 wide, and the
 * drawing is 428 tall).
 */
export const TRASH_WIDTH = TRASH_LID_STUDS * GROUND_STUD_SPACING * (235 / 203);
export const TRASH_HEIGHT = TRASH_WIDTH * (428 / 235);

/**
 * How far down the trash can its rim goes, as a share of the can's height (the drawing's
 * rim ends 112 units down its 428). A character in the can has to be below this to hide.
 */
export const TRASH_RIM_DEPTH = 112 / 428;

/**
 * How far the trash can is lowered so it sits snug on the ground's bricks: its drawing
 * has a little empty space under the can (8 units of its 428), which would otherwise
 * leave it hovering.
 */
export const TRASH_DROP = TRASH_HEIGHT * (8 / 428);

/**
 * How far below the ground a character sinks into the trash can, so its head ends up
 * just inside the rim, out of sight.
 */
export const TRASH_SINK = CHARACTER_HEIGHT - TRASH_HEIGHT * (1 - TRASH_RIM_DEPTH) + TRASH_DROP;

/**
 * How many whole studs of the ground are between the screen's left edge and the trash
 * can's lid. The ground's studs are lined up on the middle of the screen, so the
 * screen's edges rarely land on a whole stud; the trash can sits this many studs in from
 * the first full one, which lines its studs up over the ground's.
 */
export const TRASH_MARGIN_STUDS = 1;

/** How far the middle of the trash can (and its lid) is right of the screen's first full stud. */
export const TRASH_INSET = (TRASH_MARGIN_STUDS + TRASH_LID_STUDS / 2) * GROUND_STUD_SPACING;

/** How many studs wide the pedestal's top slab is. */
export const PEDESTAL_STUDS = 6;

/**
 * Size of the fancy pedestal, set so its top slab is exactly PEDESTAL_STUDS studs wide (the
 * slab is 192 units of the drawing's 200 wide), and half as high as it is wide.
 */
export const PEDESTAL_WIDTH = PEDESTAL_STUDS * GROUND_STUD_SPACING * (200 / 192);
export const PEDESTAL_HEIGHT = PEDESTAL_WIDTH / 2;

/**
 * How far the pedestal is lowered so it sits snug on the ground's bricks: its drawing has
 * a little empty space under it (2 units of its 100), which would otherwise leave it
 * hovering.
 */
export const PEDESTAL_DROP = PEDESTAL_HEIGHT * (2 / 100);

/**
 * How high the pedestal's top surface is above the ground, where a hired character stands.
 * The drawing's top starts 2 units down and its bottom ends 2 units up, of its 100.
 */
export const PEDESTAL_STAND_HEIGHT = PEDESTAL_HEIGHT * (96 / 100);

/**
 * How many whole studs of the ground are between the pedestal's top and the screen's right
 * edge, matching the trash can's margin so the two mirror each other.
 */
export const PEDESTAL_MARGIN_STUDS = TRASH_MARGIN_STUDS;

/** How far the middle of the pedestal is left of the screen's last full stud. */
export const PEDESTAL_INSET = (PEDESTAL_MARGIN_STUDS + PEDESTAL_STUDS / 2) * GROUND_STUD_SPACING;

/** Turns a fraction of the screen height into a CSS length, e.g. 0.2 → "20dvh". */
export function dvh(fraction: number) {
	return `${fraction * 100}dvh`;
}
