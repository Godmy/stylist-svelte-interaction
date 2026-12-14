<script lang="ts">
	import HtmlButton from '$stylist/html/component/atom/button/index.svelte';
	import HtmlH2 from '$stylist/html/component/atom/h2/index.svelte';
	import HtmlInputRadio from '$stylist/html/component/atom/input-radio/index.svelte';
	import HtmlLabel from '$stylist/html/component/atom/label/index.svelte';
	import HtmlLegend from '$stylist/html/component/atom/legend/index.svelte';
	import HtmlP from '$stylist/html/component/atom/p/index.svelte';
	import HtmlSpan from '$stylist/html/component/atom/span/index.svelte';
	import HtmlFieldset from '$stylist/html/component/molecule/fieldset/index.svelte';
	import HtmlDiv from '$stylist/html/component/organism/div/index.svelte';
	import HtmlForm from '$stylist/html/component/organism/form/index.svelte';
	import HtmlSection from '$stylist/html/component/organism/section/index.svelte';

	import type { RecipeRatingFeedback } from '$stylist/form/interface/recipe/rating-feedback';
	import createRatingFeedbackComponentState from '$stylist/form/component/organism/rating-feedback/state.svelte';

	let {
		element = $bindable(null),
		title = 'How did it go?',
		tone = 'auto',
		labels,
		onScoreSubmit,
		class: className,
		...rest
	}: RecipeRatingFeedback = $props();
	const name = $props.id();
	const state = createRatingFeedbackComponentState(() => ({
		labels: labels,
		onScoreSubmit: onScoreSubmit
	}));
</script>

<HtmlSection
	bind:element
	{...rest}
	class={['c-rating-feedback', `c-rating-feedback--${tone}`, className]}
	aria-label={state.text.region}
