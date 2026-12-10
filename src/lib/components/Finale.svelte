<script lang="ts">
	import { fade, fly } from 'svelte/transition';

	/** Milliseconds it takes to appear. */
	const APPEAR_DURATION = 400;
</script>

<!--
	The ending, once every character is where it belongs: a smaller green cheer over a big
	line pointing to the portfolio, in the middle of the screen, with a button under it. It
	stays up. Only the button takes clicks, so the rest of the page still works around it.
	Screen readers announce it when it appears.
-->
<div
	class="pointer-events-none fixed inset-0 flex flex-col items-center justify-center gap-8 px-4 text-center"
	role="status"
	transition:fade={{ duration: APPEAR_DURATION }}
>
	<div
		class="flex max-w-4xl flex-col gap-3 font-extrabold drop-shadow-[0_2px_0_white]"
		in:fly={{ y: 24, duration: APPEAR_DURATION }}
	>
		<p class="text-3xl text-green-600 sm:text-4xl">Yay! You hired the correct candidate!</p>
		<p class="text-5xl text-stone-800 sm:text-7xl">Go checkout<br />Travis Hoki's Portfolio!</p>
	</div>
	<a
		href="https://travishoki.com"
		class="pointer-events-auto rounded-full bg-green-600 px-10 py-4 text-2xl font-bold text-white shadow-lg transition-colors hover:bg-green-700 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-green-700 sm:text-3xl"
		in:fly={{ y: 24, duration: APPEAR_DURATION, delay: 150 }}
	>
		View Portfolio <span aria-hidden="true">↗</span>
	</a>
</div>
