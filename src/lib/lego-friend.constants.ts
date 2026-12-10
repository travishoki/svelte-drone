export type HairColor = 'black' | 'red' | 'blonde' | 'brunette';

/** Colors for each hair option: the hair itself, its outline, and matching eyebrows. */
export const HAIR_COLORS: Record<HairColor, { fill: string; stroke: string; brows: string }> = {
	black: { fill: '#1A1A1A', stroke: '#000000', brows: '#1A1A1A' },
	red: { fill: '#B5401F', stroke: '#7E2A13', brows: '#7E2A13' },
	blonde: { fill: '#E8D08F', stroke: '#B89B55', brows: '#A0803F' },
	brunette: { fill: '#5C3A21', stroke: '#3E2614', brows: '#3E2614' }
};

/**
 * Pixels between the centers of neighboring characters. Characters are about 132px wide,
 * so this leaves room for another character (plus a little space) in each gap.
 */
export const FRIEND_SPACING = 270;

/**
 * The friends standing around the main character, left to right. `slot` is how many
 * places from the middle each one stands: negative is left, positive is right.
 */
export const FRIENDS: { hair: HairColor; slot: number }[] = [
	{ hair: 'red', slot: -2 },
	{ hair: 'black', slot: -1 },
	{ hair: 'blonde', slot: 1 },
	{ hair: 'brunette', slot: 2 }
];
