import { describe, expect, it } from 'vitest';
import { GROUND_STUD_HEIGHT, GROUND_STUD_SPACING, GROUND_STUD_WIDTH } from './layout.constants';
import { STUD_OVERLAP } from './stud.constants';
import { studCenters, studRects, studSize } from './stud.utils';

describe('studSize', () => {
	it("gives the ground's stud size in a drawing's own units", () => {
		const size = studSize(0.001);
		expect(size.width).toBeCloseTo(GROUND_STUD_WIDTH / 0.001);
		expect(size.height).toBeCloseTo(GROUND_STUD_HEIGHT / 0.001);
		expect(size.spacing).toBeCloseTo(GROUND_STUD_SPACING / 0.001);
	});

	it('comes out the same size on screen whatever the drawing unit', () => {
		expect(studSize(0.001).width * 0.001).toBeCloseTo(studSize(0.002).width * 0.002);
	});
});

describe('studCenters', () => {
	it('spaces the studs evenly, half a stud in from each end', () => {
		expect(studCenters(10, 3, 20)).toEqual([20, 40, 60]);
	});

	it('fills a top exactly a whole number of studs wide', () => {
		const centers = studCenters(4, 6, 32);
		expect(centers[0] - 4).toBe(16);
		expect(4 + 6 * 32 - centers.at(-1)!).toBe(16);
	});

	it('gives nothing for no studs', () => {
		expect(studCenters(0, 0, 20)).toEqual([]);
	});
});

describe('studRects', () => {
	const size = { width: 48, height: 17, spacing: 80 };

	it('centers the stud on x, standing on the top edge and reaching into it', () => {
		const { body } = studRects(100, 50, size);
		expect(body).toEqual({ x: 76, y: 33, width: 48, height: 17 + STUD_OVERLAP });
	});

	it("places the highlight like the ground's studs", () => {
		const { highlight } = studRects(100, 50, size);
		expect(highlight.x).toBeCloseTo(80);
		expect(highlight.y).toBeCloseTo(36);
		expect(highlight.width).toBeCloseTo(10);
		expect(highlight.height).toBeCloseTo(12);
	});
});
