import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
export interface RecipeWhaleSpout extends ComputeIntersectAll<
	[
		{
			/** Whale body tint. */
			tone?: string;
			/** Water spout tint. */
			spoutTone?: string;
			/** Render without the spouting animation. */
			still?: boolean;
			class?: string;
		}
	]
> {}
