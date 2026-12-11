import { describe, expect, it } from 'vitest';
import { Scene } from './scene.svelte';
import { pedestalX, trashX } from './scene.utils';
import { Drone } from './drone.svelte';
import { sceneUnit } from './layout.utils';
import {
	CHARACTER_HEIGHT,
	CHARACTER_WIDTH,
	FRIEND_SPACING,
	PEDESTAL_STAND_HEIGHT,
	TRASH_SINK
} from './layout.constants';

const SCREEN_WIDTH = 2000;
/** How many pixels one unit of the layout is on this screen. */
const UNIT = sceneUnit(SCREEN_WIDTH);
/** Pixels between neighboring characters on this screen. */
const SPACING = FRIEND_SPACING * UNIT;
/** Where the trash can is on this screen. */
const TRASH = trashX(UNIT);
/** How far a character sinks below the ground inside the trash can on this screen. */
const SINK = TRASH_SINK * UNIT;
/** Where the pedestal is on this screen. */
const PEDESTAL = pedestalX(UNIT);
/**
 * An empty spot on the ground, two places left of the middle: past the line-up, well clear
 * of the trash can (near the left edge) and the pedestal (just right of the line-up).
 */
const EMPTY = -2 * SPACING;
/** Length of one animation frame at 60 frames per second. */
const FRAME = 1 / 60;

