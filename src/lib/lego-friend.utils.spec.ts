import { describe, it, expect } from 'vitest';
import { FRIEND_HAIRS, FRIEND_SLOTS } from './lego-friend.constants';
import { arrangeFriends, shuffle } from './lego-friend.utils';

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

describe('arrangeFriends', () => {
	it('fills every spot around the main character, left to right', () => {
		expect(arrangeFriends().map((friend) => friend.slot)).toEqual(FRIEND_SLOTS);
	});

	it('includes every friend exactly once', () => {
		const hairs = arrangeFriends().map((friend) => friend.hair);
		expect([...hairs].sort()).toEqual([...FRIEND_HAIRS].sort());
	});

	it('puts the friends in the shuffled order', () => {
		const hairs = arrangeFriends(always(0)).map((friend) => friend.hair);
		expect(hairs).toEqual(shuffle(FRIEND_HAIRS, always(0)));
	});
});