>
	{#if state.submitted !== undefined}
		<HtmlDiv class="c-rating-feedback__mark" aria-hidden="true">✓</HtmlDiv>
		<HtmlP class="c-rating-feedback__result" role="status">
			{state.text.resultBefore}
			{state.submitted}
			{state.text.resultAfter}
		</HtmlP>
		<HtmlH2 class="c-rating-feedback__title">{state.text.thanks}</HtmlH2>
		<HtmlP class="c-rating-feedback__text">{state.text.saved}</HtmlP>
		<HtmlButton
			type="button"
			class="c-rating-feedback__button"
			onclick={() => {
				state.submitted = undefined;
				state.score = undefined;
			}}
		>
			{state.text.again}
		</HtmlButton>
	{:else}
		<HtmlDiv class="c-rating-feedback__mark" aria-hidden="true">✦</HtmlDiv>
		<HtmlH2 class="c-rating-feedback__title">{title}</HtmlH2>
		<HtmlP class="c-rating-feedback__text">{state.text.prompt}</HtmlP>
		<HtmlForm onsubmit={state.send}>
			<HtmlFieldset class="c-rating-feedback__fieldset">
				<HtmlLegend class="c-rating-feedback__legend">{state.text.legend}</HtmlLegend>
				<HtmlDiv class="c-rating-feedback__ratings">
					{#each [1, 2, 3, 4, 5] as value (value)}
						<HtmlLabel
							class="c-rating-feedback__rating"
							data-selected={state.score === value || undefined}
						>
							<HtmlInputRadio
								class="c-rating-feedback__radio"
								{name}
								{value}
								required
								aria-label={`${state.text.score} ${value}`}
								bind:group={state.score}
							/>
							<HtmlSpan>{value}</HtmlSpan>
						</HtmlLabel>
					{/each}
				</HtmlDiv>
			</HtmlFieldset>
			<HtmlButton
				type="submit"
				class="c-rating-feedback__button"
				disabled={state.score === undefined}
			>
				{state.text.submit}
			</HtmlButton>
		</HtmlForm>
	{/if}
</HtmlSection>

<style>
	:global {
		.c-rating-feedback {
			box-sizing: border-box;
			width: 100%;
			min-width: 0;
			background: var(--color-background-primary);
			color: var(--color-text-primary);
			border: 1px solid var(--color-border-primary);
			--c-rating-feedback-accent: var(--color-warning-400, #fbbf24);
			max-width: 25.625rem;
			padding: calc(var(--space-4, 1rem) * 2);
			border-radius: var(--radius-6, 1.5rem);
			box-shadow: var(--elevation-level3, 0 18px 45px rgba(0, 0, 0, 0.15));
		}
		.c-rating-feedback--dark {
			background: var(--color-background-inverse, #0f172a);
			color: var(--color-text-inverse, #fff);
		}
		.c-rating-feedback--light {
			border: var(--border-width-thin, 1px) solid var(--color-warning-200, #fde68a);
			background: color-mix(
				in srgb,
				var(--color-warning-400, #fbbf24) 10%,
				var(--color-background-primary)
			);
			color: var(--color-text-primary);
		}
		.c-rating-feedback__mark {
			display: grid;
			place-items: center;
			width: 3rem;
			height: 3rem;
			border-radius: var(--radius-full, 9999px);
			background: color-mix(in srgb, currentColor 12%, transparent);
			color: var(--c-rating-feedback-accent);
			font-size: var(--font-size-6, 1.5rem);
		}
		.c-rating-feedback__title {
			margin: calc(var(--space-4, 1rem) * 1.3) 0 calc(var(--space-4, 1rem) * 0.7);
			font-size: var(--font-size-6, 1.5rem);
			color: inherit;
		}
		.c-rating-feedback__text {
			line-height: 1.65;
			opacity: var(--opacity-80, 0.8);
		}
		.c-rating-feedback__result {
			color: var(--c-rating-feedback-accent);
		}
		.c-rating-feedback--light .c-rating-feedback__result,
		.c-rating-feedback--light .c-rating-feedback__mark {
			color: var(--color-warning-800, #92400e);
		}
		.c-rating-feedback__fieldset {
			min-width: 0;
			margin: calc(var(--space-4, 1rem) * 1.2) 0;
			padding: 0;
			border: 0;
		}
		.c-rating-feedback__legend {
			margin-block-end: calc(var(--space-4, 1rem) * 0.8);
			font-size: var(--font-size-3, 0.75rem);
		}
		.c-rating-feedback__ratings {
			display: flex;
			justify-content: space-between;
			gap: calc(var(--space-4, 1rem) * 0.6);
		}
		.c-rating-feedback__rating {
			flex: 0 1 2.8rem;
			min-width: 0;
			position: relative;
			display: grid;
			place-items: center;
			width: 2.8rem;
			height: 2.8rem;
			border-radius: var(--radius-full, 9999px);
			background: color-mix(in srgb, currentColor 10%, transparent);
			font-weight: var(--font-weight-bold, 700);
			cursor: pointer;
		}
		.c-rating-feedback__rating[data-selected] {
			background: var(--c-rating-feedback-accent);
			color: var(--color-on-warning, #0f172a);
		}
		.c-rating-feedback__rating:focus-within {
			outline: var(--focus-width, 2px) solid var(--c-rating-feedback-accent);
			outline-offset: calc(var(--focus-offset, 0.125rem) + 1px);
		}
		.c-rating-feedback__radio {
			position: absolute;
			inset: 0;
			width: 100%;
			height: 100%;
			margin: 0;
			opacity: 0;
			cursor: pointer;
		}
		.c-rating-feedback__button {
			width: 100%;
			padding: calc(var(--space-4, 1rem) * 0.75);
			border: 0;
			border-radius: var(--radius-full, 9999px);
			background: var(--c-rating-feedback-accent);
			color: var(--color-on-warning, #0f172a);
			font: inherit;
			font-weight: var(--font-weight-bold, 700);
			letter-spacing: 0.07em;
			text-transform: uppercase;
			cursor: pointer;
		}
		.c-rating-feedback__button:disabled {
			opacity: var(--opacity-40, 0.4);
			cursor: default;
		}
		.c-rating-feedback__button:focus-visible {
			outline: var(--focus-width, 2px) solid var(--color-border-accent, var(--color-primary-500));
			outline-offset: var(--focus-offset, 0.125rem);
		}
		@media (max-width: 440px) {
			.c-rating-feedback {
				box-sizing: border-box;
				width: 100%;
				min-width: 0;
				background: var(--color-background-primary);
				color: var(--color-text-primary);
				border: 1px solid var(--color-border-primary);
				padding: calc(var(--space-4, 1rem) * 1.2);
			}
			.c-rating-feedback__ratings {
				gap: calc(var(--space-4, 1rem) * 0.35);
			}
			.c-rating-feedback__rating {
				flex: 0 1 2.8rem;
				min-width: 0;
				width: 2.5rem;
				height: 2.5rem;
			}
		}
	}
</style>
