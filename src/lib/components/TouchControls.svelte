<script lang="ts">
	import TouchButtonFace from './TouchButtonFace.svelte';
	import {
		GRAB_BUTTONS,
		MOVE_BUTTONS,
		TOUCH_BUTTON_CLASS,
		type TouchButton
	} from '#lib/touch-controls.constants.ts';
	import { touchButtonDisabled } from '#lib/touch-controls.utils.ts';
	import { fade } from 'svelte/transition';

	type Props = {
		/** Whether the drone is holding a character, which turns off Dive and turns on Drop. */
		carrying: boolean;
		/** Called with the matching keyboard key when a button is pressed down. */
		onpress: (key: string) => void;
		/** Called with the same key when it's let go (or the touch is cancelled). */
		onrelease: (key: string) => void;
	};

	let { carrying, onpress, onrelease }: Props = $props();

	/** Milliseconds it takes to fade away once the game is over. */
	const FADE_DURATION = 300;

	/**
	 * Whether a button does nothing right now (see touchButtonDisabled; the game ignores it
	 * then). It's faded and marked disabled for screen readers, but not actually disabled, so
	 * a finger still on it when that changes is seen letting go.
	 */
	function isDisabled(button: TouchButton) {
		return touchButtonDisabled(button, carrying);
	}

	/**
	 * Presses the button's key, and keeps hold of the touch so letting go is seen even if the
	 * finger slides off the button.
	 */
	function press(event: PointerEvent, key: string) {
		event.preventDefault();
		onpress(key);
		(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
	}
</script>

{#snippet buttons(set: readonly TouchButton[])}
	<div class="flex gap-3">
		{#each set as button (button.key)}
			<button
				type="button"
				class="{TOUCH_BUTTON_CLASS} size-16 touch-none not-aria-disabled:active:translate-y-0.5 not-aria-disabled:active:border-b-2 not-aria-disabled:active:bg-stone-100 aria-disabled:opacity-40"
				aria-disabled={isDisabled(button)}
				aria-label={button.action}
				onpointerdown={(event) => press(event, button.key)}
				onpointerup={() => onrelease(button.key)}
				onpointercancel={() => onrelease(button.key)}
				oncontextmenu={(event) => event.preventDefault()}
			>
				<TouchButtonFace {button} />
			</button>
		{/each}
	</div>
{/snippet}

<!--
	On-screen buttons for touchscreens, which have no keyboard: left and right in the bottom
	left corner, and dive and drop in the bottom right, where thumbs rest. Holding left or
	right keeps the drone flying, like holding the key. They only show on touchscreens.
-->
<div
	class="fixed inset-x-0 bottom-0 hidden items-end justify-between px-4 pb-4 pointer-coarse:flex"
	role="group"
	aria-label="Touch controls"
	transition:fade={{ duration: FADE_DURATION }}
>
	{@render buttons(MOVE_BUTTONS)}
	{@render buttons(GRAB_BUTTONS)}
</div>
