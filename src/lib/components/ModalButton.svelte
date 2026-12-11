<script lang="ts">
	import { onMount, type Snippet } from 'svelte';
	import { BUTTON_LABEL_CLASS, ROUND_BUTTON_CLASS } from '#lib/button.constants.ts';

	type Props = {
		/** Whether the modal is showing. Bind to it to know when it's open. */
		open?: boolean;
		/** The dialog's id, e.g. for a script that opens it before the page's JavaScript loads. */
		id?: string;
		/** The button's label and the modal's heading, e.g. "Instructions". */
		title: string;
		/** A larger welcome line at the very top of the modal, above its heading, if any. */
		greeting?: string;
		/** A short paragraph under the greeting, one line per item, if any. */
		greetingLines?: readonly string[];
		/** The picture on the round button. */
		icon: Snippet;
		/** What's in the modal, under its heading. */
		children: Snippet;
	};

	let {
		open = $bindable(false),
		id,
		title,
		greeting,
		greetingLines = [],
		icon,
		children
	}: Props = $props();

	/** Ties the heading to the dialog for screen readers. */
	const titleId = $props.id();

	let dialog = $state<HTMLDialogElement>();
	let button = $state<HTMLButtonElement>();

	/*
	 * If something opened the dialog before this component took over the page (see
	 * openOnLoadScript), keeps it open instead of closing it to match `open`. Declared before
	 * the effect below so it runs first.
	 */
	onMount(() => {
		if (dialog?.open) open = true;
	});

	// Opens and closes the dialog to match `open`, as a modal so the rest of the page waits.
	$effect(() => {
		if (!dialog) return;
		if (open && !dialog.open) dialog.showModal();
		if (!open && dialog.open) dialog.close();
	});

	/**
	 * Once the dialog has closed (by the close button, Escape or a click outside it), takes
	 * focus off the button it went back to, so the spacebar drops a character again instead
	 * of opening the modal.
	 */
	function handleClose() {
		open = false;
		button?.blur();
	}

	/** Closes the dialog on a click outside it, on the dimmed backdrop. */
	function handleClick(event: MouseEvent) {
		if (event.target === dialog) open = false;
	}
</script>

<!--
	A round button (a labeled pill from tablet width up) that opens a modal dialog with the
	same title as its heading and whatever's passed in. The
	dialog closes with its close button, Escape, or a click outside it. Place the button with
	a wrapper; the dialog always shows centered on top of the page.
-->
<button
	bind:this={button}
	type="button"
	class={ROUND_BUTTON_CLASS}
	aria-haspopup="dialog"
	aria-label={title}
	onclick={() => (open = true)}
>
	{@render icon()}
	<span class={BUTTON_LABEL_CLASS}>{title}</span>
</button>

<!--
	The dialog doesn't scroll itself: its content scrolls inside it, so the close button,
	pinned to the top right corner over the content, stays put. It's first so it gets focus
	when the dialog opens.
-->
<dialog
	bind:this={dialog}
	{id}
	class="relative m-auto max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl bg-white text-base font-normal text-stone-800 shadow-xl backdrop:bg-stone-900/40 open:flex"
	aria-labelledby={titleId}
	onclose={handleClose}
	onclick={handleClick}
>
	<button
		type="button"
		class="absolute top-6 right-6 z-10 flex size-8 items-center justify-center rounded-full bg-white text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-800 focus-visible:outline-2 focus-visible:outline-stone-800"
		aria-label="Close"
		onclick={() => (open = false)}
	>
		<svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" aria-hidden="true">
			<path d="M6 6l12 12M18 6L6 18" stroke-width="2.5" stroke-linecap="round" />
		</svg>
	</button>

	<div class="min-h-0 overflow-y-auto p-6">
		<!-- The top row: the greeting if there is one, otherwise the heading, leaving room on
		     the right for the close button. With a greeting, the heading goes on its own line
		     under it. -->
		<div class="pr-14">
			{#if greeting}
				<p class="max-w-sm text-2xl leading-tight font-bold text-stone-900">{greeting}</p>
			{:else}
				<h2 id={titleId} class="flex min-h-8 items-center text-lg font-bold">{title}</h2>
			{/if}
		</div>
		{#if greetingLines.length > 0}
			<p class="mt-2 max-w-sm text-stone-700">
				{#each greetingLines as line, i (line)}
					{#if i > 0}<br />{/if}{line}
				{/each}
			</p>
		{/if}
		{#if greeting}
			<!-- A grey line between the greeting and the rest. -->
			<hr class="my-5 border-stone-200" />
			<h2 id={titleId} class="text-lg font-bold">{title}</h2>
		{/if}
		{@render children()}
	</div>
</dialog>
