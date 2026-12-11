import {
	CHARACTER_DROP,
	CHARACTER_GAP,
	CHARACTER_HEIGHT,
	CHARACTER_WIDTH,
	FRIEND_SPACING,
	PEDESTAL_CENTER,
	TARGET_DRAWING_UNIT,
	TRASH_BODY,
	TRASH_DROP,
	TRASH_HEIGHT,
	TRASH_SINK,
	PEDESTAL_WIDTH,
	TRASH_CENTER,
	TRASH_WIDTH,
	TARGET_DRAWING_CENTER,
	TARGET_GROUND
} from './layout.constants';
import type { Placement } from './lego-friend.utils';
import type { Character, CharacterId, Target } from './scene.svelte';

/**
 * The character standing closest to sideways position `x`, or `undefined` if nobody's
 * within `reach` of it. Positions are measured from the center of the screen.
 */
export function characterUnder<T extends { x: number }>(
	characters: readonly T[],
	x: number,
	reach: number
): T | undefined {
	let closest: T | undefined;
	for (const character of characters) {
		const distance = Math.abs(character.x - x);
		if (distance <= reach && (!closest || distance < Math.abs(closest.x - x))) {
			closest = character;
		}
	}
	return closest;
}

/**
 * How far the ground's bricks are shifted right, in bricks, so every character stands in
 * the middle of a brick of its own. The characters are spaced a brick apart around the
 * middle of the screen: an odd number of them puts one right in the middle, so a brick is
 * centered there (no shift); an even number straddles the middle, so a seam goes there
 * (half a brick). Either way the ground is the same on both sides, and its studs, which
 * the trash can and pedestal line up with, don't move.
 */
export function groundShift(characterCount: number) {
	return characterCount % 2 === 1 ? 0 : 0.5;
}

/**
 * Where the middle of the trash can is, in pixels from the center of the screen (it's on
 * the left, so negative): on the brick past the first character's, the left edge of its bottom
 * on that brick's left seam. A character thrown away drops in here.
 */
export function trashX(unit: number) {
	return -TRASH_CENTER * unit;
}

/**
 * Moves a falling object along by `seconds`. `height` is how far above the ground it is
 * (in pixels, so it falls toward 0) and `speed` how fast it's falling; `gravity` speeds it
 * up. Returns the new height and speed, stopping at the ground.
 */
export function fall(height: number, speed: number, gravity: number, seconds: number) {
	const nextSpeed = speed + gravity * seconds;
	const nextHeight = height - nextSpeed * seconds;
	return nextHeight <= 0 ? { height: 0, speed: 0 } : { height: nextHeight, speed: nextSpeed };
}

/**
 * Where a hired character stands on the pedestal, in pixels from the center of the screen
 * (it's on the right, so positive): the middle of its top, on the brick past the last character's,
 * with the right edge of the pedestal's base on that brick's right seam.
 */
export function pedestalX(unit: number) {
	return PEDESTAL_CENTER * unit;
}

/**
 * Whether sideways position `x` (pixels from the center) is over the trash can, which
 * counts from edge to edge of the can.
 */
export function isOverTrash(x: number, unit: number) {
	return Math.abs(x - trashX(unit)) <= (TRASH_WIDTH * unit) / 2;
}

/**
 * Whether sideways position `x` (pixels from the center) is over the pedestal, which
 * counts from edge to edge of its drawing, base included.
 */
export function isOverPedestal(x: number, unit: number) {
	return Math.abs(x - pedestalX(unit)) <= (PEDESTAL_WIDTH * unit) / 2;
}

/**
 * The characters at the start, each in its spot, all standing still on the ground. They're
 * numbered as applicants from 1, left to right.
 */
export function lineUp(placements: readonly Placement[]): Character[] {
	const leftToRight = [...placements].sort((a, b) => a.slot - b.slot);
	return placements.map(({ id, slot }) => ({
		id,
		applicant: leftToRight.findIndex((placement) => placement.id === id) + 1,
		x: slot * FRIEND_SPACING,
		standsOn: 'ground' as const,
		offset: 0,
		height: 0,
		speed: 0,
		tilt: 0
	}));
}

/**
 * How far something hanging from the drone swings as the drone tips by `tilt` degrees around
 * its middle. `offset` is how far right of the drone's middle it hangs and `depth` how far
 * below the drone's middle, both in pixels with the drone level. Returns how many pixels to
 * move it by from where it would hang if the drone were level.
 */
export function swingWith(offset: number, depth: number, tilt: number) {
	const radians = (tilt * Math.PI) / 180;
	const cos = Math.cos(radians);
	const sin = Math.sin(radians);
	return { x: offset * cos - depth * sin, y: offset * sin + depth * cos - depth };
}

