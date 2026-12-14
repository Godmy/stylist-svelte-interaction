import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of StructuredTextEditor: check captions and the summary. */
export const INPUT_STRUCTURED_TEXT_EDITOR_MESSAGE = {
	id: 'input/component/organism/structured-text-editor',
	role: {
		label: 'aria-label',
		required: 'status',
		minLength: 'status',
		maxLength: 'status',
		word: 'status',
		stopWord: 'status',
		passed: 'status',
		failed: 'status',
		summary: 'status',
		length: 'status'
	},
	text: {
		en: {
			label: 'Structured text',
			required: 'Not empty',
			minLength: 'At least {limit} characters',
			maxLength: 'At most {limit} characters',
			word: 'Mentions “{word}”',
			stopWord: 'Avoids “{word}”',
			passed: 'passed',
			failed: 'failed',
			summary: '{passed} of {total} checks passed',
			length: '{count} characters'
		},
		ru: {
			label: 'Структурированный текст',
			required: 'Не пусто',
			minLength: 'Не меньше {limit} символов',
			maxLength: 'Не больше {limit} символов',
			word: 'Упоминает «{word}»',
			stopWord: 'Без «{word}»',
			passed: 'выполнено',
			failed: 'не выполнено',
			summary: 'Выполнено проверок: {passed} из {total}',
			length: 'Символов: {count}'
		}
	}
} as const satisfies MessageCatalog;
