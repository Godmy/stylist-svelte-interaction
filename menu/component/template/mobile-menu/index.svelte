<script lang="ts">
	// One phone menu for every app: header (brand, back arrow, title tab), content, footer.
	import MobileMenuHeader from '$stylist/menu/component/organism/mobile-menu-header/index.svelte';
	import MobileMenuContent from '$stylist/menu/component/organism/mobile-menu-content/index.svelte';
	import MobileMenuFooter from '$stylist/menu/component/organism/mobile-menu-footer/index.svelte';
	import BeachWater from '$stylist/animation/component/atom/beach-water/index.svelte';
	import type { RecipeMobileMenu } from '$stylist/menu/interface/recipe/mobile-menu';
	import createMobileMenuState from '$stylist/menu/component/template/mobile-menu/state.svelte';

	let {
		open = $bindable(false),
		label = 'Menu',
		closeLabel = 'Close menu',
		onClose,
		brand,
		title,
		nextTitle,
		titleBlend,
		children,
		footer,
		wave = true,
		class: className,
		...rest
	}: RecipeMobileMenu = $props();

	const state = createMobileMenuState(() => ({
		get open() {
			return open;
		},
		set open(value) {
			open = value;
		},
		onClose,
		children
	}));
	const slide = state.slide;
</script>

{#if open}
	<div
		{...rest}
		bind:this={state.sheet}
		class={['c-mobile-menu', className]}
		role="dialog"
		aria-modal="true"
		aria-label={label}
		tabindex="-1"
		transition:slide
	>
		<MobileMenuHeader {brand} {title} {nextTitle} {titleBlend} {closeLabel} onClose={state.close} />
		<MobileMenuContent>{@render children()}</MobileMenuContent>
		{#if footer}<MobileMenuFooter>{@render footer()}</MobileMenuFooter>{/if}
		{#if wave}
			<!-- 2026-12-10 (Dmitrii): two waves. Open: strong waves on the sheet's right edge,
			     above everything, the sea washing onto the menu (crests to the left); the sheet
			     keeps the full width. Sliding: also the wavy leading edge below. The leading wave
			     lies over the other one and its sea reaches past their common edge (frontBleed),
			     where the other's sea always is: no light seam. The open menu's sea is 3px wide at
			     its narrowest (2026-12-10, Dmitrii). -->
			<BeachWater
				class="c-mobile-menu__wave"
				orientation="vertical"
				waveStart={0.454}
				amplitude={49}
				layerOffset={26}
				backColor="var(--mobile-menu-wave-back, color-mix(in srgb, var(--color-primary-500, #14b8a6) 35%, #fff))"
				middleColor="var(--mobile-menu-wave-middle, color-mix(in srgb, var(--color-primary-500, #14b8a6) 65%, #fff))"
				frontColor="var(--mobile-menu-wave-front, var(--color-primary-500, #14b8a6))"
			/>
			<!-- The leading edge while sliding: the same sea, its crests to the right, larger
			     than the open menu's waves (2026-12-10, Dmitrii); past 100%, so off screen once
			     the menu is open. -->
			<BeachWater
				class="c-mobile-menu__edge"
				orientation="vertical"
				flip
				frontBleed={2}
				waveStart={0.3}
				amplitude={80}
				layerOffset={30}
				backColor="var(--mobile-menu-wave-back, color-mix(in srgb, var(--color-primary-500, #14b8a6) 35%, #fff))"
				middleColor="var(--mobile-menu-wave-middle, color-mix(in srgb, var(--color-primary-500, #14b8a6) 65%, #fff))"
				frontColor="var(--mobile-menu-wave-front, var(--color-primary-500, #14b8a6))"
			/>
		{/if}
	</div>
{/if}

<style>
	:global {
		.c-mobile-menu {
			position: fixed;
			inset: 0;
			z-index: var(--z-index-modal, 1400);
			display: flex;
			flex-direction: column;
			background: var(
				--mobile-menu-background,
				var(--color-background-raised, var(--color-background-primary))
			);
			color: var(--color-text-primary);
			outline: none;
		}
		/* 2026-12-10 (Dmitrii): content growing past the screen (an accordion section
		   opening) must not narrow it — the scrollbar's room is kept from the start
		   (0 with the overlay scrollbars of phones). Only on the element that scrolls: an
		   Activity inside scrolls itself, and a second gutter would push its bar off the edge. */
		.c-mobile-menu .c-mobile-menu-content:not(:has(.c-activity__content)),
		.c-mobile-menu .c-activity__content {
			scrollbar-gutter: stable;
		}
		/* On top of everything in the sheet, along its right edge: it comes in as the sheet's
		   leading edge and stays on the right while the menu is open; taps pass through to
		   the items under it. */
		.c-mobile-menu__edge {
			position: absolute;
			inset-block: 0;
			/* Over the sheet's wave by 1px plus the front's bleed: no seam between them. */
			inset-inline-start: calc(100% - 1px);
			z-index: 10000;
			--beach-water-width: var(--mobile-menu-edge-width, 8rem);
			pointer-events: none;
		}
		.c-mobile-menu__wave {
			position: absolute;
			inset-block: 0;
			inset-inline-end: 0;
			z-index: 9999;
			--beach-water-width: var(--mobile-menu-wave-width, 5rem);
			pointer-events: none;
		}
	}
</style>
