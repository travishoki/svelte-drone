<script lang="ts">
	import type { SVGAttributes } from 'svelte/elements';
	import {
		PEDESTAL_HEIGHT,
		PEDESTAL_STUDS,
		TARGET_DRAWING_CENTER,
		TARGET_DRAWING_HEIGHT,
		TARGET_DRAWING_WIDTH,
		TARGET_TOP
	} from '#lib/layout.constants.ts';
	import { studCenters, studRects, studSize } from '#lib/stud.utils.ts';

	let { ...rest }: SVGAttributes<SVGSVGElement> = $props();

	/**
	 * Ids for the marble and gold gradients, unique to this pedestal, so more than one can be
	 * on the page (the game's and the one pictured in the Instructions).
	 */
	const uid = $props.id();
	const MARBLE_ID = `pedestal-marble-${uid}`;
	const GOLD_ID = `pedestal-gold-${uid}`;

	/** How much of the layout one unit of this drawing is. */
	const UNIT = PEDESTAL_HEIGHT / TARGET_DRAWING_HEIGHT;

	/** The LEGO studs' size and spacing, the same as the ground's, in the drawing's units. */
	const STUD_SIZE = studSize(UNIT);

	/**
	 * The top slab: PEDESTAL_STUDS studs wide, centered over the base (on the drawing's
	 * TARGET_DRAWING_CENTER), with its top level with the trash can's lid, so the pedestal is as tall as a
	 * character. Everything down to the top of the column hangs off it.
	 */
	const SLAB_TOP = TARGET_TOP;
	const SLAB_WIDTH = PEDESTAL_STUDS * STUD_SIZE.spacing;
	const SLAB_LEFT = TARGET_DRAWING_CENTER - SLAB_WIDTH / 2;

	/** The studs along the top slab. */
	const STUDS = studCenters(SLAB_LEFT, PEDESTAL_STUDS, STUD_SIZE.spacing).map((x) =>
		studRects(x, SLAB_TOP, STUD_SIZE)
	);

	/**
	 * The sign on the front: a square marble tile with a gold edge and a gold star, centered
	 * across the column and halfway down it. It's the same size as the trash can's sign.
	 */
	const SIGN_SIZE = 84;
	const SIGN_LEFT = TARGET_DRAWING_CENTER - SIGN_SIZE / 2;
	const SIGN_TOP = (SLAB_TOP + 34 + 374) / 2 - SIGN_SIZE / 2;

	/** A five-pointed star with a radius of 1, pointing up; scaled to fit the sign. */
	const STAR_POINTS =
		'0.0000,-1.0000 0.2351,-0.3236 0.9511,-0.3090 0.3804,0.1236 0.5878,0.8090 0.0000,0.4000 -0.5878,0.8090 -0.3804,0.1236 -0.9511,-0.3090 -0.2351,-0.3236';
	const STAR_RADIUS = 32;
</script>

<!--
	A fancy display pedestal: white marble with gold trim, a fluted column that widens evenly
	from a two-stud top slab, centered over it, down to a three-stud base, and LEGO studs on
	top, just right for one character's feet. It's drawn on the same frame as the trash can
	(TARGET_DRAWING_WIDTH by TARGET_DRAWING_HEIGHT), with its top slab level with the can's lid and its base where the can's
	bottom is, so the two are the same size. Extra attributes (class, style) go on the <svg>.
-->
<svg
	xmlns="http://www.w3.org/2000/svg"
	viewBox="0 0 {TARGET_DRAWING_WIDTH} {TARGET_DRAWING_HEIGHT}"
	overflow="visible"
	role="img"
	{...rest}
