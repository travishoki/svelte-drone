import { describe as group, expect, it } from 'vitest';
import { BROWS, CAP_BROW_COLOR, HAIR_COLORS, OUTFITS } from './minifig.constants';
import { armTransform, browColor, browsFor, describe, hairFor, outfitFor } from './minifig.utils';

group('outfitFor', () => {
	it('puts the main character in the hoodie', () => {
		expect(outfitFor('me')).toBe(OUTFITS.hoodie);
	});

	it('puts every friend in the grey shirt', () => {
		for (const hair of ['red', 'black', 'blonde', 'brunette'] as const) {
			expect(outfitFor(hair)).toBe(OUTFITS.shirt);
		}
	});
});

group('hairFor', () => {
	it('gives the main character no hair, since they wear a cap', () => {
		expect(hairFor('me')).toBeUndefined();
	});

	it("gives a friend their hair color's colors", () => {
		expect(hairFor('blonde')).toBe(HAIR_COLORS.blonde);
	});
});

group('browsFor', () => {
	it('rests the eyebrows under the cap for the main character', () => {
		expect(browsFor('me', false)).toBe(BROWS.cap);
	});

	it('rests the eyebrows with hair for a friend', () => {
		expect(browsFor('red', false)).toBe(BROWS.hair);
	});

	it('raises the eyebrows when cheering, cap or hair', () => {
		expect(browsFor('me', true)).toBe(BROWS.raised);
		expect(browsFor('red', true)).toBe(BROWS.raised);
	});
});

group('browColor', () => {
	it('makes the main character’s eyebrows dark', () => {
		expect(browColor('me')).toBe(CAP_BROW_COLOR);
	});

	it("matches a friend's eyebrows to their hair", () => {
		expect(browColor('brunette')).toBe(HAIR_COLORS.brunette.brows);
	});
});

group('armTransform', () => {
	it('leaves the arms hanging when not cheering', () => {
		expect(armTransform(-1, false)).toBeUndefined();
		expect(armTransform(1, false)).toBeUndefined();
	});

	it('swings the arms up and out, mirrored, around their shoulders when cheering', () => {
		expect(armTransform(-1, true)).toBe('rotate(139 290 205)');
		expect(armTransform(1, true)).toBe('rotate(-139 390 205)');
	});
});

group('describe', () => {
	it('describes the main character', () => {
		expect(describe('me', false)).toBe('LEGO character in a maroon cap and hoodie');
	});

	it('describes a friend by their hair color', () => {
		expect(describe('red', false)).toBe('LEGO character with red hair in a grey shirt');
	});

	it('describes the crown and raised arms when cheering', () => {
		expect(describe('me', true)).toBe('LEGO character wearing a crown with arms raised in victory');
	});
});
