import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

/** Bottom of a full-screen phone menu: account rows above the safe area, always in view. */
export interface RecipeMobileMenuFooter extends ComputeIntersectAll<
	[Omit<HTMLAttributes<HTMLDivElement>, 'children'> & { children: Snippet }]
> {}
