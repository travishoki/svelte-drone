import { CHARACTER_COUNT } from './lego-friend.constants';

/**
 * The game is laid out in a frame SCENE_WIDTH wide and SCENE_HEIGHT tall, centered on the
 * screen, around a center line between the drone and the characters. Every size here is in
 * ground bricks: one unit is the width of one of the ground's 1x4 LEGO bricks, and
 * everything else, the characters included, is sized from it. The frame is as big as fits
 * on the screen, up to SCENE_MAX_WIDTH wide: on a tall screen it fills the width, and on a
 * wide one the height (see sceneUnit in layout.utils.ts). That keeps the whole game in
 * proportion and on screen at any size. In CSS, use units() and fromCenterLine() from
 * layout.utils.ts.
 */

/** Width of one of the ground's 1x4 LEGO bricks: the unit every other size is measured in. */
export const GROUND_BRICK_WIDTH = 1;

/**
 * The ground's brick drawing (lego-ground.svg) is one 1x4 brick, 320 wide and 96 tall with
 * studs on top that are 48 wide, 17 tall and one every 80. These scale it to the brick's
 * width. Every LEGO piece uses this stud grid: the trash can's lid and the pedestal's top
 * are a whole number of studs wide, with studs this size and this far apart, so all the
 * pieces are the same scale and would fit together.
 */
export const GROUND_HEIGHT = GROUND_BRICK_WIDTH * (96 / 320);
export const GROUND_STUD_HEIGHT = GROUND_BRICK_WIDTH * (17 / 320);
export const GROUND_STUD_WIDTH = GROUND_BRICK_WIDTH * (48 / 320);
export const GROUND_STUD_SPACING = GROUND_BRICK_WIDTH * (80 / 320);

/** How many studs wide a character's feet are: two, like a real LEGO minifigure's. */
export const CHARACTER_FEET_STUDS = 2;

/**
 * Width of each LEGO character, at true LEGO scale: set so its feet cover exactly
 * CHARACTER_FEET_STUDS of the ground's studs (the shoes are 124 units of the drawing's 188
 * wide). Its arms and hands reach a little wider.
 */
export const CHARACTER_WIDTH = CHARACTER_FEET_STUDS * GROUND_STUD_SPACING * (188 / 124);

/** Height of each LEGO character, from its width and the shape of its drawing (188 wide by 342 tall). */
export const CHARACTER_HEIGHT = CHARACTER_WIDTH * (342 / 188);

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

/**
 * The drone's drawing (lego-drone.svg) is DRONE_DRAWING_WIDTH units wide and
 * DRONE_DRAWING_HEIGHT tall. The claw's drawing (LegoClaw.svelte) uses the same units.
 */
export const DRONE_DRAWING_WIDTH = 396;
export const DRONE_DRAWING_HEIGHT = 176;

/**
 * Width of the drone, at true LEGO scale: its red body is a 1x4 brick (140 units of its
 * drawing wide), so this makes that brick exactly one ground brick wide.
 */
export const DRONE_WIDTH = GROUND_BRICK_WIDTH * (DRONE_DRAWING_WIDTH / 140);

/** How tall the drone's drawing is. It tips around its middle. */
export const DRONE_HEIGHT = DRONE_WIDTH * (DRONE_DRAWING_HEIGHT / DRONE_DRAWING_WIDTH);

/**
 * Distance between the centers of neighboring characters: one of the ground's 1x4 bricks,
 * so each character stands on a brick of its own. The ground is lined up so they stand in
 * the middle of their bricks (see groundShift in scene.utils.ts).
 */
export const FRIEND_SPACING = GROUND_BRICK_WIDTH;

/** How many studs wide the trash can's lid is. */
export const TRASH_LID_STUDS = 3;

/**
 * The size of the trash can's and pedestal's drawings, in their own units: the viewBox
 * they're both drawn in, so they line up with each other. Every position in them (and in
 * TRASH_BODY) is in these units.
 */
export const TARGET_DRAWING_WIDTH = 235;
export const TARGET_DRAWING_HEIGHT = 428;

/** The middle of the trash can's and pedestal's drawings, across, where both are centered. */
export const TARGET_DRAWING_CENTER = TARGET_DRAWING_WIDTH / 2;

