/**
 * Italiano (BC_E6_S2). Traduzione manuale — un plugin di leggibilità non può
 * permettersi errori di traduzione nella propria interfaccia.
 */

import { DiataxisCluster, StructureConclusionModel } from "../readability/structure";
import { Strings } from "./types";

const SHAPE: Record<DiataxisCluster, string> = {
	procedural: "Passo dopo passo",
	reference: "Scansionabile, stile reference",
	explanation: "Prosa scorrevole",
	mixed: "Struttura mista",
};

const SHAPE_AS: Record<DiataxisCluster, string> = {
	procedural: "passo dopo passo",
	reference: "opera di consultazione scansionabile",
	explanation: "prosa scorrevole",
	mixed: "struttura mista",
};

export const IT: Strings = {
	panelEmpty:
		"Nessuna nota attiva. Apri una nota Markdown per vederne la leggibilità.",
	tooShortForScore: (minWords, found) =>
		`Aggiungi più testo per un punteggio stabile (min ${minWords} parole; trovate ${found}).`,
	cjkNotMeaningful:
		"Testo CJK: LIX presuppone parole separate da spazi e qui non è significativo — nessun punteggio mostrato.",
	cjkStatus: "LIX n/a (CJK)",
	scoreLabelLix: "LIX",
	onTarget: (maxLix) => `✓ nel target (max ${maxLix})`,
	aboveTarget: (maxLix) => `▲ oltre il target (max ${maxLix})`,
	targetLine: (band, source) => `Obiettivo ${band} · da ${source}`,
	languageUnknown: "lingua sconosciuta — solo LIX",
	fleschLine: (name, score, label) => `${name} ${score} (${label})`,
	countWords: "Parole",
	countSentences: "Frasi",
	countWordsPerSentence: "Parole per frase",
	countLongWords: "Parole lunghe (>6 lettere)",
	countParagraphs: "Paragrafi",
	countReadingTime: "Tempo di lettura",
	footnoteMeasured: (tablesIncluded) =>
		tablesIncluded
			? "Misurato sul testo corrente incluse le tabelle — front matter, codice, link e URL non contano."
			: "Misurato sul testo corrente — front matter, codice, tabelle, link e URL non contano.",

	notesSelected: (count) => (count === 1 ? "1 nota" : `${count} note`),
	backToCurrentNote: "Torna alla nota corrente",
	selectionTooShort:
		"Testo insufficiente in questa selezione per un punteggio stabile.",
	scoreLabelLixCombined: "LIX (combinato)",
	mixedTargets:
		"Le note hanno obiettivi diversi — vedi i contrassegni per nota qui sotto.",
	notesHardestFirst: "Note (la più difficile per prima)",
	clickToOpenNote: "Clic per aprire questa nota",
	footnoteMulti:
		"Combinato sulle note selezionate; i contrassegni seguono l'obiettivo di ogni nota.",

	sectionsTitle: "Sezioni",
	sectionIntro: "(introduzione)",
	clickToJumpSection: "Clic per andare a questa sezione",
	sectionValue: (words, lix, mark) =>
		lix === null
			? `${words} p · troppo corta per un punteggio`
			: `${words} p · LIX ${lix}${mark}`,

	structureTitle: "Struttura & coesione",
	structureConclusion: (model) => conclusion(model),
	cohesionLabel: "Sovrapposizione tra frasi successive",
	cohesionValue: (percent, topicShift) =>
		`${percent}%${topicShift ? " — le frasi cambiano spesso argomento" : ""}`,
	connectivesLabel: "Densità dei connettivi",
	headingsLabel: "Intestazioni",
	headingsValue: (count, maxDepth, skips) =>
		`${count} (profondità ${maxDepth})${skips ? " · livello saltato" : ""}`,
	wallOfTextLabel: "Sezioni lunghe (senza sottotitolo)",
	wallOfTextValue: (count, longestWords) => `${count} · fino a ${longestWords} p`,
	diataxisLabel: "Aderenza a Diátaxis",
	diataxisMatch: (declared) => `corrisponde a '${declared}'`,
	diataxisMismatch: (declared, looksLike) =>
		`dichiarato '${declared}', ma si legge come ${SHAPE_AS[looksLike]}`,
	footnoteStructure:
		"Indicazioni descrittive, non parte del punteggio LIX — struttura e coesione sono un asse a sé che le formule non catturano.",

	hardestParagraphs: "Paragrafi più densi",
	longestSentences: "Frasi più lunghe",
	paragraphPrefix: (lix, words) => `LIX ${lix} · ${words} p · `,
	sentencePrefix: (words, noteLabel) =>
		`${words} p · ${noteLabel !== null ? `${noteLabel} · ` : ""}`,
	clickToJumpParagraph: "Clic per andare a questo paragrafo",
	clickToJumpSentence: "Clic per andare a questa frase",
	showMore: (hidden) => `Mostra altro (${hidden} nascosti)`,

	lixBand: {
		"very easy": "molto facile",
		easy: "facile",
		average: "medio",
		difficult: "difficile",
		"very difficult": "molto difficile",
	},
	fleschLabel: {
		"very easy": "molto facile",
		easy: "facile",
		"fairly easy": "abbastanza facile",
		plain: "semplice",
		"fairly difficult": "abbastanza difficile",
		difficult: "difficile",
		"very difficult": "molto difficile",
	},

	wordsSelected: (words) => `${words} p selezionate`,
	statusAria: "Leggibilità — clic per i dettagli",
	statusAriaWithTarget: (band, maxLix, source) =>
		`Leggibilità — obiettivo ${band} (LIX ≤ ${maxLix}) da ${source} — clic per i dettagli`,

	noticeTitleSelection: "Selezione",
	noticeTitleCurrentNote: "Nota corrente",
	noticeTooShort: (minWords, found) =>
		`Troppo corta per un punteggio stabile (min ${minWords} parole; trovate ${found}).`,
	noticeTargetOn: (maxLix, sourceSuffix) => `nel target (max ${maxLix}${sourceSuffix})`,
	noticeTargetAbove: (maxLix, sourceSuffix) =>
		`oltre il target (max ${maxLix}${sourceSuffix})`,
	noticeCounts: (words, sentences, wordsPerSentence) =>
		`${words} parole · ${sentences} frasi · ${wordsPerSentence} parole/frase`,
	noticeLongWords: (percent, readingTime) =>
		`${percent} parole lunghe · ${readingTime} di lettura`,
	calloutTitle: (dateIso) => `Leggibilità — ${dateIso}`,
	targetSource: (source) => {
		switch (source.kind) {
			case "note":
				return "front matter della nota";
			case "diataxis":
				return source.detail ?? "tipo diátaxis";
			case "tag":
				return `tag ${source.detail}`.trim();
			case "folder":
				return `cartella ${source.detail}`.trim();
			case "global":
				return "impostazione globale";
		}
	},
	propertiesUpdated: "Proprietà di leggibilità aggiornate.",
	propertiesUnchanged: "Le proprietà di leggibilità erano già aggiornate.",
	propertiesBatch: (updated, total) =>
		`Proprietà di leggibilità: ${updated} note aggiornate su ${total}.`,
};

function conclusion(model: StructureConclusionModel): string {
	const flags: string[] = [];
	if (model.cohesion === "loose") {
		flags.push("poco coese (l'argomento cambia tra le frasi)");
	} else if (model.cohesion === "tight") {
		flags.push("fortemente coese");
	}
	if (model.wallOfText > 0) {
		flags.push(
			model.wallOfText === 1
				? "1 sezione lunga senza sottotitolo"
				: `${model.wallOfText} sezioni lunghe senza sottotitoli`,
		);
	}
	if (model.headingSkip) flags.push("un livello di intestazione è saltato");
	if (model.noHeadings) flags.push("nessuna intestazione a segnalare la struttura");

	if (model.diataxis !== null) {
		const d = model.diataxis;
		const lead = d.matches
			? `La struttura corrisponde al '${d.declared}' dichiarato`
			: `Dichiarato '${d.declared}', ma si legge come ${SHAPE_AS[d.looksLike]}`;
		return flags.length > 0 ? `${lead} — ${flags.join("; ")}` : lead;
	}

	const lead = SHAPE[model.shape];
	return flags.length > 0 ? `${lead} — ${flags.join("; ")}` : `${lead}, ben coesa`;
}
