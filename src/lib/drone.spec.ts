import { describe, it, expect } from 'vitest';
import {
	DIVE_DEPTH,
	DIVE_DURATION,
	MAX_TILT,
	RISE_DURATION,
	SIDEWAYS_SPEED
} from './drone.constants';
import { Drone } from './drone.svelte';
import { TARGET_REACH } from './layout.constants';
import { sceneUnit } from './layout.utils';

const CONTAINER_WIDTH = 500;
const DRONE_WIDTH = 100;

/** How far a full dive goes in the default container. */
const BOTTOM = sceneUnit(CONTAINER_WIDTH) * DIVE_DEPTH;
/** Pixels per second the drone moves sideways in the default container. */
const SPEED = SIDEWAYS_SPEED * sceneUnit(CONTAINER_WIDTH);
/**
 * How far the drone can go sideways in the default container: to the edge, or to the
 * middle of the farther of the trash can and pedestal if that's farther.
 */
const SIDE_LIMIT = Math.max(
	(CONTAINER_WIDTH - DRONE_WIDTH) / 2,
	TARGET_REACH * sceneUnit(CONTAINER_WIDTH)
);
/** Length of one animation frame at 60 frames per second. */
const FRAME = 1 / 60;

function makeDrone(containerWidth = CONTAINER_WIDTH, width = DRONE_WIDTH) {
	const drone = new Drone();
	drone.containerWidth = containerWidth;
	drone.width = width;
	return drone;
}

/** Runs the drone frame by frame for `seconds`, like the page's animation loop. */
function run(drone: Drone, seconds: number) {
	for (let t = 0; t < seconds; t += FRAME) drone.update(FRAME);
}

describe('Drone sideways movement', () => {
	it('starts centered at its starting height', () => {
		const drone = makeDrone();
		expect(drone.x).toBe(0);
		expect(drone.y).toBe(0);
		expect(drone.phase).toBe('idle');
	});

	it('starts moving on the very first frame after a key press', () => {
		const drone = makeDrone();
		drone.keyDown('d');
		drone.update(FRAME);
		expect(drone.x).toBeGreaterThan(0);
	});

	it('moves right at a steady speed while held', () => {
		const drone = makeDrone();
		drone.keyDown('ArrowRight');
		drone.update(0.1);
		expect(drone.x).toBeCloseTo(SPEED * 0.1);
	});

	it('moves at the same speed in bricks on any screen', () => {
		const small = makeDrone(400);
		small.keyDown('d');
		small.update(0.1);
		expect(small.x / small.unit).toBeCloseTo(SIDEWAYS_SPEED * 0.1);
	});

	it('moves left at a steady speed while held', () => {
		const drone = makeDrone();
		drone.keyDown('a');
		drone.update(0.1);
		expect(drone.x).toBeCloseTo(-SPEED * 0.1);
	});

	it('stops when the key is released', () => {
		const drone = makeDrone();
		drone.keyDown('d');
		drone.update(0.1);
		drone.keyUp('d');
		const x = drone.x;
		drone.update(0.1);
		expect(drone.x).toBe(x);
	});

	it('ignores held-key repeats, so one release stops it', () => {
		const drone = makeDrone();
		drone.keyDown('d');
		drone.keyDown('d', true);
		drone.keyUp('d');
		drone.update(0.1);
		expect(drone.x).toBe(0);
	});

	it('stops at the sides of the container', () => {
		const drone = makeDrone();
		drone.keyDown('d');
		run(drone, 4);
		expect(drone.x).toBe(SIDE_LIMIT);

		drone.keyUp('d');
		drone.keyDown('a');
		run(drone, 4);
		expect(drone.x).toBe(-SIDE_LIMIT);
	});

	it('stays fully inside a container with room to spare', () => {
		const drone = makeDrone(2000, 100);
		drone.keyDown('d');
		run(drone, 5);
		expect(drone.x).toBe(950);
	});

	it('can always reach the middle of the trash can and pedestal, even if the drone hangs off the edge', () => {
		const drone = makeDrone(CONTAINER_WIDTH, CONTAINER_WIDTH);
		drone.keyDown('d');
		run(drone, 2);
		expect(drone.x).toBeCloseTo(TARGET_REACH * sceneUnit(CONTAINER_WIDTH));
	});

	it('stops after releaseAll', () => {
		const drone = makeDrone();
		drone.keyDown('a');
		drone.releaseAll();
		drone.update(0.1);
		expect(drone.x).toBe(0);
	});

	it('reports whether a key controls the drone', () => {
		const drone = makeDrone();
		expect(drone.keyDown('d')).toBe(true);
		expect(drone.keyDown('s')).toBe(true);
		expect(drone.keyDown('w')).toBe(false);
	});
});

