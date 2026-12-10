<script lang="ts">
	import { Drone } from '#lib/drone.svelte.ts';
	import LegoFriend from '#lib/components/LegoFriend.svelte';
	import { FRIEND_SPACING } from '#lib/lego-friend.constants.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const MS_PER_SECOND = 1000;

	const drone = new Drone();

	/** Height of the drone image, so the character can stand right below its lowest dive point. */
	let droneHeight = $state(0);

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
		class="w-full"
		style:transform="translate({drone.x}px, {drone.y}px) rotate({drone.tilt}deg)"
		bind:clientWidth={drone.width}
		bind:clientHeight={droneHeight}
	/>

	<!-- Top of the character's head lines up with the bottom of the drone at the end of a dive. -->
	<img
		src="/lego-character.svg"
		alt="LEGO character in a maroon cap and hoodie"
		class="pointer-events-none absolute left-1/2 h-60 max-w-none -translate-x-1/2"
		style:top="{droneHeight + drone.maxY}px"
	/>

	<!-- Friends in grey shirts, in a random order, spaced evenly on either side, standing on the same ground. -->
	{#each data.friends as friend (friend.slot)}
		<LegoFriend
			hair={friend.hair}
			class="pointer-events-none absolute h-60 w-auto max-w-none -translate-x-1/2"
			style="top: {droneHeight + drone.maxY}px; left: calc(50% + {friend.slot * FRIEND_SPACING}px)"
		/>
	{/each}
</div>
