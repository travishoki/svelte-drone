import { describe, expect, it } from 'vitest';
import { HIDE_INSTRUCTIONS_KEY } from './instructions.constants';
import {
	instructionsHidden,
	openOnLoadScript,
	rememberInstructionsHidden
} from './instructions.utils';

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

describe('openOnLoadScript', () => {
	it('is a script tag that checks the key and opens the dialog', () => {
		const script = openOnLoadScript('some:key', 'some-dialog');
		expect(script.startsWith('<script>')).toBe(true);
		expect(script.endsWith('</script>')).toBe(true);
		expect(script).toContain('localStorage.getItem("some:key")');
		expect(script).toContain('document.getElementById("some-dialog")');
		expect(script).toContain('showModal()');
	});

	/** Runs the script against a stand-in dialog and storage; returns whether it opened. */
	function run(store: object) {
		const dialog = { open: false, showModal: () => void (dialog.open = true) };
		const document = { getElementById: () => dialog };
		const body = openOnLoadScript(HIDE_INSTRUCTIONS_KEY, 'id').slice(8, -9);
		// eslint-disable-next-line @typescript-eslint/no-implied-eval -- runs the script under test
		const script = new Function('document', 'localStorage', body) as (
			document: object,
			localStorage: object
		) => void;
		script(document, store);
		return dialog.open;
	}

	it('opens the dialog for a first visit', () => {
		expect(run(memoryStore())).toBe(true);
	});

	it("doesn't open it once the visitor ticked the box", () => {
		const store = memoryStore();
		rememberInstructionsHidden(store, true);
		expect(run(store)).toBe(false);
	});

	it('opens it when storage is blocked', () => {
		expect(run(blockedStore)).toBe(true);
	});
});
