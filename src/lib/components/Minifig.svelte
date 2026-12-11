<script lang="ts">
	import type { SVGAttributes } from 'svelte/elements';
	import {
		armTransform,
		browColor,
		browsFor,
		describe,
		hairFor,
		outfitFor
	} from '#lib/minifig.utils.ts';
	import type { CharacterId } from '#lib/scene.svelte.ts';

	type Props = SVGAttributes<SVGSVGElement> & {
		/**
		 * Who it is: `'me'` is the main character, in a maroon cap and hoodie; the friends
		 * go by their hair color and wear a grey shirt.
		 */
		id: CharacterId;
		/** Cheering once hired: a gold crown, raised eyebrows, a big grin and both arms up. */
		cheering?: boolean;
	};

	let { id, cheering = false, ...rest }: Props = $props();

	const isMe = $derived(id === 'me');
	const outfit = $derived(outfitFor(id));
	const hair = $derived(hairFor(id));
	const brows = $derived(browsFor(id, cheering));
</script>

{#snippet arm(side: -1 | 1, d: string, handX: number)}
	<g transform={armTransform(side, cheering)}>
		<path {d} fill={outfit.shirt} stroke={outfit.shirtStroke} stroke-width="1" />
		<circle cx={handX} cy="299" r="12" fill="#F2CD37" stroke="#C9A21C" stroke-width="1" />
		<circle cx={handX} cy="301" r="5" fill="#D9B22A" />
	</g>
{/snippet}

<!--
	A LEGO minifigure: the main character in a maroon cap and hoodie, or a friend in a grey
	shirt with their hair color. Cheering adds a gold crown, raised eyebrows, a big grin and
	both arms swung up; those reach past the top and sides of the viewBox, which stay
	visible. Every character uses the same viewBox, so they all line up. Extra attributes
	(class, style) go on the <svg>.
-->
<svg
	xmlns="http://www.w3.org/2000/svg"
	viewBox="246 72 188 342"
	role="img"
	style:overflow="visible"
	{...rest}
>
	<title>{describe(id, cheering)}</title>

	<!-- Legs, feet and hips -->
	<rect
		x="280"
		y="318"
		width="58"
		height="82"
		rx="2"
		fill={outfit.pants}
		stroke={outfit.pantsStroke}
		stroke-width="1"
	/>
	<rect
		x="342"
		y="318"
		width="58"
		height="82"
		rx="2"
		fill={outfit.pants}
		stroke={outfit.pantsStroke}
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
		fill={outfit.hips}
		stroke={outfit.pantsStroke}
		stroke-width="1"
	/>

	<!-- Arms with their hands, behind the body -->
	{@render arm(-1, 'M294 200 L270 206 Q259 210 257 222 L250 286 L274 288 L286 236 Z', 262)}
	{@render arm(1, 'M386 200 L410 206 Q421 210 423 222 L430 286 L406 288 L394 236 Z', 418)}

	<!-- Body: a hoodie with a pocket, hood and drawstrings, or a plain shirt with a collar -->
	<path
		d="M292 195 L388 195 L402 305 L278 305 Z"
		fill={outfit.shirt}
		stroke={outfit.shirtStroke}
		stroke-width="1"
	/>
	{#if isMe}
		<path
			d="M297 264 L383 264 L388 298 L292 298 Z"
			fill="#661826"
			stroke="#4F1019"
			stroke-width="1"
		/>
		<path d="M300 195 Q340 226 380 195 L371 195 Q340 214 309 195 Z" fill="#5C1622" />
		<line
			x1="329"
			y1="206"
			x2="327"
			y2="242"
			stroke="#E8E2D8"
			stroke-width="2.5"
			stroke-linecap="round"
		/>
		<line
			x1="351"
			y1="206"
			x2="353"
			y2="242"
			stroke="#E8E2D8"
			stroke-width="2.5"
			stroke-linecap="round"
		/>
	{:else}
		<path
			d="M316 195 Q340 214 364 195"
			fill="none"
			stroke="#6E7175"
			stroke-width="3"
			stroke-linecap="round"
		/>
	{/if}

	<!-- Neck and head -->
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
	{#if isMe}
		<!-- Sideburns under the cap -->
		<path d="M299 120 L309 120 L309 146 Q302 142 299 134 Z" fill="#1A1A1A" />
		<path d="M381 120 L371 120 L371 146 Q378 142 381 134 Z" fill="#1A1A1A" />
	{/if}

	<!-- Face: eyebrows, eyes, and a smile or a big open grin -->
	{#each brows as d (d)}
		<path {d} fill="none" stroke={browColor(id)} stroke-width="2.5" stroke-linecap="round" />
	{/each}
	<ellipse cx="326" cy="150" rx="4" ry="5" fill="#1A1A1A" />
	<ellipse cx="354" cy="150" rx="4" ry="5" fill="#1A1A1A" />
	{#if cheering}
		<path d="M320 162 L360 162 Q358 182 340 182 Q322 182 320 162 Z" fill="#1A1A1A" />
		<path d="M323 163 L357 163 L356 168 L324 168 Z" fill="#FFFFFF" />
		<path d="M330 178 Q340 172 350 178 Q345 181 340 181 Q335 181 330 178 Z" fill="#C8414B" />
	{:else}
		<path
			d="M323 166 Q340 178 357 166"
			fill="none"
			stroke="#1A1A1A"
			stroke-width="2.5"
			stroke-linecap="round"
		/>
	{/if}

	<!-- A cap, or hair in the friend's color -->
	{#if isMe}
		<path
			d="M296 126 Q296 76 340 76 Q384 76 384 126 Z"
			fill="#7A1F2E"
			stroke="#4F1019"
			stroke-width="1"
		/>
		<line x1="340" y1="80" x2="340" y2="122" stroke="#5C1622" stroke-width="1.5" />
		<circle cx="340" cy="78" r="4" fill="#5C1622" />
		<ellipse cx="340" cy="128" rx="51" ry="10" fill="#661826" stroke="#4F1019" stroke-width="1" />
	{:else if hair}
		<path
			d="M298 146 L298 118 Q298 90 340 90 Q382 90 382 118 L382 146 L373 146 L372 124 Q340 114 308 124 L307 146 Z"
			fill={hair.fill}
			stroke={hair.stroke}
			stroke-width="1"
		/>
	{/if}

	{#if cheering}
		<!-- A gold crown, sitting on top -->
		<path
			d="M306 96 L304 58 L323 76 L340 46 L357 76 L376 58 L374 96 Z"
			fill="#F2CD37"
			stroke="#B8901A"
			stroke-width="1.5"
			stroke-linejoin="round"
		/>
		<rect
			x="305"
			y="84"
			width="70"
			height="13"
			rx="2"
			fill="#E0B92C"
			stroke="#B8901A"
			stroke-width="1"
		/>
		<circle cx="304" cy="56" r="4.5" fill="#F7DD6A" stroke="#B8901A" stroke-width="1" />
		<circle cx="340" cy="44" r="5" fill="#F7DD6A" stroke="#B8901A" stroke-width="1" />
		<circle cx="376" cy="56" r="4.5" fill="#F7DD6A" stroke="#B8901A" stroke-width="1" />
		<circle cx="340" cy="90" r="5" fill="#C8414B" stroke="#8E1F28" stroke-width="1" />
		<circle cx="319" cy="90" r="3.5" fill="#3B7DD8" stroke="#1F4F94" stroke-width="1" />
		<circle cx="361" cy="90" r="3.5" fill="#3B7DD8" stroke="#1F4F94" stroke-width="1" />
		<path d="M336 66 L340 58 L344 66 L340 74 Z" fill="#FFFFFF" opacity="0.7" />
	{/if}
</svg>
