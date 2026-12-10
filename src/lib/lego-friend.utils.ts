import { FRIEND_HAIRS, FRIEND_SLOTS, type HairColor } from './lego-friend.constants';

/** A friend and the spot they stand in. */
export type Friend = { hair: HairColor; slot: number };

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

/** Puts the friends in a random order and gives each one a spot around the main character. */
export function arrangeFriends(random: () => number = Math.random): Friend[] {
	return shuffle(FRIEND_HAIRS, random).map((hair, i) => ({ hair, slot: FRIEND_SLOTS[i] }));
}
