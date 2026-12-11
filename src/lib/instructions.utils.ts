import { HIDE_INSTRUCTIONS_KEY } from './instructions.constants';

/** The part of the browser's storage these need, so tests can pass a stand-in. */
type Store = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

/**
 * Whether the visitor ticked "Don't show on page load". If the browser won't let the page read
 * its storage (some private modes), the instructions show as usual.
 */
export function instructionsHidden(store: Store) {
	try {
		return store.getItem(HIDE_INSTRUCTIONS_KEY) !== null;
	} catch {
		return false;
	}
}

/**
 * Remembers whether to stop opening the instructions on page load. If the browser won't
 * save it, the instructions simply show again next time.
 */
export function rememberInstructionsHidden(store: Store, hidden: boolean) {
	try {
		if (hidden) store.setItem(HIDE_INSTRUCTIONS_KEY, 'true');
		else store.removeItem(HIDE_INSTRUCTIONS_KEY);
	} catch {
		// Nothing to do: the choice just isn't remembered.
	}
}

/**
 * A script tag that opens the dialog with `dialogId` as soon as the browser reads it, unless
 * the visitor ticked "Don't show on page load" (remembered under `key`). Placed right after
 * the dialog in the page's HTML, it opens the instructions before the rest of the page's
 * JavaScript has loaded, so they don't pop up a moment after everything else.
 */
export function openOnLoadScript(key: string, dialogId: string) {
	const body =
		`(function(){var d=document.getElementById(${JSON.stringify(dialogId)});` +
		`try{if(localStorage.getItem(${JSON.stringify(key)})!==null)return}catch(e){}` +
		`if(d&&!d.open)d.showModal()})()`;
	return `<script>${body}</script>`;
}
