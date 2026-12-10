<script lang="ts">
	import { Drone } from '#lib/drone.svelte.ts';

	const MS_PER_SECOND = 1000;

	const drone = new Drone();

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

<h1>Welcome to SvelteKit</h1>
<p>Visit <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the documentation</p>

<img
	src="/lego-drone.svg"
	alt="LEGO-style drone"
	class="mx-auto my-8 w-full max-w-xs"
	style:transform="translate({drone.x}px, {drone.y}px) rotate({drone.tilt}deg)"
	bind:clientWidth={drone.width}
/>
