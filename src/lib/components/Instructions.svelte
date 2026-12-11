<script lang="ts">
	import { TITLE_TEXT_SIZE } from '#lib/layout.constants.ts';
	import { units } from '#lib/layout.utils.ts';
	import { fade } from 'svelte/transition';

	type Props = {
		/** Whether the drone is holding a character, which switches to the drop instructions. */
		carrying: boolean;
		/**
		 * Whether the main character has been hired. While there are still friends left (this
		 * only shows until everyone's placed), it asks to clean them up instead.
		 */
		hired: boolean;
	};

	let { carrying, hired }: Props = $props();

	/** Milliseconds the text takes to fade from one message to the other. */
	const FADE_DURATION = 200;
</script>

<!--
	Big text across the middle of the frame, centered up and down (place it in a box the
	frame's size): in the open sky between the drone and the characters' heads. Sized in units
	so it scales with the game, saying what to do next: pick someone up (or, once
	the main character is hired, clean up the rest), or how to drop the one the drone is
	holding. It doesn't block anything, and screen readers announce it when it changes. The
	messages sit in the same spot, so one fades out as the next fades in.
-->
<div
	class="pointer-events-none absolute inset-x-0 top-1/2 grid -translate-y-1/2 px-[0.3em] text-center font-bold text-stone-800"
	role="status"
	style:font-size={units(TITLE_TEXT_SIZE)}
>
	{#if carrying}
		<p class="[grid-area:1/1]" transition:fade={{ duration: FADE_DURATION }}>
			Press the
			<kbd
				class="mx-[0.25em] rounded-[0.3em] border-[0.05em] border-b-[0.2em] border-stone-300 bg-stone-50 px-[0.6em] py-[0.1em] font-mono text-[0.8em] text-stone-800"
			>
				spacebar
			</kbd>
			to drop
		</p>
	{:else if hired}
		<p class="[grid-area:1/1]" transition:fade={{ duration: FADE_DURATION }}>
			Cleanup the rest of the candidates
		</p>
	{:else}
		<p class="[grid-area:1/1]" transition:fade={{ duration: FADE_DURATION }}>Pickup a candidate</p>
	{/if}
</div>
