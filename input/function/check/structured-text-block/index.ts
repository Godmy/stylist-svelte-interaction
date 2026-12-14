import type { InputStructuredTextBlock } from '$stylist/input/type/object/structured-text-block';

/**
 * Checks of one structured text block in a stable order: required, min length, max length, every
 * required word, every stop word. Each check names its kind, whether it passes and its subject
 * (a length limit or a word). Lengths count trimmed characters.
 */
export function checkStructuredTextBlock(
	block: InputStructuredTextBlock,
	text: string
): {
	kind: 'required' | 'minLength' | 'maxLength' | 'word' | 'stopWord';
	ok: boolean;
	subject: string;
}[] {
	const trimmed = text.trim();
	const lower = trimmed.toLocaleLowerCase();
	const checks: ReturnType<typeof checkStructuredTextBlock> = [];
	if (block.required) checks.push({ kind: 'required', ok: trimmed.length > 0, subject: '' });
	if (block.minLength !== undefined)
		checks.push({
			kind: 'minLength',
			ok: trimmed.length >= block.minLength,
			subject: String(block.minLength)
		});
	if (block.maxLength !== undefined)
		checks.push({
			kind: 'maxLength',
			ok: trimmed.length <= block.maxLength,
			subject: String(block.maxLength)
		});
	for (const word of block.words ?? [])
		checks.push({ kind: 'word', ok: lower.includes(word.toLocaleLowerCase()), subject: word });
	for (const word of block.stopWords ?? [])
		checks.push({ kind: 'stopWord', ok: !lower.includes(word.toLocaleLowerCase()), subject: word });
	return checks;
}
