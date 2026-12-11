import type { Action } from './drone.svelte';
import { CHARACTER_DROP, CHARACTER_GAP, DRONE_GAP } from './layout.constants';

/**
 * How fast the drone moves sideways while a left or right key (or button) is held, in
 * ground bricks per second, so it crosses the scene in the same time on any screen.
 */
export const SIDEWAYS_SPEED = 3;

/** Seconds to animate down to the low point. */
export const DIVE_DURATION = 0.4;

/** Seconds to animate back up from the low point. */
export const RISE_DURATION = 0.8;

/**
 * How far down a dive goes, as a fraction of the screen's height: from the drone's resting
 * spot above the center line down to the characters' heads below it (they're lowered a
 * touch to stand snug on the bricks), so it lands right on the main character.
 */
export const DIVE_DEPTH = DRONE_GAP + CHARACTER_GAP + CHARACTER_DROP;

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
