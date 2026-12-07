<script lang="ts">
	import Consent from '$stylist/form/component/molecule/form-consent/index.svelte';
	import type { RecipeFormConsent } from '$stylist/form/interface/recipe/form-consent';

	// Render of index.story.ts: the consent wording is a snippet and the bound state is shown below.
	let { checked: initial = false, ...args }: Omit<RecipeFormConsent, 'children'> = $props();
	let checked = $derived(initial);
</script>

<Consent {...args} bind:checked>
	Даю <a href="#consent">согласие на обработку персональных данных</a> для связи по заявке.
</Consent>
<p>{checked ? 'Согласие дано' : 'Согласия нет'}</p>
