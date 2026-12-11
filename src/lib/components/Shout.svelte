<script lang="ts">
	import { scale } from 'svelte/transition';
	import { MESSAGE_BOX_CLASS, type Tone } from '#lib/message.constants.ts';
	import { TITLE_TEXT_SIZE } from '#lib/layout.constants.ts';
	import { units } from '#lib/layout.utils.ts';

	type Props = {
		/** What to say, e.g. "Hired!" or "Bad Choice!". */
		text: string;
		/** Green for good news, red for a bad choice. */
		tone: Tone;
		/** Milliseconds it stays up before `onclose` is called. */
		duration: number;
		/** Called once it has been up long enough, so the page can hide it. */
		onclose: () => void;
	};

	let { text, tone, duration, onclose }: Props = $props();

	/** Milliseconds it takes to pop in. It disappears at once, so it never overlaps the next text. */
	const POP_DURATION = 200;

	const TONE_CLASSES = { good: 'text-green-600', bad: 'text-red-600' } as const;

	$effect(() => {
		const timer = setTimeout(onclose, duration);
		return () => clearTimeout(timer);
	});
</script>

<!--
	Big bold text across the middle of the frame, like "Hired!" in green or "Bad Choice!" in
	red, that hides itself after a moment. It goes in the same spot and size as the text
	saying what to do next (Instructions.svelte), which it takes the place of; place it in a
	box the frame's size. It's on the same white box, so it stands out. It doesn't block
	anything: the keys keep working while it's up. Screen readers announce it when it
	appears.
-->
<div
	class="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-center px-[0.3em]"
	role={tone === 'bad' ? 'alert' : 'status'}
	style:font-size={units(TITLE_TEXT_SIZE)}
>
	<p
		class="{MESSAGE_BOX_CLASS} font-extrabold {TONE_CLASSES[tone]}"
		in:scale={{ start: 1.3, duration: POP_DURATION }}
	>
		{text}
	</p>
</div>
