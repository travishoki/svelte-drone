<script lang="ts">
	import KeyGuide from './KeyGuide.svelte';
	import { MESSAGE_BOX_CLASS } from '#lib/message.constants.ts';
	import { KEY_GUIDE_TEXT_SIZE, TITLE_TEXT_SIZE } from '#lib/layout.constants.ts';
	import { units } from '#lib/layout.utils.ts';

	type Props = {
		/** Whether the drone is holding a character, which switches to the key guide. */
		carrying: boolean;
		/**
		 * Whether the main character has been hired. While there are still friends left (this
		 * only shows until everyone's placed), it asks to clean them up instead.
		 */
		hired: boolean;
		/**
		 * Whether a key that flies the drone (left, right or dive) is being held down. The
		 * key guide hides until it's let go, so it's out of the way while flying.
		 */
		flying: boolean;
	};

	let { carrying, hired, flying }: Props = $props();
</script>

<!--
	Big text across the middle of the frame, centered up and down (place it in a box the
	frame's size): in the open sky between the drone and the characters' heads. Sized in
	units so it scales with the game, saying what to do next: pick someone up (or, once the
	main character is hired, clean up the rest), or, while the drone holds someone, the
	keys that fly it and drop them (the same guide as in the Instructions modal), hidden
	while a key that flies it is held down, and on touchscreens, which use the buttons along
	the bottom instead. It's on a
	white box so it stands out over the drone and characters. It doesn't
	block anything, and screen readers announce it when it changes. One message swaps for
	the next at once, with no fade.
-->
<div
	class="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-center px-[0.3em] font-bold text-stone-800"
	role="status"
	style:font-size={units(TITLE_TEXT_SIZE)}
>
	{#if carrying}
		<!-- Hidden while flying, so it's out of the way, and on touchscreens, which have no
		     keyboard. Screen readers hear what to do next instead of the whole guide. -->
		{#if !flying}
			<div
				class="rounded-[0.8em] bg-white/80 px-[1em] py-[0.8em] pointer-coarse:hidden"
				style:font-size={units(KEY_GUIDE_TEXT_SIZE)}
				aria-hidden="true"
			>
				<KeyGuide diveDisabled />
			</div>
			<p class="sr-only pointer-coarse:hidden">Press the spacebar to drop</p>
			<p class="sr-only hidden pointer-coarse:block">Tap Drop to drop</p>
		{/if}
	{:else if hired}
		<p class={MESSAGE_BOX_CLASS}>Cleanup the rest of the candidates</p>
	{:else}
		<p class={MESSAGE_BOX_CLASS}>Pickup a candidate</p>
	{/if}
</div>
