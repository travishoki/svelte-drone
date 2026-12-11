<script lang="ts">
	import type { TouchButton } from '#lib/touch-controls.constants.ts';

	type Props = {
		/** The button whose arrow or word, and what it does, to show. */
		button: TouchButton;
	};

	let { button }: Props = $props();
</script>

<!--
	What's on a touch button: its arrow or word, with what it does underneath when that's
	different (so Drop just says Drop). Shared by the real buttons and their pictures in the
	Instructions. Sized in `em`, so a smaller font on the button scales it all down.
-->
<span class="text-[1.25em] leading-none font-bold">{button.label}</span>
{#if button.label !== button.action}
	<span class="mt-[0.125em] text-[0.6em] font-semibold tracking-wide text-stone-500 uppercase">
		{button.action}
	</span>
{/if}
