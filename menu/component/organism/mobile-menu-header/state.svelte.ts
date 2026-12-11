import type { RecipeMobileMenuHeader } from '$stylist/menu/interface/recipe/mobile-menu-header';

export default function createMobileMenuHeaderState(getProps: () => RecipeMobileMenuHeader) {
	const props = $derived(getProps());
	// The two titles' own widths: while the tab turns from one to the next it widens or
	// narrows between them at the same pace, so its fillets never jump.
	let titleWidth = $state(0);
	let nextWidth = $state(0);
	const blend = $derived(props.nextTitle ? Math.min(1, Math.max(0, props.titleBlend ?? 0)) : 0);
	const blending = $derived(blend > 0);
	// One after the other, never both at once: the old name leaves in the first half of the
	// turn, the new one arrives in the second (2026-12-10, Dmitrii: no doubled titles).
	const leaving = $derived(Math.max(0, 1 - 2 * blend));
	const arriving = $derived(Math.max(0, 2 * blend - 1));
	const width = $derived(`${titleWidth + (nextWidth - titleWidth) * blend}px`);

	return {
		get titleWidth() {
			return titleWidth;
		},
		set titleWidth(value) {
			titleWidth = value;
		},
		get nextWidth() {
			return nextWidth;
		},
		set nextWidth(value) {
			nextWidth = value;
		},
		get blend() {
			return blend;
		},
		get blending() {
			return blending;
		},
		get leaving() {
			return leaving;
		},
		get arriving() {
			return arriving;
		},
		get width() {
			return width;
		}
	};
}
