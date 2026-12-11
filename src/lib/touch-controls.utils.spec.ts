import { describe, expect, it } from 'vitest';
import { GRAB_BUTTONS, MOVE_BUTTONS } from './touch-controls.constants';
import { touchButtonDisabled } from './touch-controls.utils';

/** The button that does `action`. */
function buttonFor(action: string) {
	const button = [...MOVE_BUTTONS, ...GRAB_BUTTONS].find((b) => b.action === action);
	if (!button) throw new Error(`No ${action} button`);
	return button;
}

describe('touchButtonDisabled', () => {
	it('turns off Dive while carrying', () => {
		expect(touchButtonDisabled(buttonFor('Dive'), true)).toBe(true);
		expect(touchButtonDisabled(buttonFor('Dive'), false)).toBe(false);
	});

	it('turns off Drop unless carrying', () => {
		expect(touchButtonDisabled(buttonFor('Drop'), false)).toBe(true);
		expect(touchButtonDisabled(buttonFor('Drop'), true)).toBe(false);
	});

	it('always leaves Left and Right on', () => {
		for (const carrying of [true, false]) {
			expect(touchButtonDisabled(buttonFor('Left'), carrying)).toBe(false);
			expect(touchButtonDisabled(buttonFor('Right'), carrying)).toBe(false);
		}
	});
});
