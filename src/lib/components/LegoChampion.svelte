<script lang="ts">
	import type { SVGAttributes } from 'svelte/elements';

	let { ...rest }: SVGAttributes<SVGSVGElement> = $props();
</script>

<!--
	The main character once hired: the same maroon cap and hoodie, now with a gold crown, a
	big grin and both arms raised in victory. It uses the same viewBox as the regular drawing
	so the two line up exactly; the crown and raised hands reach past the top and sides, which
	stay visible. Extra attributes (class, style) go on the <svg>.
-->
<svg
	xmlns="http://www.w3.org/2000/svg"
	viewBox="246 72 188 342"
	role="img"
	style:overflow="visible"
	{...rest}
>
	<title>LEGO character wearing a crown with arms raised in victory</title>
	<!-- Legs and hips -->
	<rect x="280" y="318" width="58" height="82" rx="2" fill="#1E3354" stroke="#121F33" />
	<rect x="342" y="318" width="58" height="82" rx="2" fill="#1E3354" stroke="#121F33" />
	<rect x="278" y="390" width="62" height="20" rx="3" fill="#1A1A1A" stroke="#000" />
	<rect x="340" y="390" width="62" height="20" rx="3" fill="#1A1A1A" stroke="#000" />
	<rect x="278" y="304" width="124" height="15" rx="2" fill="#16263F" stroke="#121F33" />

	<!-- Arms, swung up from the shoulders, behind the body -->
	<g transform="rotate(139 290 205)">
		<path
			d="M294 200 L270 206 Q259 210 257 222 L250 286 L274 288 L286 236 Z"
			fill="#7A1F2E"
			stroke="#4F1019"
		/>
		<circle cx="262" cy="299" r="12" fill="#F2CD37" stroke="#C9A21C" />
		<circle cx="262" cy="301" r="5" fill="#D9B22A" />
	</g>
	<g transform="rotate(-139 390 205)">
		<path
			d="M386 200 L410 206 Q421 210 423 222 L430 286 L406 288 L394 236 Z"
			fill="#7A1F2E"
			stroke="#4F1019"
		/>
		<circle cx="418" cy="299" r="12" fill="#F2CD37" stroke="#C9A21C" />
		<circle cx="418" cy="301" r="5" fill="#D9B22A" />
	</g>

	<!-- Hoodie -->
	<path d="M292 195 L388 195 L402 305 L278 305 Z" fill="#7A1F2E" stroke="#4F1019" />
	<path d="M297 264 L383 264 L388 298 L292 298 Z" fill="#661826" stroke="#4F1019" />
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

	<!-- Head, with raised eyebrows and a big open grin -->
	<rect x="327" y="182" width="26" height="15" fill="#F2CD37" stroke="#C9A21C" />
	<rect x="302" y="108" width="76" height="78" rx="14" fill="#F2CD37" stroke="#C9A21C" />
	<path d="M299 120 L309 120 L309 146 Q302 142 299 134 Z" fill="#1A1A1A" />
	<path d="M381 120 L371 120 L371 146 Q378 142 381 134 Z" fill="#1A1A1A" />
	<path
		d="M318 136 Q326 130 334 136"
		fill="none"
		stroke="#1A1A1A"
		stroke-width="2.5"
		stroke-linecap="round"
	/>
	<path
		d="M346 136 Q354 130 362 136"
		fill="none"
		stroke="#1A1A1A"
		stroke-width="2.5"
		stroke-linecap="round"
	/>
	<ellipse cx="326" cy="150" rx="4" ry="5" fill="#1A1A1A" />
	<ellipse cx="354" cy="150" rx="4" ry="5" fill="#1A1A1A" />
	<path d="M320 162 L360 162 Q358 182 340 182 Q322 182 320 162 Z" fill="#1A1A1A" />
	<path d="M323 163 L357 163 L356 168 L324 168 Z" fill="#FFFFFF" />
	<path d="M330 178 Q340 172 350 178 Q345 181 340 181 Q335 181 330 178 Z" fill="#C8414B" />

	<!-- Cap -->
	<path d="M296 126 Q296 76 340 76 Q384 76 384 126 Z" fill="#7A1F2E" stroke="#4F1019" />
	<line x1="340" y1="80" x2="340" y2="122" stroke="#5C1622" stroke-width="1.5" />
	<ellipse cx="340" cy="128" rx="51" ry="10" fill="#661826" stroke="#4F1019" />

	<!-- Crown, sitting on the cap -->
	<path
		d="M306 96 L304 58 L323 76 L340 46 L357 76 L376 58 L374 96 Z"
		fill="#F2CD37"
		stroke="#B8901A"
		stroke-width="1.5"
		stroke-linejoin="round"
	/>
	<rect x="305" y="84" width="70" height="13" rx="2" fill="#E0B92C" stroke="#B8901A" />
	<circle cx="304" cy="56" r="4.5" fill="#F7DD6A" stroke="#B8901A" />
	<circle cx="340" cy="44" r="5" fill="#F7DD6A" stroke="#B8901A" />
	<circle cx="376" cy="56" r="4.5" fill="#F7DD6A" stroke="#B8901A" />
	<circle cx="340" cy="90" r="5" fill="#C8414B" stroke="#8E1F28" />
	<circle cx="319" cy="90" r="3.5" fill="#3B7DD8" stroke="#1F4F94" />
	<circle cx="361" cy="90" r="3.5" fill="#3B7DD8" stroke="#1F4F94" />
	<path d="M336 66 L340 58 L344 66 L340 74 Z" fill="#FFFFFF" opacity="0.7" />
</svg>
