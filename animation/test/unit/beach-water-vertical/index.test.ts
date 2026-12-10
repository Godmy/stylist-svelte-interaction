import { describe, expect, it } from 'vitest';
import { transformBeachWaterVertical } from '$stylist/animation/function/transform/beach-water-vertical';

describe('transformBeachWaterVertical', () => {
	it('turns a horizontal band into a vertical one with the water on the right', () => {
		expect(
			transformBeachWaterVertical('M-600 70 C-500 30 -420 30 -320 70 S-140 110 -40 70 V160 H-600 Z')
		).toBe('M 70 -600 C 30 -500 30 -420 70 -320 S 110 -140 70 -40 H160 V-600 Z');
	});

	it('mirrors it with flip: the water on the left, the crests to the right', () => {
		expect(
			transformBeachWaterVertical(
				'M-600 70 C-500 30 -420 30 -320 70 S-140 110 -40 70 V160 H-600 Z',
				true
			)
		).toBe('M 90 -600 C 130 -500 130 -420 90 -320 S 50 -140 90 -40 H0 V-600 Z');
	});

	it('carries the fill past the water-side edge by bleed', () => {
		expect(
			transformBeachWaterVertical('M-600 70 C-500 30 -420 30 -320 70 V160 H-600 Z', true, 4)
		).toBe('M 90 -600 C 130 -500 130 -420 90 -320 H-4 V-600 Z');
	});
});
