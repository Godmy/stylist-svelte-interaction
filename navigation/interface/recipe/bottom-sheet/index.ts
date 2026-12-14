import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { Snippet } from 'svelte';
export interface RecipeBottomSheet extends ComputeIntersectAll<
	[
		{
			open?: boolean;
			title?: string;
			closable?: boolean;
			onClose?: () => void;
			children?: Snippet;
			actions?: Snippet;
		}
	]
> {}
