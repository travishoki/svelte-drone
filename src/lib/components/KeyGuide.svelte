<script lang="ts">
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
</script>

{#snippet keycap(key: GuideKey, width: string)}
	<kbd
		class="flex {width} flex-col items-center rounded-lg border border-b-4 border-stone-300 bg-stone-50 pt-1 pb-1.5 font-sans text-stone-800"
		aria-label="{key.name}: {key.action}"
	>
		<span class="text-lg leading-tight font-bold">{key.label}</span>
		<span class="text-[0.65rem] font-semibold tracking-wide text-stone-500 uppercase">
			{key.action}
		</span>
	</kbd>
{/snippet}

{#snippet keys(set: GuideKey[])}
	<div class="flex gap-1.5">
		{#each set as key (key.name)}
			{@render keycap(key, 'w-14')}
		{/each}
	</div>
{/snippet}

<!--
	A guide to the keys that fly the drone, drawn as keycaps laid out like a keyboard: A S D,
	with "or" under it, then the arrow keys, and the spacebar that drops a character. Each
	key shows its letter or arrow with what it does underneath.
-->
<div class="flex flex-col items-center gap-1.5" role="group" aria-label="Controls">
	{@render keys(LETTER_KEYS)}
	<span class="text-xs text-stone-400">or</span>
	{@render keys(ARROW_KEYS)}
	<span class="mt-2 text-xs text-stone-400">then</span>
	{@render keycap(DROP_KEY, 'w-[11.25rem]')}
</div>
