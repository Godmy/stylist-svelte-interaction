import { checkStructuredTextBlock } from '$stylist/input/function/check/structured-text-block';
import type { RecipeStructuredTextEditor } from '$stylist/input/interface/recipe/structured-text-editor';

/** Texts of the editor, their checks per block and the passed/total summary. */
export function createStructuredTextEditorState(getProps: () => RecipeStructuredTextEditor) {
	const props = $derived(getProps());
	const values = $state<Record<string, string>>({ ...(getProps().values ?? {}) });
	const sections = $derived(
		props.blocks.map((block) => {
			const text = values[block.id] ?? '';
			return {
				block,
				text,
				length: text.trim().length,
				checks: checkStructuredTextBlock(block, text)
			};
		})
	);
	const total = $derived(sections.reduce((sum, section) => sum + section.checks.length, 0));
	const passed = $derived(
		sections.reduce((sum, section) => sum + section.checks.filter((check) => check.ok).length, 0)
	);
	return {
		get sections() {
			return sections;
		},
		get total() {
			return total;
		},
		get passed() {
			return passed;
		},
		update(id: string, text: string) {
			values[id] = text;
			props.onchange?.({ ...values });
		}
	};
}

export default createStructuredTextEditorState;
