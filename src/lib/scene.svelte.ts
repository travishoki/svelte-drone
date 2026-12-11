import { GRAVITY, RELEASE_KEYS, SETTLE_RATE } from './scene.constants';
import {
	characterUnder,
	clipBelowGround,
	fall,
	isOverPedestal,
	isHired,
	accepts,
	isPlaced,
	isOverTrash,
	isTrashable,
	isThrownAway,
	lineUp,
	moveAndTilt,
	pedestalX,
	swingWith,
	trashClip,
	trashX
} from './scene.utils';
import type { Drone } from './drone.svelte';
import { actionForKey, approach } from './drone.utils';
import {
	CHARACTER_WIDTH,
	DRONE_HEIGHT,
	PEDESTAL_STAND_HEIGHT,
	TRASH_SINK
} from './layout.constants';
import type { HairColor } from './lego-friend.constants';
import type { Placement } from './lego-friend.utils';

/** Which character: `'me'` is the main character; the friends go by their hair color. */
export type CharacterId = 'me' | HairColor;

/** What a character stands on: the ground at its own `x`, in the trash can, or on top of the pedestal. */
export type Surface = 'ground' | 'trash' | 'pedestal';

/** The two places a character can be dropped on purpose. */
export type Target = Exclude<Surface, 'ground'>;

/**
 * A character and where it is.
 * - `x`: where it stands, measured from the center of the screen in screen heights
 *   (like everything in layout.constants.ts), so negative is left.
 * - `standsOn`: the ground, or the trash can or pedestal it's been dropped in or on.
 *   In the trash can or on the pedestal, it stands in the middle of it instead of at `x`.
 * - `offset`: pixels it still has to slide sideways: under the drone, or to the middle of
 *   the trash can or pedestal.
 * - `height`: pixels above where it'll come to rest while it falls after being let go, and
 *   `speed` how fast. That's the ground, a little below it inside the trash can, or the
 *   top of the pedestal.
 * - `tilt`: degrees it still has to level out after being let go.
 * - `applicant`: its applicant number, shown on its shirt. They count up from 1, left to
 *   right in the starting line-up, and stay with the character wherever it goes.
 * `offset`, `height` and `tilt` all settle to 0.
 */
export type Character = {
	id: CharacterId;
	applicant: number;
	x: number;
	standsOn: Surface;
	offset: number;
	height: number;
	speed: number;
	tilt: number;
};

/**
 * The drone, the characters standing under it, the trash can and the pedestal, and how
 * they interact.
 * When a dive lands on a character, the drone picks it up and carries it. It carries one
 * at a time: it can't dive again until it lets go. Space lets go, and the character falls
 * straight down: into the trash can or onto the pedestal if the drone is over one,
 * otherwise to the ground right where it was let go.
 */
export class Scene {
	characters = $state<Character[]>([]);

	/**
	 * How many bad choices have been tried: throwing away the main character, or putting a
	 * friend on the pedestal (only the main character can be hired). Goes up by one each
	 * time, so the page can say "Bad Choice!".
	 */
	badChoices = $state(0);

	/**
	 * How many friends have been thrown in the trash can, the right place for them. Goes up
	 * by one each time, so the page can say "Nice!".
	 */
	goodChoices = $state(0);

