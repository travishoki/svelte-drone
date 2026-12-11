<script lang="ts">
	import { fade, fly } from 'svelte/transition';
	import { PORTFOLIO_URL } from '#lib/links.constants.ts';

	type Props = {
		/** Called when the Play again button is pressed. */
		onplayagain: () => void;
	};

	let { onplayagain }: Props = $props();

	/** Milliseconds it takes to appear. */
	const APPEAR_DURATION = 400;

	/** Pixels the text and buttons rise as they fly in. */
	const FLY_DISTANCE = 24;

	/** Milliseconds between the text, the portfolio button and Play again starting to fly in. */
	const STAGGER = 150;
</script>

<!--
	The ending, once every character is where it belongs: a smaller green cheer over a big
	line pointing to the portfolio, in the middle of the screen on a see-through white box,
	with a button to the portfolio under it and a smaller one to play again. It stays up until the game starts
	over. Only the buttons take clicks, so the rest of the page still works around it.
	Screen readers announce it when it appears.
-->
<div
	class="pointer-events-none fixed inset-0 flex items-center justify-center px-4 text-center"
	role="status"
	transition:fade={{ duration: APPEAR_DURATION }}
>
	<!-- A see-through white box behind it all, like the one behind the middle text, so it
	     stands out over the game. -->
	<div class="flex flex-col items-center gap-8 rounded-3xl bg-white/80 px-8 py-8 sm:px-12">
		<div
			class="flex max-w-4xl flex-col gap-3 font-extrabold"
			in:fly={{ y: FLY_DISTANCE, duration: APPEAR_DURATION }}
		>
			<p class="text-3xl text-green-600 sm:text-4xl">Yay! You hired the correct candidate!</p>
			<p class="text-5xl text-stone-800 sm:text-7xl">Go checkout<br />Travis Hoki's Portfolio!</p>
		</div>
		<a
			href={PORTFOLIO_URL}
			target="_blank"
			rel="noopener noreferrer"
			class="pointer-events-auto rounded-full bg-green-600 px-10 py-4 text-2xl font-bold text-white shadow-lg transition-colors hover:bg-green-700 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-green-700 sm:text-3xl"
			in:fly={{ y: FLY_DISTANCE, duration: APPEAR_DURATION, delay: STAGGER }}
		>
			View Portfolio <span aria-hidden="true">↗</span>
			<span class="sr-only">(opens in a new tab)</span>
		</a>
		<button
			type="button"
			class="pointer-events-auto -mt-4 rounded-full border border-stone-300 bg-white/90 px-6 py-2 text-lg font-semibold text-stone-700 shadow-sm transition-colors hover:border-stone-400 hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-800"
			onclick={onplayagain}
			in:fly={{ y: FLY_DISTANCE, duration: APPEAR_DURATION, delay: STAGGER * 2 }}
		>
			<span aria-hidden="true">↻</span> Play again
		</button>
	</div>
</div>
