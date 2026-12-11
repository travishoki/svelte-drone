<script lang="ts">
	import { fade } from 'svelte/transition';

	type Props = {
		/** Called with the matching keyboard key when a button is pressed down. */
		onpress: (key: string) => void;
		/** Called with the same key when it's let go (or the touch is cancelled). */
		onrelease: (key: string) => void;
	};

	let { onpress, onrelease }: Props = $props();

	/** Milliseconds it takes to fade away once the game is over. */
	const FADE_DURATION = 300;

	/**
	 * A button: the keyboard key it stands in for (see KEY_ACTIONS in drone.constants.ts and
	 * RELEASE_KEYS in scene.constants.ts), what it does, and the arrow or word on it.
	 */
	type TouchButton = { key: string; action: string; label: string };

	const MOVE_BUTTONS: TouchButton[] = [
		{ key: 'ArrowLeft', action: 'Left', label: '←' },
		{ key: 'ArrowRight', action: 'Right', label: '→' }
	];
	const GRAB_BUTTONS: TouchButton[] = [
		{ key: 'ArrowDown', action: 'Dive', label: '↓' },
		{ key: ' ', action: 'Drop', label: 'Drop' }
	];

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

{#snippet buttons(set: TouchButton[])}
	<div class="flex gap-3">
		{#each set as button (button.key)}
			<button
				type="button"
				class="flex size-16 touch-none flex-col items-center justify-center rounded-full border border-b-4 border-stone-300 bg-white/90 text-stone-800 shadow-sm select-none active:translate-y-0.5 active:border-b-2 active:bg-stone-100"
				aria-label={button.action}
				onpointerdown={(event) => press(event, button.key)}
				onpointerup={() => onrelease(button.key)}
				onpointercancel={() => onrelease(button.key)}
				oncontextmenu={(event) => event.preventDefault()}
			>
				<span class="text-xl leading-none font-bold">{button.label}</span>
				{#if button.label !== button.action}
					<span class="mt-0.5 text-[0.6rem] font-semibold tracking-wide text-stone-500 uppercase">
						{button.action}
					</span>
				{/if}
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
