import { KEY_ACTIONS } from './drone.constants';
import type { Action } from './drone.svelte';

/** Returns what a key does, or `null` if the key doesn't control the drone. */
export function actionForKey(key: string): Action | null {
	return KEY_ACTIONS[key] ?? null;
}

/** Keeps `value` between `min` and `max`. */
export function clamp(value: number, min: number, max: number) {
	return Math.min(max, Math.max(min, value));
}

/** Starts and ends slowly, fastest in the middle. `t` runs from 0 to 1. */
export function easeInOut(t: number) {
	return t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
}
