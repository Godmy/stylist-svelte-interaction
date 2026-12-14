import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
export interface RecipeLetterArcPath extends ComputeIntersectAll<
	[
		{
			points: {
				x: number;
				y: number;
			}[];
			width?: number;
			height?: number;
			progress?: number;
			class?: string;
		}
	]
> {}
