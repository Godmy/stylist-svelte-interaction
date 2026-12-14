import StructuredTextEditor from '$stylist/input/component/organism/structured-text-editor/index.svelte';
import type { RecipeStructuredTextEditor } from '$stylist/input/interface/recipe/structured-text-editor';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Formula-driven text: an AIDA letter checked block by block. */
export default {
	component: StructuredTextEditor,
	title: 'StructuredTextEditor',
	description:
		'Each block is a TextArea with live checks (length, required and stop words) and a total.',
	args: {
		blocks: [
			{
				id: 'attention',
				title: 'Attention',
				hint: 'A headline that stops the scroll.',
				required: true,
				maxLength: 80
			},
			{
				id: 'interest',
				title: 'Interest',
				hint: 'Name the problem.',
				minLength: 40,
				words: ['you']
			},
			{ id: 'desire', title: 'Desire', hint: 'Show the result.', stopWords: ['unique', 'best'] },
			{ id: 'action', title: 'Action', hint: 'One clear call.', required: true, words: ['today'] }
		],
		values: { attention: 'Reports in 5 minutes, not a day' }
	},
	controls: {
		blocks: {
			type: 'json',
			label: 'Blocks',
			example: [
				{
					id: '',
					title: '',
					hint: '',
					required: true,
					minLength: 0,
					maxLength: 0,
					words: [''],
					stopWords: ['']
				}
			]
		},
		values: { type: 'json', label: 'Values', example: { id: '' } },
		label: { type: 'text', label: 'Label' }
	},
	presets: {
		PAS: {
			blocks: [
				{ id: 'problem', title: 'Problem', required: true },
				{ id: 'agitation', title: 'Agitation', minLength: 60 },
				{ id: 'solution', title: 'Solution', required: true, stopWords: ['revolutionary'] }
			],
			values: {}
		}
	}
} satisfies ContractStory<RecipeStructuredTextEditor>;
