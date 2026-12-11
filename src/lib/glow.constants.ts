/*
 * Glows around a target (the trash can or pedestal) while a character is held over it:
 * green if it's the right target for them, red if it's the wrong one. Three layered drop
 * shadows, sized in units so they scale with the game. Tailwind needs these classes
 * written out in full, so they can't be built from smaller pieces.
 */
export const SUCCESS_GLOW =
	'[filter:drop-shadow(0_0_calc(var(--unit)*0.024)_rgb(34_197_94))_drop-shadow(0_0_calc(var(--unit)*0.072)_rgb(34_197_94))_drop-shadow(0_0_calc(var(--unit)*0.144)_rgb(34_197_94))]';
export const ERROR_GLOW =
	'[filter:drop-shadow(0_0_calc(var(--unit)*0.024)_rgb(239_68_68))_drop-shadow(0_0_calc(var(--unit)*0.072)_rgb(239_68_68))_drop-shadow(0_0_calc(var(--unit)*0.144)_rgb(239_68_68))]';

/** How quickly a glow comes and goes. */
export const GLOW_TRANSITION = 'transition-[filter] duration-200';
