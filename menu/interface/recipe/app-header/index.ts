import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { Snippet } from 'svelte';
export interface RecipeAppHeader extends ComputeIntersectAll<
	[
		{
			class?: string;
			brand: string;
			brandHref?: string;
			navLinks?: {
				href: string;
				label: string;
				active?: boolean;
			}[];
			trailing?: Snippet;
		}
	]
> {}
