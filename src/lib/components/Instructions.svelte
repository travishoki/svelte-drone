<script lang="ts">
	import Keycap from './Keycap.svelte';
	import { MESSAGE_BOX_CLASS } from '#lib/message.constants.ts';
	import { TITLE_TEXT_SIZE } from '#lib/layout.constants.ts';
	import { units } from '#lib/layout.utils.ts';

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
</script>

<!--
	Big text across the middle of the frame, centered up and down (place it in a box the
	frame's size): in the open sky between the drone and the characters' heads. Sized in
	units so it scales with the game, saying what to do next: pick someone up (or, once the
	main character is hired, clean up the rest), or how to drop the one the drone is
	holding. It's on a white box so it stands out over the drone and characters. It doesn't
	block anything, and screen readers announce it when it changes. One message swaps for
	the next at once, with no fade.
-->
<div
	class="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-center px-[0.3em] font-bold text-stone-800"
	role="status"
	style:font-size={units(TITLE_TEXT_SIZE)}
>
	{#if carrying}
		<p class={MESSAGE_BOX_CLASS}>
			Press the
			<!-- The same Space / Drop key as in the Instructions modal (KeyGuide.svelte), a bit
			     smaller than the text. Screen readers hear "spacebar" instead. -->
			<span class="mx-[0.2em] text-[0.6em]" aria-hidden="true">
				<Keycap label="Space" action="Drop" name="Spacebar" width={6} />
			</span>
			<span class="sr-only">spacebar</span>
			to drop
		</p>
	{:else if hired}
		<p class={MESSAGE_BOX_CLASS}>Cleanup the rest of the candidates</p>
	{:else}
		<p class={MESSAGE_BOX_CLASS}>Pickup a candidate</p>
	{/if}
</div>
