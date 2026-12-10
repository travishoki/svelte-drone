import { FRIEND_HAIRS, OTHER_APPLICANTS } from './lego-friend.constants';
import type { CharacterId } from './scene.svelte';

/** A character and the spot it starts in. */
export type Placement = { id: CharacterId; slot: number };

/**
 * Returns a shuffled copy of `items`, leaving the original alone. `random` returns a
 * number from 0 up to (not including) 1; pass your own to get a predictable order.
 */
export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
	const result = [...items];
	for (let i = result.length - 1; i > 0; i--) {
		const j = Math.floor(random() * (i + 1));
		[result[i], result[j]] = [result[j], result[i]];
	}
	return result;
}

/**
 * Where `count` characters stand, left to right: how many places from the middle each spot
 * is, centered on the middle. Negative is left, positive is right; with an even count the
 * spots fall halfway between places, e.g. 2 gives [-0.5, 0.5].
 */
export function slotsFor(count: number): number[] {
	return Array.from({ length: count }, (_, i) => i - (count - 1) / 2);
}

/**
 * Picks `otherApplicants` friends at random to apply alongside the main character, puts
 * everyone in a random order and gives each one a spot.
 */
export function arrangeCharacters(
	otherApplicants: number = OTHER_APPLICANTS,
	random: () => number = Math.random
): Placement[] {
	const friends = shuffle(FRIEND_HAIRS, random).slice(0, otherApplicants);
	const everyone: CharacterId[] = ['me', ...friends];
	const slots = slotsFor(everyone.length);
	return shuffle(everyone, random).map((id, i) => ({ id, slot: slots[i] }));
}
