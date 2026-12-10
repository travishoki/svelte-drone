import { DIVE_DEPTH, DIVE_DURATION, RISE_DURATION, STEP } from './drone.constants';
import { actionForKey, clamp, easeInOut } from './drone.utils';

/** What a key does to the drone. */
export type Action = 'left' | 'right' | 'dive';

type Phase = 'idle' | 'diving' | 'rising';

/**
 * Position of a drone in a container. `x` is the offset from the horizontal center;
 * `y` is how far it has dropped below where it started. A dive animates the drone down
 * to its low point, then back up to where it started.
 */
export class Drone {
	/** Width of the area the drone flies in. */
	containerWidth = $state(0);
	/** Height of the area the drone flies in. */
	containerHeight = $state(0);
	/** Width of the drone itself. */
	width = $state(0);

	#x = $state(0);
	#y = $state(0);

	#phase: Phase = 'idle';
	#elapsed = 0;
	#fromY = 0;

	/** Farthest the drone can go from the center without leaving the container. */
	maxX = $derived(Math.max(0, (this.containerWidth - this.width) / 2));

	/** How far down a dive goes, in pixels. */
	maxY = $derived(Math.max(0, this.containerHeight * DIVE_DEPTH));

	/** Current offset from the center, kept inside the container even after a resize. */
	x = $derived(clamp(this.#x, -this.maxX, this.maxX));

	/** Current distance below the starting height, kept within range even after a resize. */
	y = $derived(clamp(this.#y, 0, this.maxY));

	/** Which part of the dive the drone is in. */
	get phase(): Phase {
		return this.#phase;
	}

	moveSideways(direction: -1 | 1) {
		this.#x = clamp(this.x + direction * STEP, -this.maxX, this.maxX);
	}

	/** Starts a dive from wherever the drone is. Does nothing if it's already heading down. */
	dive() {
		if (this.#phase === 'diving') return;
		this.#startPhase('diving');
	}

	/**
	 * Handles a key press. `repeat` is true for the repeats a held key sends; those keep
	 * moving the drone sideways but don't start another dive. Returns true if the key
	 * controls the drone.
	 */
	keyDown(key: string, repeat = false): boolean {
		const action = actionForKey(key);
		if (action === null) return false;

		if (action === 'left') this.moveSideways(-1);
		else if (action === 'right') this.moveSideways(1);
		else if (!repeat) this.dive();
		return true;
	}

	/** Advances the dive animation by `seconds`. Call once per animation frame. */
	update(seconds: number) {
		if (this.#phase === 'idle') return;

		const diving = this.#phase === 'diving';
		const duration = diving ? DIVE_DURATION : RISE_DURATION;
		const target = diving ? this.maxY : 0;

		this.#elapsed += seconds;
		const progress = Math.min(1, this.#elapsed / duration);
		this.#y = this.#fromY + (target - this.#fromY) * easeInOut(progress);

		if (progress === 1) {
			if (diving) this.#startPhase('rising');
			else this.#phase = 'idle';
		}
	}

	#startPhase(phase: Phase) {
		this.#phase = phase;
		this.#elapsed = 0;
		this.#fromY = this.y;
	}
}
