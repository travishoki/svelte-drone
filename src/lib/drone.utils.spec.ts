import { describe, it, expect } from 'vitest';
import { actionForKey, approach, canMove, clamp, easeInOut } from './drone.utils';

describe('actionForKey', () => {
	it('maps A and the left arrow to left', () => {
		expect(actionForKey('a')).toBe('left');
		expect(actionForKey('A')).toBe('left');
		expect(actionForKey('ArrowLeft')).toBe('left');
	});

	it('maps D and the right arrow to right', () => {
		expect(actionForKey('d')).toBe('right');
		expect(actionForKey('D')).toBe('right');
		expect(actionForKey('ArrowRight')).toBe('right');
	});

	it('maps S and the down arrow to dive', () => {
		expect(actionForKey('s')).toBe('dive');
		expect(actionForKey('S')).toBe('dive');
		expect(actionForKey('ArrowDown')).toBe('dive');
	});

	it('ignores other keys', () => {
		expect(actionForKey('w')).toBeNull();
		expect(actionForKey('ArrowUp')).toBeNull();
	});
});

describe('clamp', () => {
	it('returns values inside the range unchanged', () => {
		expect(clamp(5, 0, 10)).toBe(5);
	});

	it('limits values outside the range', () => {
		expect(clamp(-5, 0, 10)).toBe(0);
		expect(clamp(15, 0, 10)).toBe(10);
	});
});

describe('easeInOut', () => {
	it('starts at 0, ends at 1 and is halfway at the midpoint', () => {
		expect(easeInOut(0)).toBe(0);
		expect(easeInOut(0.5)).toBe(0.5);
		expect(easeInOut(1)).toBe(1);
	});

	it('moves slowly at the ends and quickly in the middle', () => {
		const start = easeInOut(0.1) - easeInOut(0);
		const middle = easeInOut(0.55) - easeInOut(0.45);
		const end = easeInOut(1) - easeInOut(0.9);
		expect(middle).toBeGreaterThan(start);
		expect(middle).toBeGreaterThan(end);
	});
});

describe('approach', () => {
	it('moves part of the way toward the target', () => {
		const next = approach(0, 10, 5, 0.1);
		expect(next).toBeGreaterThan(0);
		expect(next).toBeLessThan(10);
	});

	it('covers more ground with a higher rate', () => {
		expect(approach(0, 10, 10, 0.1)).toBeGreaterThan(approach(0, 10, 5, 0.1));
	});

	it('works in either direction', () => {
		expect(approach(10, 0, 5, 0.1)).toBeLessThan(10);
	});

	it('snaps to the target once close enough', () => {
		expect(approach(0, 10, 5, 10)).toBe(10);
	});

	it('does not move when no time has passed', () => {
		expect(approach(3, 10, 5, 0)).toBe(3);
	});
});

describe('canMove', () => {
	it('can move either way from the center', () => {
		expect(canMove(0, 100, -1)).toBe(true);
		expect(canMove(0, 100, 1)).toBe(true);
	});

	it('cannot move past the right edge, but can move back left', () => {
		expect(canMove(100, 100, 1)).toBe(false);
		expect(canMove(100, 100, -1)).toBe(true);
	});

	it('cannot move past the left edge, but can move back right', () => {
		expect(canMove(-100, 100, -1)).toBe(false);
		expect(canMove(-100, 100, 1)).toBe(true);
	});

	it('cannot move at all when there is no room', () => {
		expect(canMove(0, 0, -1)).toBe(false);
		expect(canMove(0, 0, 1)).toBe(false);
	});
});
