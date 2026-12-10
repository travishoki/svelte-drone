/** Keys that let go of the character the drone is carrying. */
export const RELEASE_KEYS: readonly string[] = [' '];

/** How quickly a picked-up character slides under the drone; higher is faster. */
export const SETTLE_RATE = 10;

/** How fast a dropped character speeds up as it falls, in screen heights per second squared. */
export const GRAVITY = 6;
