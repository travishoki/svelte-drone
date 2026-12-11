/**
 * Classes for the box behind the big text in the middle of the frame (Instructions.svelte
 * and Shout.svelte): see-through white (80%) with rounded corners, so the text stays
 * readable over the drone and the characters while a little of them shows through. Its
 * padding is in `em`, so it scales with the text.
 */
export const MESSAGE_BOX_CLASS = 'rounded-[0.35em] bg-white/80 px-[0.5em] py-[0.15em] text-center';

/** Milliseconds a colored message ("Hired!", or a red or green saying) stays up after a drop. */
export const SHOUT_DURATION = 1500;

/** What a colored message is: good news in green, or a bad choice in red. */
export type Tone = 'good' | 'bad';
