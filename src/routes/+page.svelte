<script lang="ts">
	import { Scene, type Character, type Target } from '#lib/scene.svelte.ts';
	import { Drone } from '#lib/drone.svelte.ts';
	import {
		CENTER_LINE_DROP,
		CHARACTER_DROP,
		CHARACTER_GAP,
		CHARACTER_HEIGHT,
		DRONE_DRAWING_HEIGHT,
		DRONE_DRAWING_WIDTH,
		DRONE_GAP,
		DRONE_WIDTH,
		GROUND_BRICK_WIDTH,
		GROUND_HEIGHT,
		GROUND_STUD_HEIGHT,
		PEDESTAL_CENTER,
		PEDESTAL_DROP,
		PEDESTAL_HEIGHT,
		PEDESTAL_WIDTH,
		SCENE_HEIGHT,
		SCENE_WIDTH,
		TRASH_CENTER,
		TRASH_DROP,
		TRASH_HEIGHT,
		TRASH_WIDTH,
		UI_BUTTON_HEIGHT,
		UI_GAP,
		UI_INSET,
		UI_TEXT_SIZE
	} from '#lib/layout.constants.ts';
	import { GAME_HEIGHT_CSS, UNIT_CSS, fromCenterLine, units } from '#lib/layout.utils.ts';
	import InstructionsButton from '#lib/components/InstructionsButton.svelte';
	import CreditsButton from '#lib/components/CreditsButton.svelte';
	import RepoLink from '#lib/components/RepoLink.svelte';
	import PlayAreaOutline from '#lib/components/PlayAreaOutline.svelte';
	import TouchControls from '#lib/components/TouchControls.svelte';
	import LegoChampion from '#lib/components/LegoChampion.svelte';
	import LegoClaw from '#lib/components/LegoClaw.svelte';
	import LegoFriend from '#lib/components/LegoFriend.svelte';
	import LegoTrash from '#lib/components/LegoTrash.svelte';
	import Finale from '#lib/components/Finale.svelte';
	import Instructions from '#lib/components/Instructions.svelte';
	import Shout from '#lib/components/Shout.svelte';
	import ShirtLabel from '#lib/components/ShirtLabel.svelte';
	import Pedestal from '#lib/components/Pedestal.svelte';
	import { CHARACTER_FADE_DURATION } from '#lib/lego-friend.constants.ts';
	import { arrangeCharacters } from '#lib/lego-friend.utils.ts';
	import { CHARACTER_COUNT } from '#lib/lego-friend.constants.ts';
	import { SHOUT_DURATION, type Tone } from '#lib/message.constants.ts';
	import { PORTFOLIO_URL } from '#lib/links.constants.ts';
	import { groundShift, isHired } from '#lib/scene.utils.ts';
	import { onMount, untrack } from 'svelte';
	import { BAD_CHOICE_SAYINGS, GOOD_CHOICE_SAYINGS, HIRED_SAYING } from '#lib/sayings.constants.ts';
	import { pickSaying } from '#lib/sayings.utils.ts';
	import { fade } from 'svelte/transition';

	const MS_PER_SECOND = 1000;

	const drone = new Drone();
	const scene = new Scene(drone);

	/** Moves and tips the drone, and the claw under it along with it. */
	const droneTransform = $derived(`translate(${drone.x}px, ${drone.y}px) rotate(${drone.tilt}deg)`);

	/*
	 * Layout: the game fits in a frame centered on the screen, laid out around a center line
	 * across it (see fromCenterLine). Every size is in units set by the screen's size (see
	 * layout.constants.ts), so the game keeps its proportions and fits on any screen. The
	 * drone's bottom sits one character above the line and the characters' heads start half
	 * a character below it (plus a touch, so their shoes sit snug on the bricks); a dive
	 * covers both, landing the drone on the main character's head. Plain CSS, so it's right
	 * from the very first paint.
	 */
	/** TEMPORARY: outlines the frame and how far the drone can fly (PlayAreaOutline.svelte). */
	const SHOW_PLAY_AREA = true;

	/** CSS `bottom` for the drone: one character above the center line. */
	const DRONE_BOTTOM = `calc(50% + ${units(DRONE_GAP - CENTER_LINE_DROP)})`;
	const CHARACTER_TOP = fromCenterLine(CHARACTER_GAP + CHARACTER_DROP);
	/**
	 * The trash can stands on the same ground as the characters, near the left edge,
	 * lowered a touch so it sits snug on the bricks.
	 */
	const TRASH_TOP = fromCenterLine(CHARACTER_GAP + CHARACTER_HEIGHT - TRASH_HEIGHT + TRASH_DROP);
	/** The ground everyone stands on starts where the characters' feet are. */
	const GROUND_TOP = fromCenterLine(CHARACTER_GAP + CHARACTER_HEIGHT);
	/** The pedestal stands on the same ground too, near the right edge, also lowered a touch. */
	const PEDESTAL_TOP = fromCenterLine(
		CHARACTER_GAP + CHARACTER_HEIGHT - PEDESTAL_HEIGHT + PEDESTAL_DROP
	);

	/*
	 * The characters, in a random order. The page is built once ahead of
	 * time (it's a static site), so the shuffle has to happen in the browser. They're left
	 * out of the built HTML and all fade in together once shuffled; otherwise visitors
	 * would briefly see one order, then watch the characters swap places.
	 */
	/**
	 * CSS `left` for the middle of the trash can and of the pedestal, on the bricks just past
	 * either end of the line-up (trashX and pedestalX in scene.utils.ts match these for the
	 * game).
	 */
	const TRASH_LEFT = `calc(50% - ${units(TRASH_CENTER)})`;
	const PEDESTAL_LEFT = `calc(50% + ${units(PEDESTAL_CENTER)})`;

	/** CSS `left` for where a character stands: its own spot, or the middle of the trash can or pedestal. */
	function standingLeft(character: Character) {
		switch (character.standsOn) {
			case 'trash':
				return TRASH_LEFT;
			case 'pedestal':
				return PEDESTAL_LEFT;
			default:
				return `calc(50% + ${units(character.x)})`;
		}
	}

	/**
	 * The colored message in the middle of the frame, if one is up: "Hired!", a cheer for a
	 * friend thrown away, or a scolding for a bad choice. Only one shows at a time, in place
	 * of the text saying what to do next; a new one takes over from the last. `id` counts
	 * up with each, so the same saying twice in a row still pops in again.
	 */
	let shout = $state<{ id: number; text: string; tone: Tone; duration: number } | null>(null);
	let shoutCount = 0;

	/** Pops up a colored message in the middle of the frame for `duration` milliseconds. */
	function say(text: string, tone: Tone, duration: number) {
		shout = { id: ++shoutCount, text, tone, duration };
	}

	/** Hides the message once it's been up long enough, unless a newer one took over. */
	function hideShout(id: number) {
		if (shout?.id === id) shout = null;
	}

	/*
	 * The messages below are picked in $effect.pre, which runs before the page redraws, so
	 * a message takes the middle in the same frame as the drop that set it off, with no
	 * other text flashing up in between.
	 */

	// Dropping the main character on the pedestal says "Hired!" right away, as they fall.
	$effect.pre(() => {
		if (scene.hires === 0) return;
		untrack(() => say(HIRED_SAYING, 'good', SHOUT_DURATION));
	});

	/**
	 * Glows around a target while a character is held over it: green if it's the right
	 * target for them, red if it's the wrong one.
	 */
	const SUCCESS_GLOW =
		'[filter:drop-shadow(0_0_calc(var(--unit)*0.024)_rgb(34_197_94))_drop-shadow(0_0_calc(var(--unit)*0.072)_rgb(34_197_94))_drop-shadow(0_0_calc(var(--unit)*0.144)_rgb(34_197_94))]';
	const ERROR_GLOW =
		'[filter:drop-shadow(0_0_calc(var(--unit)*0.024)_rgb(239_68_68))_drop-shadow(0_0_calc(var(--unit)*0.072)_rgb(239_68_68))_drop-shadow(0_0_calc(var(--unit)*0.144)_rgb(239_68_68))]';
	/** How quickly a glow comes and goes. */
	const GLOW_TRANSITION = 'transition-[filter] duration-200';

	/** The classes for a target: always the glow's transition, plus a glow while it's lit up. */
	function targetClasses(target: Target) {
		if (scene.wrongTarget === target) return `${GLOW_TRANSITION} ${ERROR_GLOW}`;
		if (scene.readyTarget === target) return `${GLOW_TRANSITION} ${SUCCESS_GLOW}`;
		return GLOW_TRANSITION;
	}

	/** The last sayings used, so the next of each kind is a different one. */
	let lastBadSaying: string = BAD_CHOICE_SAYINGS[0];
	let lastGoodSaying: string = GOOD_CHOICE_SAYINGS[0];

	// Each new bad choice scolds with a random red saying.
	$effect.pre(() => {
		if (scene.badChoices === 0) return;
		untrack(() => {
			lastBadSaying = pickSaying(BAD_CHOICE_SAYINGS, lastBadSaying);
			say(lastBadSaying, 'bad', SHOUT_DURATION);
		});
	});

	// Each friend thrown in the trash gets a random green cheer.
	$effect.pre(() => {
		if (scene.goodChoices === 0) return;
		untrack(() => {
			lastGoodSaying = pickSaying(GOOD_CHOICE_SAYINGS, lastGoodSaying);
			say(lastGoodSaying, 'good', SHOUT_DURATION);
		});
	});

	onMount(() => {
		scene.place(arrangeCharacters());
	});

	/**
	 * Starts the game over from the ending: a fresh, shuffled line-up and the drone back in
	 * the center. Takes focus off the Play again button as it goes away, so the spacebar
	 * drops a character instead of pressing it.
	 */
	function playAgain() {
		scene.restart(arrangeCharacters());
		if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
	}

	/** Whether the instructions or credits dialog is open; the game's keys wait until it's closed. */
	let instructionsOpen = $state(false);
	let creditsOpen = $state(false);
	const modalOpen = $derived(instructionsOpen || creditsOpen);

	// Opening a dialog lets go of any key that was held, so the drone doesn't keep going.
	$effect(() => {
		if (modalOpen) drone.releaseAll();
	});

	/** A touch button was pressed: works like pressing its key, unless a dialog is open. */
	function handleTouchPress(key: string) {
		if (modalOpen) return;
		scene.keyDown(key);
	}

	/** A touch button was let go: works like letting go of its key. */
	function handleTouchRelease(key: string) {
		drone.keyUp(key);
	}

	function handleKeydown(event: KeyboardEvent) {
		if (modalOpen) return;
		if (scene.keyDown(event.key, event.repeat)) event.preventDefault();
	}

	function handleKeyup(event: KeyboardEvent) {
		drone.keyUp(event.key);
	}

	$effect(() => {
		let frame: number;
		let last = performance.now();

		function tick(now: number) {
			const seconds = (now - last) / MS_PER_SECOND;
			if (drone.update(seconds)) scene.land();
			scene.update(seconds);
			last = now;
			frame = requestAnimationFrame(tick);
		}

		frame = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(frame);
	});
