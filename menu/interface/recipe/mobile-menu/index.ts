import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';

/**
 * Full-screen phone menu: header (brand, back arrow, title tab), content and an optional footer.
 * It closes by the back arrow or by the consumer (e.g. after a menu item was chosen): no
 * scrim to tap and no Escape, as the sheet covers the whole screen.
 */
export interface RecipeMobileMenu extends ComputeIntersectAll<
	[
		Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
			open?: boolean;
			/** Accessible name of the dialog; defaults to «Menu». */
			label?: string;
			/** Accessible label of the back arrow; defaults to «Close menu». */
			closeLabel?: string;
			/**
			 * Called by the back arrow; without it `open` is reset (bind:open). A menu with
			 * inner screens steps back to its list here and closes only from the list.
			 */
			onClose?: () => void;
			brand?: Snippet;
			/** Text of the tab under the header: a greeting, the user's name or the open section. */
			title?: string;
			/** The title it is turning into, following a scroll (e.g. the next section of a list). */
			nextTitle?: string;
			/** How far the tab has turned from `title` to `nextTitle`, 0–1. */
			titleBlend?: number;
			children: Snippet;
			footer?: Snippet;
			/**
			 * A vertical BeachWater wave over the sheet's right edge, above its content: the
			 * crests washing onto the menu, kept while it is open; while it slides, its leading
			 * edge is the same sea mirrored, larger (crests to the right, `--mobile-menu-edge-width`, 8rem);
			 * true by default. Colours:
			 * foam `--mobile-menu-wave-back`, `--mobile-menu-wave-middle`, the sea up to the
			 * screen's edge `--mobile-menu-wave-front`; width `--mobile-menu-wave-width` (5rem);
			 * the sheet's own background: `--mobile-menu-background`.
			 */
			wave?: boolean;
		}
	]
> {}
