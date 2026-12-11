<script lang="ts">
	import TouchButtonFace from './TouchButtonFace.svelte';
	import {
		GRAB_BUTTONS,
		MOVE_BUTTONS,
		TOUCH_BUTTON_CLASS,
		type TouchButton
	} from '#lib/touch-controls.constants.ts';
</script>

{#snippet buttons(set: readonly TouchButton[], caption: string)}
	<div class="flex flex-col items-center gap-2">
		<div class="flex gap-3">
			{#each set as button (button.key)}
				<div
					class="{TOUCH_BUTTON_CLASS} size-14 text-sm"
					role="img"
					aria-label="{button.action} button"
				>
					<TouchButtonFace {button} />
				</div>
			{/each}
		</div>
		<span class="text-sm text-stone-500">{caption}</span>
	</div>
{/snippet}

<!--
	Pictures of the on-screen buttons (TouchControls.svelte), laid out as they are along the
	bottom of the screen: left and right on one side, dive and drop on the other. Shown in
	the Instructions on touchscreens instead of the keyboard guide.
-->
<div class="flex items-start justify-between gap-4" role="group" aria-label="Touch controls">
	{@render buttons(MOVE_BUTTONS, 'Hold to fly')}
	{@render buttons(GRAB_BUTTONS, 'Tap to dive or drop')}
</div>
