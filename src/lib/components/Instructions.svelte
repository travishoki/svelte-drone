<script lang="ts">
	import { fade } from 'svelte/transition';

	type Props = {
		/** Whether the drone is holding a character, which switches to the drop instructions. */
		carrying: boolean;
	};

	let { carrying }: Props = $props();

	/** Milliseconds the text takes to fade from one message to the other. */
	const FADE_DURATION = 200;
</script>

<!--
	Big text across the top of the screen saying what to do next: pick someone up, or how to
	drop the one the drone is holding. It doesn't block anything, and screen readers
	announce it when it changes. The two messages sit in the same spot, so one fades out
	as the other fades in.
-->
<div
	class="pointer-events-none fixed inset-x-0 top-10 grid px-4 text-center text-4xl font-bold text-stone-800 sm:text-5xl"
	role="status"
>
	{#if carrying}
		<p class="[grid-area:1/1]" transition:fade={{ duration: FADE_DURATION }}>
			Press the
			<kbd
				class="mx-1 rounded-xl border-2 border-b-8 border-stone-300 bg-stone-50 px-6 py-1 font-mono text-[0.8em] text-stone-800"
			>
				spacebar
			</kbd>
			to drop
		</p>
	{:else}
		<p class="[grid-area:1/1]" transition:fade={{ duration: FADE_DURATION }}>Pickup a candidate</p>
	{/if}
</div>
