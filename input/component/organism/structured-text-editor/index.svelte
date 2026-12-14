<script lang="ts">
	import HtmlDiv from '$stylist/html/component/organism/div/index.svelte';
	import HtmlUl from '$stylist/html/component/molecule/ul/index.svelte';
	import HtmlLi from '$stylist/html/component/organism/li/index.svelte';
	import HtmlSpan from '$stylist/html/component/atom/span/index.svelte';
	import HtmlOutput from '$stylist/html/component/atom/output/index.svelte';
	import TextArea from '$stylist/input/component/molecule/text-area/index.svelte';
	import createStructuredTextEditorState from '$stylist/input/component/organism/structured-text-editor/state.svelte';
	import { INPUT_STRUCTURED_TEXT_EDITOR_MESSAGE } from '$stylist/input/const/record/structured-text-editor-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeStructuredTextEditor } from '$stylist/input/interface/recipe/structured-text-editor';

	let props: RecipeStructuredTextEditor = $props();
	const state = createStructuredTextEditorState(() => props);
	const t = useMessage(INPUT_STRUCTURED_TEXT_EDITOR_MESSAGE);
</script>

<HtmlDiv
	class={['input-structured-text', props.class].filter(Boolean).join(' ')}
	role="group"
	aria-label={props.label ?? t('label')}
>
	{#each state.sections as section (section.block.id)}
		<HtmlDiv class="input-structured-text__block" data-block={section.block.id}>
			<TextArea
				label={section.block.title}
				helperText={section.block.hint}
				placeholder={section.block.placeholder}
				value={section.text}
				rows={3}
				autoResize
				oninput={(event) => state.update(section.block.id, event.currentTarget.value)}
			/>
			<HtmlDiv class="input-structured-text__meta">
				<HtmlSpan class="input-structured-text__length"
					>{t('length', { count: section.length })}</HtmlSpan
				>
				{#if section.checks.length}
					<HtmlUl class="input-structured-text__checks">
						{#each section.checks as check, index (index)}
							<HtmlLi class="input-structured-text__check" data-ok={check.ok}>
								<HtmlSpan aria-hidden="true">{check.ok ? '✓' : '✗'}</HtmlSpan>
								{t(check.kind, { limit: check.subject, word: check.subject })}
								<HtmlSpan class="input-structured-text__status"
									>{t(check.ok ? 'passed' : 'failed')}</HtmlSpan
								>
							</HtmlLi>
						{/each}
					</HtmlUl>
				{/if}
			</HtmlDiv>
		</HtmlDiv>
	{/each}
	{#if state.total}
		<HtmlOutput class="input-structured-text__summary" data-complete={state.passed === state.total}>
			{t('summary', { passed: state.passed, total: state.total })}
		</HtmlOutput>
	{/if}
</HtmlDiv>

<style>
	:global(.input-structured-text) {
		display: grid;
		gap: var(--space-4);
	}
	:global(.input-structured-text__block) {
		display: grid;
		gap: var(--space-2);
	}
	:global(.input-structured-text__meta) {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-1) var(--space-4);
		align-items: baseline;
		font-size: 0.8125em;
		color: var(--color-text-secondary);
	}
	:global(.input-structured-text__checks) {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-1) var(--space-3);
		margin: 0;
		padding: 0;
		list-style: none;
	}
	:global(.input-structured-text__check[data-ok='true']) {
		color: var(--color-success-700);
	}
	:global(.input-structured-text__check[data-ok='false']) {
		color: var(--color-danger-600);
	}
	:global(.input-structured-text__status) {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}
	:global(.input-structured-text__summary) {
		font-weight: var(--font-weight-semibold, 600);
	}
	:global(.input-structured-text__summary[data-complete='true']) {
		color: var(--color-success-700);
	}
</style>
