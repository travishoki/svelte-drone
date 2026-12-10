<script lang="ts">
	import type { SVGAttributes } from 'svelte/elements';

	type Props = SVGAttributes<SVGSVGElement> & {
		/** Whether the lid is swung open. It swings open and shut when this changes. */
		open?: boolean;
	};

	let { open = false, ...rest }: Props = $props();
</script>

<!--
	A LEGO trash can with a lid on a hinge at the left. The size you give it is the can
	itself; when open, the lid sticks up above it (and a little to the left), outside that
	box. Extra attributes (class, style) go on the <svg>.
-->
<svg
	xmlns="http://www.w3.org/2000/svg"
	viewBox="0 0 235 428"
	overflow="visible"
	role="img"
	{...rest}
>
	<title>LEGO trash can</title>
	<!-- Body, narrowing toward the bottom -->
	<path
		d="M20 98 H215 L200 420 H35 Z"
		fill="#5A5E63"
		stroke="#3E4247"
		stroke-width="3"
		stroke-linejoin="round"
	/>
	<!-- The open top: the rim, and the dark inside of the can -->
	<rect
		x="16"
		y="96"
		width="203"
		height="16"
		rx="4"
		fill="#6B7075"
		stroke="#3E4247"
		stroke-width="3"
	/>
	<rect x="24" y="100" width="187" height="8" rx="3" fill="#1F2124" />
	<!-- Lid: a 2-stud plate with a handle. Open, it's swung up past upright on its hinge. -->
	<g class="lid" class:open>
		<rect
			x="44"
			y="70"
			width="30"
			height="13"
			rx="3"
			fill="#6B7075"
			stroke="#3E4247"
			stroke-width="2"
		/>
		<rect
			x="161"
			y="70"
			width="30"
			height="13"
			rx="3"
			fill="#6B7075"
			stroke="#3E4247"
			stroke-width="2"
		/>
		<rect
			x="99"
			y="72"
			width="36"
			height="11"
			rx="3"
			fill="#4A4E53"
			stroke="#3E4247"
			stroke-width="2"
		/>
		<rect
			x="16"
			y="82"
			width="203"
			height="14"
			rx="4"
			fill="#6B7075"
			stroke="#3E4247"
			stroke-width="3"
		/>
		<rect x="22" y="85" width="191" height="4" rx="2" fill="#8A8F94" />
	</g>
	<!-- Hinge -->
	<circle cx="18" cy="97" r="6" fill="#4A4E53" stroke="#3E4247" stroke-width="2" />
	<!-- Ridges -->
	<g stroke="#4A4E53" stroke-width="8" stroke-linecap="round">
		<line x1="62" y1="122" x2="68" y2="396" />
		<line x1="117.5" y1="122" x2="117.5" y2="396" />
		<line x1="173" y1="122" x2="167" y2="396" />
	</g>
	<!-- Shine down the left side -->
	<path d="M34 114 L44 114 L54 410 L46 410 Z" fill="#7A7F84" />
	<!-- Rim along the bottom -->
	<rect
		x="30"
		y="408"
		width="175"
		height="16"
		rx="4"
		fill="#4A4E53"
		stroke="#3E4247"
		stroke-width="2"
	/>
</svg>

<style>
	.lid {
		transform-origin: 16px 96px;
		transition: transform 250ms ease-out;
	}

	.lid.open {
		transform: rotate(-100deg);
	}
</style>