/** A drone over a line-up of the main character with friends on either side. */
function makeScene() {
	const drone = new Drone();
	drone.containerWidth = SCREEN_WIDTH;
	drone.width = 100;

	const scene = new Scene(drone);
	scene.place([
		{ id: 'me', slot: 0 },
		{ id: 'red', slot: -1 },
		{ id: 'black', slot: 1 }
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

/** Flies over the red-haired friend and picks them up. */
function pickUpRed(drone: Drone, scene: Scene) {
	flyTo(drone, scene, -SPACING);
	dive(drone, scene);
}

function find(scene: Scene, id: string) {
	return scene.characters.find((character) => character.id === id)!;
}

describe('Scene', () => {
	it('lines the characters up in their spots', () => {
		const { scene } = makeScene();
		expect(scene.characters.map((c) => [c.id, c.x, c.standsOn])).toEqual([
			['me', 0, 'ground'],
			['red', -FRIEND_SPACING, 'ground'],
			['black', FRIEND_SPACING, 'ground']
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
		flyTo(drone, scene, SPACING + (CHARACTER_WIDTH * UNIT) / 2 - 10);
		dive(drone, scene);
		expect(scene.carried?.id).toBe('black');
	});

	it('carries the character up, hanging under the middle of the drone', () => {
		const { drone, scene } = makeScene();
		flyTo(drone, scene, SPACING);
		dive(drone, scene);
		flyTo(drone, scene, EMPTY);

		const carried = scene.carried!;
		expect(carried.id).toBe('black');
		// Once the drone has leveled out, the character hangs straight under its middle...
		run(drone, scene, 2);
		expect(drone.tilt).toBeCloseTo(0);
		// ...lifted by the full dive, since the drone is back up.
		expect(scene.transform(carried)).toMatch(
			new RegExp(`^translate\\(${drone.x - SPACING}px, ${-drone.maxY}px\\)`)
		);
	});

	it('swings the character with the claw as the drone tips', () => {
		const { drone, scene } = makeScene();
		flyTo(drone, scene, SPACING);
		dive(drone, scene);
		run(drone, scene, 2);
		const carried = scene.carried!;
		const level = scene.transform(carried);

		// Flying right tips the drone right, swinging what hangs from it back to the left.
		drone.keyDown('d');
		run(drone, scene, 0.2);
		expect(drone.tilt).toBeGreaterThan(0);
		const x = (transform: string) => Number(transform.match(/^translate\(([-\d.]+)px/)![1]);
		expect(x(scene.transform(carried))).toBeLessThan(drone.x - SPACING);
		expect(scene.transform(carried)).not.toBe(level);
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
		flyTo(drone, scene, EMPTY);
		run(drone, scene, 1);

		expect(scene.keyDown(' ')).toBe(true);
		const me = find(scene, 'me');
		expect(scene.carried).toBeUndefined();
		expect(me.standsOn).toBe('ground');
		// It stays right under where the drone let go...
		expect(me.x * UNIT).toBeCloseTo(drone.x);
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
		flyTo(drone, scene, EMPTY);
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
		pickUpRed(drone, scene);
		flyTo(drone, scene, TRASH);
		expect(scene.overTrash).toBe(true);

		scene.keyDown(' ');
		const red = find(scene, 'red');
		expect(scene.carried).toBeUndefined();
		expect(red.standsOn).toBe('trash');
		// It starts up where the drone let go, with no jump...
		expect(scene.transform(red)).toMatch(new RegExp(`^translate\\([^,]+, ${-drone.maxY}px\\)`));

		run(drone, scene, 0.1);
		expect(red.height).toBeGreaterThan(0);
		expect(red.height).toBeLessThan(drone.maxY);
		// Whatever's inside the can is hidden as it falls in.
		expect(scene.clip(red)).toMatch(/^polygon\(/);

		// ...then sinks into the trash can, out of sight below its rim, and leaves the game.
		run(drone, scene, 2);
		expect(red.height).toBe(0);
		expect(scene.transform(red)).toMatch(new RegExp(`, ${SINK}px\\)`));
		expect(scene.characters.map((character) => character.id)).toEqual(['me', 'black']);
	});

	it("won't let go of the main character over the trash can", () => {
		const { drone, scene } = makeScene();
		dive(drone, scene);
		flyTo(drone, scene, TRASH);

		expect(scene.keyDown(' ')).toBe(true);
		expect(scene.carried?.id).toBe('me');
		expect(find(scene, 'me').standsOn).toBe('ground');
		expect(scene.badChoices).toBe(1);
		expect(scene.wrongTarget).toBe('trash');

		// Each try counts.
		scene.keyDown(' ');
		expect(scene.badChoices).toBe(2);

		// Away from the trash can, Space lets go as usual, and that's not a bad choice.
		flyTo(drone, scene, -SPACING * 2);
		scene.keyDown(' ');
		expect(scene.carried).toBeUndefined();
		expect(scene.badChoices).toBe(2);
	});

	it('sinks a trashed character just far enough to hide its head', () => {
		expect(SINK).toBeGreaterThan(0);
		expect(SINK).toBeLessThan(CHARACTER_HEIGHT * UNIT * 0.2);
	});

	it("doesn't clip characters standing on the ground", () => {
		const { scene } = makeScene();
		for (const character of scene.characters) expect(scene.clip(character)).toBe('none');
	});

	it('keeps the trash can shut until a friend is picked up', () => {
		const { drone, scene } = makeScene();
		expect(scene.trashOpen).toBe(false);
		pickUpRed(drone, scene);
		expect(scene.trashOpen).toBe(true);
	});

	it('keeps the trash can shut while carrying the main character', () => {
		const { drone, scene } = makeScene();
		dive(drone, scene);
		expect(scene.carried?.id).toBe('me');
		expect(scene.trashOpen).toBe(false);
		flyTo(drone, scene, TRASH);
		expect(scene.trashOpen).toBe(false);
	});

	it('shuts the trash can once a thrown-away character lands inside', () => {
		const { drone, scene } = makeScene();
		pickUpRed(drone, scene);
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
		pickUpRed(drone, scene);
		expect(scene.trashOpen).toBe(true);
		flyTo(drone, scene, SPACING / 2);
		scene.keyDown(' ');
		expect(scene.trashOpen).toBe(false);
	});

	it("doesn't count the trash can as over it when the drone is beside it", () => {
		const { drone, scene } = makeScene();
		flyTo(drone, scene, -SPACING * 2);
		expect(scene.overTrash).toBe(false);
	});

	it('leaves characters in the trash can there', () => {
		const { drone, scene } = makeScene();
		pickUpRed(drone, scene);
		flyTo(drone, scene, TRASH);
		scene.keyDown(' ');
		expect(scene.badChoices).toBe(0);
		run(drone, scene, 2);

		// Diving over the empty spot and the trash can picks up nobody.
		flyTo(drone, scene, -SPACING);
		dive(drone, scene);
		expect(scene.carried).toBeUndefined();
		flyTo(drone, scene, TRASH);
		dive(drone, scene);
		expect(scene.carried).toBeUndefined();
	});

	it('hires the main character: dropped over the pedestal, it lands on top, in the middle', () => {
		const { drone, scene } = makeScene();
		dive(drone, scene);
		flyTo(drone, scene, PEDESTAL);
		expect(scene.overPedestal).toBe(true);
		expect(scene.overTrash).toBe(false);

		scene.keyDown(' ');
		const me = find(scene, 'me');
		expect(me.standsOn).toBe('pedestal');
		// It starts where the drone let go, with no jump...
		expect(scene.transform(me)).toMatch(new RegExp(`^translate\\([^,]+, ${-drone.maxY}px\\)`));
		// ...and still falls, just not as far as the ground.
		expect(me.height).toBeGreaterThan(0);

		run(drone, scene, 2);
		const top = -PEDESTAL_STAND_HEIGHT * UNIT;
		expect(scene.transform(me)).toBe(`translate(0px, ${top}px) rotate(0deg)`);
		expect(scene.clip(me)).toBe('none');
		expect(scene.trashOpen).toBe(false);
	});

	it('counts the main character as hired once it lands on the pedestal', () => {
		const { drone, scene } = makeScene();
		expect(scene.hired).toBe(false);
		dive(drone, scene);
		flyTo(drone, scene, PEDESTAL);
		scene.keyDown(' ');
		// Not yet: it's still falling...
		expect(scene.hired).toBe(false);
		run(drone, scene, 2);
		// ...now it's landed.
		expect(scene.hired).toBe(true);
	});

	it('is all placed once every friend is thrown away and the main character is hired', () => {
		const { drone, scene } = makeScene();
		expect(scene.allPlaced).toBe(false);

		pickUpRed(drone, scene);
		flyTo(drone, scene, TRASH);
		scene.keyDown(' ');
		run(drone, scene, 2);

		flyTo(drone, scene, SPACING);
		dive(drone, scene);
		flyTo(drone, scene, TRASH);
		scene.keyDown(' ');
		run(drone, scene, 2);
		// Both friends are gone, but the main character isn't hired yet.
		expect(scene.allPlaced).toBe(false);

		flyTo(drone, scene, 0);
		dive(drone, scene);
		flyTo(drone, scene, PEDESTAL);
		scene.keyDown(' ');
		// Not until it lands.
		expect(scene.allPlaced).toBe(false);
		run(drone, scene, 2);
		expect(scene.allPlaced).toBe(true);

		// The game is over: the drone flies back to the middle and keys do nothing.
		expect(drone.homing).toBe(true);
		run(drone, scene, 3);
		expect(drone.x).toBe(0);
		expect(scene.keyDown('ArrowLeft')).toBe(false);
		expect(scene.keyDown(' ')).toBe(false);
		run(drone, scene, 1);
		expect(drone.x).toBe(0);

		// Playing again lines everyone back up on the ground and the drone takes keys again.
		scene.restart([
			{ id: 'black', slot: -1 },
			{ id: 'me', slot: 0 },
			{ id: 'red', slot: 1 }
		]);
		expect(scene.allPlaced).toBe(false);
		expect(scene.hired).toBe(false);
		expect(scene.carried).toBeUndefined();
		expect(scene.characters.every((character) => character.standsOn === 'ground')).toBe(true);
		expect(find(scene, 'red').x).toBeCloseTo(SPACING / UNIT);
		expect(drone.homing).toBe(false);
		expect(scene.keyDown('ArrowLeft')).toBe(true);
		run(drone, scene, 0.2);
		expect(drone.x).toBeLessThan(0);
	});

	it('knows when the carried character is over the right target', () => {
		const { drone, scene } = makeScene();
		expect(scene.readyTarget).toBeNull();

		// A friend is ready over the trash can, but not over the pedestal or the ground.
		pickUpRed(drone, scene);
		expect(scene.readyTarget).toBeNull();
		flyTo(drone, scene, TRASH);
		expect(scene.readyTarget).toBe('trash');
		flyTo(drone, scene, PEDESTAL);
		expect(scene.readyTarget).toBeNull();

		// Once let go, nobody is carried, so no target is ready.
		flyTo(drone, scene, TRASH);
		scene.keyDown(' ');
		expect(scene.readyTarget).toBeNull();
		run(drone, scene, 2);

		// The main character is ready over the pedestal, but not over the trash can.
		flyTo(drone, scene, 0);
		dive(drone, scene);
		flyTo(drone, scene, TRASH);
		expect(scene.readyTarget).toBeNull();
		flyTo(drone, scene, PEDESTAL);
		expect(scene.readyTarget).toBe('pedestal');
	});

	it('counts a good choice for each friend thrown in the trash, and nothing else', () => {
		const { drone, scene } = makeScene();
		expect(scene.goodChoices).toBe(0);

		// A friend dropped on the ground doesn't count.
		pickUpRed(drone, scene);
		flyTo(drone, scene, EMPTY);
		scene.keyDown(' ');
		run(drone, scene, 2);
		expect(scene.goodChoices).toBe(0);

		// Refused over the pedestal doesn't count either.
		dive(drone, scene);
		flyTo(drone, scene, PEDESTAL);
		scene.keyDown(' ');
		expect(scene.goodChoices).toBe(0);

		// Thrown in the trash does.
		flyTo(drone, scene, TRASH);
		scene.keyDown(' ');
		expect(scene.goodChoices).toBe(1);
		run(drone, scene, 2);

		// The main character hired on the pedestal gets "Hired!" instead.
		flyTo(drone, scene, 0);
		dive(drone, scene);
		flyTo(drone, scene, PEDESTAL);
		scene.keyDown(' ');
		expect(scene.goodChoices).toBe(1);
	});

	it('counts a hire the moment the main character is let go over the pedestal', () => {
		const { drone, scene } = makeScene();
		dive(drone, scene);

		// Refused over the trash can doesn't count.
		flyTo(drone, scene, TRASH);
		scene.keyDown(' ');
		expect(scene.hires).toBe(0);

		// Let go over the pedestal counts right away, before they've landed.
		flyTo(drone, scene, PEDESTAL);
		scene.keyDown(' ');
		expect(scene.hires).toBe(1);
		expect(scene.hired).toBe(false);
		run(drone, scene, 2);
		expect(scene.hired).toBe(true);
		expect(scene.hires).toBe(1);
	});

	it('knows when the carried character is over the wrong target', () => {
		const { drone, scene } = makeScene();
		expect(scene.wrongTarget).toBeNull();

		// A friend is wrong for the pedestal, but not for the trash can or the ground.
		pickUpRed(drone, scene);
		expect(scene.wrongTarget).toBeNull();
		flyTo(drone, scene, PEDESTAL);
		expect(scene.wrongTarget).toBe('pedestal');
		flyTo(drone, scene, TRASH);
		expect(scene.wrongTarget).toBeNull();
		scene.keyDown(' ');
		run(drone, scene, 2);

		// The main character is wrong for the trash can, but not for the pedestal.
		flyTo(drone, scene, 0);
		dive(drone, scene);
		flyTo(drone, scene, TRASH);
		expect(scene.wrongTarget).toBe('trash');
		flyTo(drone, scene, PEDESTAL);
		expect(scene.wrongTarget).toBeNull();
	});

	it("doesn't count anyone as hired when they're dropped somewhere else", () => {
		const { drone, scene } = makeScene();
		dive(drone, scene);
		flyTo(drone, scene, EMPTY);
		scene.keyDown(' ');
		run(drone, scene, 2);
		expect(scene.hired).toBe(false);
	});

	it("won't put a friend on the pedestal, since only the main character can be hired", () => {
		const { drone, scene } = makeScene();
		pickUpRed(drone, scene);
		flyTo(drone, scene, PEDESTAL);

		expect(scene.badChoices).toBe(0);
		expect(scene.keyDown(' ')).toBe(true);
		expect(scene.carried?.id).toBe('red');
		expect(find(scene, 'red').standsOn).toBe('ground');
		expect(scene.badChoices).toBe(1);
		expect(scene.wrongTarget).toBe('pedestal');

		// Each try counts.
		scene.keyDown(' ');
		expect(scene.badChoices).toBe(2);

		// Away from the pedestal, Space lets go as usual, and that's not a bad choice.
		flyTo(drone, scene, EMPTY);
		scene.keyDown(' ');
		expect(scene.carried).toBeUndefined();
		expect(scene.badChoices).toBe(2);
	});

	it('leaves characters on the pedestal there', () => {
		const { drone, scene } = makeScene();
		dive(drone, scene);
		flyTo(drone, scene, PEDESTAL);
		scene.keyDown(' ');
		run(drone, scene, 2);

		dive(drone, scene);
		expect(scene.carried).toBeUndefined();
	});

	it('ignores Space when nothing is carried', () => {
		const { scene } = makeScene();
		expect(scene.keyDown(' ')).toBe(true);
		expect(scene.characters.every((c) => c.standsOn === 'ground')).toBe(true);
	});
});
