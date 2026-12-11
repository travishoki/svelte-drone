<script lang="ts">
	import type { SVGAttributes } from 'svelte/elements';
	import { PEDESTAL_HEIGHT, PEDESTAL_STUDS } from '#lib/layout.constants.ts';
	import { studCenters, studRects, studSize } from '#lib/stud.utils.ts';

	let { ...rest }: SVGAttributes<SVGSVGElement> = $props();

	/** How much of the layout one unit of this drawing is (it's 428 units tall). */
	const UNIT = PEDESTAL_HEIGHT / 428;

	/** The LEGO studs' size and spacing, the same as the ground's, in the drawing's units. */
	const STUD_SIZE = studSize(UNIT);

	/**
	 * The top slab: PEDESTAL_STUDS studs wide, centered over the base (the drawing is 235
	 * wide), with its top level with the trash can's lid.
	 */
	const SLAB_TOP = 82;
	const SLAB_WIDTH = PEDESTAL_STUDS * STUD_SIZE.spacing;
	const SLAB_LEFT = 235 / 2 - SLAB_WIDTH / 2;

	/** The studs along the top slab. */
	const STUDS = studCenters(SLAB_LEFT, PEDESTAL_STUDS, STUD_SIZE.spacing).map((x) =>
		studRects(x, SLAB_TOP, STUD_SIZE)
	);
</script>

<!--
	A fancy display pedestal: white marble with gold trim, a fluted column that widens evenly
	from a two-stud top slab, centered over it, down to a three-stud base, and LEGO studs on
	top, just right for one character's feet. It's drawn on the same frame as the trash can
	(235 by 428), with its top slab level with the can's lid and its base where the can's
	bottom is, so the two are the same size. Extra attributes (class, style) go on the <svg>.
-->
<svg
	xmlns="http://www.w3.org/2000/svg"
	viewBox="0 0 235 428"
	overflow="visible"
	role="img"
	{...rest}
>
	<title>Fancy pedestal</title>
	<defs>
		<linearGradient id="pedestal-marble" x1="0" x2="1">
			<stop offset="0" stop-color="#E4E1DA" />
			<stop offset="0.35" stop-color="#FBFAF7" />
			<stop offset="1" stop-color="#D3CFC6" />
		</linearGradient>
		<linearGradient id="pedestal-gold" x1="0" x2="0" y1="0" y2="1">
			<stop offset="0" stop-color="#F6DC7A" />
			<stop offset="0.5" stop-color="#D4A62A" />
			<stop offset="1" stop-color="#A97E14" />
		</linearGradient>
	</defs>

	<!-- LEGO studs along the top, each with a highlight on its left -->
	{#each STUDS as { body, highlight }, i (i)}
		<rect {...body} rx="3" fill="url(#pedestal-marble)" stroke="#9E998E" stroke-width="2" />
		<rect {...highlight} rx="2" fill="#FFFFFF" opacity="0.8" />
	{/each}

	<!-- Top slab, two studs wide, with a gold edge along its front -->
	<rect
		x={SLAB_LEFT}
		y={SLAB_TOP}
		width={SLAB_WIDTH}
		height="14"
		rx="3"
		fill="url(#pedestal-marble)"
		stroke="#9E998E"
		stroke-width="3"
	/>
	<rect
		x={SLAB_LEFT}
		y="96"
		width={SLAB_WIDTH}
		height="8"
		fill="url(#pedestal-gold)"
		stroke="#8A6A12"
		stroke-width="2"
	/>
	<!-- Curved molding stepping in to the column -->
	<path
		d="M54.83 104 H180.17 Q177.17 116 173.17 116 H61.83 Q57.83 116 54.83 104 Z"
		fill="url(#pedestal-marble)"
		stroke="#9E998E"
		stroke-width="3"
	/>

	<!-- Fluted column, widening evenly toward the base -->
	<path
		d="M61.83 116 H173.17 L195 374 H40 Z"
		fill="url(#pedestal-marble)"
		stroke="#9E998E"
		stroke-width="3"
		stroke-linejoin="round"
	/>
	<g fill="#E1DDD4" stroke="#C4BFB4" stroke-width="1.5" stroke-linejoin="round">
		<path d="M65.1 126 L73.02 126 L57.16 364 L46.43 364 Z" />
		<path d="M81.25 126 L89.16 126 L79.06 364 L68.33 364 Z" />
		<path d="M97.4 126 L105.31 126 L100.96 364 L90.23 364 Z" />
		<path d="M113.54 126 L121.46 126 L122.87 364 L112.13 364 Z" />
		<path d="M129.69 126 L137.6 126 L144.77 364 L134.04 364 Z" />
		<path d="M145.84 126 L153.75 126 L166.67 364 L155.94 364 Z" />
		<path d="M161.98 126 L169.9 126 L188.57 364 L177.84 364 Z" />
	</g>

	<!-- Gold band, then a stepped marble base, three studs wide like the trash can's lid -->
	<rect
		x="40"
		y="374"
		width="155"
		height="7"
		fill="url(#pedestal-gold)"
		stroke="#8A6A12"
		stroke-width="2"
	/>
	<path
		d="M40 381 H195 Q205 381 207 396 H28 Q30 381 40 381 Z"
		fill="url(#pedestal-marble)"
		stroke="#9E998E"
		stroke-width="3"
	/>
	<rect
		x="16"
		y="396"
		width="203"
		height="24"
		rx="3"
		fill="url(#pedestal-marble)"
		stroke="#9E998E"
		stroke-width="3"
	/>
	<rect x="16" y="410" width="203" height="6" fill="url(#pedestal-gold)" />
</svg>
