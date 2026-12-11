import type { HairColor } from './minifig.constants';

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
