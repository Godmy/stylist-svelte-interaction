import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
export interface RecipePalmSway extends ComputeIntersectAll<
	[
		{
			/** Silhouette color for trunk and fronds. */
			tone?: string;
			/** Mirror the illustration horizontally. */
			flip?: boolean;
			/** Render without the swaying animation. */
			still?: boolean;
			class?: string;
		}
	]
> {}