	/**
	 * How many times the main character has been let go over the pedestal, to be hired.
	 * Goes up by one the moment they're let go (before they land), so the page can say
	 * "Hired!" right away.
	 */
	hires = $state(0);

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
		return isOverTrash(drone.x, drone.unit);
	}

	/** Whether the middle of the drone is over the pedestal. */
	get overPedestal() {
		const drone = this.#drone;
		return isOverPedestal(drone.x, drone.unit);
	}

	/** Whether the main character has been hired: landed on top of the pedestal. */
	get hired() {
		return this.characters.some(isHired);
	}

	/**
	 * Whether every character has ended up where it belongs: the main character hired and
	 * every friend thrown away.
	 */
	get allPlaced() {
		return this.characters.length > 0 && this.characters.every(isPlaced);
	}

	/**
	 * Whether the trash can's lid is open: while a character that can be thrown away is
	 * carried (anyone but the main character), and until one has landed inside.
	 */
	get trashOpen() {
		const carried = this.carried;
		return (
			(carried !== undefined && isTrashable(carried.id)) ||
			this.characters.some((character) => character.standsOn === 'trash' && character.height > 0)
		);
	}

	/**
	 * The target the carried character is right over, if it's the right one for them: the
	 * trash can for a friend, the pedestal for the main character. Otherwise null.
	 */
	get readyTarget(): Target | null {
		const carried = this.carried;
		const target = this.#targetUnder();
		if (!carried || !target) return null;
		if (!accepts(target, carried.id)) return null;
		return target;
	}

	/**
	 * The target the carried character is right over, if it's the wrong one for them: the
	 * pedestal for a friend, the trash can for the main character. Otherwise null.
	 */
	get wrongTarget(): Target | null {
		const carried = this.carried;
		const target = this.#targetUnder();
		if (!carried || !target) return null;
		if (accepts(target, carried.id)) return null;
		return target;
	}

	/** Lines the characters up in their spots. */
	place(placements: readonly Placement[]) {
		this.characters = lineUp(placements);
		this.#carriedId = null;
	}

	/**
	 * Starts a new game: lines the characters up in their spots again and puts the drone
	 * back in the center, taking keys again. The choice counts keep going, since the page
	 * only cheers or scolds when they go up.
	 */
	restart(placements: readonly Placement[]) {
		this.#drone.reset();
		this.place(placements);
	}

	/**
	 * Handles a key press: release keys let go of the carried character, and the dive is
	 * blocked while one is carried. Everything else goes to the drone. Once everyone is
	 * placed the game is over and no key does anything. Returns true if the key does
	 * something here.
	 */
	keyDown(key: string, repeat = false): boolean {
		if (this.allPlaced) return false;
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
		const unit = drone.unit;
		const standing = this.characters.filter((character) => character.standsOn === 'ground');
		const under = characterUnder(standing, drone.x / unit, CHARACTER_WIDTH / 2);
		if (!under) return;

		// Starts the character where it stood, then slides it under the middle of the drone.
		under.offset = under.x * unit - drone.x;
		under.tilt = 0;
		this.#carriedId = under.id;
	}

	/**
	 * Lets go of the carried character, which falls straight down: into the trash can or
	 * onto the pedestal if the drone is over one, otherwise to the ground right below.
	 * The main character can't be thrown away, and only the main character can be hired
	 * (put on the pedestal), so over the wrong one the drone holds on, and the try counts
	 * as a bad choice. A friend thrown in the trash counts as a good choice.
	 */
	release() {
		const carried = this.carried;
		if (!carried) return;
		const target = this.#targetUnder();
		if (target && !accepts(target, carried.id)) {
			this.badChoices++;
			return;
		}
		if (target === 'trash') this.goodChoices++;
		if (target === 'pedestal') this.hires++;
		this.#carriedId = null;

		const drone = this.#drone;
		const unit = drone.unit;
		// Where the character was hanging, in pixels from the center.
		const hangingX = drone.x + carried.offset;

		if (this.overTrash) {
			// Lands in the middle of the trash can, drifting over from where it was let go.
			carried.standsOn = 'trash';
			carried.offset = hangingX - trashX(unit);
		} else if (this.overPedestal) {
			// Lands on top of the pedestal, in the middle, the same way.
			carried.standsOn = 'pedestal';
			carried.offset = hangingX - pedestalX(unit);
		} else {
			carried.x = hangingX / unit;
			carried.offset = 0;
		}

		// Starts the fall from the height it was let go at. In the trash can it falls a little
		// further, sinking below the rim; onto the pedestal, not as far.
		carried.height = drone.maxY - drone.y + this.#sink(carried);
		carried.speed = 0;
		carried.tilt = drone.tilt;
	}

	/**
	 * Moves characters along by `seconds`: sliding, falling and leveling out. A friend who
	 * has landed inside the trash can, out of sight below its rim, is taken out of the game.
	 * Once everyone is placed, sends the drone home. Call once per animation frame.
	 */
	update(seconds: number) {
		const gravity = GRAVITY * this.#drone.unit;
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
		// Thrown away for good: nothing left to draw or move.
		if (this.characters.some(isThrownAway)) {
			this.characters = this.characters.filter((character) => !isThrownAway(character));
		}
		// Everyone's where they belong, so the drone heads home and the game is over.
		if (this.allPlaced) this.#drone.flyHome();
	}

	/** The target the drone is over, if any. */
	#targetUnder(): Target | null {
		if (this.overTrash) return 'trash';
		if (this.overPedestal) return 'pedestal';
		return null;
	}

	/**
	 * CSS clip-path that hides whatever part of a character has sunk below the ground, or for
	 * one in the trash can, whatever's inside the can.
	 */
	clip(character: Character): string {
		if (character.standsOn === 'trash') {
			return trashClip(character.height, character.offset, this.#drone.unit);
		}
		return clipBelowGround(character.height, this.#sink(character));
	}

	/**
	 * Pixels below the ground a character comes to rest: a little below it inside the
	 * trash can, and above it (so negative) on top of the pedestal.
	 */
	#sink(character: Character) {
		const unit = this.#drone.unit;
		switch (character.standsOn) {
			case 'trash':
				return TRASH_SINK * unit;
			case 'pedestal':
				return -PEDESTAL_STAND_HEIGHT * unit;
			default:
				return 0;
		}
	}

	/**
	 * CSS transform that moves a character from where it stands (its place, or the trash can)
	 * to where it's drawn: hanging from the drone while carried, swinging with its tilt.
	 */
	transform(character: Character): string {
		const drone = this.#drone;
		if (character.id !== this.#carriedId) {
			return moveAndTilt(
				character.offset,
				this.#sink(character) - character.height,
				character.tilt
			);
		}

		// It hangs from the claw under the middle of the drone, its head level with the drone's
		// bottom (at the bottom of a dive that's where the characters' heads are). The drone
		// tips around its own middle, so as it tips, the character swings with the claw.
		const swing = swingWith(character.offset, (DRONE_HEIGHT / 2) * drone.unit, drone.tilt);
		const x = drone.x + swing.x - character.x * drone.unit;
		const y = drone.y - drone.maxY + swing.y;
		return moveAndTilt(x, y, drone.tilt);
	}
}