/**
 * Size of the trash can's drawing, set so its lid is exactly TRASH_LID_STUDS studs wide
 * (the lid is 203 units of the drawing's TARGET_DRAWING_WIDTH). The can itself is drawn
 * TARGET_STAND_HEIGHT tall inside it.
 */
export const TRASH_WIDTH = TRASH_LID_STUDS * GROUND_STUD_SPACING * (TARGET_DRAWING_WIDTH / 203);
export const TRASH_HEIGHT = TRASH_WIDTH * (TARGET_DRAWING_HEIGHT / TARGET_DRAWING_WIDTH);

/** One unit of the trash can's and pedestal's drawings, in bricks. */
export const TARGET_DRAWING_UNIT = TRASH_WIDTH / TARGET_DRAWING_WIDTH;

/**
 * How tall the trash can and pedestal stand on the ground's bricks, up to the top of the
 * can's lid and the pedestal's top slab (the studs stick up above): the same as a
 * character, from its feet to the top of its head.
 */
export const TARGET_STAND_HEIGHT = CHARACTER_HEIGHT - CHARACTER_DROP;

/**
 * Where the trash can and pedestal stand on the ground in their drawings, in units down
 * from the top. Their drawings are a little taller (TARGET_DRAWING_HEIGHT), with empty
 * space under them.
 */
export const TARGET_GROUND = 420;

/**
 * Where the top of the trash can's lid and the pedestal's top slab are in their drawings,
 * in units down from the top: TARGET_STAND_HEIGHT above where they stand (TARGET_GROUND).
 */
export const TARGET_TOP = TARGET_GROUND - TARGET_STAND_HEIGHT / TARGET_DRAWING_UNIT;

/**
 * The outline of the trash can's body in its drawing, narrowing from just under the lid to
 * its bottom: the y of its top and bottom edges, and the x of each edge's left and right
 * ends. A character in the can is clipped to this, so nothing pokes out past its sides.
 */
export const TRASH_BODY = {
	topY: TARGET_TOP + 16,
	topLeft: 20,
	topRight: 215,
	bottomY: 412,
	bottomLeft: 54,
	bottomRight: 181
};

/**
 * How far down the trash can its rim goes, as a share of the can's height (the drawing's
 * rim ends 30 units below the top of the lid, of its TARGET_DRAWING_HEIGHT). A character in
 * the can has to be below this to hide.
 */
export const TRASH_RIM_DEPTH = (TARGET_TOP + 30) / TARGET_DRAWING_HEIGHT;

/**
 * How far the trash can is lowered so it sits snug on the ground's bricks: its drawing
 * has a little empty space under the can (from TARGET_GROUND down to the bottom of the
 * drawing), which would otherwise leave it hovering.
 */
export const TRASH_DROP =
	TRASH_HEIGHT * ((TARGET_DRAWING_HEIGHT - TARGET_GROUND) / TARGET_DRAWING_HEIGHT);

/**
 * How far below the ground a character sinks into the trash can, so its head ends up
 * just inside the rim, out of sight.
 */
export const TRASH_SINK = CHARACTER_HEIGHT - TRASH_HEIGHT * (1 - TRASH_RIM_DEPTH) + TRASH_DROP;

/**
 * How far from the middle of the screen the outer seam is of the brick just past each end
 * of the line-up. The characters stand one to a brick centered on the middle, so the last
 * one's brick ends CHARACTER_COUNT / 2 bricks out, and the next brick ends one more out.
 * The bottom of the trash can lines up with this seam on the left, and the bottom of the
 * pedestal with it on the right.
 */
export const TARGET_SEAM = (CHARACTER_COUNT / 2 + 1) * GROUND_BRICK_WIDTH;

/** How many studs wide the bottom of the trash can is: it narrows evenly from its lid. */
export const TRASH_BOTTOM_STUDS = 2;

/**
 * How far the middle of the trash can is left of the middle of the screen: the left edge
 * of its bottom is on TARGET_SEAM, and the can is centered over its bottom.
 */
export const TRASH_CENTER = TARGET_SEAM - (TRASH_BOTTOM_STUDS / 2) * GROUND_STUD_SPACING;

/**
 * How many studs wide the pedestal's top slab is: the same as a character's feet, so the
 * hired character stands squarely on it. The pedestal widens evenly below to its base.
 */
export const PEDESTAL_STUDS = 2;

