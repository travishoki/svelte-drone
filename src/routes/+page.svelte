<script lang="ts">
	import { Drone } from '#lib/drone.svelte.ts';
	import {
		CHARACTER_GAP,
		CHARACTER_HEIGHT,
		DRONE_GAP,
		DRONE_WIDTH,
		FRIEND_SPACING,
		dvh
	} from '#lib/layout.constants.ts';
	import LegoFriend from '#lib/components/LegoFriend.svelte';
	import { CHARACTER_FADE_DURATION } from '#lib/lego-friend.constants.ts';
	import { arrangeFriends, type Friend } from '#lib/lego-friend.utils.ts';
	import { onMount } from 'svelte';
	import { fade } from 'svelte/transition';

	const MS_PER_SECOND = 1000;

	const drone = new Drone();

	/*
	 * Layout: the page is one screen tall, so `50%` is the center line halfway down it.
	 * Every size is a share of the screen's height (see layout.constants.ts), so the scene
	 * keeps its proportions on any screen. The drone's bottom sits one character above the
	 * line and the characters' heads start half a character below it; a dive covers both,
	 * landing the drone on the main character's head. Plain CSS, so it's right from the
	 * very first paint.
	 */
	const DRONE_BOTTOM = `calc(50% + ${dvh(DRONE_GAP)})`;
	const CHARACTER_TOP = `calc(50% + ${dvh(CHARACTER_GAP)})`;

	/**
	 * The friends, in a random order. The page is built once ahead of time (it's a static
	 * site), so the shuffle has to happen in the browser. They're left out of the built HTML
	 * and fade in once shuffled; otherwise visitors would briefly see one order, then
	 * watch the characters swap places.
	 */
	let friends = $state<Friend[]>([]);

	/** True once the page is running in the browser, so every character fades in together. */
	let mounted = $state(false);

	onMount(() => {
		friends = arrangeFriends();
		mounted = true;
	});

	function handleKeydown(event: KeyboardEvent) {
		if (drone.keyDown(event.key, event.repeat)) event.preventDefault();
	}

	function handleKeyup(event: KeyboardEvent) {
		drone.keyUp(event.key);
	}

	$effect(() => {
		let frame: number;
		let last = performance.now();

		function tick(now: number) {
			drone.update((now - last) / MS_PER_SECOND);
			last = now;
			frame = requestAnimationFrame(tick);
		}

		frame = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(frame);
	});
</script>

<svelte:window
	bind:innerWidth={drone.containerWidth}
	bind:innerHeight={drone.containerHeight}
	onkeydown={handleKeydown}
	onkeyup={handleKeyup}
	onblur={() => drone.releaseAll()}
/>

<div class="relative h-dvh w-full">
	<div
		class="absolute left-1/2 -translate-x-1/2"
		style:bottom={DRONE_BOTTOM}
		style:width={dvh(DRONE_WIDTH)}
	>
		<img
			src="/lego-drone.svg"
			alt="LEGO-style drone"
			width="476"
			height="176"
			class="w-full"
			style:transform="translate({drone.x}px, {drone.y}px) rotate({drone.tilt}deg)"
			bind:clientWidth={drone.width}
		/>
	</div>

	<!-- The main character, in the middle, right where the drone's dive ends. -->
	<!-- Fades in with the friends, so all the characters appear together. -->
	{#if mounted}
		<img
			src="/lego-character.svg"
			alt="LEGO character in a maroon cap and hoodie"
			class="pointer-events-none absolute left-1/2 max-w-none -translate-x-1/2"
			style:top={CHARACTER_TOP}
			style:height={dvh(CHARACTER_HEIGHT)}
			in:fade={{ duration: CHARACTER_FADE_DURATION }}
		/>
	{/if}

	<!-- Friends in grey shirts, in a random order, spaced evenly on either side, standing on the same ground. -->
	{#each friends as friend (friend.slot)}
		<div
			class="pointer-events-none absolute -translate-x-1/2"
			style="top: {CHARACTER_TOP}; left: calc(50% + {dvh(friend.slot * FRIEND_SPACING)})"
			in:fade={{ duration: CHARACTER_FADE_DURATION }}
		>
			<LegoFriend
				hair={friend.hair}
				class="w-auto max-w-none"
				style="height: {dvh(CHARACTER_HEIGHT)}"
			/>
		</div>
	{/each}
</div>
