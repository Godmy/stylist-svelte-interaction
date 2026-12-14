import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { TokenIconName } from '$stylist/svg/type/alias/icon-name';
export interface RecipeToolButton extends ComputeIntersectAll<
	[
		{
			active?: boolean;
			tool?: string;
			icon?: TokenIconName;
			label?: string;
			onClick?: (tool: string) => void;
			class?: string;
		}
	]
> {}
