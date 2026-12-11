import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

/**
 * Top of a full-screen phone menu (strip height: `--mobile-menu-header-height`, 4rem by default; background: `--mobile-menu-header-background`, the menu's own by default): the brand on a strip, the back arrow, and a tab under the strip with the title (tab radius `--mobile-menu-tab-radius`; title font `--mobile-menu-title-font`, `--mobile-menu-title-size`, `--mobile-menu-title-weight`).
 */
export interface RecipeMobileMenuHeader extends ComputeIntersectAll<
	[
		Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
			/** The site's logo, centred on the strip. */
			brand?: Snippet;
			/** Text of the tab under the strip — a greeting, the user's name, the open section; no tab when absent. */
			title?: string;
			/** The title it is turning into, following a scroll (e.g. the next section of a list). */
			nextTitle?: string;
			/** How far the tab has turned from `title` to `nextTitle`, 0–1. */
			titleBlend?: number;
			/** Called by the back arrow: back to the menu's list, or closing it there. */
			onClose: () => void;
			/** Accessible label of the back arrow; defaults to «Close menu». */
			closeLabel?: string;
		}
	]
> {}
