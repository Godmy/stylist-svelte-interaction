import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { InputStructuredTextBlock } from '$stylist/input/type/object/structured-text-block';

/** Text written block by block after a formula, with live checks per block and a total. */
export interface RecipeStructuredTextEditor extends ComputeIntersectAll<
	[
		{
			/** Blocks in the order of the formula. */
			blocks: InputStructuredTextBlock[];
			/** Initial texts by block id. */
			values?: Record<string, string>;
			/** Called with all texts after every edit. */
			onchange?: (values: Record<string, string>) => void;
			/** Accessible name of the editor. */
			label?: string;
			class?: string;
		}
	]
> {}
