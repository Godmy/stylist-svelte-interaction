<script lang="ts">
	// Render of index.story.ts: brand, items and footer are snippets, which story content cannot provide.
	import MobileMenu from '$stylist/menu/component/template/mobile-menu/index.svelte';
	import type { RecipeMobileMenu } from '$stylist/menu/interface/recipe/mobile-menu';

	let args: Omit<RecipeMobileMenu, 'children'> = $props();
	let open = $derived(args.open ?? false);
</script>

{#if !open}<button type="button" onclick={() => (open = true)}>Open menu</button>{/if}
<MobileMenu {...args} bind:open>
	{#snippet brand()}<strong class="_brand">Brand</strong>{/snippet}
	<ul class="_list">
		{#each ['Home', 'Catalogue', 'About', 'Contacts'] as item (item)}
			<li><a href={`#${item.toLowerCase()}`} onclick={() => (open = false)}>{item}</a></li>
		{/each}
	</ul>
	{#snippet footer()}<a href="#account">My account</a>{/snippet}
</MobileMenu>

<style>
	._brand {
		font-size: 1.5rem;
	}
	._list {
		margin: 0;
		padding: 0.5rem 1.5rem;
		list-style: none;
		line-height: 3rem;
	}
</style>
