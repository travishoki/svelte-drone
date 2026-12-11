<script lang="ts">
	import KeyGuide from './KeyGuide.svelte';
	import ModalButton from './ModalButton.svelte';

	type Props = {
		/** Whether the controls are showing. Bind to it to know when they're open. */
		open?: boolean;
	};

	let { open = $bindable(false) }: Props = $props();
</script>

<!--
	An info button that opens the controls in a modal: the keys that fly the drone and drop a
	character, and on touchscreens, the buttons along the bottom.
-->
<ModalButton bind:open label="Show the controls" title="Controls">
	{#snippet icon()}
		<svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" aria-hidden="true">
			<circle cx="12" cy="12" r="10" stroke-width="2" />
			<path d="M12 11v6" stroke-width="2.5" stroke-linecap="round" />
			<circle cx="12" cy="7.5" r="1.25" fill="currentColor" stroke="none" />
		</svg>
	{/snippet}

	<p class="mt-1 mb-4 text-sm text-stone-500">
		Fly the drone over a candidate, dive to pick them up, then drop them.
	</p>
	<!-- Touchscreens use the buttons along the bottom instead (see TouchControls.svelte). -->
	<p class="mb-4 hidden max-w-xs text-sm text-stone-700 pointer-coarse:block">
		On a touchscreen, use the buttons at the bottom of the screen: hold ← or → to fly, tap ↓ to
		dive, and tap Drop to let go. With a keyboard:
	</p>
	<KeyGuide />
</ModalButton>
