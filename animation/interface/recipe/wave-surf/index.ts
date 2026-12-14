import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
export interface RecipeWaveSurf extends ComputeIntersectAll<
	[
		{
			/** Wave tint. */
			tone?: string;
			/** Surfer silhouette tint. */
			riderTone?: string;
			/** Render without the breaking-wave animation. */
			still?: boolean;
			class?: string;
		}
	]
> {}
