<script lang="ts">
	import ModalButton from './ModalButton.svelte';
	import { BUTTON_ICON_CLASS } from '#lib/button.constants.ts';

	type Props = {
		/** Whether the credits are showing. Bind to it to know when they're open. */
		open?: boolean;
	};

	let { open = $bindable(false) }: Props = $props();

	/** What powers this page, one per line. */
	const POWERED_BY = [
		'2 degrees',
		'15 years of software development experience',
		'10 years of React.js experience',
		'1 day of Svelte'
	];
</script>

<!-- A lightning bolt button that opens what powers this page, in a modal. -->
<ModalButton bind:open title="Powered By">
	{#snippet icon()}
		<svg viewBox="0 0 24 24" class={BUTTON_ICON_CLASS} fill="currentColor" aria-hidden="true">
			<path d="M13.5 2 4.5 13.5h6L9.5 22l9-11.5h-6L13.5 2Z" />
		</svg>
	{/snippet}

	<ul class="mt-3 max-w-sm list-disc space-y-1 pl-5 text-stone-600 marker:text-stone-400">
		{#each POWERED_BY as item (item)}
			<li>{item}</li>
		{/each}
	</ul>
	<p class="mt-3 max-w-sm text-sm text-stone-500">Code assisted by Claude Code.</p>
</ModalButton>
