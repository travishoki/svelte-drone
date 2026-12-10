import { GRAVITY, RELEASE_KEYS, SETTLE_RATE } from './scene.constants';
import { characterUnder, fall, isOverTrash, lineUp, moveAndTilt, trashX } from './scene.utils';
import type { Drone } from './drone.svelte';
import { actionForKey, approach } from './drone.utils';
import { CHARACTER_WIDTH } from './layout.constants';
import type { HairColor } from './lego-friend.constants';
import type { Friend } from './lego-friend.utils';

/** Which character: `'me'` is the main character; the friends go by their hair color. */
export type CharacterId = 'me' | HairColor;

/**
 * A character and where it is.
 * - `x`: where it stands, measured from the center of the screen in screen heights
 *   (like everything in layout.constants.ts), so negative is left.
 * - `trashed`: it's been dropped in the trash can, so it stands there instead.
 * - `offset`: pixels it still has to slide sideways to get under the drone or into the trash.
 * - `height`: pixels above the ground while it falls after being let go, and `speed` how fast.
 * - `tilt`: degrees it still has to level out after being let go.
 * `offset`, `height` and `tilt` all settle to 0.
 */
export type Character = {
	id: CharacterId;
	x: number;
	trashed: boolean;
	offset: number;
	height: number;
	speed: number;
	tilt: number;
};

/**
 * The drone, the characters standing under it and the trash can, and how they interact.
 * When a dive lands on a character, the drone picks it up and carries it. It carries one
 * at a time: it can't dive again until it lets go. Space lets go, and the character falls
 * straight down to the ground: into the trash can if the drone is over it, otherwise
 * right where it was let go.
 */
export class Scene {
	characters = $state<Character[]>([]);

	#carriedId = $state<CharacterId | null>(null);
	#drone: Drone;

	constructor(drone: Drone) {
		this.#drone = drone;
	}

	/** The character the drone is carrying, if any. */
	get carried(): Character | undefined {
		return this.characters.find((character) => character.id === this.#carriedId);
	}

	/** Whether the middle of the drone is over the trash can. */
	get overTrash() {
		const drone = this.#drone;
		return isOverTrash(drone.x, drone.containerWidth, drone.containerHeight);
	}

	/**
	 * Whether the trash can's lid is open: while a character is carried, and until one
	 * thrown away has landed inside.
	 */
	get trashOpen() {
		return (
			this.carried !== undefined ||
			this.characters.some((character) => character.trashed && character.height > 0)
		);
	}

	/** Lines up the main character in the middle with the friends in their spots. */
	place(friends: readonly Friend[]) {
		this.characters = lineUp(friends);
		this.#carriedId = null;
	}

	/**
	 * Handles a key press: release keys let go of the carried character, and the dive is
	 * blocked while one is carried. Everything else goes to the drone. Returns true if the
	 * key does something here.
	 */
	keyDown(key: string, repeat = false): boolean {
		if (RELEASE_KEYS.includes(key)) {
			if (!repeat) this.release();
			return true;
		}
		if (this.carried && actionForKey(key) === 'dive') return true;
		return this.#drone.keyDown(key, repeat);
	}

	/** Call when a dive reaches its low point: picks up the character under the drone, if any. */
	land() {
		if (this.carried) return;

		const drone = this.#drone;
		const screenHeight = drone.containerHeight;
		const standing = this.characters.filter((character) => !character.trashed);
		const under = characterUnder(standing, drone.x / screenHeight, CHARACTER_WIDTH / 2);
		if (!under) return;

		// Starts the character where it stood, then slides it under the middle of the drone.
		under.offset = under.x * screenHeight - drone.x;
		under.tilt = 0;
		this.#carriedId = under.id;
	}

	/**
	 * Lets go of the carried character, which falls straight down to the ground: into the
	 * trash can if the drone is over it, otherwise right below where it was let go.
	 */
	release() {
		const carried = this.carried;
		if (!carried) return;
		this.#carriedId = null;

		const drone = this.#drone;
		const screenHeight = drone.containerHeight;
		// Where the character was hanging, in pixels from the center.
		const hangingX = drone.x + carried.offset;

		if (this.overTrash) {
			// Lands in the middle of the trash can, drifting over from where it was let go.
			carried.trashed = true;
			carried.offset = hangingX - trashX(drone.containerWidth, screenHeight);
		} else {
			carried.x = hangingX / screenHeight;
			carried.offset = 0;
		}

		// Starts the fall from the height it was let go at.
		carried.height = drone.maxY - drone.y;
		carried.speed = 0;
		carried.tilt = drone.tilt;
	}

	/** Moves characters along by `seconds`: sliding, falling and leveling out. Call once per animation frame. */
	update(seconds: number) {
		const gravity = GRAVITY * this.#drone.containerHeight;
		for (const character of this.characters) {
			character.offset = approach(character.offset, 0, SETTLE_RATE, seconds);
			character.tilt = approach(character.tilt, 0, SETTLE_RATE, seconds);
			if (character.height > 0) {
				({ height: character.height, speed: character.speed } = fall(
					character.height,
					character.speed,
					gravity,
					seconds
				));
			}
		}
	}

	/**
	 * CSS transform that moves a character from where it stands (its place, or the trash can)
	 * to where it's drawn: hanging from the drone while carried, swinging with its tilt.
	 */
	transform(character: Character): string {
		const drone = this.#drone;
		if (character.id !== this.#carriedId) {
			return moveAndTilt(character.offset, -character.height, character.tilt);
		}

		const x = drone.x + character.offset - character.x * drone.containerHeight;
		// At the bottom of a dive the drone's bottom is level with the characters' heads.
		const y = drone.y - drone.maxY;
		return moveAndTilt(x, y, drone.tilt);
	}
}
