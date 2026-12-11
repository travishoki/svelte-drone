<script lang="ts">
	import type { SVGAttributes } from 'svelte/elements';

	type Props = SVGAttributes<SVGSVGElement> & {
		/** Whether the claw is gripping something. It swings open and shut when this changes. */
		closed?: boolean;
	};

	let { closed = false, ...rest }: Props = $props();
</script>

<!--
	A grabber claw that hangs under the drone, between its legs. It uses the drone drawing's
	coordinates (the same left, right and top), so laid over the drone at the same width it
	lines up; it reaches a little below the drone's feet. Its two fingers spread open, and
	swing in to grip a character's head when closed. Extra attributes (class, style) go on
	the <svg>.
-->
<svg
	xmlns="http://www.w3.org/2000/svg"
	viewBox="145 144 396 216"
	overflow="visible"
	aria-hidden="true"
	{...rest}
>
	<!-- Mount under the drone's body, and the hinge the fingers swing on -->
	<rect x="325" y="258" width="36" height="12" rx="2" fill="#5E6163" stroke="#3A3C3E" />
	<rect x="337" y="268" width="12" height="10" fill="#5E6163" stroke="#3A3C3E" />

	<!-- Fingers: a dark outline under a lighter grey, each hooking inward at the tip -->
	<g class="finger left" class:closed>
		<path
			d="M339 276 L296 300 L291 336 L302 346"
			fill="none"
			stroke="#3A3C3E"
			stroke-width="11"
			stroke-linecap="round"
			stroke-linejoin="round"
		/>
		<path
			d="M339 276 L296 300 L291 336 L302 346"
			fill="none"
			stroke="#8A8D8F"
			stroke-width="7"
			stroke-linecap="round"
			stroke-linejoin="round"
		/>
	</g>
	<g class="finger right" class:closed>
		<path
			d="M347 276 L390 300 L395 336 L384 346"
			fill="none"
			stroke="#3A3C3E"
			stroke-width="11"
			stroke-linecap="round"
			stroke-linejoin="round"
		/>
		<path
			d="M347 276 L390 300 L395 336 L384 346"
			fill="none"
			stroke="#8A8D8F"
			stroke-width="7"
			stroke-linecap="round"
			stroke-linejoin="round"
		/>
	</g>
	<circle cx="343" cy="276" r="8" fill="#3A3C3E" />
	<circle cx="343" cy="276" r="3" fill="#8A8D8F" />
</svg>

<style>
	.finger {
		transition: transform 200ms ease-out;
	}

	/* Open by default: each finger swings out from its hinge. */
	.left {
		transform-origin: 339px 276px;
		transform: rotate(20deg);
	}

	.right {
		transform-origin: 347px 276px;
		transform: rotate(-20deg);
	}

	/*
	 * Closed, each finger swings in past where it's drawn, so its tip presses against the side
	 * of the held character's head (the head is 42 units wide, centered under the hinge).
	 */
	.left.closed {
		transform: rotate(-12deg);
	}

	.right.closed {
		transform: rotate(12deg);
	}
</style>
