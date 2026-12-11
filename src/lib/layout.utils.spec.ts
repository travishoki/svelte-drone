import { describe, expect, it } from 'vitest';
import {
	CENTER_LINE_DROP,
	DRONE_GAP,
	DRONE_REACH,
	GROUND_BRICK_WIDTH,
	SCENE_ABOVE,
	SCENE_BELOW,
	SCENE_HEIGHT,
	PEDESTAL_CENTER,
	PEDESTAL_WIDTH,
	SCENE_BRICKS,
	SCENE_MAX_WIDTH,
	SCENE_WIDTH,
	TRASH_CENTER,
	TRASH_WIDTH
} from './layout.constants';
import { GAME_HEIGHT_CSS, UNIT_CSS, fromCenterLine, sceneUnit, units } from './layout.utils';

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

	it('fills the width of a tall screen', () => {
		expect(sceneUnit(800, 1200) * SCENE_WIDTH).toBeCloseTo(800);
	});

	it('fills the height of a wide screen instead', () => {
		const unit = sceneUnit(1200, 500);
		expect(unit * SCENE_HEIGHT).toBeCloseTo(500);
		expect(unit * SCENE_WIDTH).toBeLessThan(1200);
	});

	it('fits the frame on any screen', () => {
		for (const [width, height] of [
			[1280, 800],
			[1024, 600],
			[1920, 1080],
			[375, 812],
			[800, 300]
		]) {
			const unit = sceneUnit(width, height);
			expect(unit * SCENE_WIDTH).toBeLessThanOrEqual(width + 0.001);
			expect(unit * SCENE_HEIGHT).toBeLessThanOrEqual(height + 0.001);
		}
	});
});

describe('SCENE_HEIGHT', () => {
	it('runs from above the drone down to the bottom of the ground', () => {
		expect(SCENE_HEIGHT).toBeCloseTo(SCENE_ABOVE + SCENE_BELOW);
	});

	it('is 5 bricks, 5/8 as tall as it is wide', () => {
		expect(SCENE_HEIGHT / GROUND_BRICK_WIDTH).toBe(5);
		expect(SCENE_WIDTH / SCENE_HEIGHT).toBe(1.6);
	});

	it('has room above the drone, with its propellers inside the frame', () => {
		expect(SCENE_ABOVE).toBeGreaterThan(DRONE_GAP + DRONE_REACH);
	});
});

describe('fromCenterLine', () => {
	it('puts the center line where the frame comes out centered on the screen', () => {
		// The frame's top is SCENE_ABOVE above the line, its bottom SCENE_BELOW below.
		expect(CENTER_LINE_DROP - SCENE_ABOVE).toBeCloseTo(-SCENE_HEIGHT / 2);
		expect(CENTER_LINE_DROP + SCENE_BELOW).toBeCloseTo(SCENE_HEIGHT / 2);
	});

	it('measures from there, in units', () => {
		expect(fromCenterLine(0.5)).toBe(`calc(50% + calc(var(--unit) * ${CENTER_LINE_DROP + 0.5}))`);
	});
});

describe('UNIT_CSS', () => {
	it('works it out the same way in CSS', () => {
		expect(UNIT_CSS).toBe(
			`calc(min(100vw, ${SCENE_MAX_WIDTH}px, ${GAME_HEIGHT_CSS} * ${SCENE_WIDTH / SCENE_HEIGHT}) / ${SCENE_WIDTH})`
		);
	});
});

describe('units', () => {
	it('scales the --unit custom property', () => {
		expect(units(0.2)).toBe('calc(var(--unit) * 0.2)');
	});
});
