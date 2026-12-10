<script lang="ts">
	import { Drone, directionForKey } from '#lib/drone.svelte.ts';

	const drone = new Drone();

	function handleKeydown(event: KeyboardEvent) {
		const direction = directionForKey(event.key);
		if (direction === null) return;

		event.preventDefault();
		drone.move(direction);
	}
</script>

<svelte:window bind:innerWidth={drone.containerWidth} onkeydown={handleKeydown} />

<h1>Welcome to SvelteKit</h1>
<p>Visit <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the documentation</p>

<img
	src="/lego-drone.svg"
	alt="LEGO-style drone"
	class="mx-auto my-8 w-full max-w-xs"
	style:transform="translateX({drone.x}px)"
	bind:clientWidth={drone.width}
/>
