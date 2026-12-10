<script lang="ts">
	import { fade, scale } from 'svelte/transition';

	type Props = {
		/** What to say, e.g. "Hired!" or "Bad Choice!". */
		text: string;
		/** Green for good news, red for a bad choice. */
		tone: 'good' | 'bad';
		/** Milliseconds it stays up before `onclose` is called. */
		duration: number;
		/** Called once it has been up long enough, so the page can hide it. */
		onclose: () => void;
	};

	let { text, tone, duration, onclose }: Props = $props();

	/** Milliseconds it takes to pop in and out. */
	const POP_DURATION = 200;

	const TONE_CLASSES = { good: 'text-green-600', bad: 'text-red-600' } as const;

	$effect(() => {
		const timer = setTimeout(onclose, duration);
		return () => clearTimeout(timer);
	});
</script>

<!--
	Big bold text in the middle of the screen, like "Hired!" in green or "Bad Choice!" in
	red, that hides itself after a moment. It doesn't block anything: the keys keep working
	while it's up. Screen readers announce it when it appears.
-->
<div
	class="pointer-events-none fixed inset-0 flex items-center justify-center px-4"
	role={tone === 'bad' ? 'alert' : 'status'}
	transition:fade={{ duration: POP_DURATION }}
>
	<p
		class="text-center text-6xl font-extrabold drop-shadow-[0_2px_0_white] sm:text-8xl {TONE_CLASSES[
			tone
		]}"
		transition:scale={{ start: 1.3, duration: POP_DURATION }}
	>
		{text}
	</p>
</div>
