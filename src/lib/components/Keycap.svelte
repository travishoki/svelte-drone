<script lang="ts">
	type Props = {
		/** What's printed on the key, e.g. "A", "←" or "Space". */
		label: string;
		/** What it does, printed small underneath, e.g. "Drop". */
		action: string;
		/** How to read the key aloud, e.g. "Spacebar". */
		name: string;
		/** How wide the key is, in `em` of its label. */
		width: number;
		/** Whether the key does nothing right now, which fades it out. */
		disabled?: boolean;
	};

	let { label, action, name, width, disabled = false }: Props = $props();
</script>

<!--
	A keyboard key, drawn as a keycap: its letter, arrow or name, with what it does
	underneath in small capitals. Everything about it is in `em`, so it's as big as the text
	around it: set the font size where it's used. Faded out when it does nothing right now.
-->
<kbd
	class="inline-flex flex-col items-center rounded-[0.44em] border-[0.06em] border-b-[0.22em] border-stone-300 bg-stone-50 pt-[0.22em] pb-[0.33em] align-middle font-sans text-stone-800"
	class:opacity-40={disabled}
	style:width="{width}em"
	aria-label="{name}: {action}"
>
	<span class="leading-tight font-bold">{label}</span>
	<span class="text-[0.36em] font-semibold tracking-wide text-stone-500 uppercase">
		{action}
	</span>
</kbd>
