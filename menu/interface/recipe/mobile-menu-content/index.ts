import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

/** Middle of a full-screen phone menu: takes the remaining height and scrolls on its own. */
export interface RecipeMobileMenuContent extends ComputeIntersectAll<
	[Omit<HTMLAttributes<HTMLDivElement>, 'children'> & { children: Snippet }]
> {}
