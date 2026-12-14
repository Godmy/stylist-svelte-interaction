import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { TokenIconName } from '$stylist/svg/type/alias/icon-name';
import type { TokenColorTone } from '$stylist/design-token/type/alias/color-tone';

export interface RecipeFloatingIcon extends ComputeIntersectAll<
	[
		{
			/** Icon name from the svg registry. */
			icon: TokenIconName;
			/** Semantic accent tone driving the gradient fill. */
			accent?: TokenColorTone;
			/** CSS `animation-delay` value, e.g. `"0.1s"`. */
			delay?: string;
			/** Render without the floating animation. */
			still?: boolean;
			class?: string;
		}
	]
> {}
