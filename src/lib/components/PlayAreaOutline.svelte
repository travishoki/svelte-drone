<script lang="ts">
	import { SCENE_HEIGHT, SCENE_WIDTH } from '#lib/layout.constants.ts';
	import { units } from '#lib/layout.utils.ts';

	type Props = {
		/** Farthest the drone's middle can go from the center, in pixels (Drone.maxX). */
		maxX: number;
		/** The drone's width in pixels. */
		droneWidth: number;
	};

	let { maxX, droneWidth }: Props = $props();

	/** How far each side of the drone can reach from the center: its middle's limit plus half of it. */
	const reach = $derived(maxX + droneWidth / 2);
</script>

<!--
	TEMPORARY, for checking the layout: outlines the areas the game's math works with.
	- Red: the frame (SCENE_WIDTH by SCENE_HEIGHT units, centered on the screen) that the
	  unit is sized from, so it always fits on the screen.
	- Blue: how far left and right the drone can fly (Drone.maxX), from one side of the drone
	  at its farthest left to the other at its farthest right.
	Turn it off with SHOW_PLAY_AREA in +page.svelte, or delete this file and its use there.
-->
<div
	class="pointer-events-none absolute top-1/2 left-1/2 -translate-1/2 border-2 border-dashed border-red-500"
	style:width={units(SCENE_WIDTH)}
	style:height={units(SCENE_HEIGHT)}
>
	<span class="absolute top-0 left-0 bg-red-500 px-1 text-xs text-white">frame</span>
</div>
<div
	class="pointer-events-none absolute top-1/2 left-1/2 -translate-1/2 border-2 border-dashed border-blue-500"
	style:width="{reach * 2}px"
	style:height={units(SCENE_HEIGHT)}
>
	<span class="absolute right-0 bottom-0 bg-blue-500 px-1 text-xs text-white">drone reach</span>
</div>
