// The phone menu: header (brand, back arrow, title tab), content and footer; the arrow closes it.
import { afterEach, describe, expect, it } from 'vitest';
import { createRawSnippet, flushSync, mount, unmount } from 'svelte';
import MobileMenu from '$stylist/menu/component/template/mobile-menu/index.svelte';

const snippet = (html: string) => createRawSnippet(() => ({ render: () => html }));
let app: ReturnType<typeof mount> | undefined;

afterEach(async () => {
	if (app) await unmount(app);
	app = undefined;
	document.body.replaceChildren();
	document.documentElement.style.overflow = '';
});

describe('mobile menu', () => {
	it('shows the brand strip, the back arrow, the title tab, the items and the footer, and locks the page', () => {
		const props = { open: true };
		app = mount(MobileMenu, {
			target: document.body,
			props: {
				get open() {
					return props.open;
				},
				set open(value) {
					props.open = value;
				},
				label: 'Меню',
				closeLabel: 'Закрыть меню',
				title: 'Jane',
				brand: snippet('<span class="brand">Brand</span>'),
				children: snippet('<ul><li>Item</li></ul>'),
				footer: snippet('<a href="/account">Account</a>')
			}
		});
		flushSync();
		const sheet = document.querySelector('.c-mobile-menu')!;
		expect(sheet.getAttribute('role')).toBe('dialog');
		expect(sheet.querySelector('.c-mobile-menu-header__brand .brand')).not.toBeNull();
		expect(
			sheet.querySelector('.c-mobile-menu-header__tab .c-mobile-menu-header__title')?.textContent
		).toBe('Jane');
		expect(sheet.querySelector('.c-mobile-menu-content li')?.textContent).toBe('Item');
		expect(sheet.querySelector('.c-mobile-menu-footer a')?.getAttribute('href')).toBe('/account');
		expect(document.documentElement.style.overflow).toBe('hidden');
		sheet.querySelector<HTMLButtonElement>('[aria-label="Закрыть меню"]')!.click();
		flushSync();
		expect(props.open).toBe(false);
	});

	it('leaves out the title tab and the footer when they are not given', () => {
		app = mount(MobileMenu, {
			target: document.body,
			props: { open: true, children: snippet('<p>Items</p>') }
		});
		flushSync();
		expect(document.querySelector('.c-mobile-menu-header__tab')).toBeNull();
		expect(document.querySelector('.c-mobile-menu-footer')).toBeNull();
		expect(document.querySelector('[aria-label="Close menu"]')).not.toBeNull();
	});
});
