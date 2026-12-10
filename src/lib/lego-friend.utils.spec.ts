import { describe, it, expect } from 'vitest';
import { CHARACTER_SLOTS, FRIEND_HAIRS } from './lego-friend.constants';
import { arrangeCharacters, shuffle } from './lego-friend.utils';

/** A stand-in for Math.random that always returns the same number, for a predictable order. */
const always = (value: number) => () => value;

describe('shuffle', () => {
	it('keeps every item exactly once', () => {
		const items = ['a', 'b', 'c', 'd', 'e'];
		expect(shuffle(items).sort()).toEqual(items);
	});

	it('does not change the original list', () => {
		const items = ['a', 'b', 'c', 'd'];
		shuffle(items, always(0));
		expect(items).toEqual(['a', 'b', 'c', 'd']);
	});

	it('uses the random function it is given', () => {
		expect(shuffle(['a', 'b', 'c', 'd'], always(0))).toEqual(['b', 'c', 'd', 'a']);
		expect(shuffle(['a', 'b', 'c', 'd'], always(0.999))).toEqual(['a', 'b', 'c', 'd']);
	});

	it('handles empty and single-item lists', () => {
		expect(shuffle([])).toEqual([]);
		expect(shuffle(['a'])).toEqual(['a']);
	});
});

describe('arrangeCharacters', () => {
	it('fills every spot, left to right', () => {
		expect(arrangeCharacters().map((placement) => placement.slot)).toEqual(CHARACTER_SLOTS);
	});

	it('includes the main character and every friend exactly once', () => {
		const ids = arrangeCharacters().map((placement) => placement.id);
		expect([...ids].sort()).toEqual(['me', ...FRIEND_HAIRS].sort());
	});

	it('puts everyone, the main character included, in the shuffled order', () => {
		const ids = arrangeCharacters(always(0)).map((placement) => placement.id);
		expect(ids).toEqual(shuffle(['me', ...FRIEND_HAIRS], always(0)));
		// With this order the main character isn't in the middle.
		expect(ids[2]).not.toBe('me');
	});

	it('can put the main character in any spot', () => {
		const spots = new Set<number>();
		for (let i = 0; i < 200; i++) {
			spots.add(arrangeCharacters().find((placement) => placement.id === 'me')!.slot);
		}
		expect([...spots].sort()).toEqual([...CHARACTER_SLOTS].sort());
	});
});
