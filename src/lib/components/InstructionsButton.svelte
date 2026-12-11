<script lang="ts">
	import KeyGuide from './KeyGuide.svelte';
	import LegoTrash from './LegoTrash.svelte';
	import Minifig from './Minifig.svelte';
	import Pedestal from './Pedestal.svelte';
	import ShirtLabel from './ShirtLabel.svelte';
	import ModalButton from './ModalButton.svelte';
	import TouchGuide from './TouchGuide.svelte';
	import { BUTTON_ICON_CLASS } from '#lib/button.constants.ts';
	import { CHARACTER_HEIGHT, TRASH_HEIGHT } from '#lib/layout.constants.ts';
	import type { CharacterId } from '#lib/scene.svelte.ts';
	import { HIDE_INSTRUCTIONS_KEY, INSTRUCTIONS_DIALOG_ID } from '#lib/instructions.constants.ts';
	import {
		instructionsHidden,
		openOnLoadScript,
		rememberInstructionsHidden
	} from '#lib/instructions.utils.ts';
	import { onMount } from 'svelte';

	type Props = {
		/** Whether the instructions are showing. Bind to it to know when they're open. */
		open?: boolean;
	};

	let { open = $bindable(false) }: Props = $props();

	/** Whether "Don't show on page load" is ticked, so the instructions don't open on page load. */
	let hidden = $state(false);

	/** How tall the pictured characters are, in pixels. */
	const PICTURE_CHARACTER_HEIGHT = 104;

	/**
	 * How tall the pictured trash can and pedestal are, in pixels: in proportion to the
	 * characters, as in the game.
	 */
	const PICTURE_TARGET_HEIGHT = PICTURE_CHARACTER_HEIGHT * (TRASH_HEIGHT / CHARACTER_HEIGHT);

	/** Opens the instructions as soon as the page's HTML arrives (see the end of the markup). */
	const openOnLoad = openOnLoadScript(HIDE_INSTRUCTIONS_KEY, INSTRUCTIONS_DIALOG_ID);

	/*
	 * Shows whether "Don't show on page load" is ticked. The page is built ahead of time, so
	 * this has to wait for the browser, where the choice is remembered. The instructions
	 * themselves were already opened by openOnLoad, and ModalButton keeps them open.
	 */
	onMount(() => {
		hidden = instructionsHidden(localStorage);
	});
</script>

<!--
	An Instructions button that opens a modal: what the game is about, then the keys that
	fly the drone and drop a character, and on touchscreens, the buttons along the bottom.
-->
<!-- A character as in the game, wearing its applicant label. -->
{#snippet character(id: CharacterId, applicant: number, name?: string)}
	<div class="relative" style:height="{PICTURE_CHARACTER_HEIGHT}px">
		<Minifig {id} class="h-full w-auto" />
		<ShirtLabel {applicant} {name} class="absolute inset-0 h-full w-full" />
	</div>
{/snippet}

<ModalButton
	bind:open
	id={INSTRUCTIONS_DIALOG_ID}
	title="Instructions"
	greeting="Hi! Welcome to Travis Hoki's one day Svelte project!"
	greetingLines={[
		'Has Travis ever used Svelte? No.',
		"Does Travis' React knowledge transfer over? Yes!"
	]}
>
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
		and drop the rest in the trash!
	</p>
	<!-- Where candidates go: the main character by the pedestal, in green with a check, then
	     a friend with the trash can, in red with a cross. The same drawings as in the game, in
	     proportion. On narrow screens the two stack. -->
	<div class="mt-5 flex flex-wrap justify-center gap-x-10 gap-y-5">
		<figure class="flex flex-col items-center gap-2">
			<div class="flex items-end gap-1">
				{@render character('me', 1, 'Hoki')}
				<Pedestal class="w-auto" style="height: {PICTURE_TARGET_HEIGHT}px" />
			</div>
			<figcaption class="flex items-center gap-1 text-sm font-semibold text-green-700">
				<svg
					viewBox="0 0 24 24"
					class="size-4"
					fill="none"
					stroke="currentColor"
					aria-hidden="true"
				>
					<path
						d="M5 12.5l4.5 4.5L19 7"
						stroke-width="3"
						stroke-linecap="round"
						stroke-linejoin="round"
					/>
				</svg>
				The best candidate
			</figcaption>
		</figure>
		<figure class="flex flex-col items-center gap-2">
			<div class="flex items-end gap-1">
				{@render character('brunette', 2)}
				<LegoTrash class="w-auto" style="height: {PICTURE_TARGET_HEIGHT}px" />
			</div>
			<figcaption class="flex items-center gap-1 text-sm font-semibold text-red-700">
				<svg
					viewBox="0 0 24 24"
					class="size-4"
					fill="none"
					stroke="currentColor"
					aria-hidden="true"
				>
					<path d="M6 6l12 12M18 6L6 18" stroke-width="3" stroke-linecap="round" />
				</svg>
				The rest
			</figcaption>
		</figure>
	</div>
	<!-- The controls: how to move someone, then the keys, or on touchscreens, the buttons. -->
	<hr class="my-5 border-stone-200" />
	<h3 class="font-semibold text-stone-800">Controls</h3>
	<!-- The drone, so players know what they're flying. Same drawing as on the page. -->
	<img
		src="/lego-drone.svg"
		alt="The drone: a red LEGO brick with a Hiring Manager name tag and propellers"
		width="396"
		height="176"
		class="mx-auto mt-3 mb-2 w-48"
	/>
	<p class="mt-1 mb-4 max-w-sm text-stone-700">
		Fly the drone over a candidate, dive to pick them up, then drop them where they should go.
	</p>
	<!-- With a mouse, the keys that fly the drone. -->
	<div class="text-lg pointer-coarse:hidden">
		<KeyGuide />
	</div>
	<!-- Touchscreens have no keyboard, so they show the buttons along the bottom instead. -->
	<div class="hidden pointer-coarse:block">
		<p class="mb-4 max-w-sm text-stone-700">Use the buttons along the bottom of the screen:</p>
		<TouchGuide />
	</div>
	<!-- Why the project exists. -->
	<hr class="my-5 border-stone-200" />
	<h3 class="font-semibold text-stone-800">About</h3>
	<p class="mt-1 max-w-sm text-stone-700">
		Travis Hoki made this in one day to learn Svelte and put a decade of React experience to the
		test. You play the hiring manager, and one of these candidates is the obvious hire!
	</p>
	<!-- Stops the instructions opening on page load; the button still opens them. A footer
	     under a grey line that runs the dialog's full width, past its padding. -->
	<div class="-mx-6 mt-6 border-t border-stone-200 px-6 pt-4">
		<label class="mx-auto flex w-fit cursor-pointer items-center gap-2 text-sm text-stone-600">
			<input
				type="checkbox"
				class="size-4 cursor-pointer accent-stone-800"
				bind:checked={hidden}
				onchange={() => rememberInstructionsHidden(localStorage, hidden)}
			/>
			Don't show on page load
		</label>
	</div>
</ModalButton>

<!--
	Opens the instructions for new visitors as soon as the browser reads this, before the page's
	JavaScript loads, so they don't pop up a moment after everything else. It only runs from
	the built HTML, which is how this page always loads.
-->
<!-- eslint-disable-next-line svelte/no-at-html-tags -- a fixed script built from constants -->
{@html openOnLoad}
