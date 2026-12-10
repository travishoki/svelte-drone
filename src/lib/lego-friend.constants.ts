export type HairColor = 'black' | 'red' | 'blonde' | 'brunette';

/** Colors for each hair option: the hair itself, its outline, and matching eyebrows. */
export const HAIR_COLORS: Record<HairColor, { fill: string; stroke: string; brows: string }> = {
	black: { fill: '#1A1A1A', stroke: '#000000', brows: '#1A1A1A' },
	red: { fill: '#B5401F', stroke: '#7E2A13', brows: '#7E2A13' },
	blonde: { fill: '#E8D08F', stroke: '#B89B55', brows: '#A0803F' },
	brunette: { fill: '#5C3A21', stroke: '#3E2614', brows: '#3E2614' }
};

/** Every friend who could apply alongside the main character, one per hair color. */
export const FRIEND_HAIRS: readonly HairColor[] = ['red', 'black', 'blonde', 'brunette'];

/**
 * How many other applicants apply alongside the main character: from 0 (just the main
 * character) up to 4 (one friend per hair color). Change this to make the game shorter or
 * longer; which friends show up is picked at random.
 */
export const OTHER_APPLICANTS: 0 | 1 | 2 | 3 | 4 = 3;

/** How many characters there are: the other applicants and the main character. */
export const CHARACTER_COUNT = OTHER_APPLICANTS + 1;

/** Milliseconds the characters (the main one and the friends) take to fade in when the page loads. */
export const CHARACTER_FADE_DURATION = 400;
