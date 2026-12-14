<script lang="ts">
	import type { RecipePagination } from '$stylist/pager/interface/recipe/pagination';
	import Icon from '$stylist/svg/component/atom/icon/index.svelte';
	import { createPaginationState } from '$stylist/pager/function/state/pagination/state.svelte';

	let props: RecipePagination = $props();
	const state = createPaginationState(() => props);
</script>

<div class={state.containerClass} {...state.restProps}>
	<nav data-size={props.size ?? 'md'} class={state.navClass} aria-label="pagination">
		{#if state.showFirstLast}
			<button
				type="button"
				class={state.currentPage === 1
					? state.disabledButtonClassComputed
					: state.buttonClassComputed}
				onclick={state.goToFirst}
				disabled={state.currentPage === 1 || state.disabled}
				aria-label="First page"
			>
				&laquo;
			</button>
		{/if}

		{#if state.showPrevNext}
			<button
				type="button"
				class={state.currentPage === 1 ? state.disabledButtonClassComputed : state.iconButtonClass}
				onclick={state.goToPrev}
				disabled={state.currentPage === 1 || state.disabled}
				aria-label="Previous page"
			>
				<Icon name="chevron-left" size={16} aria-hidden="true" />
			</button>
		{/if}

		{#if state.showDots && state.getVisiblePages()[0] > 1}
			<button
				type="button"
				class={state.buttonClassComputed}
				onclick={() => state.goToPage(1)}
				disabled={state.disabled}
				aria-label="Go to page 1"
			>
				1
			</button>
			{#if state.getVisiblePages()[0] > 2}
				<span class={state.dotsClass} aria-hidden="true">...</span>
			{/if}
		{/if}

		{#each state.getVisiblePages() as page, pageIndex (pageIndex)}
			<button
				type="button"
				class={page === state.currentPage
					? state.activeButtonClassComputed
					: state.buttonClassComputed}
				onclick={() => state.goToPage(page)}
				aria-current={page === state.currentPage ? 'page' : undefined}
				disabled={state.disabled}
				aria-label={`Go to page ${page}`}
			>
				{page}
			</button>
		{/each}

		{#if state.showDots && state.getVisiblePages()[state.getVisiblePages().length - 1] < state.totalPages}
			{#if state.getVisiblePages()[state.getVisiblePages().length - 1] < state.totalPages - 1}
				<span class={state.dotsClass} aria-hidden="true">...</span>
			{/if}
			<button
				type="button"
				class={state.buttonClassComputed}
				onclick={() => state.goToPage(state.totalPages)}
				disabled={state.disabled}
				aria-label={`Go to page ${state.totalPages}`}
			>
				{state.totalPages}
			</button>
		{/if}

		{#if state.showPrevNext}
			<button
				type="button"
				class={state.currentPage === state.totalPages
					? state.disabledButtonClassComputed
					: state.iconButtonClass}
				onclick={state.goToNext}
				disabled={state.currentPage === state.totalPages || state.disabled}
				aria-label="Next page"
			>
				<Icon name="chevron-right" size={16} aria-hidden="true" />
			</button>
		{/if}

		{#if state.showFirstLast}
			<button
				type="button"
				class={state.currentPage === state.totalPages
					? state.disabledButtonClassComputed
					: state.buttonClassComputed}
				onclick={state.goToLast}
				disabled={state.currentPage === state.totalPages || state.disabled}
				aria-label="Last page"
			>
				&raquo;
			</button>
		{/if}
	</nav>
</div>

<style>
	.pagination__nav {
		--pagination-size: 2.25rem;
		display: inline-flex;
		align-items: center;
		gap: 0.25rem;
	}
	.pagination__nav[data-size='xs'] {
		--pagination-size: 1.75rem;
	}
	.pagination__nav[data-size='sm'] {
		--pagination-size: 2rem;
	}
	.pagination__nav[data-size='lg'] {
		--pagination-size: 2.75rem;
	}
	.pagination__nav > button,
	.pagination__dots {
		box-sizing: border-box;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex: 0 0 auto;
		min-width: var(--pagination-size);
		height: var(--pagination-size);
		padding: 0 0.5rem;
		border: 1px solid var(--color-border-primary);
		border-radius: 0.375rem;
		background: var(--color-background-primary);
		color: var(--color-text-primary);
		font: inherit;
		line-height: 1;
		cursor: pointer;
	}
	.pagination__nav > button:hover:not(:disabled) {
		background: var(--color-background-secondary);
	}
	.pagination__nav > button[aria-current='page'] {
		background: var(--color-primary-600);
		color: var(--color-on-primary, white);
		border-color: var(--color-primary-600);
	}
	.pagination__nav > button:disabled {
		opacity: 0.5;
		cursor: not-allowed;
	}
	.pagination__nav > button:focus-visible {
		outline: 2px solid var(--color-primary-500);
		outline-offset: 2px;
	}
	.pagination__dots {
		border-color: transparent;
		background: transparent;
		cursor: default;
		color: var(--color-text-secondary);
	}
</style>
