<script lang="ts">
	import { Drone } from '#lib/drone.svelte.ts';
	import { DIVE_DEPTH } from '#lib/drone.constants.ts';
	import LegoFriend from '#lib/components/LegoFriend.svelte';
	import { CHARACTER_FADE_DURATION, FRIEND_SPACING } from '#lib/lego-friend.constants.ts';
	import { arrangeFriends, type Friend } from '#lib/lego-friend.utils.ts';
	import { onMount } from 'svelte';
	import { fade } from 'svelte/transition';

	const MS_PER_SECOND = 1000;

	const drone = new Drone();

	/**
	 * Where the characters stand: the top of their heads lines up with the bottom of the
	 * drone at the end of a dive. `100%` is the drone's height (the box around it is
	 * exactly as tall as the drone) and the `dvh` part is the dive depth, a fraction of
	 * the window's height. Plain CSS, so it's right from the very first paint instead of
	 * waiting for JavaScript to measure the page.
	 */
	const CHARACTER_TOP = `calc(100% + ${DIVE_DEPTH * 100}dvh)`;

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

<div class="relative mx-auto my-8 w-full max-w-56">
	<img
		src="/lego-drone.svg"
		alt="LEGO-style drone"
		width="476"
		height="176"
		class="w-full"
		style:transform="translate({drone.x}px, {drone.y}px) rotate({drone.tilt}deg)"
		bind:clientWidth={drone.width}
	/>

	<!-- Top of the character's head lines up with the bottom of the drone at the end of a dive. -->
	<!-- Fades in with the friends, so all the characters appear together. -->
	{#if mounted}
		<img
			src="/lego-character.svg"
			alt="LEGO character in a maroon cap and hoodie"
			class="pointer-events-none absolute left-1/2 h-60 max-w-none -translate-x-1/2"
			style:top={CHARACTER_TOP}
			in:fade={{ duration: CHARACTER_FADE_DURATION }}
		/>
	{/if}

	<!-- Friends in grey shirts, in a random order, spaced evenly on either side, standing on the same ground. -->
	{#each friends as friend (friend.slot)}
		<div
			class="pointer-events-none absolute -translate-x-1/2"
			style="top: {CHARACTER_TOP}; left: calc(50% + {friend.slot * FRIEND_SPACING}px)"
			in:fade={{ duration: CHARACTER_FADE_DURATION }}
		>
			<LegoFriend hair={friend.hair} class="h-60 w-auto max-w-none" />
		</div>
	{/each}
</div>
