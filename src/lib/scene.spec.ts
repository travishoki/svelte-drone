import { describe, expect, it } from 'vitest';
import { Scene } from './scene.svelte';
import { trashX } from './scene.utils';
import { Drone } from './drone.svelte';
import { CHARACTER_WIDTH, FRIEND_SPACING } from './layout.constants';

const SCREEN_WIDTH = 2000;
const SCREEN_HEIGHT = 1000;
/** Pixels between neighboring characters on this screen. */
const SPACING = FRIEND_SPACING * SCREEN_HEIGHT;
/** Where the trash can is on this screen. */
const TRASH = trashX(SCREEN_WIDTH, SCREEN_HEIGHT);
/** Length of one animation frame at 60 frames per second. */
const FRAME = 1 / 60;

/** A drone over a line-up of the main character with friends on either side. */
function makeScene() {
	const drone = new Drone();
	drone.containerWidth = SCREEN_WIDTH;
	drone.containerHeight = SCREEN_HEIGHT;
	drone.width = 100;

	const scene = new Scene(drone);
	scene.place([
		{ hair: 'red', slot: -1 },
		{ hair: 'black', slot: 1 }
	]);
	return { drone, scene };
}

/** Runs the scene frame by frame for `seconds`, like the page's animation loop. */
function run(drone: Drone, scene: Scene, seconds: number) {
	for (let t = 0; t < seconds; t += FRAME) {
		if (drone.update(FRAME)) scene.land();
		scene.update(FRAME);
	}
}

/** Holds a sideways key until the drone is within a few pixels of `x` from the center. */
function flyTo(drone: Drone, scene: Scene, x: number) {
	const key = x < drone.x ? 'ArrowLeft' : 'ArrowRight';
	scene.keyDown(key);
	while (Math.abs(drone.x - x) > 5) run(drone, scene, FRAME);
	drone.keyUp(key);
}

/** Presses S, then lets the dive play out. */
function dive(drone: Drone, scene: Scene) {
	scene.keyDown('s');
	run(drone, scene, 2);
}

function find(scene: Scene, id: string) {
	return scene.characters.find((character) => character.id === id)!;
}

