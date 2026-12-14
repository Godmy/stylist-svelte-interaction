import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
export interface RecipeTimePicker extends ComputeIntersectAll<
	[
		{
			value?: string;
			disabled?: boolean;
			class?: string;
			showSeconds?: boolean;
			step?: number;
			onChange?: (time: string) => void;
			onValueChange?: (time: string) => void;
		}
	]
> {}
