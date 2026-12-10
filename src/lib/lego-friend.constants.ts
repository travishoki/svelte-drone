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

/** The friends standing around the main character, one per hair color. Their order is shuffled. */
export const FRIEND_HAIRS: readonly HairColor[] = ['red', 'black', 'blonde', 'brunette'];

/**
 * Where the friends stand, left to right: how many places from the middle each spot is.
 * Negative is left, positive is right; 0 is the main character, so it's skipped.
 */
export const FRIEND_SLOTS: readonly number[] = [-2, -1, 1, 2];

/** Milliseconds the characters (the main one and the friends) take to fade in when the page loads. */
export const CHARACTER_FADE_DURATION = 400;
