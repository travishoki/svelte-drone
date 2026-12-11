<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = {
		/** Whether the modal is showing. Bind to it to know when it's open. */
		open?: boolean;
		/** What the button does, read aloud, e.g. "Show the controls". */
		label: string;
		/** The modal's heading. */
		title: string;
		/** The picture on the round button. */
		icon: Snippet;
		/** What's in the modal, under its heading. */
		children: Snippet;
	};

	let { open = $bindable(false), label, title, icon, children }: Props = $props();

	/** Ties the heading to the dialog for screen readers. */
	const titleId = $props.id();

	let dialog = $state<HTMLDialogElement>();
	let button = $state<HTMLButtonElement>();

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
	A round button that opens a modal dialog with a heading and whatever's passed in. The
	dialog closes with its close button, Escape, or a click outside it. Place the button with
	a wrapper; the dialog always shows centered on top of the page.
-->
<button
	bind:this={button}
	type="button"
	class="flex size-10 items-center justify-center rounded-full border border-stone-300 bg-white/90 text-stone-700 shadow-sm transition-colors hover:border-stone-400 hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-800"
	aria-haspopup="dialog"
	aria-label={label}
	onclick={() => (open = true)}
>
	{@render icon()}
</button>

<dialog
	bind:this={dialog}
	class="m-auto max-w-[calc(100vw-2rem)] rounded-2xl bg-white p-6 text-stone-800 shadow-xl backdrop:bg-stone-900/40"
	aria-labelledby={titleId}
	onclose={handleClose}
	onclick={handleClick}
>
	<div class="flex items-center justify-between gap-6">
		<h2 id={titleId} class="text-lg font-bold">{title}</h2>
		<button
			type="button"
			class="flex size-8 items-center justify-center rounded-full text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-800 focus-visible:outline-2 focus-visible:outline-stone-800"
			aria-label="Close"
			onclick={() => (open = false)}
		>
			<svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" aria-hidden="true">
				<path d="M6 6l12 12M18 6L6 18" stroke-width="2.5" stroke-linecap="round" />
			</svg>
		</button>
	</div>
	{@render children()}
</dialog>
