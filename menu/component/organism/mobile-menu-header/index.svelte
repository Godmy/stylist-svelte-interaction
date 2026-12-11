<script lang="ts">
	// The strip is the brand's place in every phone menu: the logo in the middle on the
	// menu's own background (2026-12-10, Dmitrii: white, not tinted), the back arrow in the
	// top left corner (2026-12-10, Dmitrii: an arrow, not a cross). Under it hangs a tab of
	// the strip's colour with smooth curves on both sides, holding the title — a greeting,
	// the user's name or the open section (2026-12-10, Dmitrii).
	import Icon from '$stylist/svg/component/atom/icon/index.svelte';
	import createMobileMenuHeaderState from '$stylist/menu/component/organism/mobile-menu-header/state.svelte';
	import type { RecipeMobileMenuHeader } from '$stylist/menu/interface/recipe/mobile-menu-header';

	let {
		brand,
		title,
		nextTitle,
		titleBlend,
		onClose,
		closeLabel = 'Close menu',
		class: className,
		...rest
	}: RecipeMobileMenuHeader = $props();

	const state = createMobileMenuHeaderState(() => ({ title, nextTitle, titleBlend, onClose }));
</script>

<div {...rest} class={['c-mobile-menu-header', className]}>
	<div class="c-mobile-menu-header__strip">
		<span class="c-mobile-menu-header__brand">{@render brand?.()}</span>
		<button
			type="button"
			class="c-mobile-menu-header__close"
			aria-label={closeLabel}
			onclick={onClose}
		>
			<Icon name="back" size={24} aria-hidden="true" />
		</button>
	</div>
	{#if title}
		<p class="c-mobile-menu-header__tab">
			<!-- 2026-12-10 (Dmitrii): following a scroll, the title turns into the next one —
			     the old name goes up and fades, the new one comes up from below and shows; the
			     tab's width follows. -->
			<span
				class="c-mobile-menu-header__titles"
				class:c-mobile-menu-header__titles--blend={state.blending}
				style:width={state.blending ? state.width : undefined}
			>
				<span
					class="c-mobile-menu-header__title"
					bind:offsetWidth={state.titleWidth}
					style:opacity={state.blending ? state.leaving : undefined}
					style:translate={state.blending ? `-50% ${-state.blend * 1.3}em` : undefined}
					>{title}</span
				>
				{#if nextTitle}
					<span
						class="c-mobile-menu-header__title c-mobile-menu-header__title--next"
						aria-hidden="true"
						bind:offsetWidth={state.nextWidth}
						style:opacity={state.arriving}
						style:translate={`-50% ${(1 - state.blend) * 1.3}em`}>{nextTitle}</span
					>
				{/if}
			</span>
		</p>
	{/if}
</div>

<style>
	:global {
		.c-mobile-menu-header {
			flex-shrink: 0;
		}
		/* Back arrow | brand | an empty column of the same width: the brand stays centred.
		   The host matches its own app bar with --mobile-menu-header-height. */
		.c-mobile-menu-header__strip {
			display: grid;
			grid-template-columns: 3rem 1fr 3rem;
			align-items: center;
			box-sizing: border-box;
			min-height: calc(var(--mobile-menu-header-height, 4rem) + env(safe-area-inset-top));
			padding: env(safe-area-inset-top) 0 0;
			border-bottom: var(--border-width-thin, 1px) solid var(--color-border-primary);
			background: var(--mobile-menu-header-background, transparent);
		}
		.c-mobile-menu-header__brand {
			display: flex;
			grid-column: 2;
			grid-row: 1;
			justify-self: center;
			line-height: 0;
		}
		.c-mobile-menu-header__close {
			display: grid;
			grid-column: 1;
			grid-row: 1;
			place-items: center;
			width: 3rem;
			height: 3rem;
			padding: 0;
			border: 0;
			border-radius: 999px;
			background: none;
			color: var(--color-text-primary);
			cursor: pointer;
		}
		.c-mobile-menu-header__close:hover,
		.c-mobile-menu-header__close:focus-visible {
			background: color-mix(in srgb, var(--color-text-primary) 8%, transparent);
		}
		/* The tab: the strip's colour hanging under its middle; concave fillets of radius
		   --mobile-menu-tab-radius join its sides to the strip's hairline, which runs on
		   around the tab. Title font: --mobile-menu-title-font / -size. */
		.c-mobile-menu-header__tab {
			--tab-r: var(--mobile-menu-tab-radius, 1rem);
			--tab-line: var(--color-border-primary);
			--tab-fill: var(--mobile-menu-header-background, var(--color-background-raised, #fff));
			position: relative;
			box-sizing: border-box;
			width: fit-content;
			max-width: calc(100% - 2 * var(--tab-r) - 1.5rem);
			margin: calc(-1 * var(--border-width-thin, 1px)) auto 0;
			padding: 0.125rem 1.5rem 0.5rem;
			border: var(--border-width-thin, 1px) solid var(--tab-line);
			border-top: 0;
			border-radius: 0 0 var(--tab-r) var(--tab-r);
			background: var(--tab-fill);
			color: var(--color-text-primary);
			font-family: var(--mobile-menu-title-font, inherit);
			font-size: var(--mobile-menu-title-size, 1.25rem);
			font-weight: var(--mobile-menu-title-weight, 400);
			line-height: 1.3;
			text-align: center;
		}
		.c-mobile-menu-header__tab::before,
		.c-mobile-menu-header__tab::after {
			content: '';
			position: absolute;
			top: 0;
			width: calc(var(--tab-r) + var(--border-width-thin, 1px));
			height: var(--tab-r);
			pointer-events: none;
		}
		.c-mobile-menu-header__tab::before {
			right: calc(100% - var(--border-width-thin, 1px));
			background: radial-gradient(
				circle at 0 100%,
				transparent calc(var(--tab-r) - var(--border-width-thin, 1px)),
				var(--tab-line) calc(var(--tab-r) - var(--border-width-thin, 1px)) var(--tab-r),
				var(--tab-fill) var(--tab-r)
			);
		}
		.c-mobile-menu-header__tab::after {
			left: calc(100% - var(--border-width-thin, 1px));
			background: radial-gradient(
				circle at 100% 100%,
				transparent calc(var(--tab-r) - var(--border-width-thin, 1px)),
				var(--tab-line) calc(var(--tab-r) - var(--border-width-thin, 1px)) var(--tab-r),
				var(--tab-fill) var(--tab-r)
			);
		}
		.c-mobile-menu-header__titles {
			position: relative;
			display: block;
		}
		.c-mobile-menu-header__titles--blend {
			height: 1.3em;
			margin-inline: auto;
			/* The names slide in and out of the tab, not over the strip; sideways they keep
			   their whole length while the tab narrows or widens. */
			overflow-x: visible;
			overflow-y: clip;
		}
		.c-mobile-menu-header__title {
			display: inline-block;
			max-width: 100%;
			overflow: hidden;
			text-overflow: ellipsis;
			white-space: nowrap;
			vertical-align: top;
		}
		/* While turning, both names sit centred on top of each other. */
		.c-mobile-menu-header__titles--blend .c-mobile-menu-header__title,
		.c-mobile-menu-header__title--next {
			position: absolute;
			top: 0;
			left: 50%;
			max-width: none;
		}
		.c-mobile-menu-header__title--next {
			opacity: 0;
			pointer-events: none;
		}
	}
</style>
