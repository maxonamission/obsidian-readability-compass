/**
 * Word tokenisation shared by all metrics.
 *
 * A word is a run of letters, optionally joined by apostrophes or hyphens
 * ("auto's", "e-mail" count as one word). This deliberately deviates from the
 * CI script `check_readability.py` (which splits on those characters); the
 * deviation is documented in docs/verkenning-leesbaarheid.md §5.
 */

export const WORD_RE = /\p{L}+(?:[’'-]\p{L}+)*/gu;

/** A long word (LIX definition, Björnsson) has more than 6 letters. */
export const LONG_WORD_LEN = 6;

/**
 * CJK scripts (Han, Hiragana, Katakana, Hangul). LIX assumes space-separated
 * words, so it is not meaningful for these (BC_E5_S2).
 */
export const CJK_RE = /[\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF\u3040-\u309F\u30A0-\u30FF\uAC00-\uD7AF]/u;

export function hasCjk(word: string): boolean {
	return CJK_RE.test(word);
}

/** Share of words that contain CJK characters (0..1). */
export function cjkWordRatio(words: readonly string[]): number {
	if (words.length === 0) return 0;
	let hits = 0;
	for (const word of words) if (hasCjk(word)) hits++;
	return hits / words.length;
}

export function extractWords(text: string): string[] {
	return text.match(WORD_RE) ?? [];
}

/** Number of letters in a word, ignoring joiners like ' and -. */
export function letterCount(word: string): number {
	return (word.match(/\p{L}/gu) ?? []).length;
}

export function isLongWord(word: string): boolean {
	return letterCount(word) > LONG_WORD_LEN;
}
