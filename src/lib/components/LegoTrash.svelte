<script lang="ts">
	import type { SVGAttributes } from 'svelte/elements';
	import {
		TARGET_DRAWING_CENTER,
		TARGET_DRAWING_HEIGHT,
		TARGET_DRAWING_WIDTH,
		TARGET_TOP,
		TRASH_BODY,
		TRASH_HEIGHT,
		TRASH_LID_STUDS
	} from '#lib/layout.constants.ts';
	import { studCenters, studRects, studSize } from '#lib/stud.utils.ts';

	type Props = SVGAttributes<SVGSVGElement> & {
		/** Whether the lid is swung open. It swings open and shut when this changes. */
		open?: boolean;
	};

	let { open = false, ...rest }: Props = $props();

	/** How much of the screen's height one unit of this drawing is. */
	const UNIT = TRASH_HEIGHT / TARGET_DRAWING_HEIGHT;

	/**
	 * Where the lid's top and left edges are, in the drawing. The lid's top is set so the can
	 * is as tall as a character; everything from the lid to the top of the body hangs off it.
	 */
	const LID_TOP = TARGET_TOP;
	const LID_LEFT = 16;

	/** The lid's LEGO studs, the same size and spacing as the ground's. */
	const STUD_SIZE = studSize(UNIT);
	const STUDS = studCenters(LID_LEFT, TRASH_LID_STUDS, STUD_SIZE.spacing).map((x) =>
		studRects(x, LID_TOP, STUD_SIZE)
	);

	/**
	 * The sign on the front: a square tile, centered across the can and halfway down its
	 * body, with a trash can symbol on it. The symbol is drawn on a 24-unit grid, scaled up
	 * to fill most of the tile.
	 */
	const SIGN_SIZE = 84;
	const SIGN_LEFT = TARGET_DRAWING_CENTER - SIGN_SIZE / 2;
	const SIGN_TOP = (TRASH_BODY.topY + 408) / 2 - SIGN_SIZE / 2;
	const SYMBOL_SCALE = 2.8;
	const SYMBOL_INSET = (SIGN_SIZE - 24 * SYMBOL_SCALE) / 2;
</script>

<!--
	A LEGO trash can with a lid on a hinge at the left. It narrows evenly from the 3-stud lid
	to 2 studs at the bottom.
	The size you give it is the can itself; when open, the lid sticks up above it (and a little to the left), outside that
	box. Extra attributes (class, style) go on the <svg>.
-->
<svg
	xmlns="http://www.w3.org/2000/svg"
	viewBox="0 0 {TARGET_DRAWING_WIDTH} {TARGET_DRAWING_HEIGHT}"
	overflow="visible"
	role="img"
	{...rest}
>
	<title>LEGO trash can</title>
	<!-- Body, narrowing evenly on both sides to two studs at the bottom -->
	<path
		d="M{TRASH_BODY.topLeft} {TRASH_BODY.topY} H{TRASH_BODY.topRight} L{TRASH_BODY.bottomRight} {TRASH_BODY.bottomY} H{TRASH_BODY.bottomLeft} Z"
		fill="#5A5E63"
		stroke="#3E4247"
		stroke-width="3"
		stroke-linejoin="round"
	/>
	<!-- The open top: the rim, and the dark inside of the can -->
	<rect
		x="16"
		y={LID_TOP + 14}
		width="203"
		height="16"
		rx="4"
		fill="#6B7075"
		stroke="#3E4247"
		stroke-width="3"
	/>
	<rect x="24" y={LID_TOP + 18} width="187" height="8" rx="3" fill="#1F2124" />
	<!-- Lid: a plate with a row of studs. Open, it's swung up past upright on its hinge. -->
	<g class="lid" class:open style:transform-origin="16px {LID_TOP + 14}px">
		{#each STUDS as { body, highlight }, i (i)}
			<rect {...body} rx="3" fill="#6B7075" stroke="#3E4247" stroke-width="2" />
			<rect {...highlight} rx="2" fill="#8A8F94" />
		{/each}
		<rect
			x="16"
			y={LID_TOP}
			width="203"
			height="14"
			rx="4"
			fill="#6B7075"
			stroke="#3E4247"
			stroke-width="3"
		/>
		<rect x="22" y={LID_TOP + 3} width="191" height="4" rx="2" fill="#8A8F94" />
	</g>
	<!-- Hinge -->
	<circle cx="18" cy={LID_TOP + 15} r="6" fill="#4A4E53" stroke="#3E4247" stroke-width="2" />
	<!-- Ridges -->
	<g stroke="#4A4E53" stroke-width="8" stroke-linecap="round">
		<line x1="68" y1={LID_TOP + 40} x2="86" y2="396" />
		<line x1="117.5" y1={LID_TOP + 40} x2="117.5" y2="396" />
		<line x1="167" y1={LID_TOP + 40} x2="149" y2="396" />
	</g>
	<!-- Shine down the left side -->
	<path d="M33 {LID_TOP + 32} L43 {LID_TOP + 32} L64 408 L57 408 Z" fill="#7A7F84" />
	<!-- Sign on the front: a light tile with a trash can symbol -->
	<rect
		x={SIGN_LEFT}
		y={SIGN_TOP}
		width={SIGN_SIZE}
		height={SIGN_SIZE}
		rx="10"
		fill="#E9EAEC"
		stroke="#3E4247"
		stroke-width="3"
	/>
	<g
		transform="translate({SIGN_LEFT + SYMBOL_INSET} {SIGN_TOP +
			SYMBOL_INSET}) scale({SYMBOL_SCALE})"
		fill="none"
		stroke="#3E4247"
		stroke-width="2"
		stroke-linecap="round"
		stroke-linejoin="round"
	>
		<path d="M3 6h18" />
		<path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
		<path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
		<path d="M10 11v6M14 11v6" />
	</g>
	<!-- Rim along the bottom, two studs wide, centered under the lid -->
	<rect
		x="49.83"
		y="408"
		width="135.33"
		height="16"
		rx="4"
		fill="#4A4E53"
		stroke="#3E4247"
		stroke-width="2"
	/>
</svg>

<style>
	.lid {
		transition: transform 250ms ease-out;
	}

	.lid.open {
		transform: rotate(-100deg);
	}
</style>
