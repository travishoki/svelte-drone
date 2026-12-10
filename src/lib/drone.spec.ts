import { describe, it, expect } from 'vitest';
import { Drone, directionForKey } from './drone.svelte';

function makeDrone(containerWidth = 500, width = 100, step = 20) {
	const drone = new Drone(step);
	drone.containerWidth = containerWidth;
	drone.width = width;
	return drone;
}

describe('directionForKey', () => {
	it('maps A and the left arrow to left', () => {
		expect(directionForKey('a')).toBe(-1);
		expect(directionForKey('A')).toBe(-1);
		expect(directionForKey('ArrowLeft')).toBe(-1);
	});

	it('maps D and the right arrow to right', () => {
		expect(directionForKey('d')).toBe(1);
		expect(directionForKey('D')).toBe(1);
		expect(directionForKey('ArrowRight')).toBe(1);
	});

	it('ignores other keys', () => {
		expect(directionForKey('w')).toBeNull();
		expect(directionForKey('ArrowUp')).toBeNull();
	});
});

describe('Drone', () => {
	it('starts centered', () => {
		expect(makeDrone().x).toBe(0);
	});

	it('moves one step per call', () => {
		const drone = makeDrone();
		drone.move(1);
		drone.move(1);
		expect(drone.x).toBe(40);
		drone.move(-1);
		expect(drone.x).toBe(20);
	});

	it('stops at the edges of the container', () => {
		const drone = makeDrone(500, 100);
		for (let i = 0; i < 50; i++) drone.move(1);
		expect(drone.x).toBe(200);
		for (let i = 0; i < 50; i++) drone.move(-1);
		expect(drone.x).toBe(-200);
	});

	it('stays inside the container when it shrinks', () => {
		const drone = makeDrone(500, 100);
		for (let i = 0; i < 50; i++) drone.move(1);
		drone.containerWidth = 300;
		expect(drone.x).toBe(100);
	});

	it('cannot move when the container is narrower than the drone', () => {
		const drone = makeDrone(80, 100);
		drone.move(1);
		expect(drone.x).toBe(0);
	});
});
