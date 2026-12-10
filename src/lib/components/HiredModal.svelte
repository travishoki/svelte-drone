<script lang="ts">
	import { fade, scale } from 'svelte/transition';

	type Props = {
		/** Called once the modal has been up long enough, so the page can hide it. */
		onclose: () => void;
	};

	let { onclose }: Props = $props();

	/** Milliseconds the modal stays up before hiding itself. */
	const SHOW_DURATION = 2500;
	/** Milliseconds it takes to pop in and out. */
	const POP_DURATION = 250;

	$effect(() => {
		const timer = setTimeout(onclose, SHOW_DURATION);
		return () => clearTimeout(timer);
	});
</script>

<!--
	A celebration in the middle of the screen when the main character is hired, which hides
	itself after a few seconds. It doesn't block anything: the keys keep working while it's
	up. Screen readers announce it when it appears.
-->
<div
	class="pointer-events-none fixed inset-0 flex items-center justify-center bg-stone-900/20 px-4"
	role="status"
	transition:fade={{ duration: POP_DURATION }}
>
	<p
		class="rounded-2xl border-4 border-amber-400 bg-white px-16 py-10 text-6xl font-bold text-amber-600 shadow-2xl sm:text-7xl"
		transition:scale={{ start: 0.8, duration: POP_DURATION }}
	>
		Hired!
	</p>
</div>