</script>

<!-- The keys fly the drone until everyone is placed; then the key listeners come off. -->
<svelte:window
	bind:innerWidth={drone.containerWidth}
	onkeydown={scene.allPlaced ? undefined : handleKeydown}
	onkeyup={scene.allPlaced ? undefined : handleKeyup}
	onblur={() => drone.releaseAll()}
/>

<!--
	The whole game fills the screen (less room for the on-screen buttons on touchscreens)
	and never scrolls: anything that reaches past the edges, like the drone flying out to
	the trash can or pedestal, is cut off instead.
-->
<div
	class="relative w-full overflow-hidden"
	style:height={GAME_HEIGHT_CSS}
	style:--unit={UNIT_CSS}
	bind:clientHeight={drone.containerHeight}
>
	<div
		class="absolute left-1/2 -translate-x-1/2"
		style:bottom={DRONE_BOTTOM}
		style:width={units(DRONE_WIDTH)}
	>
		<img
			src="/lego-drone.svg"
			alt="LEGO-style drone"
			width={DRONE_DRAWING_WIDTH}
			height={DRONE_DRAWING_HEIGHT}
			class="w-full"
			style:transform={droneTransform}
			bind:clientWidth={drone.width}
		/>
	</div>

	<!-- The ground: a row of green 1x4 LEGO bricks across the whole screen, with their studs
	     on top and a seam every four studs. A brick is centered in the middle of the screen,
	     then shifted by groundShift so each character stands in the middle of a brick of its
	     own; either way the ground is the same on both sides. The characters, trash can and
	     pedestal stand on the bricks, among the studs. -->
	<div
		class="pointer-events-none absolute inset-x-0 bg-[url(/lego-ground.svg)] bg-repeat-x"
		style:top="calc({GROUND_TOP} - {units(GROUND_STUD_HEIGHT)})"
		style:height={units(GROUND_HEIGHT + GROUND_STUD_HEIGHT)}
		style:background-size="{units(GROUND_BRICK_WIDTH)} 100%"
		style:background-position-x="calc(50% + {units(
			GROUND_BRICK_WIDTH * groundShift(CHARACTER_COUNT)
		)})"
	></div>

	<!-- A fancy pedestal near the right edge, behind the characters. It glows green while
	     the main character is held over it, and red while a friend is, since only the main
	     character can be hired. -->
	<Pedestal
		class="pointer-events-none absolute -translate-x-1/2 {targetClasses('pedestal')}"
		style="top: {PEDESTAL_TOP}; left: {PEDESTAL_LEFT}; width: {units(
			PEDESTAL_WIDTH
		)}; height: {units(PEDESTAL_HEIGHT)}"
	/>

	<!--
		The characters, the main one and the friends in grey shirts, in a random order, spaced
		evenly and standing on the same ground. Each wears a label with its applicant number. A dive picks up the one under
		the drone, which hangs from the top of its head; only one at a time. Space lets go, and
		it falls straight down: into the trash can or onto the pedestal if it's over one,
		otherwise to the ground.
	-->
	{#each scene.characters as character (character.id)}
		<div
			class="pointer-events-none absolute origin-top -translate-x-1/2"
			style:top={CHARACTER_TOP}
			style:left={standingLeft(character)}
			style:height={units(CHARACTER_HEIGHT)}
			style:transform={scene.transform(character)}
			style:clip-path={scene.clip(character)}
			in:fade={{ duration: CHARACTER_FADE_DURATION }}
		>
			{#if isHired(character)}
				<LegoChampion class="h-full w-auto max-w-none" />
			{:else if character.id === 'me'}
				<img
					src="/lego-character.svg"
					alt="LEGO character in a maroon cap and hoodie"
					class="h-full w-auto max-w-none"
				/>
			{:else}
				<LegoFriend hair={character.id} class="h-full w-auto max-w-none" />
			{/if}
			<ShirtLabel
				applicant={character.applicant}
				name={character.id === 'me' ? 'Hoki' : undefined}
				class="absolute inset-0 h-full w-full"
			/>
		</div>
	{/each}

	<!--
		The claw under the drone, drawn in front of the characters so it grips the carried
		one's head. It's open until a character is picked up, and closes around it. It sits in
		a box the drone's size that moves and tips the same way, so it stays attached.
	-->
	<div
		class="pointer-events-none absolute left-1/2 -translate-x-1/2"
		style:bottom={DRONE_BOTTOM}
		style:width={units(DRONE_WIDTH)}
	>
		<div
			class="relative w-full"
			style:aspect-ratio="{DRONE_DRAWING_WIDTH} / {DRONE_DRAWING_HEIGHT}"
			style:transform={droneTransform}
		>
			<LegoClaw closed={scene.carried !== undefined} class="absolute top-0 left-0 w-full" />
		</div>
	</div>

	<!-- The trash can, drawn in front so characters dropped in it disappear inside. Its lid
	     opens while a character is carried and shuts once one has been thrown away. It glows
	     green while a friend is held over it, and red while the main character is, since it
	     can't be thrown away. -->
	<LegoTrash
		open={scene.trashOpen}
		class="pointer-events-none absolute -translate-x-1/2 {targetClasses('trash')}"
		style="top: {TRASH_TOP}; left: {TRASH_LEFT}; width: {units(TRASH_WIDTH)}; height: {units(
			TRASH_HEIGHT
		)}"
	/>

	<!-- TEMPORARY: outlines of the frame and the drone's reach, for checking the layout. -->
	{#if SHOW_PLAY_AREA}
		<PlayAreaOutline maxX={drone.maxX} droneWidth={drone.width} />
	{/if}

	<!--
		The UI, inside a box the size of the frame and centered like it, so it stays with the
		game on any screen. It's sized in units, so it scales with the game too. Only the
		buttons and the link take clicks.
	-->
	<div
		class="pointer-events-none absolute top-1/2 left-1/2 -translate-1/2"
		style:width={units(SCENE_WIDTH)}
		style:height={units(SCENE_HEIGHT)}
		style:--ui-button-height={units(UI_BUTTON_HEIGHT)}
	>
		<!-- The big text in the middle says what to do next, until there's nothing left to do.
		     While a colored message is up, that shows in its place instead. -->
		{#if shout}
			{@const current = shout}
			{#key current.id}
				<Shout
					text={current.text}
					tone={current.tone}
					duration={current.duration}
					onclose={() => hideShout(current.id)}
				/>
			{/key}
		{:else if !scene.allPlaced}
			<Instructions
				carrying={scene.carried !== undefined}
				hired={scene.hired}
				flying={drone.holdingKey}
			/>
		{/if}

		<!-- Buttons stacked down the top left, always there: Instructions, which explains the
		     game and its keys, Powered By, and Source Code, a link to the code on GitHub. They
		     all stretch to the widest one's width. -->
		<div
			class="pointer-events-auto absolute flex flex-col"
			style:top={units(UI_INSET)}
			style:left={units(UI_INSET)}
			style:gap={units(UI_GAP)}
			style:font-size={units(UI_TEXT_SIZE)}
		>
			<InstructionsButton bind:open={instructionsOpen} />
			<CreditsButton bind:open={creditsOpen} />
			<RepoLink />
		</div>

		<!-- Link to the rest of my work, in the top right corner. It opens in a new tab, so
		     the game stays open. -->
		<a
			href={PORTFOLIO_URL}
			target="_blank"
			rel="noopener noreferrer"
			class="pointer-events-auto absolute flex h-(--ui-button-height) items-center rounded-full border border-stone-300 bg-white/90 px-[1.14em] font-medium text-stone-800 shadow-sm transition-colors hover:border-stone-400 hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-800"
			style:top={units(UI_INSET)}
			style:right={units(UI_INSET)}
			style:font-size={units(UI_TEXT_SIZE)}
		>
			Travis Hoki's Portfolio <span class="ml-[0.3em]" aria-hidden="true">↗</span>
			<span class="sr-only">(opens in a new tab)</span>
		</a>
	</div>

	<!-- On touchscreens, buttons along the bottom that stand in for the keys, until the game
	     is over. -->
	{#if !scene.allPlaced}
		<TouchControls onpress={handleTouchPress} onrelease={handleTouchRelease} />
	{/if}

	<!-- Once everyone is where they belong, cheers and points to the portfolio. It waits
	     for the last colored message to hide first so they don't overlap. -->
	{#if scene.allPlaced && !shout}
		<Finale onplayagain={playAgain} />
	{/if}
</div>
