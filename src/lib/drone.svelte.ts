export type Direction = -1 | 1;

const KEY_DIRECTIONS: Record<string, Direction> = {
	a: -1,
	A: -1,
	ArrowLeft: -1,
	d: 1,
	D: 1,
	ArrowRight: 1
};

/** Returns the direction a key moves the drone, or `null` if the key doesn't move it. */
export function directionForKey(key: string): Direction | null {
	return KEY_DIRECTIONS[key] ?? null;
}

/** Horizontal position of a drone centered in a container, in pixels from the center. */
export class Drone {
	/** Pixels moved per key press. */
	readonly step: number;

	/** Width of the area the drone flies in. */
	containerWidth = $state(0);
	/** Width of the drone itself. */
	width = $state(0);

	#x = $state(0);

	/** Farthest the drone can go from the center without leaving the container. */
	maxOffset = $derived(Math.max(0, (this.containerWidth - this.width) / 2));

	/** Current offset from the center, kept inside the container even after a resize. */
	x = $derived(Math.min(this.maxOffset, Math.max(-this.maxOffset, this.#x)));

	constructor(step = 20) {
		this.step = step;
	}

	move(direction: Direction) {
		this.#x = Math.min(this.maxOffset, Math.max(-this.maxOffset, this.x + direction * this.step));
	}
}
