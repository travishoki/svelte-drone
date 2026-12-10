<script lang="ts">
	import { fade } from 'svelte/transition';

	/** Milliseconds it takes to fade away once the game is over. */
	const FADE_DURATION = 300;

	/** A key on the guide: what's printed on it, what it does, and how to read it aloud. */
	type GuideKey = { label: string; action: string; name: string };

	/** The two sets of keys that fly the drone; they match KEY_ACTIONS in drone.constants.ts. */
	const LETTER_KEYS: GuideKey[] = [
		{ label: 'A', action: 'Left', name: 'A' },
		{ label: 'S', action: 'Dive', name: 'S' },
		{ label: 'D', action: 'Right', name: 'D' }
	];
	const ARROW_KEYS: GuideKey[] = [
		{ label: '←', action: 'Left', name: 'Left arrow' },
		{ label: '↓', action: 'Dive', name: 'Down arrow' },
		{ label: '→', action: 'Right', name: 'Right arrow' }
	];
</script>

{#snippet keys(set: GuideKey[])}
	<div class="flex gap-1.5">
		{#each set as key (key.name)}
			<kbd
				class="flex w-14 flex-col items-center rounded-lg border border-b-4 border-stone-300 bg-stone-50 pt-1 pb-1.5 font-sans text-stone-800"
				aria-label="{key.name}: {key.action}"
			>
				<span class="text-lg leading-tight font-bold">{key.label}</span>
				<span class="text-[0.65rem] font-semibold tracking-wide text-stone-500 uppercase">
					{key.action}
				</span>
			</kbd>
		{/each}
	</div>
{/snippet}

<!--
	A small guide in the top left corner to the keys that fly the drone, drawn as keycaps
	laid out like a keyboard: A S D, with "or" under it, then the arrow keys. Each key shows
	its letter or arrow with what it does underneath. It doesn't block anything.
-->
<div
	class="pointer-events-none fixed top-4 left-4 flex flex-col items-center gap-1.5 rounded-xl border border-stone-200 bg-white/90 px-4 py-3 shadow-sm"
	role="group"
	aria-label="Controls"
	transition:fade={{ duration: FADE_DURATION }}
>
	{@render keys(LETTER_KEYS)}
	<span class="text-xs text-stone-400">or</span>
	{@render keys(ARROW_KEYS)}
</div>
