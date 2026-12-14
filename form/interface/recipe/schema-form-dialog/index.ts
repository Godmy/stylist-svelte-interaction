import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
export interface RecipeSchemaFormDialog extends ComputeIntersectAll<
	[
		{
			isOpen: boolean;
			mode: 'create' | 'edit';
			title: string;
			subtitle?: string;
			fields: {
				name: string;
				type: string;
				nullable: boolean;
				primaryKey: boolean;
				default: string | null;
			}[];
			initialData?: Record<string, unknown>;
			onClose: () => void;
			onSave: (data: Record<string, unknown>) => Promise<void>;
		}
	]
> {}