>
	<title>Fancy pedestal</title>
	<defs>
		<linearGradient id={MARBLE_ID} x1="0" x2="1">
			<stop offset="0" stop-color="#E4E1DA" />
			<stop offset="0.35" stop-color="#FBFAF7" />
			<stop offset="1" stop-color="#D3CFC6" />
		</linearGradient>
		<linearGradient id={GOLD_ID} x1="0" x2="0" y1="0" y2="1">
			<stop offset="0" stop-color="#F6DC7A" />
			<stop offset="0.5" stop-color="#D4A62A" />
			<stop offset="1" stop-color="#A97E14" />
		</linearGradient>
	</defs>

	<!-- LEGO studs along the top, each with a highlight on its left -->
	{#each STUDS as { body, highlight }, i (i)}
		<rect {...body} rx="3" fill="url(#{MARBLE_ID})" stroke="#9E998E" stroke-width="2" />
		<rect {...highlight} rx="2" fill="#FFFFFF" opacity="0.8" />
	{/each}

	<!-- Top slab, two studs wide, with a gold edge along its front -->
	<rect
		x={SLAB_LEFT}
		y={SLAB_TOP}
		width={SLAB_WIDTH}
		height="14"
		rx="3"
		fill="url(#{MARBLE_ID})"
		stroke="#9E998E"
		stroke-width="3"
	/>
	<rect
		x={SLAB_LEFT}
		y={SLAB_TOP + 14}
		width={SLAB_WIDTH}
		height="8"
		fill="url(#{GOLD_ID})"
		stroke="#8A6A12"
		stroke-width="2"
	/>
	<!-- Curved molding stepping in to the column -->
	<path
		d="M54.83 {SLAB_TOP + 22} H180.17 Q177.17 {SLAB_TOP + 34} 173.17 {SLAB_TOP +
			34} H61.83 Q57.83 {SLAB_TOP + 34} 54.83 {SLAB_TOP + 22} Z"
		fill="url(#{MARBLE_ID})"
		stroke="#9E998E"
		stroke-width="3"
	/>

	<!-- Fluted column, widening evenly toward the base -->
	<path
		d="M61.83 {SLAB_TOP + 34} H173.17 L195 374 H40 Z"
		fill="url(#{MARBLE_ID})"
		stroke="#9E998E"
		stroke-width="3"
		stroke-linejoin="round"
	/>
	<g fill="#E1DDD4" stroke="#C4BFB4" stroke-width="1.5" stroke-linejoin="round">
		<path d="M65.1 {SLAB_TOP + 44} L73.02 {SLAB_TOP + 44} L57.16 364 L46.43 364 Z" />
		<path d="M81.25 {SLAB_TOP + 44} L89.16 {SLAB_TOP + 44} L79.06 364 L68.33 364 Z" />
		<path d="M97.4 {SLAB_TOP + 44} L105.31 {SLAB_TOP + 44} L100.96 364 L90.23 364 Z" />
		<path d="M113.54 {SLAB_TOP + 44} L121.46 {SLAB_TOP + 44} L122.87 364 L112.13 364 Z" />
		<path d="M129.69 {SLAB_TOP + 44} L137.6 {SLAB_TOP + 44} L144.77 364 L134.04 364 Z" />
		<path d="M145.84 {SLAB_TOP + 44} L153.75 {SLAB_TOP + 44} L166.67 364 L155.94 364 Z" />
		<path d="M161.98 {SLAB_TOP + 44} L169.9 {SLAB_TOP + 44} L188.57 364 L177.84 364 Z" />
	</g>

	<!-- Sign on the front: a marble tile with a gold edge and a gold star, a touch low so the
	     star looks centered -->
	<rect
		x={SIGN_LEFT}
		y={SIGN_TOP}
		width={SIGN_SIZE}
		height={SIGN_SIZE}
		rx="10"
		fill="url(#{MARBLE_ID})"
		stroke="url(#{GOLD_ID})"
		stroke-width="5"
	/>
	<polygon
		points={STAR_POINTS}
		transform="translate({SIGN_LEFT + SIGN_SIZE / 2} {SIGN_TOP +
			SIGN_SIZE / 2 +
			3}) scale({STAR_RADIUS})"
		fill="url(#{GOLD_ID})"
		stroke="#8A6A12"
		stroke-width={2 / STAR_RADIUS}
		stroke-linejoin="round"
	/>

	<!-- Gold band, then a stepped marble base, three studs wide like the trash can's lid -->
	<rect
		x="40"
		y="374"
		width="155"
		height="7"
		fill="url(#{GOLD_ID})"
		stroke="#8A6A12"
		stroke-width="2"
	/>
	<path
		d="M40 381 H195 Q205 381 207 396 H28 Q30 381 40 381 Z"
		fill="url(#{MARBLE_ID})"
		stroke="#9E998E"
		stroke-width="3"
	/>
	<rect
		x="16"
		y="396"
		width="203"
		height="24"
		rx="3"
		fill="url(#{MARBLE_ID})"
		stroke="#9E998E"
		stroke-width="3"
	/>
	<rect x="16" y="410" width="203" height="6" fill="url(#{GOLD_ID})" />
</svg>
