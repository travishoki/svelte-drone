import { describe, expect, it } from 'vitest';
import {
	accepts,
	characterUnder,
	clipBelowGround,
	fall,
	groundShift,
	isHired,
	isHireable,
	isOverPedestal,
	isPlaced,
	isOverTrash,
	isTrashable,
	lineUp,
	moveAndTilt,
	pedestalX,
	studsFromMiddle,
	trashX
} from './scene.utils';
import {
	FRIEND_SPACING,
	GROUND_BRICK_WIDTH,
	GROUND_STUD_SPACING,
	PEDESTAL_MARGIN_STUDS,
	PEDESTAL_STUDS,
	PEDESTAL_WIDTH,
	TRASH_LID_STUDS,
	TRASH_MARGIN_STUDS,
	TRASH_WIDTH
} from './layout.constants';

/** Screen widths to check the trash can and pedestal at, all 900 tall. */
const WIDTHS = [1024, 1100, 1280, 1366, 1600, 1920, 2000];

/**
 * Whether sideways position `x`, in pixels from the middle of the screen, falls on a line
 * between two of the ground's studs (the ground's studs are lined up on the middle).
 */
function onStudLine(x: number, screenHeight: number) {
	const studs = x / (GROUND_STUD_SPACING * screenHeight);
	return Math.abs(studs - Math.round(studs)) < 1e-6;
}

const LINE_UP = [
	{ id: 'a', x: -1 },
	{ id: 'b', x: 0 },
	{ id: 'c', x: 1 }
];

describe('characterUnder', () => {
	it('finds the character right under the drone', () => {
		expect(characterUnder(LINE_UP, 1, 0.2)?.id).toBe('c');
	});

	it('finds a character within reach on either side', () => {
		expect(characterUnder(LINE_UP, -0.8, 0.2)?.id).toBe('a');
		expect(characterUnder(LINE_UP, 0.2, 0.2)?.id).toBe('b');
	});

	it('finds nobody when the drone lands between characters', () => {
		expect(characterUnder(LINE_UP, 0.5, 0.2)).toBeUndefined();
	});

	it('picks the closest when characters overlap', () => {
		const sceneed = [
			{ id: 'a', x: 0 },
			{ id: 'b', x: 0.1 }
		];
		expect(characterUnder(sceneed, 0.08, 0.2)?.id).toBe('b');
		expect(characterUnder(sceneed, 0.02, 0.2)?.id).toBe('a');
	});
});

describe('trashX', () => {
	it('puts the trash can near the left edge, measured from the center', () => {
		expect(trashX(2000, 1000)).toBeLessThan(-800);
		expect(trashX(2000, 1000) - TRASH_WIDTH * 500).toBeGreaterThan(-1000);
	});

	it("lines the lid's edges up with the ground's studs, at any screen width", () => {
		const lidHalf = (TRASH_LID_STUDS * GROUND_STUD_SPACING * 900) / 2;
		for (const width of WIDTHS) {
			const middle = trashX(width, 900);
			expect(onStudLine(middle - lidHalf, 900)).toBe(true);
			expect(onStudLine(middle + lidHalf, 900)).toBe(true);
			// At least the margin's studs, and less than one more, are left on the left.
			const margin = (middle - lidHalf + width / 2) / (GROUND_STUD_SPACING * 900);
			expect(margin).toBeGreaterThanOrEqual(TRASH_MARGIN_STUDS - 1e-6);
			expect(margin).toBeLessThan(TRASH_MARGIN_STUDS + 1);
		}
	});

	it('mirrors the pedestal across the middle of the screen', () => {
		for (const width of WIDTHS) {
			const lidLeft = trashX(width, 900) - (TRASH_LID_STUDS * GROUND_STUD_SPACING * 900) / 2;
			const topRight = pedestalX(width, 900) + (PEDESTAL_STUDS * GROUND_STUD_SPACING * 900) / 2;
			expect(topRight).toBeCloseTo(-lidLeft);
		}
	});
});

