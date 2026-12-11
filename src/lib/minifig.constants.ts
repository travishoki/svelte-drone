/** The hair colors a friend can have; each friend has a different one. */
export type HairColor = 'black' | 'red' | 'blonde' | 'brunette';

/** Colors for each hair option: the hair itself, its outline, and matching eyebrows. */
export const HAIR_COLORS: Record<HairColor, { fill: string; stroke: string; brows: string }> = {
	black: { fill: '#1A1A1A', stroke: '#000000', brows: '#1A1A1A' },
	red: { fill: '#B5401F', stroke: '#7E2A13', brows: '#7E2A13' },
	blonde: { fill: '#E8D08F', stroke: '#B89B55', brows: '#A0803F' },
	brunette: { fill: '#5C3A21', stroke: '#3E2614', brows: '#3E2614' }
};

/** The main character's eyebrows, under the cap: dark, like the sideburns. */
export const CAP_BROW_COLOR = '#1A1A1A';

/** What each character wears: pants, the hips under the shirt, and the shirt, each with its outline. */
export type Outfit = {
	pants: string;
	pantsStroke: string;
	hips: string;
	shirt: string;
	shirtStroke: string;
};

/** The main character's maroon hoodie and navy pants, and the friends' grey shirt and pants. */
export const OUTFITS: Record<'hoodie' | 'shirt', Outfit> = {
	hoodie: {
		pants: '#1E3354',
		pantsStroke: '#121F33',
		hips: '#16263F',
		shirt: '#7A1F2E',
		shirtStroke: '#4F1019'
	},
	shirt: {
		pants: '#3A3D42',
		pantsStroke: '#24262A',
		hips: '#2E3135',
		shirt: '#8C8F93',
		shirtStroke: '#5F6266'
	}
};

/**
 * The eyebrows' SVG paths, left and right: resting under the cap (a little lower), resting
 * with hair, or raised when cheering.
 */
export const BROWS: Record<'cap' | 'hair' | 'raised', readonly [string, string]> = {
	cap: ['M319 140 Q326 136 333 140', 'M347 140 Q354 136 361 140'],
	hair: ['M319 138 Q326 134 333 138', 'M347 138 Q354 134 361 138'],
	raised: ['M318 136 Q326 130 334 136', 'M346 136 Q354 130 362 136']
};

/** Degrees each arm swings up from its shoulder when cheering. */
export const CHEER_ARM_SWING = 139;

/** Where each arm's shoulder is in the drawing, which it swings around when cheering. */
export const LEFT_SHOULDER = { x: 290, y: 205 };
export const RIGHT_SHOULDER = { x: 390, y: 205 };
