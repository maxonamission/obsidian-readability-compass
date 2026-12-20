import { describe, expect, it } from "vitest";
import { splitSentences } from "../readability/sentences";

describe("splitSentences", () => {
	it("splits on sentence punctuation", () => {
		const spans = splitSentences("Dit is een. Dit is twee! En drie?");
		expect(spans.map((s) => s.text)).toEqual([
			"Dit is een.",
			"Dit is twee!",
			"En drie?",
		]);
	});

	it("treats a line break as a boundary (headings count separately)", () => {
		const spans = splitSentences("Kop zonder punt\nEerste zin erna.");
		expect(spans).toHaveLength(2);
		expect(spans[0].text).toBe("Kop zonder punt");
	});

	it("skips segments without words", () => {
		const spans = splitSentences("Echte zin.  \n\n 123 \n?!");
		expect(spans).toHaveLength(1);
	});

	it("reports offsets that index the original string", () => {
		const text = "Eerste zin hier. Tweede zin daar.";
		const spans = splitSentences(text);
		const second = spans[1];
		expect(text.slice(second.start, second.end)).toBe("Tweede zin daar.");
	});

	it("counts words and long words per sentence", () => {
		const spans = splitSentences("Buitengewoon indrukwekkende zin met kracht.");
		expect(spans[0].words).toBe(5);
		// Buitengewoon (12), indrukwekkende (14) — long; zin/met/kracht not.
		expect(spans[0].longWords).toBe(2);
	});

	it("counts a final sentence without terminal punctuation", () => {
		const spans = splitSentences("Afgemaakt. En dit loopt gewoon door");
		expect(spans).toHaveLength(2);
	});
});

describe("splitSentences with abbreviations (BC_E5_S1)", () => {
	const EN = new Set(["e.g", "i.e", "etc", "dr", "mr", "vs", "no"]);
	const NL = new Set(["b.v", "bv", "o.a", "dr", "enz"]);

	it("does not split on the period of a known abbreviation", () => {
		const spans = splitSentences("Dr. Jansen kwam binnen. De rest volgde.", EN);
		expect(spans.map((s) => s.text)).toEqual([
			"Dr. Jansen kwam binnen.",
			"De rest volgde.",
		]);
	});

	it("keeps the old behavior when no abbreviations are given", () => {
		const spans = splitSentences("Dr. Jansen kwam binnen. De rest volgde.");
		expect(spans).toHaveLength(3);
	});

	it("supports dotted multi-letter abbreviations (e.g., i.e.)", () => {
		const spans = splitSentences(
			"Water boils at 100 degrees, e.g. at sea level. That is known.",
			EN,
		);
		expect(spans).toHaveLength(2);
		expect(spans[0].text).toBe("Water boils at 100 degrees, e.g. at sea level.");
	});

	it("still splits on ! and ? after an abbreviation", () => {
		const spans = splitSentences("Dr. Jansen vroeg: waar is het? Het was weg!", EN);
		expect(spans.map((s) => s.text)).toEqual([
			"Dr. Jansen vroeg: waar is het?",
			"Het was weg!",
		]);
	});

	it("still treats an ellipsis as a boundary", () => {
		const spans = splitSentences("Wacht... en kijk. Nu.", EN);
		expect(spans).toHaveLength(3);
	});

	it("still splits on the period of an unknown abbreviation", () => {
		const spans = splitSentences("Zie xyzzy. voor meer. Volgende zin.", EN);
		expect(spans).toHaveLength(3);
	});

	it("matches abbreviations case-insensitively and with or without internal dots", () => {
		const spans = splitSentences("Het was b.v. in Amsterdam. Of BV. elders.", NL);
		expect(spans).toHaveLength(2);
	});

	it("documents the trade-off: a sentence ending on an abbreviation stays merged", () => {
		const spans = splitSentences("We gebruikten etc. als voorbeeld.", EN);
		expect(spans).toHaveLength(1);
	});

	it("keeps offsets valid in the original string when abbreviations suppress a split", () => {
		const text = "Dr. Jansen kwam binnen. De rest volgde.";
		const spans = splitSentences(text, EN);
		for (const span of spans) {
			expect(text.slice(span.start, span.end)).toBe(span.text);
		}
	});
});
