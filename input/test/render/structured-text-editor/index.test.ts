import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/svelte';
import StructuredTextEditor from '$stylist/input/component/organism/structured-text-editor/index.svelte';
import { ManagerLocaleContext } from '$stylist/localization/class/manager/locale-context';
import { LOCALIZATION_LOCALE_CONTEXT } from '$stylist/localization/const/value/locale-context';

afterEach(cleanup);

const blocks = [
	{ id: 'attention', title: 'Attention', required: true },
	{ id: 'action', title: 'Action', words: ['today'] }
];

describe('StructuredTextEditor', () => {
	it('checks blocks live and reports every edit', async () => {
		const onchange = vi.fn();
		render(StructuredTextEditor, { blocks, values: { attention: 'Hello' }, onchange });
		const summary = () => document.querySelector('output')?.textContent?.trim();
		expect(summary()).toBe('1 of 2 checks passed');

		await fireEvent.input(screen.getByLabelText('Action'), { target: { value: 'Buy today' } });
		expect(summary()).toBe('2 of 2 checks passed');
		expect(onchange).toHaveBeenLastCalledWith({ attention: 'Hello', action: 'Buy today' });
		expect(screen.getByRole('group', { name: 'Structured text' })).not.toBeNull();
	});

	it('translates checks for the locale', () => {
		render(StructuredTextEditor, {
			props: { blocks },
			context: new Map([
				[LOCALIZATION_LOCALE_CONTEXT, { ...ManagerLocaleContext.DEFAULT, locale: 'ru' }]
			])
		});
		expect(document.body.textContent).toContain('Упоминает «today»');
		expect(document.body.textContent).toContain('Выполнено проверок: 0 из 2');
	});
});
