import { describe, it, expect } from 'vitest';
import { DIVE_DEPTH, DIVE_DURATION, RISE_DURATION, STEP } from './drone.constants';
import { Drone } from './drone.svelte';

const CONTAINER_WIDTH = 500;
const CONTAINER_HEIGHT = 400;
const DRONE_WIDTH = 100;

/** How far a full dive goes in the default container. */
const BOTTOM = CONTAINER_HEIGHT * DIVE_DEPTH;
/** How far the drone can go sideways in the default container. */
const SIDE_LIMIT = (CONTAINER_WIDTH - DRONE_WIDTH) / 2;

function makeDrone(
	containerWidth = CONTAINER_WIDTH,
	containerHeight = CONTAINER_HEIGHT,
	width = DRONE_WIDTH
) {
	const drone = new Drone();
	drone.containerWidth = containerWidth;
	drone.containerHeight = containerHeight;
	drone.width = width;
	return drone;
}

function repeat(times: number, fn: () => void) {
	for (let i = 0; i < times; i++) fn();
}

describe('Drone sideways movement', () => {
	it('starts centered at its starting height', () => {
		const drone = makeDrone();
		expect(drone.x).toBe(0);
		expect(drone.y).toBe(0);
		expect(drone.phase).toBe('idle');
	});

	it('moves one step per key press', () => {
		const drone = makeDrone();
		drone.keyDown('d');
		drone.keyDown('ArrowRight');
		expect(drone.x).toBe(2 * STEP);
		drone.keyDown('a');
		expect(drone.x).toBe(STEP);
	});

	it('keeps moving on held-key repeats', () => {
		const drone = makeDrone();
		drone.keyDown('d');
		drone.keyDown('d', true);
		expect(drone.x).toBe(2 * STEP);
	});

	it('stops at the sides of the container', () => {
		const drone = makeDrone();
		repeat(50, () => drone.moveSideways(1));
		expect(drone.x).toBe(SIDE_LIMIT);
		repeat(50, () => drone.moveSideways(-1));
		expect(drone.x).toBe(-SIDE_LIMIT);
	});

	it('cannot move when the container is narrower than the drone', () => {
		const drone = makeDrone(DRONE_WIDTH - 20);
		drone.moveSideways(1);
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
		drone.update(DIVE_DURATION / 2);
		drone.keyDown('d');
		expect(drone.x).toBe(STEP);
	});

	it('stays inside the container when it shrinks mid-dive', () => {
		const drone = makeDrone();
		drone.dive();
		drone.update(DIVE_DURATION);
		drone.containerHeight = CONTAINER_HEIGHT / 2;
		expect(drone.y).toBe(BOTTOM / 2);
	});
});
