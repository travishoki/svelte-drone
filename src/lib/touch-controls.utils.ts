import type { TouchButton } from './touch-controls.constants';

/**
 * Whether a touch button does nothing right now, so it's shown faded: Dive while the drone
 * holds someone (it can't dive again until it lets go), and Drop while it holds no one
 * (there's nothing to drop).
 */
export function touchButtonDisabled(button: TouchButton, carrying: boolean) {
	if (button.action === 'Dive') return carrying;
	if (button.action === 'Drop') return !carrying;
	return false;
}
