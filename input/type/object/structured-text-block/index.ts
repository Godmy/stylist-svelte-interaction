/**
 * A block of a formula-driven text (AIDA, PAS, a brief section): its heading, a hint and the
 * checks its text must pass.
 */
export type InputStructuredTextBlock = {
	id: string;
	title: string;
	hint?: string;
	placeholder?: string;
	/** The block may not stay empty. */
	required?: boolean;
	minLength?: number;
	maxLength?: number;
	/** Words or phrases the text must contain, case-insensitive. */
	words?: string[];
	/** Words or phrases the text must avoid, case-insensitive (stop words, clichés). */
	stopWords?: string[];
};
