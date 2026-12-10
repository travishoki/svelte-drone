import { describe, it, expect } from 'vitest';
import { FRIEND_HAIRS, OTHER_APPLICANTS } from './lego-friend.constants';
import { arrangeCharacters, shuffle, slotsFor } from './lego-friend.utils';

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

describe('slotsFor', () => {
	it('centers the spots on the middle', () => {
		expect(slotsFor(5)).toEqual([-2, -1, 0, 1, 2]);
		expect(slotsFor(3)).toEqual([-1, 0, 1]);
		expect(slotsFor(1)).toEqual([0]);
	});

	it('puts an even number of spots halfway between places', () => {
		expect(slotsFor(4)).toEqual([-1.5, -0.5, 0.5, 1.5]);
		expect(slotsFor(2)).toEqual([-0.5, 0.5]);
	});
});

describe('arrangeCharacters', () => {
	it('takes OTHER_APPLICANTS friends by default', () => {
		const ids = arrangeCharacters().map((placement) => placement.id);
		expect(ids).toHaveLength(OTHER_APPLICANTS + 1);
		expect(ids).toContain('me');
	});

	it('fills a centered spot for each character, left to right', () => {
		expect(arrangeCharacters(4).map((placement) => placement.slot)).toEqual(slotsFor(5));
		expect(arrangeCharacters(1).map((placement) => placement.slot)).toEqual(slotsFor(2));
	});

	it('takes as many other applicants as asked, plus the main character', () => {
		for (const count of [0, 1, 2, 3, 4]) {
			const ids = arrangeCharacters(count).map((placement) => placement.id);
			expect(ids).toHaveLength(count + 1);
			expect(ids).toContain('me');
			expect(new Set(ids).size).toBe(ids.length);
			for (const id of ids) if (id !== 'me') expect(FRIEND_HAIRS).toContain(id);
		}
	});

	it('is just the main character, in the middle, with no other applicants', () => {
		expect(arrangeCharacters(0)).toEqual([{ id: 'me', slot: 0 }]);
	});

	it('picks which friends apply at random', () => {
		const seen = new Set<string>();
		for (let i = 0; i < 200; i++) {
			for (const { id } of arrangeCharacters(1)) seen.add(id);
		}
		expect([...seen].sort()).toEqual(['me', ...FRIEND_HAIRS].sort());
	});

	it('can put the main character in any spot', () => {
		const spots = new Set<number>();
		for (let i = 0; i < 200; i++) {
			spots.add(arrangeCharacters(4).find((placement) => placement.id === 'me')!.slot);
		}
		expect([...spots].sort()).toEqual([...slotsFor(5)].sort());
	});
});
