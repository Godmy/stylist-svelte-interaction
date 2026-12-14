import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
export interface RecipeBeachWater extends ComputeIntersectAll<
	[
		{
			/** Legacy water tint. Used as the back layer when layer colors are not provided. */
			tone?: string;
			/** Back wave layer color. */
			backColor?: string;
			/** Middle wave layer color. */
			middleColor?: string;
			/** Front wave layer color. */
			frontColor?: string;
			/** Fraction of the SVG height where the first wave layer starts. */
			waveStart?: number;
			/** Wave height in SVG units. */
			amplitude?: number;
			/** Vertical spacing between wave layers in SVG units. */
			layerOffset?: number;
			/**
			 * `horizontal` (default): water below a crest across the element. `vertical`: water on
			 * the right, its crests washing to the left (about two over its height) and the layers
			 * drifting up and down — the surf on the edge of a panel to its left
			 * (`--beach-water-width`).
			 */
			orientation?: 'horizontal' | 'vertical';
			/** `vertical` only: water on the left, the crests to the right. */
			flip?: boolean;
			/**
			 * `vertical` only: the front layer reaches this many SVG units past the water-side edge,
			 * over the surface it joins, so the layers behind it leave no light seam there.
			 */
			frontBleed?: number;
			/** Render without the lapping animation. */
			still?: boolean;
			class?: string;
		}
	]
> {}
