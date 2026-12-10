/**
 * Turns a horizontal BeachWater band (viewBox 600×160, water below the crest) into a
 * vertical one (viewBox 160×600): the water on the right, its crest washing to the left —
 * the surf on a panel's edge. Every point (x, y) becomes (y, x), the fill's `V160` becomes
 * `H160` and `H…` `V…`. `flip` mirrors it: the water on the left, the crests to the right —
 * the wavy leading edge of a panel sliding in from the left (x becomes 160 − y, `H0`).
 * `bleed` carries the fill that many units past the water-side edge.
 */
export function transformBeachWaterVertical(path: string, flip = false, bleed = 0): string {
	const x = (value: number) => (flip ? 160 - value : value);
	const tokens = path.match(/[A-Za-z]|-?\d*\.?\d+(?:e-?\d+)?/g) ?? [];
	const out: string[] = [];
	let command = '';
	let pending: number | null = null;
	for (const token of tokens) {
		if (/^[A-Za-z]$/.test(token)) {
			command = token;
			pending = null;
			if (command !== 'V' && command !== 'H') out.push(command);
			continue;
		}
		const value = Number(token);
		if (command === 'V') out.push(`H${x(value + bleed)}`);
		else if (command === 'H') out.push(`V${value}`);
		else if (pending === null) pending = value;
		else {
			out.push(`${x(value)} ${pending}`);
			pending = null;
		}
	}
	return out.join(' ');
}
