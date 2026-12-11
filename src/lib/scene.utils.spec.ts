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
	isThrownAway,
	isTrashable,
	lineUp,
	moveAndTilt,
	pedestalX,
	swingWith,
	trashClip,
	trashX
} from './scene.utils';
import {
	CHARACTER_DROP,
	CHARACTER_HEIGHT,
	CHARACTER_WIDTH,
	FRIEND_SPACING,
	GROUND_BRICK_WIDTH,
	GROUND_STUD_SPACING,
	PEDESTAL_BASE_STUDS,
	PEDESTAL_WIDTH,
	TRASH_BOTTOM_STUDS,
	TRASH_SINK,
	TRASH_WIDTH
} from './layout.constants';
import { CHARACTER_COUNT } from './lego-friend.constants';

/** The outer seam of the brick just past the last character's, from the middle. */
const OUTER_SEAM = ((CHARACTER_COUNT - 1) / 2) * FRIEND_SPACING + GROUND_BRICK_WIDTH * 1.5;

/** How far `x` is from the nearest of the ground's stud lines (seams included), in studs. */
function offStudGrid(x: number) {
	const studs = (x / GROUND_BRICK_WIDTH - groundShift(CHARACTER_COUNT) + 0.5) * 4;
	return Math.abs(studs - Math.round(studs));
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
	it("puts the left edge of the can's bottom on the left seam of the brick past the first character's", () => {
		const bottomLeft = trashX(1) - (TRASH_BOTTOM_STUDS * GROUND_STUD_SPACING) / 2;
		expect(bottomLeft).toBeCloseTo(-OUTER_SEAM);
		expect(offStudGrid(bottomLeft)).toBeCloseTo(0);
	});

	it('scales with the screen', () => {
		expect(trashX(1000)).toBeCloseTo(trashX(1) * 1000);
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
	const trash = trashX(1000);
	const halfWidth = (TRASH_WIDTH * 1000) / 2;

	it('is true over the middle of the trash can', () => {
		expect(isOverTrash(trash, 1000)).toBe(true);
	});

	it('is true right up to either edge', () => {
		// A hair inside each edge, since the width isn't a round number of pixels.
		expect(isOverTrash(trash - halfWidth + 0.001, 1000)).toBe(true);
		expect(isOverTrash(trash + halfWidth - 0.001, 1000)).toBe(true);
	});

	it('is false just past either edge', () => {
		expect(isOverTrash(trash - halfWidth - 1, 1000)).toBe(false);
		expect(isOverTrash(trash + halfWidth + 1, 1000)).toBe(false);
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
	it("puts the right edge of the pedestal's base on the right seam of the brick past the last character's", () => {
		const baseRight = pedestalX(1) + (PEDESTAL_BASE_STUDS * GROUND_STUD_SPACING) / 2;
		expect(baseRight).toBeCloseTo(OUTER_SEAM);
		expect(offStudGrid(baseRight)).toBeCloseTo(0);
	});

	it('scales with the screen', () => {
		expect(pedestalX(1000)).toBeCloseTo(pedestalX(1) * 1000);
	});
});

describe('isOverPedestal', () => {
	const pedestal = pedestalX(1000);
	const halfWidth = (PEDESTAL_WIDTH * 1000) / 2;

	it('is true from edge to edge of the pedestal', () => {
		// A hair inside each edge, since the width isn't a round number of pixels.
		expect(isOverPedestal(pedestal, 1000)).toBe(true);
		expect(isOverPedestal(pedestal - halfWidth + 0.001, 1000)).toBe(true);
		expect(isOverPedestal(pedestal + halfWidth - 0.001, 1000)).toBe(true);
	});

	it('is false just past either edge', () => {
		expect(isOverPedestal(pedestal - halfWidth - 1, 1000)).toBe(false);
		expect(isOverPedestal(pedestal + halfWidth + 1, 1000)).toBe(false);
	});
});

describe('swingWith', () => {
	it("doesn't move anything while the drone is level", () => {
		const swing = swingWith(5, 100, 0);
		expect(swing.x).toBeCloseTo(5);
		expect(swing.y).toBeCloseTo(0);
	});

	it('swings something hanging below the middle the other way as the drone tips', () => {
		// Tipping clockwise (to the right) swings what hangs underneath to the left.
		const swing = swingWith(0, 100, 10);
		expect(swing.x).toBeCloseTo(-100 * Math.sin(Math.PI / 18));
		expect(swing.y).toBeLessThan(0);
	});

	it('keeps it the same distance from the middle of the drone', () => {
		const swing = swingWith(30, 100, 12);
		expect(Math.hypot(swing.x, 100 + swing.y)).toBeCloseTo(Math.hypot(30, 100));
	});
});

describe('trashClip', () => {
	const UNIT = 100;
	/** The clip's corners, in pixels from the top left of the character's box. */
	function corners(clip: string) {
		return [...clip.matchAll(/(-?[\d.]+)px (-?[\d.]+)px/g)].map(([, x, y]) => ({
			x: Number(x),
			y: Number(y)
		}));
	}
	const atRest = corners(trashClip(0, 0, UNIT));
	const width = CHARACTER_WIDTH * UNIT;
	// Its corners: two far above, then down the right of the can's body and up its left.
	const [, , , topRight, bottomRight, bottomLeft, topLeft] = atRest;

	it("shows only what's within the can's body, narrower than the character at the bottom", () => {
		expect(bottomLeft.x).toBeGreaterThan(0);
		expect(bottomRight.x).toBeLessThan(width);
		expect(bottomRight.x - bottomLeft.x).toBeLessThan(topRight.x - topLeft.x);
	});

	it('is centered on the can', () => {
		// The corners are rounded to hundredths of a pixel.
		expect(bottomLeft.x + bottomRight.x).toBeCloseTo(width, 1);
		expect(topLeft.x + topRight.x).toBeCloseTo(width, 1);
	});

	it('hides everything below the ground the can stands on', () => {
		// The character's feet are CHARACTER_DROP up from its box's bottom, and sunk TRASH_SINK.
		const ground = (CHARACTER_HEIGHT - CHARACTER_DROP - TRASH_SINK) * UNIT;
		expect(bottomLeft.y).toBeCloseTo(ground, 1);
		expect(bottomRight.y).toBeCloseTo(ground, 1);
	});

	it('stays put with the can while the character falls into it', () => {
		const falling = corners(trashClip(50, 20, UNIT));
		atRest.slice(3, 7).forEach((corner, i) => {
			expect(falling[i + 3].y).toBeCloseTo(corner.y + 50, 1);
			expect(falling[i + 3].x).toBeCloseTo(corner.x - 20, 1);
		});
	});
});

describe('isThrownAway', () => {
	it('is true once a character has sunk all the way into the trash can', () => {
		expect(isThrownAway({ standsOn: 'trash', height: 0 })).toBe(true);
	});

	it('is false while it is still falling in, or anywhere else', () => {
		expect(isThrownAway({ standsOn: 'trash', height: 10 })).toBe(false);
		expect(isThrownAway({ standsOn: 'ground', height: 0 })).toBe(false);
		expect(isThrownAway({ standsOn: 'pedestal', height: 0 })).toBe(false);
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
