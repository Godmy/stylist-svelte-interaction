import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
export interface RecipeTextInputDialog extends ComputeIntersectAll<
	[
		{
			open?: boolean;
			title?: string;
			path?: string;
			value?: string;
			loading?: boolean;
			saving?: boolean;
			error?: string;
			placeholder?: string;
			rows?: number;
			onClose?: () => void;
			onSave?: () => void;
			class?: string;
		}
	]
> {}
