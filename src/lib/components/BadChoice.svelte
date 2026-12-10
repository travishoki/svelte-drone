<script lang="ts">
	import { fade, scale } from 'svelte/transition';

	type Props = {
		/** What to say, e.g. "Bad Choice!". */
		saying: string;
		/** Called once the message has been up long enough, so the page can hide it. */
		onclose: () => void;
	};

	let { saying, onclose }: Props = $props();

	/** Milliseconds the message stays up before hiding itself. */
	const SHOW_DURATION = 1500;
	/** Milliseconds it takes to pop in and out. */
	const POP_DURATION = 200;

	$effect(() => {
		const timer = setTimeout(onclose, SHOW_DURATION);
		return () => clearTimeout(timer);
	});
</script>

<!--
	A big red saying, like "Bad Choice!", in the middle of the screen after a bad choice:
	trying to throw away the main character, or to put a friend on the pedestal (only the
	main character can be hired). It hides itself after a moment and doesn't block anything. Screen readers announce it when it appears.
-->
<div
	class="pointer-events-none fixed inset-0 flex items-center justify-center px-4"
	role="alert"
	transition:fade={{ duration: POP_DURATION }}
>
	<p
		class="text-center text-6xl font-extrabold text-red-600 drop-shadow-[0_2px_0_white] sm:text-8xl"
		transition:scale={{ start: 1.3, duration: POP_DURATION }}
	>
		{saying}
	</p>
</div>
