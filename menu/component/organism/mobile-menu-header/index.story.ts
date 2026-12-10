import MobileMenuHeader from '$stylist/menu/component/organism/mobile-menu-header/index.svelte';
import type { RecipeMobileMenuHeader } from '$stylist/menu/interface/recipe/mobile-menu-header';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Top of the phone menu: tinted brand strip, the back arrow and the title tab under the strip. */
export default {
	component: MobileMenuHeader,
	title: 'Mobile Menu Header',
	description: 'Top of the phone menu: brand strip, the back arrow and the title tab under it.',
	args: { title: 'Welcome', closeLabel: 'Close menu', onClose: () => {} },
	controls: {
		title: {
			type: 'text',
			description: 'Tab under the strip: greeting, user or section; empty hides it'
		},
		closeLabel: { type: 'text', description: 'Accessible label of the back arrow' }
	}
} satisfies ContractStory<RecipeMobileMenuHeader>;
