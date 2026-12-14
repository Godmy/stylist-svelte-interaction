import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
export interface RecipeArcLetter extends ComputeIntersectAll<
	[
		{
			character: string;
			x: number;
			y: number;
			opacity?: number;
			rotation?: number;
			scale?: number;
			highlight?: number;
			class?: string;
		}
	]
> {}