/** A CSS transform that moves something by `x` and `y` pixels, then tips it by `tilt` degrees. */
export function moveAndTilt(x: number, y: number, tilt: number) {
	return `translate(${x}px, ${y}px) rotate(${tilt}deg)`;
}

/**
 * A CSS clip-path that hides the part of a character below the ground, so one sinking into
 * the trash can doesn't poke out under it. `height` is how far the character is above where
 * it'll come to rest, and `sink` how far below the ground that is, both in pixels.
 */
export function clipBelowGround(height: number, sink: number) {
	const below = Math.max(0, sink - height);
	return below > 0 ? `inset(0 0 ${below}px 0)` : 'none';
}

/** How far past a character's box the clip in trashClip reaches, in pixels, so it never cuts off anything above the can. */
const CLIP_REACH = 10000;

/**
 * A CSS clip-path for a character dropped in the trash can, so it looks like it's inside:
 * above the can's body it's all there (it's still falling in), and from there down only
 * what's within the can's outline shows, so its hands don't poke out past the can's
 * narrowing sides. `height` is how far the character is above where it'll come to rest
 * and `offset` how far it still has to slide sideways, both in pixels, as in Character;
 * `unit` is pixels per brick. The polygon is in the character's own box, which moves with
 * it.
 */
export function trashClip(height: number, offset: number, unit: number) {
	// Where the character's box is, in bricks: its left edge from the middle of the can,
	// and its top from the line the page lays things out from.
	const boxLeft = offset / unit - CHARACTER_WIDTH / 2;
	const boxTop = CHARACTER_GAP + CHARACTER_DROP + TRASH_SINK - height / unit;
	// The top of the can's drawing on that same line (see TRASH_TOP in +page.svelte).
	const canTop = CHARACTER_GAP + CHARACTER_HEIGHT - TRASH_HEIGHT + TRASH_DROP;
	const toX = (x: number) => ((x - TARGET_DRAWING_CENTER) * TARGET_DRAWING_UNIT - boxLeft) * unit;
	const toY = (y: number) => (canTop + y * TARGET_DRAWING_UNIT - boxTop) * unit;
	// The body's sides, from its top edge down to where it stands on the ground
	// (TARGET_GROUND), so nothing shows below the can either.
	const { topY, topLeft, topRight, bottomY, bottomLeft, bottomRight } = TRASH_BODY;
	const along = (top: number, bottom: number, y: number) =>
		top + ((bottom - top) * (y - topY)) / (bottomY - topY);
	const point = (x: number, y: number) => `${x.toFixed(2)}px ${y.toFixed(2)}px`;
	const width = CHARACTER_WIDTH * unit;
	return `polygon(${[
		point(-CLIP_REACH, -CLIP_REACH),
		point(width + CLIP_REACH, -CLIP_REACH),
		point(width + CLIP_REACH, toY(topY)),
		point(toX(topRight), toY(topY)),
		point(toX(along(topRight, bottomRight, TARGET_GROUND)), toY(TARGET_GROUND)),
		point(toX(along(topLeft, bottomLeft, TARGET_GROUND)), toY(TARGET_GROUND)),
		point(toX(topLeft), toY(topY)),
		point(-CLIP_REACH, toY(topY))
	].join(', ')})`;
}

/** Whether a character can be thrown in the trash: anyone but the main character. */
export function isTrashable(id: CharacterId) {
	return id !== 'me';
}

/** Whether a character has been hired: it has landed on top of the pedestal. */
export function isHired(character: Pick<Character, 'standsOn' | 'height'>) {
	return character.standsOn === 'pedestal' && character.height === 0;
}

/** Whether a character has been thrown away: it has sunk all the way into the trash can. */
export function isThrownAway(character: Pick<Character, 'standsOn' | 'height'>) {
	return character.standsOn === 'trash' && character.height === 0;
}

/**
 * Whether a character has ended up where it belongs: the main character hired on the
 * pedestal, or a friend thrown away in the trash can.
 */
export function isPlaced(character: Pick<Character, 'id' | 'standsOn' | 'height'>) {
	if (isHireable(character.id)) return isHired(character);
	return isThrownAway(character);
}

/**
 * Whether a target takes this character: the trash can takes anyone but the main
 * character, and the pedestal only the main character.
 */
export function accepts(target: Target, id: CharacterId) {
	if (target === 'trash') return isTrashable(id);
	return isHireable(id);
}

/** Whether a character can be hired, which puts them on the pedestal: only the main character. */
export function isHireable(id: CharacterId) {
	return id === 'me';
}
