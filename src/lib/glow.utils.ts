import { ERROR_GLOW, GLOW_TRANSITION, SUCCESS_GLOW } from './glow.constants';
import type { Target } from './scene.svelte';

/**
 * The classes for a target: always the glow's transition, plus a red glow if the held
 * character would be wrong there, or a green one if they'd be right.
 */
export function targetGlowClasses(
	target: Target,
	wrongTarget: Target | null,
	readyTarget: Target | null
) {
	if (wrongTarget === target) return `${GLOW_TRANSITION} ${ERROR_GLOW}`;
	if (readyTarget === target) return `${GLOW_TRANSITION} ${SUCCESS_GLOW}`;
	return GLOW_TRANSITION;
}
