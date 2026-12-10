<script lang="ts">
	import type { RecipeMobileMenuFooter } from '$stylist/menu/interface/recipe/mobile-menu-footer';

	let { children, class: className, ...rest }: RecipeMobileMenuFooter = $props();
</script>

<div {...rest} class={['c-mobile-menu-footer', className]}>{@render children()}</div>

<style>
	:global {
		.c-mobile-menu-footer {
			flex-shrink: 0;
			padding: 0.5rem 0.75rem calc(0.5rem + env(safe-area-inset-bottom));
			border-top: var(--border-width-thin, 1px) solid var(--color-border-primary);
		}
	}
</style>
