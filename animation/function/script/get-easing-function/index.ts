import { BASE_EASING } from '$stylist/animation/const/record/base-easing';
import { TOKEN_EASING } from '$stylist/design-token/const/object/easing';
import type { EasingFunction } from '$stylist/animation/type/compute/get-easing-function';
import type { TokenEasing } from '$stylist/design-token/type/alias/easing';

export function getEasingFunction(easing: TokenEasing): EasingFunction {
	return BASE_EASING[easing] ?? BASE_EASING[TOKEN_EASING.EASE_OUT]!;
}