describe('groundShift', () => {
	it('centers a brick in the middle for an odd number of characters', () => {
		expect(groundShift(1)).toBe(0);
		expect(groundShift(3)).toBe(0);
		expect(groundShift(5)).toBe(0);
	});

	it('puts a seam in the middle for an even number of characters', () => {
		expect(groundShift(2)).toBe(0.5);
		expect(groundShift(4)).toBe(0.5);
	});

	it('stands every character in the middle of a brick of its own', () => {
		for (let count = 1; count <= 5; count++) {
			const slots = Array.from({ length: count }, (_, i) => i - (count - 1) / 2);
			const bricks = slots.map((slot) => {
				// Which brick the character stands on, and how far across it (0.5 is the middle).
				const across = (slot * FRIEND_SPACING) / GROUND_BRICK_WIDTH + 0.5 - groundShift(count);
				return { brick: Math.floor(across), across: across - Math.floor(across) };
			});
			for (const { across } of bricks) expect(across).toBeCloseTo(0.5);
			expect(new Set(bricks.map(({ brick }) => brick)).size).toBe(count);
		}
	});
});

describe('studsFromMiddle', () => {
	it("rounds half the screen's width down to a whole number of studs", () => {
		const stud = GROUND_STUD_SPACING * 900;
		expect(studsFromMiddle(1600, 900)).toBeCloseTo(Math.floor(800 / stud) * stud);
		expect(studsFromMiddle(1600, 900)).toBeLessThanOrEqual(800);
		expect(800 - studsFromMiddle(1600, 900)).toBeLessThan(stud);
	});

	it('keeps a half-width that is already a whole number of studs', () => {
		const stud = GROUND_STUD_SPACING * 900;
		expect(studsFromMiddle(40 * stud, 900)).toBeCloseTo(20 * stud);
	});
});

describe('fall', () => {
	it('speeds up as it falls', () => {
		const first = fall(100, 0, 1000, 0.1);
		const second = fall(first.height, first.speed, 1000, 0.1);
		expect(100 - first.height).toBeLessThan(first.height - second.height);
	});

	it('stops at the ground', () => {
		expect(fall(5, 500, 1000, 0.1)).toEqual({ height: 0, speed: 0 });
	});
});

describe('isOverTrash', () => {
	const trash = trashX(2000, 1000);
	const halfWidth = (TRASH_WIDTH * 1000) / 2;

	it('is true over the middle of the trash can', () => {
		expect(isOverTrash(trash, 2000, 1000)).toBe(true);
	});

	it('is true right up to either edge', () => {
		expect(isOverTrash(trash - halfWidth, 2000, 1000)).toBe(true);
		expect(isOverTrash(trash + halfWidth, 2000, 1000)).toBe(true);
	});

	it('is false just past either edge', () => {
		expect(isOverTrash(trash - halfWidth - 1, 2000, 1000)).toBe(false);
		expect(isOverTrash(trash + halfWidth + 1, 2000, 1000)).toBe(false);
	});
});

describe('lineUp', () => {
	it('puts each character in its spot, wherever that is', () => {
		const characters = lineUp([
			{ id: 'red', slot: -2 },
			{ id: 'me', slot: 1 },
			{ id: 'blonde', slot: 0 }
		]);
		expect(characters.map((c) => [c.id, c.x])).toEqual([
			['red', -2 * FRIEND_SPACING],
			['me', FRIEND_SPACING],
			['blonde', 0]
		]);
	});

	it('numbers the applicants from 1, left to right', () => {
		const characters = lineUp([
			{ id: 'red', slot: 1 },
			{ id: 'me', slot: -1 },
			{ id: 'blonde', slot: 0 }
		]);
		expect(characters.map((c) => [c.id, c.applicant])).toEqual([
			['red', 3],
			['me', 1],
			['blonde', 2]
		]);
	});

	it('starts everyone standing still on the ground, out of the trash', () => {
		for (const character of lineUp([
			{ id: 'me', slot: 0 },
			{ id: 'black', slot: 1 }
		])) {
			expect(character).toMatchObject({
				standsOn: 'ground',
				offset: 0,
				height: 0,
				speed: 0,
				tilt: 0
			});
		}
	});
});

describe('moveAndTilt', () => {
	it('moves, then tilts', () => {
		expect(moveAndTilt(12, -30, 8)).toBe('translate(12px, -30px) rotate(8deg)');
	});
});

describe('clipBelowGround', () => {
	it("doesn't clip anything above the ground", () => {
		expect(clipBelowGround(50, 20)).toBe('none');
		expect(clipBelowGround(20, 20)).toBe('none');
	});

	it('clips the part that has sunk below the ground', () => {
		expect(clipBelowGround(5, 20)).toBe('inset(0 0 15px 0)');
		expect(clipBelowGround(0, 20)).toBe('inset(0 0 20px 0)');
	});

	it("doesn't clip characters that don't sink", () => {
		expect(clipBelowGround(0, 0)).toBe('none');
	});
});

