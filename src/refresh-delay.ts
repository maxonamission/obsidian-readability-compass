/**
 * Adaptive refresh delay for live analysis (BC_E6_S3).
 *
 * Every edit re-analyzes the note after a debounce. For short notes the base
 * delay is fine; for very large notes the analysis is still linear but the
 * delay grows with the document so typing never stutters behind a queue of
 * full re-analyses. Pure and unit-tested; main.ts schedules with it.
 */

/** Below this many characters the base delay always applies. */
const BASE_DOC_CHARS = 50_000;
/** Delay at and above this many characters. */
const MAX_DOC_CHARS = 750_000;

export const REFRESH_BASE_MS = 400;
export const REFRESH_MAX_MS = 2000;

/**
 * Debounce delay in ms for a document of `docLength` characters: the base
 * delay up to BASE_DOC_CHARS, then linear growth to REFRESH_MAX_MS at
 * MAX_DOC_CHARS, capped there.
 */
export function refreshDelayMs(docLength: number): number {
	if (docLength <= BASE_DOC_CHARS) return REFRESH_BASE_MS;
	if (docLength >= MAX_DOC_CHARS) return REFRESH_MAX_MS;
	const span = MAX_DOC_CHARS - BASE_DOC_CHARS;
	const extra = ((docLength - BASE_DOC_CHARS) / span) * (REFRESH_MAX_MS - REFRESH_BASE_MS);
	return Math.round(REFRESH_BASE_MS + extra);
}
