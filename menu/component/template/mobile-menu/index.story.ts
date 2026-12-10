import MobileMenu from '$stylist/menu/component/template/mobile-menu/index.svelte';
import type { RecipeMobileMenu } from '$stylist/menu/interface/recipe/mobile-menu';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Full-screen phone menu: brand strip with the back arrow, the title tab, items and a footer. */
export default {
	component: MobileMenu,
	title: 'Mobile Menu',
	description:
		'Full-screen phone menu: the brand on a strip with the back arrow that closes it, the title tab, scrolling items and a footer.',
	args: {
		open: true,
		label: 'Menu',
		closeLabel: 'Close menu',
		title: 'Jane Doe'
	},
	controls: {
		open: { type: 'boolean', description: 'Whether the menu is open' },
		label: { type: 'text', description: 'Accessible name of the dialog' },
		closeLabel: { type: 'text', description: 'Accessible label of the back arrow' },
		title: { type: 'text', description: 'Tab under the header: greeting, user or section' }
	}
} satisfies ContractStory<Omit<RecipeMobileMenu, 'children'>>;
