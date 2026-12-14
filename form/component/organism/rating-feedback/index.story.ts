import RatingFeedback from '$stylist/form/component/organism/rating-feedback/index.svelte';
import type { RecipeRatingFeedback } from '$stylist/form/interface/recipe/rating-feedback';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Theme-aware card with optional explicit tone presets. */
export default {
	component: RatingFeedback,
	title: 'RatingFeedback',
	description: 'Five-point rating with submit and confirmation states.',
	args: { title: 'How did the consultation go?', tone: 'auto' },
	controls: {
		title: { type: 'text' },
		tone: { type: 'select', options: ['auto', 'dark', 'light'] }
	},
	presets: { Dark: { tone: 'dark' }, Light: { tone: 'light' } },
	layout: 'centered'
} satisfies ContractStory<RecipeRatingFeedback>;
