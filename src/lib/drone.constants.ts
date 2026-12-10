import type { Action } from './drone.svelte';

/** Pixels per second the drone moves sideways while a left or right key is held. */
export const SIDEWAYS_SPEED = 500;

/** Seconds to animate down to the low point. */
export const DIVE_DURATION = 0.4;

/** Seconds to animate back up from the low point. */
export const RISE_DURATION = 0.8;

/** How far down a dive goes, as a fraction of the container's height. */
export const DIVE_DEPTH = 0.5;

/** Which keys control the drone, and what each one does. */
export const KEY_ACTIONS: Record<string, Action> = {
	a: 'left',
	A: 'left',
	ArrowLeft: 'left',
	d: 'right',
	D: 'right',
	ArrowRight: 'right',
	s: 'dive',
	S: 'dive',
	ArrowDown: 'dive'
};

/** Degrees the drone tips toward the direction it's moving sideways. */
export const MAX_TILT = 8;

/** How quickly the drone tips over and levels out; higher is faster. */
export const TILT_RATE = 12;
