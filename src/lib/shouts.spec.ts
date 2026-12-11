import { describe, expect, it } from 'vitest';
import { SHOUT_DURATION } from './message.constants';
import { BAD_CHOICE_SAYINGS, GOOD_CHOICE_SAYINGS, HIRED_SAYING } from './sayings.constants';
import { Shouts } from './shouts.svelte';

describe('Shouts', () => {
	it('starts with no message up', () => {
		expect(new Shouts().current).toBeNull();
	});

	it('pops up a message for the usual time unless told otherwise', () => {
		const shouts = new Shouts();
		shouts.say('Hello', 'good');
		expect(shouts.current).toMatchObject({ text: 'Hello', tone: 'good', duration: SHOUT_DURATION });
		shouts.say('Bye', 'bad', 500);
		expect(shouts.current).toMatchObject({ text: 'Bye', tone: 'bad', duration: 500 });
	});

	it('gives each message a new id, even the same text twice', () => {
		const shouts = new Shouts();
		shouts.say('Nice!', 'good');
		const first = shouts.current?.id;
		shouts.say('Nice!', 'good');
		expect(shouts.current?.id).not.toBe(first);
	});

	it('hides a message once its time is up', () => {
		const shouts = new Shouts();
		shouts.say('Nice!', 'good');
		shouts.hide(shouts.current!.id);
		expect(shouts.current).toBeNull();
	});

	it("doesn't hide a newer message when an older one's time is up", () => {
		const shouts = new Shouts();
		shouts.say('First', 'good');
		const first = shouts.current!.id;
		shouts.say('Second', 'bad');
		shouts.hide(first);
		expect(shouts.current?.text).toBe('Second');
	});

	it('says "Hired!" in green', () => {
		const shouts = new Shouts();
		shouts.hired();
		expect(shouts.current).toMatchObject({ text: HIRED_SAYING, tone: 'good' });
	});

	it('cheers a good choice in green, never the same saying twice in a row', () => {
		const shouts = new Shouts(() => 0);
		const said: string[] = [];
		for (let i = 0; i < 4; i++) {
			shouts.goodChoice();
			expect(shouts.current?.tone).toBe('good');
			expect(GOOD_CHOICE_SAYINGS).toContain(shouts.current?.text);
			said.push(shouts.current!.text);
		}
		for (let i = 1; i < said.length; i++) expect(said[i]).not.toBe(said[i - 1]);
	});

	it('scolds a bad choice in red, never the same saying twice in a row', () => {
		const shouts = new Shouts(() => 0);
		const said: string[] = [];
		for (let i = 0; i < 4; i++) {
			shouts.badChoice();
			expect(shouts.current?.tone).toBe('bad');
			expect(BAD_CHOICE_SAYINGS).toContain(shouts.current?.text);
			said.push(shouts.current!.text);
		}
		for (let i = 1; i < said.length; i++) expect(said[i]).not.toBe(said[i - 1]);
	});
});
