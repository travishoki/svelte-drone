import { CHARACTER_SLOTS, FRIEND_HAIRS } from './lego-friend.constants';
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

/** Puts every character, the main one included, in a random order and gives each one a spot. */
export function arrangeCharacters(random: () => number = Math.random): Placement[] {
	const everyone: CharacterId[] = ['me', ...FRIEND_HAIRS];
	return shuffle(everyone, random).map((id, i) => ({ id, slot: CHARACTER_SLOTS[i] }));
}
