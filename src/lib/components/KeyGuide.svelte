<script lang="ts">
	import Keycap from './Keycap.svelte';

	type Props = {
		/** Whether diving does nothing right now (while carrying someone), which fades out its keys. */
		diveDisabled?: boolean;
	};

	let { diveDisabled = false }: Props = $props();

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
	/** The key that drops the character the drone is holding; it matches RELEASE_KEYS in scene.constants.ts. */
	const DROP_KEY: GuideKey = { label: 'Space', action: 'Drop', name: 'Spacebar' };

	/**
	 * How wide the keys are, in `em` of their labels: 56px, and 180px for the spacebar, with
	 * 18px labels as in the Instructions modal.
	 */
	const LETTER_WIDTH = 3.1;
	const SPACEBAR_WIDTH = 10;

	/** Whether a key does nothing right now: the dive keys, while diving is off. */
	function isDisabled(key: GuideKey) {
		return diveDisabled && key.action === 'Dive';
	}
</script>

{#snippet keycap(key: GuideKey, width: number)}
	<Keycap
		label={key.label}
		action={key.action}
		name={key.name}
		{width}
		disabled={isDisabled(key)}
	/>
{/snippet}

{#snippet keys(set: GuideKey[])}
	<div class="flex gap-[0.33em]">
		{#each set as key (key.name)}
			{@render keycap(key, LETTER_WIDTH)}
		{/each}
	</div>
{/snippet}

<!--
	A guide to the keys that fly the drone, drawn as keycaps laid out like a keyboard: A S D,
	with "or" under it, then the arrow keys, and the spacebar that drops a character. Each
	key shows its letter or arrow with what it does underneath, and the dive keys fade out
	while diving does nothing. Everything is in `em` of the
	key labels, so set the font size where it's used: 18px in the Instructions modal, and in
	units in the middle of the frame, where it scales with the game.
-->
<div class="flex flex-col items-center gap-[0.33em]" role="group" aria-label="Controls">
	{@render keys(LETTER_KEYS)}
	<span class="text-[0.67em] font-normal text-stone-400">or</span>
	{@render keys(ARROW_KEYS)}
	<span class="mt-[0.67em] text-[0.67em] font-normal text-stone-400">then</span>
	{@render keycap(DROP_KEY, SPACEBAR_WIDTH)}
</div>
