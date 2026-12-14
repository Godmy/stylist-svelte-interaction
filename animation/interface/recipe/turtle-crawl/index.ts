import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
export interface RecipeTurtleCrawl extends ComputeIntersectAll<
	[
		{
			/** Shell and body tint. */
			tone?: string;
			/** Render without the crawling animation. */
			still?: boolean;
			class?: string;
		}
	]
> {}