describe('Scene', () => {
	it('lines up the main character in the middle with the friends around it', () => {
		const { scene } = makeScene();
		expect(scene.characters.map((c) => [c.id, c.x, c.trashed])).toEqual([
			['me', 0, false],
			['red', -FRIEND_SPACING, false],
			['black', FRIEND_SPACING, false]
		]);
		expect(scene.carried).toBeUndefined();
	});

	it('picks up the character the drone lands on', () => {
		const { drone, scene } = makeScene();
		dive(drone, scene);
		expect(scene.carried?.id).toBe('me');
	});

	it('picks up nobody when the drone lands between characters', () => {
		const { drone, scene } = makeScene();
		flyTo(drone, scene, SPACING / 2);
		dive(drone, scene);
		expect(scene.carried).toBeUndefined();
	});

	it('picks up a character within half its width of the drone', () => {
		const { drone, scene } = makeScene();
		flyTo(drone, scene, SPACING + (CHARACTER_WIDTH * SCREEN_HEIGHT) / 2 - 10);
		dive(drone, scene);
		expect(scene.carried?.id).toBe('black');
	});

	it('carries the character up, hanging under the middle of the drone', () => {
		const { drone, scene } = makeScene();
		flyTo(drone, scene, SPACING);
		dive(drone, scene);
		flyTo(drone, scene, 2 * SPACING);

		const carried = scene.carried!;
		expect(carried.id).toBe('black');
		// The drone is back up, so the character is lifted by the full dive.
		expect(scene.transform(carried)).toMatch(
			new RegExp(`^translate\\(${drone.x - SPACING}px, ${-drone.maxY}px\\)`)
		);
	});

	it("won't dive while carrying a character", () => {
		const { drone, scene } = makeScene();
		dive(drone, scene);

		expect(scene.keyDown('s')).toBe(true);
		expect(scene.keyDown('ArrowDown')).toBe(true);
		expect(drone.phase).toBe('idle');
		expect(scene.carried?.id).toBe('me');
	});

	it('drops a released character straight down to the ground where it was let go', () => {
		const { drone, scene } = makeScene();
		dive(drone, scene);
		flyTo(drone, scene, 2 * SPACING);
		run(drone, scene, 1);

		expect(scene.keyDown(' ')).toBe(true);
		const me = find(scene, 'me');
		expect(scene.carried).toBeUndefined();
		expect(me.trashed).toBe(false);
		// It stays right under where the drone let go...
		expect(me.x * SCREEN_HEIGHT).toBeCloseTo(drone.x);
		// ...starting up at the drone and falling to the ground.
		expect(me.height).toBeCloseTo(drone.maxY);
		run(drone, scene, 0.1);
		expect(me.height).toBeGreaterThan(0);
		expect(me.height).toBeLessThan(drone.maxY);
		run(drone, scene, 2);
		expect(scene.transform(me)).toBe('translate(0px, 0px) rotate(0deg)');
	});

	it('can pick a dropped character up again from where it landed', () => {
		const { drone, scene } = makeScene();
		dive(drone, scene);
		flyTo(drone, scene, 2 * SPACING);
		scene.keyDown(' ');
		run(drone, scene, 2);

		dive(drone, scene);
		expect(scene.carried?.id).toBe('me');
	});

	it('can dive again once it lets go', () => {
		const { drone, scene } = makeScene();
		dive(drone, scene);
		scene.keyDown(' ');
		flyTo(drone, scene, -SPACING);
		dive(drone, scene);
		expect(scene.carried?.id).toBe('red');
	});

	it('drops a character released over the trash can straight down into it', () => {
		const { drone, scene } = makeScene();
		dive(drone, scene);
		flyTo(drone, scene, TRASH);
		expect(scene.overTrash).toBe(true);

		scene.keyDown(' ');
		const me = find(scene, 'me');
		expect(scene.carried).toBeUndefined();
		expect(me.trashed).toBe(true);
		// It starts up where the drone let go...
		expect(me.height).toBeCloseTo(drone.maxY);

		run(drone, scene, 0.1);
		expect(me.height).toBeGreaterThan(0);
		expect(me.height).toBeLessThan(drone.maxY);

		// ...then lands on the ground, in the middle of the trash can.
		run(drone, scene, 2);
		expect(scene.transform(me)).toBe('translate(0px, 0px) rotate(0deg)');
	});

	it("doesn't count the trash can as over it when the drone is beside it", () => {
		const { drone, scene } = makeScene();
		flyTo(drone, scene, -SPACING * 2);
		expect(scene.overTrash).toBe(false);
	});

	it('leaves characters in the trash can there', () => {
		const { drone, scene } = makeScene();
		dive(drone, scene);
		flyTo(drone, scene, TRASH);
		scene.keyDown(' ');
		run(drone, scene, 2);

		// Diving over the empty spot and the trash can picks up nobody.
		flyTo(drone, scene, 0);
		dive(drone, scene);
		expect(scene.carried).toBeUndefined();
		flyTo(drone, scene, TRASH);
		dive(drone, scene);
		expect(scene.carried).toBeUndefined();
	});

	it('keeps the trash can shut until a character is picked up', () => {
		const { drone, scene } = makeScene();
		expect(scene.trashOpen).toBe(false);
		dive(drone, scene);
		expect(scene.trashOpen).toBe(true);
	});

	it('shuts the trash can once a thrown-away character lands inside', () => {
		const { drone, scene } = makeScene();
		dive(drone, scene);
		flyTo(drone, scene, TRASH);
		scene.keyDown(' ');
		// Still falling, so still open...
		expect(scene.trashOpen).toBe(true);
		run(drone, scene, 2);
		// ...then shut.
		expect(scene.trashOpen).toBe(false);
	});

	it('shuts the trash can when a character is dropped somewhere else', () => {
		const { drone, scene } = makeScene();
		dive(drone, scene);
		flyTo(drone, scene, SPACING / 2);
		scene.keyDown(' ');
		expect(scene.trashOpen).toBe(false);
	});

	it('ignores Space when nothing is carried', () => {
		const { scene } = makeScene();
		expect(scene.keyDown(' ')).toBe(true);
		expect(scene.characters.every((c) => !c.trashed)).toBe(true);
	});
});
