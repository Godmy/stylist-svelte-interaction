import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

export interface RecipeAccordion extends ComputeIntersectAll<
	[
		HTMLAttributes<HTMLDivElement>,
		{
			children?: Snippet;
			defaultValue?: string;
			/** The open section, bindable; `null` closes them all. Pass it from the start (`null` for none open) to control the accordion; left out, it keeps its own state from `defaultValue`. */
			value?: string | null;
			class?: string;
		}
	]
> {}
