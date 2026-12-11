<script lang="ts">
	import KeyGuide from './KeyGuide.svelte';
	import ModalButton from './ModalButton.svelte';
	import { BUTTON_ICON_CLASS } from '#lib/button.constants.ts';

	type Props = {
		/** Whether the instructions are showing. Bind to it to know when they're open. */
		open?: boolean;
	};

	let { open = $bindable(false) }: Props = $props();
</script>

<!--
	An Instructions button that opens a modal: what the game is about, then the keys that
	fly the drone and drop a character, and on touchscreens, the buttons along the bottom.
-->
<ModalButton bind:open title="Instructions">
	{#snippet icon()}
		<svg
			viewBox="0 0 24 24"
			class={BUTTON_ICON_CLASS}
			fill="none"
			stroke="currentColor"
			aria-hidden="true"
		>
			<circle cx="12" cy="12" r="10" stroke-width="2" />
			<path d="M12 11v6" stroke-width="2.5" stroke-linecap="round" />
			<circle cx="12" cy="7.5" r="1.25" fill="currentColor" stroke="none" />
		</svg>
	{/snippet}

	<!-- What the game is about. -->
	<p class="mt-2 max-w-sm text-stone-700">
		<strong class="font-semibold text-stone-800">Pick the best candidate for the job!</strong>
		Help sort out the candidates by transporting them with the drone. Put the best candidate on the pedestal,
		and drop the rest in the trash.
	</p>
	<!-- The controls: how to move someone, the touch buttons, then the keys. -->
	<h3 class="mt-5 font-semibold text-stone-800">Controls</h3>
	<p class="mt-1 mb-4 max-w-sm text-stone-700">
		Fly the drone over a candidate, dive to pick them up, then drop them where they should go.
	</p>
	<!-- Touchscreens use the buttons along the bottom instead (see TouchControls.svelte). -->
	<p class="mb-4 hidden max-w-sm text-stone-700 pointer-coarse:block">
		On a touchscreen, use the buttons at the bottom of the screen: hold ← or → to fly, tap ↓ to
		dive, and tap Drop to let go. With a keyboard:
	</p>
	<div class="text-lg">
		<KeyGuide />
	</div>
</ModalButton>
