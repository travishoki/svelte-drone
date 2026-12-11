import {
	DIVE_DEPTH,
	DIVE_DURATION,
	MAX_TILT,
	RISE_DURATION,
	SIDEWAYS_SPEED,
	TILT_RATE
} from './drone.constants';
import { actionForKey, approach, canMove, clamp, easeInOut } from './drone.utils';
import { TARGET_REACH } from './layout.constants';
import { sceneUnit } from './layout.utils';

/** What a key does to the drone. */
export type Action = 'left' | 'right' | 'dive';

type Phase = 'idle' | 'diving' | 'rising';

/** Sideways direction: -1 is left, 1 is right. */
export type Direction = -1 | 1;

/**
 * Position of a drone in a container. `x` is the offset from the horizontal center;
 * `y` is how far it has dropped below where it started. Holding a left or right key
 * glides the drone sideways and tips it toward that direction. A dive animates the
 * drone down to its low point, then back up to where it started. Once sent home, it flies
 * back to the center on its own and stops taking keys.
 */
export class Drone {
	/** Width of the area the drone flies in. */
	containerWidth = $state(0);

	/** Height of the area the game is laid out in, in pixels; the page binds it. Until then the width alone sets the size. */
	containerHeight = $state(Infinity);
	/** Width of the drone itself. */
	width = $state(0);

	#x = $state(0);
	#y = $state(0);
	#tilt = $state(0);

	#phase: Phase = 'idle';
	#homing = $state(false);
	#elapsed = 0;
	#fromY = 0;

	/** Sideways keys being held, oldest first, so the most recent one wins. */
	#heldSideways: { key: string; direction: Direction }[] = [];
	/** Every key being held that flies the drone: left, right or dive. */
	#heldKeys = $state<string[]>([]);

	/** How many pixels one unit of the layout is (see layout.constants.ts), set by the container's width. */
	unit = $derived(sceneUnit(this.containerWidth, this.containerHeight));

	/**
	 * Farthest the drone can go from the center: as far as it can without leaving the
	 * container, but always far enough to reach the middle of the trash can and of the
	 * pedestal (TARGET_REACH), even if part of the drone goes off the edge to get there.
	 */
	maxX = $derived(Math.max(0, (this.containerWidth - this.width) / 2, TARGET_REACH * this.unit));

	/** How far down a dive goes, in pixels. */
	maxY = $derived(Math.max(0, this.unit * DIVE_DEPTH));

	/** Current offset from the center, kept inside the container even after a resize. */
	x = $derived(clamp(this.#x, -this.maxX, this.maxX));

	/** Current distance below the starting height, kept within range even after a resize. */
	y = $derived(clamp(this.#y, 0, this.maxY));

	/** Degrees the drone is tipped: negative is counterclockwise (left), positive is clockwise (right). */
	get tilt() {
		return this.#tilt;
	}

	/** Which part of the dive the drone is in. */
	get phase(): Phase {
		return this.#phase;
	}

	/** Whether the drone has been sent home, so it flies itself and ignores keys. */
	get homing() {
		return this.#homing;
	}

	/**
	 * Sends the drone back to the center: it lets go of every key, glides there at its usual
	 * speed, tipping the way it goes, and levels out once it arrives. From then on it
	 * ignores keys. Calling it again does nothing.
	 */
	flyHome() {
		this.#homing = true;
		this.releaseAll();
	}

	/**
	 * Puts the drone back the way it starts, for a new game: level in the center at its
	 * resting height, holding no keys, and taking keys again after being sent home.
	 */
	reset() {
		this.#homing = false;
		this.#x = 0;
		this.#y = 0;
		this.#tilt = 0;
		this.#phase = 'idle';
		this.#elapsed = 0;
		this.#fromY = 0;
		this.releaseAll();
	}

	/** Starts a dive from wherever the drone is. Does nothing if it's already heading down. */
	dive() {
		if (this.#phase === 'diving') return;
		this.#startPhase('diving');
	}

	/**
	 * Handles a key press. Left and right keys move the drone for as long as they're
	 * held. `repeat` is true for the repeats a held key sends; those don't start another
	 * dive. Returns true if the key controls the drone.
	 */
	keyDown(key: string, repeat = false): boolean {
		const action = actionForKey(key);
		if (action === null || this.#homing) return false;

		if (!this.#heldKeys.includes(key)) this.#heldKeys = [...this.#heldKeys, key];
		if (action === 'dive') {
			if (!repeat) this.dive();
		} else if (!this.#heldSideways.some((held) => held.key === key)) {
			this.#heldSideways.push({ key, direction: action === 'left' ? -1 : 1 });
		}
		return true;
	}

	/** Handles a key release, so the drone stops and levels out once no sideways key is held. */
	keyUp(key: string) {
		this.#heldSideways = this.#heldSideways.filter((held) => held.key !== key);
		if (this.#heldKeys.includes(key))
			this.#heldKeys = this.#heldKeys.filter((held) => held !== key);
	}

	/** Whether any key that flies the drone (left, right or dive) is being held down. */
	get holdingKey(): boolean {
		return this.#heldKeys.length > 0;
	}

	/** Lets go of every key, e.g. when the window loses focus and key releases go unseen. */
	releaseAll() {
		this.#heldSideways = [];
		this.#heldKeys = [];
	}

	/**
	 * Advances movement, the dive and the tilt by `seconds`. Call once per animation frame.
	 * Returns true on the frame a dive reaches its low point.
	 */
	update(seconds: number): boolean {
		const direction = this.#movingDirection();

		this.#updateSideways(direction, seconds);
		const landed = this.#updateDive(seconds);
		this.#tilt = approach(this.#tilt, direction * MAX_TILT, TILT_RATE, seconds);
		return landed;
	}

	/**
	 * The direction of the most recent held sideways key, or 0 if there's none or it's
	 * blocked by an edge. When homing, the direction of the center, or 0 once there.
	 */
	#movingDirection(): Direction | 0 {
		if (this.#homing) {
			if (this.x === 0) return 0;
			if (this.x > 0) return -1;
			return 1;
		}

		const held = this.#heldSideways.at(-1);
		if (!held) return 0;

		return canMove(this.x, this.maxX, held.direction) ? held.direction : 0;
	}

	#updateSideways(direction: Direction | 0, seconds: number) {
		if (direction === 0) return;
		const next = this.x + direction * SIDEWAYS_SPEED * this.unit * seconds;
		// Heading home, stop right at the center instead of overshooting it.
		const overshot = this.#homing && Math.sign(next) !== Math.sign(this.x);
		this.#x = overshot ? 0 : clamp(next, -this.maxX, this.maxX);
	}

	/** Moves the dive along. Returns true if it just reached its low point. */
	#updateDive(seconds: number): boolean {
		if (this.#phase === 'idle') return false;

		const diving = this.#phase === 'diving';
		const duration = diving ? DIVE_DURATION : RISE_DURATION;
		const target = diving ? this.maxY : 0;

		this.#elapsed += seconds;
		const progress = Math.min(1, this.#elapsed / duration);
		this.#y = this.#fromY + (target - this.#fromY) * easeInOut(progress);

		if (progress < 1) return false;

		if (diving) this.#startPhase('rising');
		else this.#phase = 'idle';
		return diving;
	}

	#startPhase(phase: Phase) {
		this.#phase = phase;
		this.#elapsed = 0;
		this.#fromY = this.y;
	}
}