describe('Drone dive', () => {
	it('animates down to its dive depth', () => {
		const drone = makeDrone();
		drone.keyDown('s');
		expect(drone.phase).toBe('diving');

		drone.update(DIVE_DURATION / 2);
		expect(drone.y).toBeGreaterThan(0);
		expect(drone.y).toBeLessThan(BOTTOM);

		drone.update(DIVE_DURATION / 2);
		expect(drone.y).toBe(BOTTOM);
	});

	it('animates back up after reaching the bottom', () => {
		const drone = makeDrone();
		drone.dive();
		drone.update(DIVE_DURATION);
		expect(drone.phase).toBe('rising');

		drone.update(RISE_DURATION / 2);
		expect(drone.y).toBeGreaterThan(0);
		expect(drone.y).toBeLessThan(BOTTOM);

		drone.update(RISE_DURATION / 2);
		expect(drone.y).toBe(0);
		expect(drone.phase).toBe('idle');
	});

	it('reports the frame it reaches the bottom, and only that frame', () => {
		const drone = makeDrone();
		expect(drone.update(FRAME)).toBe(false);

		drone.dive();
		expect(drone.update(DIVE_DURATION / 2)).toBe(false);
		expect(drone.update(DIVE_DURATION / 2)).toBe(true);
		expect(drone.update(RISE_DURATION / 2)).toBe(false);
		expect(drone.update(RISE_DURATION / 2)).toBe(false);
	});

	it('does not restart while already diving', () => {
		const drone = makeDrone();
		drone.dive();
		drone.update(DIVE_DURATION / 2);
		const y = drone.y;
		drone.dive();
		drone.update(DIVE_DURATION / 2);
		expect(drone.y).toBe(BOTTOM);
		expect(y).toBeLessThan(BOTTOM);
	});

	it('ignores held-key repeats so holding S does not dive again', () => {
		const drone = makeDrone();
		drone.keyDown('s');
		drone.update(DIVE_DURATION);
		drone.keyDown('s', true);
		expect(drone.phase).toBe('rising');
	});

	it('dives again from partway up when pressed while rising', () => {
		const drone = makeDrone();
		drone.dive();
		drone.update(DIVE_DURATION);
		drone.update(RISE_DURATION / 2);
		const partwayUp = drone.y;

		drone.keyDown('ArrowDown');
		expect(drone.phase).toBe('diving');
		drone.update(0.01);
		expect(drone.y).toBeGreaterThan(partwayUp);
	});

	it('keeps moving sideways during a dive', () => {
		const drone = makeDrone();
		drone.dive();
		drone.keyDown('d');
		drone.update(0.1);
		expect(drone.x).toBeCloseTo(SPEED * 0.1);
		expect(drone.y).toBeGreaterThan(0);
	});

	it('stays inside the container when it shrinks mid-dive', () => {
		const drone = makeDrone();
		drone.dive();
		drone.update(DIVE_DURATION);
		drone.containerWidth = CONTAINER_WIDTH / 2;
		expect(drone.y).toBe(BOTTOM / 2);
	});
});

describe('Drone tilt', () => {
	/** Wide enough that the drone doesn't reach an edge during these tests. */
	const WIDE = 100_000;
	/** Long enough for the tilt to fully settle. */
	const SETTLE = 2;

	it('starts level', () => {
		expect(makeDrone().tilt).toBe(0);
	});

	it('tips counterclockwise while moving left', () => {
		const drone = makeDrone(WIDE);
		drone.keyDown('a');
		run(drone, SETTLE);
		expect(drone.tilt).toBe(-MAX_TILT);
	});

	it('tips clockwise while moving right', () => {
		const drone = makeDrone(WIDE);
		drone.keyDown('ArrowRight');
		run(drone, SETTLE);
		expect(drone.tilt).toBe(MAX_TILT);
	});

	it('moves and tips at the same time', () => {
		const drone = makeDrone(WIDE);
		drone.keyDown('d');
		drone.update(FRAME);
		expect(drone.x).toBeGreaterThan(0);
		expect(drone.tilt).toBeGreaterThan(0);
		expect(drone.tilt).toBeLessThan(MAX_TILT);
	});

	it('levels out after the key is released', () => {
		const drone = makeDrone(WIDE);
		drone.keyDown('d');
		run(drone, SETTLE);
		drone.keyUp('d');
		run(drone, SETTLE);
		expect(drone.tilt).toBe(0);
	});

	it('follows the most recently pressed key when both are held', () => {
		const drone = makeDrone(WIDE);
		drone.keyDown('a');
		drone.keyDown('d');
		run(drone, SETTLE);
		expect(drone.tilt).toBe(MAX_TILT);

		drone.keyUp('d');
		run(drone, SETTLE);
		expect(drone.tilt).toBe(-MAX_TILT);
	});

	it('levels out when held against an edge', () => {
		const drone = makeDrone();
		drone.keyDown('d');
		run(drone, SETTLE);
		expect(drone.x).toBe(SIDE_LIMIT);
		expect(drone.tilt).toBe(0);
	});

	it('levels out after releaseAll', () => {
		const drone = makeDrone(WIDE);
		drone.keyDown('a');
		run(drone, SETTLE);
		drone.releaseAll();
		run(drone, SETTLE);
		expect(drone.tilt).toBe(0);
	});

	it('does not tip when diving', () => {
		const drone = makeDrone();
		drone.keyDown('s');
		run(drone, DIVE_DURATION);
		expect(drone.tilt).toBe(0);
	});
});

