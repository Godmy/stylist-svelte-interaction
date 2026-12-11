import type { RecipeAccordion } from '$stylist/dialog/interface/recipe/accordion';

export function createAccordionState(getProps: () => RecipeAccordion) {
	const props = $derived(getProps());
	// A host that binds `value` (null: «all closed») drives the open section;
	// otherwise it follows defaultValue, as before.
	const controlled = getProps().value !== undefined;
	// Seeded from defaultValue so SSR already renders the open panel (the
	// effect below never runs on the server).
	let activeValue = $derived<string | null>(
		props.value !== undefined ? props.value : (props.defaultValue ?? null)
	);

	function isPanelOpen(value: string): boolean {
		return activeValue === value;
	}

	function handleValueChange(value: string) {
		activeValue = activeValue === value ? null : value;
		// The prop's setter writes it back to the host.
		if (controlled) props.value = activeValue;
	}

	return {
		isPanelOpen,
		handleValueChange,
		get activeValue() {
			return activeValue;
		}
	};
}

export default createAccordionState;
