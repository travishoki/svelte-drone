import {
	BROWS,
	CAP_BROW_COLOR,
	CHEER_ARM_SWING,
	HAIR_COLORS,
	LEFT_SHOULDER,
	OUTFITS,
	RIGHT_SHOULDER
} from './minifig.constants';
import type { CharacterId } from './scene.svelte';

/** What a character wears: the main character's hoodie, or a friend's grey shirt. */
export function outfitFor(id: CharacterId) {
	if (id === 'me') return OUTFITS.hoodie;
	return OUTFITS.shirt;
}

/** A friend's hair colors, or undefined for the main character, who wears a cap instead. */
export function hairFor(id: CharacterId) {
	if (id === 'me') return undefined;
	return HAIR_COLORS[id];
}

/** The eyebrows' paths: raised when cheering, otherwise resting under the cap or with hair. */
export function browsFor(id: CharacterId, raised: boolean) {
	if (raised) return BROWS.raised;
	if (id === 'me') return BROWS.cap;
	return BROWS.hair;
}

/** The eyebrows' color: dark under the cap, or matching a friend's hair. */
export function browColor(id: CharacterId) {
	if (id === 'me') return CAP_BROW_COLOR;
	return HAIR_COLORS[id].brows;
}

/**
 * The SVG transform that swings an arm up from its shoulder when cheering, or undefined to
 * leave it hanging. `side` is -1 for the left arm and 1 for the right.
 */
export function armTransform(side: -1 | 1, cheering: boolean) {
	if (!cheering) return undefined;
	if (side === -1) return `rotate(${CHEER_ARM_SWING} ${LEFT_SHOULDER.x} ${LEFT_SHOULDER.y})`;
	return `rotate(${-CHEER_ARM_SWING} ${RIGHT_SHOULDER.x} ${RIGHT_SHOULDER.y})`;
}

/** What a screen reader hears for a character. */
export function describe(id: CharacterId, cheering: boolean) {
	if (cheering) return 'LEGO character wearing a crown with arms raised in victory';
	if (id === 'me') return 'LEGO character in a maroon cap and hoodie';
	return `LEGO character with ${id} hair in a grey shirt`;
}