describe('Drone held keys', () => {
	it('holds no key to start with', () => {
		expect(new Drone().holdingKey).toBe(false);
	});

	it('is holding a key while a left, right or dive key is down', () => {
		for (const key of ['a', 'ArrowRight', 's', 'ArrowDown']) {
			const drone = new Drone();
			drone.keyDown(key);
			expect(drone.holdingKey).toBe(true);
			drone.keyUp(key);
			expect(drone.holdingKey).toBe(false);
		}
	});

	it("doesn't count keys that don't fly the drone", () => {
		const drone = new Drone();
		drone.keyDown(' ');
		drone.keyDown('x');
		expect(drone.holdingKey).toBe(false);
	});

	it('is still holding a key until every held key is let go', () => {
		const drone = new Drone();
		drone.keyDown('a');
		drone.keyDown('s');
		drone.keyUp('a');
		expect(drone.holdingKey).toBe(true);
		drone.keyUp('s');
		expect(drone.holdingKey).toBe(false);
	});

	it('lets go of every key after releaseAll', () => {
		const drone = new Drone();
		drone.keyDown('d');
		drone.keyDown('ArrowDown');
		drone.releaseAll();
		expect(drone.holdingKey).toBe(false);
	});
});

describe('Drone flying home', () => {
	it('flies back to the center on its own and stops there', () => {
		const drone = makeDrone();
		drone.keyDown('ArrowRight');
		run(drone, 0.3);
		drone.keyUp('ArrowRight');
		expect(drone.x).toBeGreaterThan(0);

		drone.flyHome();
		run(drone, 0.1);
		// On its way, tipping toward the center.
		expect(drone.x).toBeGreaterThan(0);
		expect(drone.tilt).toBeLessThan(0);

		run(drone, 1);
		expect(drone.x).toBe(0);
		expect(drone.homing).toBe(true);
		run(drone, 1);
		expect(drone.x).toBe(0);
		expect(drone.tilt).toBeCloseTo(0);
	});

	it('flies home from the left as well', () => {
		const drone = makeDrone();
		drone.keyDown('ArrowLeft');
		run(drone, 0.3);
		drone.flyHome();
		run(drone, 1);
		expect(drone.x).toBe(0);
	});

	it('starts over in the center, level and taking keys, once reset', () => {
		const drone = makeDrone();
		drone.keyDown('ArrowRight');
		drone.dive();
		run(drone, 0.2);
		drone.flyHome();

		drone.reset();
		expect(drone.x).toBe(0);
		expect(drone.y).toBe(0);
		expect(drone.tilt).toBe(0);
		expect(drone.phase).toBe('idle');
		expect(drone.homing).toBe(false);

		// The key held before is let go, and new ones work.
		run(drone, 0.2);
		expect(drone.x).toBe(0);
		expect(drone.keyDown('ArrowLeft')).toBe(true);
		run(drone, 0.2);
		expect(drone.x).toBeLessThan(0);
	});

	it('lets go of held keys and ignores new ones', () => {
		const drone = makeDrone();
		drone.keyDown('ArrowRight');
		drone.flyHome();
		expect(drone.keyDown('ArrowLeft')).toBe(false);
		expect(drone.keyDown('s')).toBe(false);
		run(drone, 1);
		expect(drone.x).toBe(0);
		expect(drone.phase).toBe('idle');
	});
});
