import { SHOUT_DURATION, type Tone } from './message.constants';
import { BAD_CHOICE_SAYINGS, GOOD_CHOICE_SAYINGS, HIRED_SAYING } from './sayings.constants';
import { pickSaying } from './sayings.utils';

/**
 * A colored message in the middle of the frame. `id` counts up with each one, so the same
 * saying twice in a row still pops in again.
 */
export type ShoutMessage = { id: number; text: string; tone: Tone; duration: number };

/**
 * The colored messages that pop up in the middle of the frame after a drop: "Hired!", a
 * cheer for a friend thrown away, or a scolding for a bad choice. Only one is up at a
 * time; a new one takes over from the last.
 */
export class Shouts {
	/** The message that's up, if any. */
	current = $state<ShoutMessage | null>(null);

	#count = 0;
	#random: () => number;
	/** The last sayings used, so the next of each kind is a different one. */
	#lastBad: string = BAD_CHOICE_SAYINGS[0];
	#lastGood: string = GOOD_CHOICE_SAYINGS[0];

	/** `random` picks the sayings; pass your own to get predictable picks. */
	constructor(random: () => number = Math.random) {
		this.#random = random;
	}

	/** Pops up a message for `duration` milliseconds, in place of any that's up. */
	say(text: string, tone: Tone, duration = SHOUT_DURATION) {
		this.current = { id: ++this.#count, text, tone, duration };
	}

	/** Hides a message once it's been up long enough, unless a newer one took over. */
	hide(id: number) {
		if (this.current?.id === id) this.current = null;
	}

	/** Cheers the main character being hired. */
	hired() {
		this.say(HIRED_SAYING, 'good');
	}

	/** Cheers a friend thrown in the trash, with a different saying than last time. */
	goodChoice() {
		this.#lastGood = pickSaying(GOOD_CHOICE_SAYINGS, this.#lastGood, this.#random);
		this.say(this.#lastGood, 'good');
	}

	/** Scolds a bad choice, with a different saying than last time. */
	badChoice() {
		this.#lastBad = pickSaying(BAD_CHOICE_SAYINGS, this.#lastBad, this.#random);
		this.say(this.#lastBad, 'bad');
	}
}
