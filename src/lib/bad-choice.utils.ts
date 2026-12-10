/**
 * Picks a saying at random, never the same as `previous`, so each try reads differently.
 * `random` returns a number from 0 up to (not including) 1; pass your own to get a
 * predictable pick.
 */
export function pickSaying<T>(
	sayings: readonly T[],
	previous?: T,
	random: () => number = Math.random
): T {
	const choices = sayings.length > 1 ? sayings.filter((saying) => saying !== previous) : sayings;
	return choices[Math.floor(random() * choices.length)];
}
