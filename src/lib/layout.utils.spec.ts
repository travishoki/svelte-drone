import { describe, expect, it } from 'vitest';
import {
	GROUND_BRICK_WIDTH,
	GROUND_STUD_SPACING,
	PEDESTAL_CENTER,
	PEDESTAL_STUDS,
	SCENE_BRICKS,
	SCENE_MAX_WIDTH,
	SCENE_WIDTH,
	TRASH_CENTER,
	TRASH_LID_STUDS
} from './layout.constants';
import { CHARACTER_COUNT } from './lego-friend.constants';
import { UNIT_CSS, sceneUnit, units } from './layout.utils';

describe('SCENE_BRICKS', () => {
	it('is 8 bricks with four characters', () => {
		if (CHARACTER_COUNT === 4) expect(SCENE_BRICKS).toBeCloseTo(8);
	});

	it('fits the trash can and pedestal, with the pedestal reaching the right edge', () => {
		const half = SCENE_WIDTH / 2;
		expect(TRASH_CENTER + (TRASH_LID_STUDS * GROUND_STUD_SPACING) / 2).toBeLessThanOrEqual(half);
		expect(PEDESTAL_CENTER + (PEDESTAL_STUDS * GROUND_STUD_SPACING) / 2).toBeCloseTo(half);
	});
});

describe('sceneUnit', () => {
	it('makes the scene exactly as wide as the screen', () => {
		expect(sceneUnit(1000) * SCENE_WIDTH).toBeCloseTo(1000);
	});

	it(`stops growing at ${SCENE_MAX_WIDTH}px wide`, () => {
		expect(sceneUnit(3000)).toBe(sceneUnit(SCENE_MAX_WIDTH));
		expect(sceneUnit(SCENE_MAX_WIDTH) * SCENE_WIDTH).toBeCloseTo(SCENE_MAX_WIDTH);
	});

	it('makes each ground brick an eighth of the width with four characters', () => {
		if (CHARACTER_COUNT === 4) expect(sceneUnit(800) * GROUND_BRICK_WIDTH).toBeCloseTo(100);
	});
});

describe('UNIT_CSS', () => {
	it('works it out the same way in CSS', () => {
		expect(UNIT_CSS).toBe(`calc(min(100vw, ${SCENE_MAX_WIDTH}px) / ${SCENE_WIDTH})`);
	});
});

describe('units', () => {
	it('scales the --unit custom property', () => {
		expect(units(0.2)).toBe('calc(var(--unit) * 0.2)');
	});
});
