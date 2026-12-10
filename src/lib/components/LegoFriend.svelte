<script lang="ts">
	import type { SVGAttributes } from 'svelte/elements';
	import { HAIR_COLORS, type HairColor } from '#lib/lego-friend.constants.ts';

	type Props = SVGAttributes<SVGSVGElement> & {
		/** Which hair color the character has. */
		hair: HairColor;
	};

	let { hair, ...rest }: Props = $props();

	const colors = $derived(HAIR_COLORS[hair]);
</script>

<!-- A LEGO minifigure in a grey shirt and dark grey pants. Extra attributes (class, style) go on the <svg>. -->
<svg xmlns="http://www.w3.org/2000/svg" viewBox="246 72 188 342" role="img" {...rest}>
	<title>LEGO character with {hair} hair in a grey shirt</title>
	<rect
		x="280"
		y="318"
		width="58"
		height="82"
		rx="2"
		fill="#3A3D42"
		stroke="#24262A"
		stroke-width="1"
	/>
	<rect
		x="342"
		y="318"
		width="58"
		height="82"
		rx="2"
		fill="#3A3D42"
		stroke="#24262A"
		stroke-width="1"
	/>
	<rect
		x="278"
		y="390"
		width="62"
		height="20"
		rx="3"
		fill="#1A1A1A"
		stroke="#000"
		stroke-width="1"
	/>
	<rect
		x="340"
		y="390"
		width="62"
		height="20"
		rx="3"
		fill="#1A1A1A"
		stroke="#000"
		stroke-width="1"
	/>
	<rect
		x="278"
		y="304"
		width="124"
		height="15"
		rx="2"
		fill="#2E3135"
		stroke="#24262A"
		stroke-width="1"
	/>
	<path
		d="M294 200 L270 206 Q259 210 257 222 L250 286 L274 288 L286 236 Z"
		fill="#8C8F93"
		stroke="#5F6266"
		stroke-width="1"
	/>
	<path
		d="M386 200 L410 206 Q421 210 423 222 L430 286 L406 288 L394 236 Z"
		fill="#8C8F93"
		stroke="#5F6266"
		stroke-width="1"
	/>
	<circle cx="262" cy="299" r="12" fill="#F2CD37" stroke="#C9A21C" stroke-width="1" />
	<circle cx="262" cy="301" r="5" fill="#D9B22A" />
	<circle cx="418" cy="299" r="12" fill="#F2CD37" stroke="#C9A21C" stroke-width="1" />
	<circle cx="418" cy="301" r="5" fill="#D9B22A" />
	<path
		d="M292 195 L388 195 L402 305 L278 305 Z"
		fill="#8C8F93"
		stroke="#5F6266"
		stroke-width="1"
	/>
	<path
		d="M316 195 Q340 214 364 195"
		fill="none"
		stroke="#6E7175"
		stroke-width="3"
		stroke-linecap="round"
	/>
	<rect x="327" y="182" width="26" height="15" fill="#F2CD37" stroke="#C9A21C" stroke-width="1" />
	<rect
		x="302"
		y="108"
		width="76"
		height="78"
		rx="14"
		fill="#F2CD37"
		stroke="#C9A21C"
		stroke-width="1"
	/>
	<path
		d="M319 138 Q326 134 333 138"
		fill="none"
		stroke={colors.brows}
		stroke-width="2.5"
		stroke-linecap="round"
	/>
	<path
		d="M347 138 Q354 134 361 138"
		fill="none"
		stroke={colors.brows}
		stroke-width="2.5"
		stroke-linecap="round"
	/>
	<ellipse cx="326" cy="150" rx="4" ry="5" fill="#1A1A1A" />
	<ellipse cx="354" cy="150" rx="4" ry="5" fill="#1A1A1A" />
	<path
		d="M323 166 Q340 178 357 166"
		fill="none"
		stroke="#1A1A1A"
		stroke-width="2.5"
		stroke-linecap="round"
	/>
	<path
		d="M298 146 L298 118 Q298 90 340 90 Q382 90 382 118 L382 146 L373 146 L372 124 Q340 114 308 124 L307 146 Z"
		fill={colors.fill}
		stroke={colors.stroke}
		stroke-width="1"
	/>
</svg>
