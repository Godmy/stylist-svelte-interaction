<script lang="ts">
	import type { RecipeMobileMenuContent } from '$stylist/menu/interface/recipe/mobile-menu-content';

	let { children, class: className, ...rest }: RecipeMobileMenuContent = $props();
</script>

<div {...rest} class={['c-mobile-menu-content', className]}>{@render children()}</div>

<style>
	:global {
		.c-mobile-menu-content {
			display: flex;
			flex: 1;
			flex-direction: column;
			min-height: 0;
			overflow-y: auto;
			overscroll-behavior: contain;
		}
	}
</style>
