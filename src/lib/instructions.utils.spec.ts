import { describe, expect, it } from 'vitest';
import { HIDE_INSTRUCTIONS_KEY } from './instructions.constants';
import { instructionsHidden, rememberInstructionsHidden } from './instructions.utils';

/** A stand-in for the browser's storage. */
function memoryStore() {
	const items = new Map<string, string>();
	return {
		items,
		getItem: (key: string) => items.get(key) ?? null,
		setItem: (key: string, value: string) => void items.set(key, value),
		removeItem: (key: string) => void items.delete(key)
	};
}

/** A stand-in for storage the browser won't let the page use. */
const blockedStore = {
	getItem: () => {
		throw new Error('blocked');
	},
	setItem: () => {
		throw new Error('blocked');
	},
	removeItem: () => {
		throw new Error('blocked');
	}
};

describe('instructionsHidden', () => {
	it('shows the instructions to a first-time visitor', () => {
		expect(instructionsHidden(memoryStore())).toBe(false);
	});

	it('hides them once "Don\'t show on page load" is ticked', () => {
		const store = memoryStore();
		rememberInstructionsHidden(store, true);
		expect(store.items.has(HIDE_INSTRUCTIONS_KEY)).toBe(true);
		expect(instructionsHidden(store)).toBe(true);
	});

	it('shows them again once it is unticked', () => {
		const store = memoryStore();
		rememberInstructionsHidden(store, true);
		rememberInstructionsHidden(store, false);
		expect(instructionsHidden(store)).toBe(false);
	});

	it('shows them, without failing, when the browser blocks storage', () => {
		expect(instructionsHidden(blockedStore)).toBe(false);
		expect(() => rememberInstructionsHidden(blockedStore, true)).not.toThrow();
	});
});
