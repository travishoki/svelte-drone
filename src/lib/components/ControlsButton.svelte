<script lang="ts">
	import KeyGuide from './KeyGuide.svelte';

	type Props = {
		/** Whether the controls are showing. Bind to it to know when they're open. */
		open?: boolean;
	};

	let { open = $bindable(false) }: Props = $props();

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
	 * focus off the info button it went back to, so the spacebar drops a character again
	 * instead of opening the controls.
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
	An info button in the top left corner that opens the controls in a modal dialog: the keys
	that fly the drone and drop a character. The dialog closes with its close button, Escape,
	or a click outside it.
-->
<button
	bind:this={button}
	type="button"
	class="fixed top-4 left-4 flex size-10 items-center justify-center rounded-full border border-stone-300 bg-white/90 text-stone-700 shadow-sm transition-colors hover:border-stone-400 hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-800"
	aria-haspopup="dialog"
	aria-label="Show the controls"
	onclick={() => (open = true)}
>
	<svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" aria-hidden="true">
		<circle cx="12" cy="12" r="10" stroke-width="2" />
		<path d="M12 11v6" stroke-width="2.5" stroke-linecap="round" />
		<circle cx="12" cy="7.5" r="1.25" fill="currentColor" stroke="none" />
	</svg>
</button>

<dialog
	bind:this={dialog}
	class="m-auto max-w-[calc(100vw-2rem)] rounded-2xl bg-white p-6 text-stone-800 shadow-xl backdrop:bg-stone-900/40"
	aria-labelledby="controls-title"
	onclose={handleClose}
	onclick={handleClick}
>
	<div class="flex items-center justify-between gap-6">
		<h2 id="controls-title" class="text-lg font-bold">Controls</h2>
		<button
			type="button"
			class="flex size-8 items-center justify-center rounded-full text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-800 focus-visible:outline-2 focus-visible:outline-stone-800"
			aria-label="Close the controls"
			onclick={() => (open = false)}
		>
			<svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" aria-hidden="true">
				<path d="M6 6l12 12M18 6L6 18" stroke-width="2.5" stroke-linecap="round" />
			</svg>
		</button>
	</div>
	<p class="mt-1 mb-4 text-sm text-stone-500">
		Fly the drone over a candidate, dive to pick them up, then drop them.
	</p>
	<!-- Touchscreens use the buttons along the bottom instead (see TouchControls.svelte). -->
	<p class="mb-4 hidden max-w-xs text-sm text-stone-700 pointer-coarse:block">
		On a touchscreen, use the buttons at the bottom of the screen: hold ← or → to fly, tap ↓ to
		dive, and tap Drop to let go. With a keyboard:
	</p>
	<KeyGuide />
</dialog>