describe('pedestalX', () => {
	it('puts the pedestal near the right edge, measured from the center', () => {
		expect(pedestalX(2000, 1000)).toBeGreaterThan(700);
		expect(pedestalX(2000, 1000) + PEDESTAL_WIDTH * 500).toBeLessThan(1000);
	});

	it("lines the top's edges up with the ground's studs, at any screen width", () => {
		const topHalf = (PEDESTAL_STUDS * GROUND_STUD_SPACING * 900) / 2;
		for (const width of WIDTHS) {
			const middle = pedestalX(width, 900);
			expect(onStudLine(middle - topHalf, 900)).toBe(true);
			expect(onStudLine(middle + topHalf, 900)).toBe(true);
			// At least the margin's studs, and less than one more, are left on the right.
			const margin = (width / 2 - (middle + topHalf)) / (GROUND_STUD_SPACING * 900);
			expect(margin).toBeGreaterThanOrEqual(PEDESTAL_MARGIN_STUDS - 1e-6);
			expect(margin).toBeLessThan(PEDESTAL_MARGIN_STUDS + 1);
		}
	});
});

describe('isOverPedestal', () => {
	const pedestal = pedestalX(2000, 1000);
	const halfWidth = (PEDESTAL_WIDTH * 1000) / 2;

	it('is true from edge to edge of the pedestal', () => {
		// A hair inside each edge, since the width isn't a round number of pixels.
		expect(isOverPedestal(pedestal, 2000, 1000)).toBe(true);
		expect(isOverPedestal(pedestal - halfWidth + 0.001, 2000, 1000)).toBe(true);
		expect(isOverPedestal(pedestal + halfWidth - 0.001, 2000, 1000)).toBe(true);
	});

	it('is false just past either edge', () => {
		expect(isOverPedestal(pedestal - halfWidth - 1, 2000, 1000)).toBe(false);
		expect(isOverPedestal(pedestal + halfWidth + 1, 2000, 1000)).toBe(false);
	});
});

describe('isTrashable', () => {
	it('lets the friends be thrown away, but not the main character', () => {
		expect(isTrashable('red')).toBe(true);
		expect(isTrashable('blonde')).toBe(true);
		expect(isTrashable('me')).toBe(false);
	});
});

describe('isHired', () => {
	it('is true only once a character has landed on the pedestal', () => {
		expect(isHired({ standsOn: 'pedestal', height: 0 })).toBe(true);
		expect(isHired({ standsOn: 'pedestal', height: 40 })).toBe(false);
		expect(isHired({ standsOn: 'ground', height: 0 })).toBe(false);
		expect(isHired({ standsOn: 'trash', height: 0 })).toBe(false);
	});
});

describe('isPlaced', () => {
	it('places the main character on the pedestal', () => {
		expect(isPlaced({ id: 'me', standsOn: 'pedestal', height: 0 })).toBe(true);
		expect(isPlaced({ id: 'me', standsOn: 'pedestal', height: 40 })).toBe(false);
		expect(isPlaced({ id: 'me', standsOn: 'ground', height: 0 })).toBe(false);
	});

	it('places friends in the trash can', () => {
		expect(isPlaced({ id: 'red', standsOn: 'trash', height: 0 })).toBe(true);
		expect(isPlaced({ id: 'red', standsOn: 'trash', height: 40 })).toBe(false);
		expect(isPlaced({ id: 'red', standsOn: 'ground', height: 0 })).toBe(false);
	});
});

describe('accepts', () => {
	it('lets the trash can take anyone but the main character', () => {
		expect(accepts('trash', 'red')).toBe(true);
		expect(accepts('trash', 'me')).toBe(false);
	});

	it('lets the pedestal take only the main character', () => {
		expect(accepts('pedestal', 'me')).toBe(true);
		expect(accepts('pedestal', 'red')).toBe(false);
	});
});

describe('isHireable', () => {
	it('only lets the main character be hired', () => {
		expect(isHireable('me')).toBe(true);
		expect(isHireable('red')).toBe(false);
		expect(isHireable('brunette')).toBe(false);
	});
});
