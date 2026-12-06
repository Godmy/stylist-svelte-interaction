import Component from '$stylist/form/component/molecule/form-consent/index.svelte';
import type { RecipeFormConsent } from '$stylist/form/interface/recipe/form-consent';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** The consent wording is a snippet, so the render supplies it; the args drive the checkbox. */
export default {
	component: Component,
	title: 'form-consent',
	description:
		'Обязательный флажок согласия с произвольным текстом и ссылками на документы. Состояние связывается, чтобы форма могла не пускать к отправке без согласия.',
	args: { name: 'consent', value: 'true', required: true, checked: false },
	controls: {
		name: { type: 'text' },
		value: { type: 'text' },
		required: { type: 'boolean' },
		checked: { type: 'boolean' }
	},
	presets: { given: { checked: true }, optional: { required: false } }
} satisfies ContractStory<RecipeFormConsent>;
