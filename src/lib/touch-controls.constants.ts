/**
 * An on-screen button for touchscreens: the keyboard key it stands in for (see KEY_ACTIONS
 * in drone.constants.ts and RELEASE_KEYS in scene.constants.ts), what it does, and the
 * arrow or word on it.
 */
export type TouchButton = { key: string; action: string; label: string };

/** The buttons in the bottom left corner, which fly the drone while held. */
export const MOVE_BUTTONS: readonly TouchButton[] = [
	{ key: 'ArrowLeft', action: 'Left', label: '←' },
	{ key: 'ArrowRight', action: 'Right', label: '→' }
];

/** The buttons in the bottom right corner, which dive and drop the character. */
export const GRAB_BUTTONS: readonly TouchButton[] = [
	{ key: 'ArrowDown', action: 'Dive', label: '↓' },
	{ key: ' ', action: 'Drop', label: 'Drop' }
];

/**
 * The look the touch buttons share, on screen (TouchControls.svelte) and pictured in the
 * Instructions (TouchGuide.svelte): a round white button with a thicker bottom edge. Add
 * the size for each.
 */
export const TOUCH_BUTTON_CLASS =
	'flex flex-col items-center justify-center rounded-full border border-b-4 border-stone-300 bg-white/90 text-stone-800 shadow-sm select-none';
