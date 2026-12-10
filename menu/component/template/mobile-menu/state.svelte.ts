import { MediaQuery } from 'svelte/reactivity';
import { cubicOut } from 'svelte/easing';
import type { RecipeMobileMenu } from '$stylist/menu/interface/recipe/mobile-menu';

/**
 * Behaviour of the full-screen phone menu: while it is open the page underneath neither
 * scrolls nor keeps focus; focus returns to the opener (the burger) on close.
 */
export function createMobileMenuState(getProps: () => RecipeMobileMenu) {
	const props = $derived(getProps());
	const reducedMotion = new MediaQuery('(prefers-reduced-motion: reduce)', false);
	// The sheet slides in from the left together with its wavy leading edge (past 100%, so
	// it starts off screen as well and clears it as the sheet arrives); slow enough to see
	// the waves come in.
	function slide(_node: Element) {
		return {
			duration: reducedMotion.current ? 0 : 420,
			easing: cubicOut,
			css: (t: number) =>
				`transform: translateX(calc(${t - 1} * (100% + var(--mobile-menu-edge-width, 8rem))))`
		};
	}
	let sheet = $state<HTMLElement | null>(null);

	function close() {
		if (props.onClose) props.onClose();
		else props.open = false;
	}

	$effect(() => {
		if (!props.open || !sheet) return;
		const previous = document.activeElement as HTMLElement | null;
		const root = document.documentElement;
		const overflow = root.style.overflow;
		root.style.overflow = 'hidden';
		sheet.focus();
		return () => {
			root.style.overflow = overflow;
			previous?.focus?.();
		};
	});

	return {
		get slide(): typeof slide {
			return slide;
		},
		get sheet(): typeof sheet {
			return sheet;
		},
		set sheet(value: typeof sheet) {
			sheet = value;
		},
		get close(): typeof close {
			return close;
		}
	};
}
export default createMobileMenuState;
