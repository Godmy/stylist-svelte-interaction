import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { TokenIconName } from '$stylist/svg/type/alias/icon-name';
import type { TokenColorTone } from '$stylist/design-token/type/alias/color-tone';

export interface RecipeAtomicTierCard extends ComputeIntersectAll<
	[
		{
			/** Icon name for the floating badge. */
			icon: TokenIconName;
			/** Accent tone shared by the icon fill, card border and count. */
			accent?: TokenColorTone;
			/** Tier name, e.g. `"Atoms"`. */
			name: string;
			/** Short description of the tier. */
			description?: string;
			/** Count rendered prominently. */
			count?: number;
			/** Label shown under the count. */
			countLabel?: string;
			/** `animation-delay` forwarded to the floating icon. */
			delay?: string;
			class?: string;
		}
	]
> {}
