<script lang="ts">
	import type { SVGAttributes } from 'svelte/elements';

	type Props = SVGAttributes<SVGSVGElement> & {
		/** The applicant number to show. */
		applicant: number;
		/** A name to show above the number, if any. */
		name?: string;
	};

	let { applicant, name, ...rest }: Props = $props();
</script>

<!--
	A white label across a character's chest. It uses the same viewBox as the character
	drawings, so laid on top of one at the same size it sits right on the shirt. Extra
	attributes (class, style) go on the <svg>.
-->
<svg
	xmlns="http://www.w3.org/2000/svg"
	viewBox="246 72 188 342"
	font-family="ui-sans-serif, system-ui, sans-serif"
	font-weight="800"
	text-anchor="middle"
	fill="#1A1A1A"
	{...rest}
>
	<rect x="292" y="206" width="96" height="84" rx="5" fill="#FFFFFF" stroke="#D4D4D4" />
	{#if name}
		<text x="340" y="234" font-size="28" textLength="76" lengthAdjust="spacingAndGlyphs">
			{name.toUpperCase()}
		</text>
		<text x="340" y="254" font-size="14" textLength="80" lengthAdjust="spacingAndGlyphs">
			APPLICANT
		</text>
		<text x="340" y="282" font-size="26">#{applicant}</text>
	{:else}
		<text x="340" y="234" font-size="16" textLength="84" lengthAdjust="spacingAndGlyphs">
			APPLICANT
		</text>
		<text x="340" y="278" font-size="40">#{applicant}</text>
	{/if}
</svg>
