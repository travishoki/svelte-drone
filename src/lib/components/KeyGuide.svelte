<script lang="ts">
	import { fade } from 'svelte/transition';

	/** Milliseconds it takes to fade away once the game is over. */
	const FADE_DURATION = 300;

	/** The keys styled like keycaps, matching the spacebar in the top instructions. */
	const KEY =
		'min-w-8 rounded-md border border-b-4 border-stone-300 bg-stone-50 px-2 py-0.5 text-center font-mono text-sm text-stone-800';
</script>

<!--
	A small guide in the top left corner to the keys that fly the drone (they match
	KEY_ACTIONS in drone.constants.ts): the arrow keys or A and D to move, and the down
	arrow or S to dive. Each label sits on the left of its keys (the grid places them, so
	the keys can still come first in the list). It doesn't block anything.
-->
<dl
	class="pointer-events-none fixed top-4 left-4 grid grid-cols-[auto_auto] items-center gap-x-3 gap-y-2 rounded-xl border border-stone-200 bg-white/90 px-4 py-3 text-sm text-stone-700 shadow-sm"
	transition:fade={{ duration: FADE_DURATION }}
>
	<dt class="col-start-2 row-start-1 flex gap-1">
		<kbd class={KEY} aria-label="Left arrow">←</kbd>
		<kbd class={KEY} aria-label="Right arrow">→</kbd>
		<span class="self-center px-0.5 text-xs text-stone-400">or</span>
		<kbd class={KEY}>A</kbd>
		<kbd class={KEY}>D</kbd>
	</dt>
	<dd class="col-start-1 row-start-1 font-medium">Move</dd>

	<dt class="col-start-2 row-start-2 flex gap-1">
		<kbd class={KEY} aria-label="Down arrow">↓</kbd>
		<span class="self-center px-0.5 text-xs text-stone-400">or</span>
		<kbd class={KEY}>S</kbd>
	</dt>
	<dd class="col-start-1 row-start-2 font-medium">Dive</dd>
</dl>
