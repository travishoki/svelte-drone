import { describe, expect, it } from 'vitest';
import {
	GROUND_BRICK_WIDTH,
	PEDESTAL_CENTER,
	PEDESTAL_WIDTH,
	SCENE_BRICKS,
	SCENE_MAX_WIDTH,
	SCENE_WIDTH,
	TRASH_CENTER,
	TRASH_WIDTH
} from './layout.constants';
import { UNIT_CSS, sceneUnit, units } from './layout.utils';

describe('SCENE_BRICKS', () => {
	it('is 8 bricks', () => {
		expect(SCENE_BRICKS).toBe(8);
	});

	it('fits the trash can and pedestal, with ground showing past them', () => {
		const half = SCENE_WIDTH / 2;
		expect(TRASH_CENTER + TRASH_WIDTH / 2).toBeLessThan(half);
		expect(PEDESTAL_CENTER + PEDESTAL_WIDTH / 2).toBeLessThan(half);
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

	it('makes each ground brick an eighth of the width', () => {
		expect(sceneUnit(800) * GROUND_BRICK_WIDTH).toBeCloseTo(100);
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
