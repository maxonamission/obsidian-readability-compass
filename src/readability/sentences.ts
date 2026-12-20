/**
 * Sentence segmentation with source offsets.
 *
 * Boundaries are runs of `.` `!` `?` and line breaks. A single `.` that
 * belongs to a known abbreviation (per-language list, BC_E5_S1) is not a
 * boundary. Treating a line break as a boundary means headings and list
 * items count as their own short "sentence" instead of gluing onto the next
 * paragraph — a deliberate deviation from `check_readability.py`,
 * documented in docs/verkenning-leesbaarheid.md §5.
 *
 * Offsets index into the cleaned text, which is offset-identical to the
 * original document (see strip-markdown.ts), so they can drive the editor.
 */

import { extractWords, isLongWord } from "./words";

export interface SentenceSpan {
	/** Start offset (inclusive) into the original document. */
	start: number;
	/** End offset (exclusive) into the original document. */
	end: number;
	/** Display text: trimmed, inner whitespace collapsed. */
	text: string;
	words: number;
	longWords: number;
}

const BOUNDARY_RE = /[.!?]+|\n/g;

/**
 * A single `.` inside a known abbreviation belongs to the abbreviation, not to
 * the sentence (BC_E5_S1). The check looks at the whole dotted token around
 * the dot ("e.g.", "b.v."), so internal dots of multi-letter abbreviations are
 * covered too. Runs of two or more dots (ellipsis) and `!`/`?` always stay
 * boundaries. Known trade-off: a sentence that *ends* with an abbreviation
 * ("... done, etc.") keeps its final dot non-boundary too.
 */
function isAbbreviationDot(
	clean: string,
	dotIndex: number,
	abbreviations: ReadonlySet<string>,
): boolean {
	let start = dotIndex;
	while (start > 0 && /[\p{L}\p{N}.]/u.test(clean[start - 1])) start--;
	let end = dotIndex + 1;
	while (end < clean.length && /[\p{L}\p{N}.]/u.test(clean[end])) end++;
	const token = clean.slice(start, end).replace(/\.+$/u, "").toLowerCase();
	return token !== "" && abbreviations.has(token);
}

export function splitSentences(
	clean: string,
	abbreviations?: ReadonlySet<string>,
): SentenceSpan[] {
	const spans: SentenceSpan[] = [];
	let cursor = 0;
	const abbrevs =
		abbreviations !== undefined && abbreviations.size > 0 ? abbreviations : null;

	const flush = (endExclusive: number): void => {
		const segment = clean.slice(cursor, endExclusive);
		const words = extractWords(segment);
		if (words.length > 0) {
			const leading = segment.length - segment.trimStart().length;
			const trailing = segment.length - segment.trimEnd().length;
			spans.push({
				start: cursor + leading,
				end: endExclusive - trailing,
				text: segment.trim().replace(/\s+/g, " "),
				words: words.length,
				longWords: words.filter(isLongWord).length,
			});
		}
	};

	BOUNDARY_RE.lastIndex = 0;
	let match: RegExpExecArray | null;
	while ((match = BOUNDARY_RE.exec(clean)) !== null) {
		const isNewline = match[0] === "\n";
		if (
			!isNewline &&
			match[0] === "." &&
			abbrevs !== null &&
			isAbbreviationDot(clean, match.index, abbrevs)
		) {
			// The dot belongs to the abbreviation: leave it inside the current
			// segment (cursor unchanged); lastIndex already moved past the dot.
			continue;
		}
		flush(isNewline ? match.index : match.index + match[0].length);
		cursor = BOUNDARY_RE.lastIndex;
	}
	flush(clean.length);
	return spans;
}
