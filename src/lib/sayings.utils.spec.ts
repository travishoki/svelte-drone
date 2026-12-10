import { describe, it, expect } from 'vitest';
import { BAD_CHOICE_SAYINGS, GOOD_CHOICE_SAYINGS } from './sayings.constants';
import { pickSaying } from './sayings.utils';

/** A stand-in for Math.random that always returns the same number, for a predictable pick. */
const always = (value: number) => () => value;

describe('pickSaying', () => {
	it('picks one of the sayings', () => {
		for (let i = 0; i < 20; i++) {
			expect(BAD_CHOICE_SAYINGS).toContain(pickSaying(BAD_CHOICE_SAYINGS));
			expect(GOOD_CHOICE_SAYINGS).toContain(pickSaying(GOOD_CHOICE_SAYINGS));
		}
	});

	it('uses the random function it is given', () => {
		expect(pickSaying(['a', 'b', 'c'], undefined, always(0))).toBe('a');
		expect(pickSaying(['a', 'b', 'c'], undefined, always(0.5))).toBe('b');
		expect(pickSaying(['a', 'b', 'c'], undefined, always(0.999))).toBe('c');
	});

	it('never repeats the previous saying', () => {
		expect(pickSaying(['a', 'b', 'c'], 'a', always(0))).toBe('b');
		expect(pickSaying(['a', 'b', 'c'], 'c', always(0.999))).toBe('b');
		for (let i = 0; i < 20; i++) {
			expect(pickSaying(BAD_CHOICE_SAYINGS, 'Nope!')).not.toBe('Nope!');
		}
	});

	it('repeats when there is only one saying', () => {
		expect(pickSaying(['a'], 'a')).toBe('a');
	});
});
