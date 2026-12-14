import { describe, expect, it } from 'vitest';
import { checkStructuredTextBlock } from '$stylist/input/function/check/structured-text-block';

describe('checkStructuredTextBlock', () => {
	const block = {
		id: 'a',
		title: 'A',
		required: true,
		minLength: 5,
		maxLength: 20,
		words: ['Today'],
		stopWords: ['best']
	};

	it('passes a text that meets every rule', () => {
		expect(
			checkStructuredTextBlock(block, '  Order today, save time ').every((check) => check.ok)
		).toBe(false);
		expect(checkStructuredTextBlock(block, 'Order today').map((check) => check.ok)).toEqual([
			true,
			true,
			true,
			true,
			true
		]);
	});

	it('reports each failing rule with its subject', () => {
		expect(checkStructuredTextBlock(block, ' ')).toEqual([
			{ kind: 'required', ok: false, subject: '' },
			{ kind: 'minLength', ok: false, subject: '5' },
			{ kind: 'maxLength', ok: true, subject: '20' },
			{ kind: 'word', ok: false, subject: 'Today' },
			{ kind: 'stopWord', ok: true, subject: 'best' }
		]);
		expect(checkStructuredTextBlock(block, 'The BEST offer today')[4].ok).toBe(false);
	});

	it('has no checks for a free block', () => {
		expect(checkStructuredTextBlock({ id: 'b', title: 'B' }, 'anything')).toEqual([]);
	});
});
