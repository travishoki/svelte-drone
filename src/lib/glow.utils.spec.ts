import { describe, expect, it } from 'vitest';
import { ERROR_GLOW, GLOW_TRANSITION, SUCCESS_GLOW } from './glow.constants';
import { targetGlowClasses } from './glow.utils';

describe('targetGlowClasses', () => {
	it("doesn't glow when no character is held over it", () => {
		expect(targetGlowClasses('trash', null, null)).toBe(GLOW_TRANSITION);
	});

	it('glows green when the held character belongs there', () => {
		expect(targetGlowClasses('trash', null, 'trash')).toBe(`${GLOW_TRANSITION} ${SUCCESS_GLOW}`);
	});

	it("glows red when the held character doesn't belong there", () => {
		expect(targetGlowClasses('pedestal', 'pedestal', null)).toBe(
			`${GLOW_TRANSITION} ${ERROR_GLOW}`
		);
	});

	it('only glows the target the character is over', () => {
		expect(targetGlowClasses('pedestal', null, 'trash')).toBe(GLOW_TRANSITION);
		expect(targetGlowClasses('trash', 'pedestal', null)).toBe(GLOW_TRANSITION);
	});
});
