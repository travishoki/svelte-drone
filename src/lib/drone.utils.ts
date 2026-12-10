import { KEY_ACTIONS } from './drone.constants';
import type { Action, Direction } from './drone.svelte';

/** Returns what a key does, or `null` if the key doesn't control the drone. */
export function actionForKey(key: string): Action | null {
	return KEY_ACTIONS[key] ?? null;
}

/**
 * Whether a drone at offset `x` can move further in `direction` without passing
 * `maxX`, the farthest it can go from the center on either side.
 */
export function canMove(x: number, maxX: number, direction: Direction) {
	return direction < 0 ? x > -maxX : x < maxX;
}

/** Keeps `value` between `min` and `max`. */
export function clamp(value: number, min: number, max: number) {
	return Math.min(max, Math.max(min, value));
}

/** Starts and ends slowly, fastest in the middle. `t` runs from 0 to 1. */
export function easeInOut(t: number) {
	return t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
}

/**
 * Moves `current` part of the way toward `target`, covering more of the gap the higher
 * `rate` is. Repeated every frame, this eases in smoothly and slows down as it arrives.
 * Snaps to `target` once it's within `snap`.
 */
export function approach(
	current: number,
	target: number,
	rate: number,
	seconds: number,
	snap = 0.01
) {
	const next = current + (target - current) * (1 - Math.exp(-rate * seconds));
	return Math.abs(target - next) < snap ? target : next;
}
