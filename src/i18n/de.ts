/**
 * Deutsch (BC_E6_S2). Handübersetzt — eine Lesbarkeits-Plugin kann sich in der
 * eigenen Oberfläche keine Übersetzungsfehler leisten.
 */

import { DiataxisCluster, StructureConclusionModel } from "../readability/structure";
import { Strings } from "./types";

const SHAPE: Record<DiataxisCluster, string> = {
	procedural: "Schritt für Schritt",
	reference: "Scanbar, nachschlagartig",
	explanation: "Fließender Text",
	mixed: "Gemischte Struktur",
};

const SHAPE_AS: Record<DiataxisCluster, string> = {
	procedural: "schritt für schritt",
	reference: "scanbares Nachschlagewerk",
	explanation: "fließenden Text",
	mixed: "gemischte Struktur",
};

export const DE: Strings = {
	panelEmpty:
		"Keine aktive Notiz. Öffne eine Markdown-Notiz, um ihre Lesbarkeit zu sehen.",
	tooShortForScore: (minWords, found) =>
		`Füge mehr Text hinzu für einen stabilen Wert (min. ${minWords} Wörter; gefunden ${found}).`,
	cjkNotMeaningful:
		"CJK-Text: LIX geht von durch Leerzeichen getrennten Wörtern aus und ist hier nicht aussagekräftig — kein Wert.",
	cjkStatus: "LIX n/a (CJK)",
	scoreLabelLix: "LIX",
	onTarget: (maxLix) => `✓ im Ziel (max ${maxLix})`,
	aboveTarget: (maxLix) => `▲ über dem Ziel (max ${maxLix})`,
	targetLine: (band, source) => `Ziel ${band} · aus ${source}`,
	languageUnknown: "Sprache unbekannt — nur LIX",
	fleschLine: (name, score, label) => `${name} ${score} (${label})`,
	countWords: "Wörter",
	countSentences: "Sätze",
	countWordsPerSentence: "Wörter pro Satz",
	countLongWords: "Lange Wörter (>6 Buchstaben)",
	countParagraphs: "Absätze",
	countReadingTime: "Lesezeit",
	footnoteMeasured: (tablesIncluded) =>
		tablesIncluded
			? "Gemessen am Fließtext inklusive Tabellen — Frontmatter, Code, Links und URLs zählen nicht."
			: "Gemessen am Fließtext — Frontmatter, Code, Tabellen, Links und URLs zählen nicht.",

	notesSelected: (count) => (count === 1 ? "1 Notiz" : `${count} Notizen`),
	backToCurrentNote: "Zurück zur aktuellen Notiz",
	selectionTooShort: "Zu wenig Text in dieser Auswahl für einen stabilen Wert.",
	scoreLabelLixCombined: "LIX (kombiniert)",
	mixedTargets:
		"Die Notizen haben unterschiedliche Ziele — siehe die Markierungen pro Notiz unten.",
	notesHardestFirst: "Notizen (schwierigste zuerst)",
	clickToOpenNote: "Klicken, um diese Notiz zu öffnen",
	footnoteMulti:
		"Kombiniert über die ausgewählten Notizen; die Markierungen folgen dem Ziel pro Notiz.",

	sectionsTitle: "Abschnitte",
	sectionIntro: "(Einleitung)",
	clickToJumpSection: "Klicken, um zu diesem Abschnitt zu springen",
	sectionValue: (words, lix, mark) =>
		lix === null ? `${words} W. · zu kurz zum Bewerten` : `${words} W. · LIX ${lix}${mark}`,

	structureTitle: "Struktur & Kohäsion",
	structureConclusion: (model) => conclusion(model),
	cohesionLabel: "Überlappung aufeinanderfolgender Sätze",
	cohesionValue: (percent, topicShift) =>
		`${percent}%${topicShift ? " — die Sätze wechseln oft das Thema" : ""}`,
	connectivesLabel: "Dichte der Bindewörter",
	headingsLabel: "Überschriften",
	headingsValue: (count, maxDepth, skips) =>
		`${count} (Tiefe ${maxDepth})${skips ? " · Stufe übersprungen" : ""}`,
	wallOfTextLabel: "Lange Abschnitte (ohne Zwischenüberschrift)",
	wallOfTextValue: (count, longestWords) => `${count} · bis ${longestWords} W.`,
	diataxisLabel: "Diátaxis-Passung",
	diataxisMatch: (declared) => `passt zu '${declared}'`,
	diataxisMismatch: (declared, looksLike) =>
		`angegeben '${declared}', liest sich als ${SHAPE_AS[looksLike]}`,
	footnoteStructure:
		"Beschreibende Hinweise, nicht Teil des LIX-Werts — Struktur und Kohäsion sind eine eigene Achse, die die Formeln nicht erfassen.",

	hardestParagraphs: "Schwierigste Absätze",
	longestSentences: "Längste Sätze",
	paragraphPrefix: (lix, words) => `LIX ${lix} · ${words} W. · `,
	sentencePrefix: (words, noteLabel) =>
		`${words} W. · ${noteLabel !== null ? `${noteLabel} · ` : ""}`,
	clickToJumpParagraph: "Klicken, um zu diesem Absatz zu springen",
	clickToJumpSentence: "Klicken, um zu diesem Satz zu springen",
	showMore: (hidden) => `Mehr anzeigen (${hidden} verborgen)`,

	lixBand: {
		"very easy": "sehr leicht",
		easy: "leicht",
		average: "mittel",
		difficult: "schwer",
		"very difficult": "sehr schwer",
	},
	fleschLabel: {
		"very easy": "sehr leicht",
		easy: "leicht",
		"fairly easy": "ziemlich leicht",
		plain: "schlicht",
		"fairly difficult": "ziemlich schwer",
		difficult: "schwer",
		"very difficult": "sehr schwer",
	},

	wordsSelected: (words) => `${words} W. ausgewählt`,
	statusAria: "Lesbarkeit — klicken für Details",
	statusAriaWithTarget: (band, maxLix, source) =>
		`Lesbarkeit — Ziel ${band} (LIX ≤ ${maxLix}) aus ${source} — klicken für Details`,

	noticeTitleSelection: "Auswahl",
	noticeTitleCurrentNote: "Aktuelle Notiz",
	noticeTooShort: (minWords, found) =>
		`Zu kurz für einen stabilen Wert (min. ${minWords} Wörter; gefunden ${found}).`,
	noticeTargetOn: (maxLix, sourceSuffix) => `im Ziel (max ${maxLix}${sourceSuffix})`,
	noticeTargetAbove: (maxLix, sourceSuffix) => `über dem Ziel (max ${maxLix}${sourceSuffix})`,
	noticeCounts: (words, sentences, wordsPerSentence) =>
		`${words} Wörter · ${sentences} Sätze · ${wordsPerSentence} Wörter/Satz`,
	noticeLongWords: (percent, readingTime) =>
		`${percent} lange Wörter · ${readingTime} Lesezeit`,
	calloutTitle: (dateIso) => `Lesbarkeit — ${dateIso}`,
	targetSource: (source) => {
		switch (source.kind) {
			case "note":
				return "Frontmatter der Notiz";
			case "diataxis":
				return source.detail ?? "Diátaxis-Typ";
			case "tag":
				return `Tag ${source.detail}`.trim();
			case "folder":
				return `Ordner ${source.detail}`.trim();
			case "global":
				return "Globale Einstellung";
		}
	},
	propertiesUpdated: "Lesbarkeitseigenschaften aktualisiert.",
	propertiesUnchanged: "Lesbarkeitseigenschaften waren bereits aktuell.",
	propertiesBatch: (updated, total) =>
		`Lesbarkeitseigenschaften: ${updated} von ${total} Notizen aktualisiert.`,
};

function conclusion(model: StructureConclusionModel): string {
	const flags: string[] = [];
	if (model.cohesion === "loose") {
		flags.push("lose verbunden (das Thema wechselt zwischen Sätzen)");
	} else if (model.cohesion === "tight") {
		flags.push("eng verbunden");
	}
	if (model.wallOfText > 0) {
		flags.push(
			model.wallOfText === 1
				? "1 langer Abschnitt ohne Zwischenüberschrift"
				: `${model.wallOfText} lange Abschnitte ohne Zwischenüberschriften`,
		);
	}
	if (model.headingSkip) flags.push("eine Überschriftenstufe wird übersprungen");
	if (model.noHeadings) flags.push("keine Überschriften, die die Struktur zeigen");

	if (model.diataxis !== null) {
		const d = model.diataxis;
		const lead = d.matches
			? `Struktur passt zum angegebenen '${d.declared}'`
			: `Angegeben '${d.declared}', liest sich aber als ${SHAPE_AS[d.looksLike]}`;
		return flags.length > 0 ? `${lead} — ${flags.join("; ")}` : lead;
	}

	const lead = SHAPE[model.shape];
	return flags.length > 0 ? `${lead} — ${flags.join("; ")}` : `${lead}, gut verbunden`;
}