/**
 * Size of the fancy pedestal: the same as the trash can. Its drawing uses the can's frame
 * (TARGET_DRAWING_WIDTH by TARGET_DRAWING_HEIGHT), with its top slab level with the can's lid and its base where the can's
 * bottom is.
 */
export const PEDESTAL_WIDTH = TRASH_WIDTH;
export const PEDESTAL_HEIGHT = TRASH_HEIGHT;

/** How far the pedestal is lowered so it sits snug on the ground's bricks, like the trash can. */
export const PEDESTAL_DROP = TRASH_DROP;

/** How high the pedestal's top surface is above the ground, where a hired character stands. */
export const PEDESTAL_STAND_HEIGHT = TARGET_STAND_HEIGHT;

/** How many studs wide the pedestal's base is: the same as the trash can's lid. */
export const PEDESTAL_BASE_STUDS = TRASH_LID_STUDS;

/**
 * How far the middle of the pedestal is right of the middle of the screen, where a hired
 * character stands: the right edge of its base is on TARGET_SEAM, and its top is centered
 * over its base.
 */
export const PEDESTAL_CENTER = TARGET_SEAM - (PEDESTAL_BASE_STUDS / 2) * GROUND_STUD_SPACING;

/** How far from the middle the drone has to be able to go: to the farther of the trash can's and pedestal's middles. */
export const TARGET_REACH = Math.max(TRASH_CENTER, PEDESTAL_CENTER);

/** Widest the scene gets, in pixels: on wider screens it stops growing and stays centered. */
export const SCENE_MAX_WIDTH = 1280;

/**
 * How many ground bricks wide the scene is. With four characters the line-up and the bricks
 * the trash can and pedestal stand on take 6 bricks; 8 leaves a brick of ground showing
 * past them at each end.
 */
export const SCENE_BRICKS = 8;

/** How many units wide the scene is. */
export const SCENE_WIDTH = SCENE_BRICKS * GROUND_BRICK_WIDTH;

/**
 * How far the drone's propellers reach above its bottom: the drawing's propeller hubs start
 * 172.6 units down and its bottom is at 320 (it has some empty space above them).
 */
export const DRONE_REACH = DRONE_WIDTH * ((320 - 172.5625) / DRONE_DRAWING_WIDTH);

/** How many ground bricks tall the scene is, so the frame is 8 by 5 bricks: 8:5, or 16:10. */
export const SCENE_BRICKS_HIGH = 5;

/** How many units tall the scene's frame is. */
export const SCENE_HEIGHT = SCENE_BRICKS_HIGH * GROUND_BRICK_WIDTH;

/** How far the scene reaches below the center line: the characters and the ground. */
export const SCENE_BELOW = CHARACTER_GAP + CHARACTER_HEIGHT + GROUND_HEIGHT;

/**
 * How far the scene reaches above the center line: the rest of the frame. That's the drone
 * from its propellers down (DRONE_GAP + DRONE_REACH), plus some room above the propellers
 * for the UI along the top.
 */
export const SCENE_ABOVE = SCENE_HEIGHT - SCENE_BELOW;

/**
 * How far below the middle of the screen the center line is, so the frame is centered
 * (negative if it's above the middle).
 */
export const CENTER_LINE_DROP = SCENE_ABOVE - SCENE_HEIGHT / 2;

/*
 * The UI inside the frame (the buttons, the portfolio link and the big text in the middle),
 * sized in units too, so it scales with the game. At the 1280px-wide frame a unit is
 * 160px, so 0.1 is 16px.
 */

/** How far the buttons and the portfolio link sit in from the frame's corners. */
export const UI_INSET = 0.1;

/**
 * How tall the buttons and the portfolio link are: one LEGO brick, the same height as the
 * ground's bricks (48px at full size).
 */
export const UI_BUTTON_HEIGHT = GROUND_HEIGHT;

/** The space between the stacked buttons. */
export const UI_GAP = 0.05;

/**
 * The buttons' and the portfolio link's text size (14px at full size). Their padding and
 * icons are in `em`, so they scale along with it.
 */
export const UI_TEXT_SIZE = 0.0875;

/**
 * How big the key labels are in the key guide shown in the middle of the frame while the
 * drone holds a character (16px at full size; the guide is 10 of these tall).
 */
export const KEY_GUIDE_TEXT_SIZE = 0.1;

/** How big the big text in the middle of the frame is (48px at full size). */
export const TITLE_TEXT_SIZE = 0.3;
