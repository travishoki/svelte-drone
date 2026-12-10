<script lang="ts">
	import type { SVGAttributes } from 'svelte/elements';

	let { ...rest }: SVGAttributes<SVGSVGElement> = $props();
</script>

<!--
	A fancy display pedestal: white marble with gold trim, a fluted middle between a wide
	top slab and a stepped base. Extra attributes (class, style) go on the <svg>.
-->
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100" role="img" {...rest}>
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

	<!-- Top slab, with a gold edge along its front -->
	<rect
		x="4"
		y="2"
		width="192"
		height="14"
		rx="2"
		fill="url(#pedestal-marble)"
		stroke="#9E998E"
		stroke-width="2"
	/>
	<rect
		x="4"
		y="16"
		width="192"
		height="6"
		fill="url(#pedestal-gold)"
		stroke="#8A6A12"
		stroke-width="1.5"
	/>
	<!-- Curved molding stepping in to the middle -->
	<path
		d="M12 22 H188 Q180 30 172 30 H28 Q20 30 12 22 Z"
		fill="url(#pedestal-marble)"
		stroke="#9E998E"
		stroke-width="2"
	/>

	<!-- Fluted middle -->
	<rect
		x="28"
		y="30"
		width="144"
		height="42"
		fill="url(#pedestal-marble)"
		stroke="#9E998E"
		stroke-width="2"
	/>
	<g fill="#E1DDD4" stroke="#C4BFB4" stroke-width="1">
		<rect x="38" y="34" width="10" height="34" rx="5" />
		<rect x="60" y="34" width="10" height="34" rx="5" />
		<rect x="82" y="34" width="10" height="34" rx="5" />
		<rect x="108" y="34" width="10" height="34" rx="5" />
		<rect x="130" y="34" width="10" height="34" rx="5" />
		<rect x="152" y="34" width="10" height="34" rx="5" />
	</g>
	<!-- Gold medallion in the center -->
	<circle cx="100" cy="51" r="8" fill="url(#pedestal-gold)" stroke="#8A6A12" stroke-width="1.5" />
	<circle cx="100" cy="51" r="3.5" fill="#F6DC7A" />

	<!-- Gold band, then a stepped marble base -->
	<rect
		x="24"
		y="72"
		width="152"
		height="5"
		fill="url(#pedestal-gold)"
		stroke="#8A6A12"
		stroke-width="1.5"
	/>
	<path
		d="M24 77 H176 Q184 77 186 86 H14 Q16 77 24 77 Z"
		fill="url(#pedestal-marble)"
		stroke="#9E998E"
		stroke-width="2"
	/>
	<rect
		x="6"
		y="86"
		width="188"
		height="12"
		rx="2"
		fill="url(#pedestal-marble)"
		stroke="#9E998E"
		stroke-width="2"
	/>
	<rect x="6" y="94" width="188" height="4" fill="url(#pedestal-gold)" />
</svg>
