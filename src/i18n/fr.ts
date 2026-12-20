/**
 * Français (BC_E6_S2). Traduction manuelle — un plugin de lisibilité ne peut
 * pas se permettre d'erreurs de traduction dans sa propre interface.
 */

import { DiataxisCluster, StructureConclusionModel } from "../readability/structure";
import { Strings } from "./types";

const SHAPE: Record<DiataxisCluster, string> = {
	procedural: "Pas à pas",
	reference: "Scannable, style référence",
	explanation: "Prose fluide",
	mixed: "Structure mixte",
};

const SHAPE_AS: Record<DiataxisCluster, string> = {
	procedural: "pas à pas",
	reference: "ouvrage de référence scannable",
	explanation: "prose fluide",
	mixed: "structure mixte",
};

export const FR: Strings = {
	panelEmpty:
		"Aucune note active. Ouvrez une note Markdown pour voir sa lisibilité.",
	tooShortForScore: (minWords, found) =>
		`Ajoutez du texte pour un score stable (min ${minWords} mots ; ${found} trouvés).`,
	cjkNotMeaningful:
		"Texte CJK : LIX suppose des mots séparés par des espaces et n'a pas de sens ici — aucun score affiché.",
	cjkStatus: "LIX n/a (CJK)",
	scoreLabelLix: "LIX",
	onTarget: (maxLix) => `✓ dans la cible (max ${maxLix})`,
	aboveTarget: (maxLix) => `▲ au-dessus de la cible (max ${maxLix})`,
	targetLine: (band, source) => `Cible ${band} · depuis ${source}`,
	languageUnknown: "langue inconnue — LIX uniquement",
	fleschLine: (name, score, label) => `${name} ${score} (${label})`,
	countWords: "Mots",
	countSentences: "Phrases",
	countWordsPerSentence: "Mots par phrase",
	countLongWords: "Mots longs (>6 lettres)",
	countParagraphs: "Paragraphes",
	countReadingTime: "Temps de lecture",
	footnoteMeasured: (tablesIncluded) =>
		tablesIncluded
			? "Mesuré sur le texte courant, tableaux inclus — le front matter, le code, les liens et les URL ne comptent pas."
			: "Mesuré sur le texte courant — le front matter, le code, les tableaux, les liens et les URL ne comptent pas.",

	notesSelected: (count) => (count === 1 ? "1 note" : `${count} notes`),
	backToCurrentNote: "Retour à la note actuelle",
	selectionTooShort:
		"Trop peu de texte dans cette sélection pour un score stable.",
	scoreLabelLixCombined: "LIX (combiné)",
	mixedTargets:
		"Les notes ont des cibles différentes — voir les marques par note ci-dessous.",
	notesHardestFirst: "Notes (la plus difficile d'abord)",
	clickToOpenNote: "Cliquer pour ouvrir cette note",
	footnoteMulti:
		"Combiné sur les notes sélectionnées ; les marques suivent la cible de chaque note.",

	sectionsTitle: "Sections",
	sectionIntro: "(introduction)",
	clickToJumpSection: "Cliquer pour aller à cette section",
	sectionValue: (words, lix, mark) =>
		lix === null
			? `${words} m · trop courte pour un score`
			: `${words} m · LIX ${lix}${mark}`,

	structureTitle: "Structure & cohésion",
	structureConclusion: (model) => conclusion(model),
	cohesionLabel: "Chevauchement entre phrases successives",
	cohesionValue: (percent, topicShift) =>
		`${percent}%${topicShift ? " — les phrases changent souvent de sujet" : ""}`,
	connectivesLabel: "Densité des connecteurs",
	headingsLabel: "Titres",
	headingsValue: (count, maxDepth, skips) =>
		`${count} (profondeur ${maxDepth})${skips ? " · niveau sauté" : ""}`,
	wallOfTextLabel: "Longues sections (sans sous-titre)",
	wallOfTextValue: (count, longestWords) => `${count} · jusqu'à ${longestWords} m`,
	diataxisLabel: "Adéquation Diátaxis",
	diataxisMatch: (declared) => `correspond à '${declared}'`,
	diataxisMismatch: (declared, looksLike) =>
		`déclaré '${declared}', mais se lit comme ${SHAPE_AS[looksLike]}`,
	footnoteStructure:
		"Indications descriptives, hors score LIX — la structure et la cohésion sont un axe à part que les formules ne captent pas.",

	hardestParagraphs: "Paragraphes les plus denses",
	longestSentences: "Phrases les plus longues",
	paragraphPrefix: (lix, words) => `LIX ${lix} · ${words} m · `,
	sentencePrefix: (words, noteLabel) =>
		`${words} m · ${noteLabel !== null ? `${noteLabel} · ` : ""}`,
	clickToJumpParagraph: "Cliquer pour aller à ce paragraphe",
	clickToJumpSentence: "Cliquer pour aller à cette phrase",
	showMore: (hidden) => `Afficher plus (${hidden} masquées)`,

	lixBand: {
		"very easy": "très facile",
		easy: "facile",
		average: "moyen",
		difficult: "difficile",
		"very difficult": "très difficile",
	},
	fleschLabel: {
		"very easy": "très facile",
		easy: "facile",
		"fairly easy": "assez facile",
		plain: "simple",
		"fairly difficult": "assez difficile",
		difficult: "difficile",
		"very difficult": "très difficile",
	},

	wordsSelected: (words) => `${words} m sélectionnés`,
	statusAria: "Lisibilité — cliquer pour les détails",
	statusAriaWithTarget: (band, maxLix, source) =>
		`Lisibilité — cible ${band} (LIX ≤ ${maxLix}) depuis ${source} — cliquer pour les détails`,

	noticeTitleSelection: "Sélection",
	noticeTitleCurrentNote: "Note actuelle",
	noticeTooShort: (minWords, found) =>
		`Trop court pour un score stable (min ${minWords} mots ; ${found} trouvés).`,
	noticeTargetOn: (maxLix, sourceSuffix) => `dans la cible (max ${maxLix}${sourceSuffix})`,
	noticeTargetAbove: (maxLix, sourceSuffix) =>
		`au-dessus de la cible (max ${maxLix}${sourceSuffix})`,
	noticeCounts: (words, sentences, wordsPerSentence) =>
		`${words} mots · ${sentences} phrases · ${wordsPerSentence} mots/phrase`,
	noticeLongWords: (percent, readingTime) =>
		`${percent} mots longs · ${readingTime} de lecture`,
	calloutTitle: (dateIso) => `Lisibilité — ${dateIso}`,
	targetSource: (source) => {
		switch (source.kind) {
			case "note":
				return "front matter de la note";
			case "diataxis":
				return source.detail ?? "type diátaxis";
			case "tag":
				return `étiquette ${source.detail}`.trim();
			case "folder":
				return `dossier ${source.detail}`.trim();
			case "global":
				return "réglage global";
		}
	},
	propertiesUpdated: "Propriétés de lisibilité mises à jour.",
	propertiesUnchanged: "Les propriétés de lisibilité étaient déjà à jour.",
	propertiesBatch: (updated, total) =>
		`Propriétés de lisibilité : ${updated} notes mises à jour sur ${total}.`,
};

function conclusion(model: StructureConclusionModel): string {
	const flags: string[] = [];
	if (model.cohesion === "loose") {
		flags.push("peu connectées (le sujet change entre les phrases)");
	} else if (model.cohesion === "tight") {
		flags.push("fortement connectées");
	}
	if (model.wallOfText > 0) {
		flags.push(
			model.wallOfText === 1
				? "1 longue section sans sous-titre"
				: `${model.wallOfText} longues sections sans sous-titres`,
		);
	}
	if (model.headingSkip) flags.push("un niveau de titre est sauté");
	if (model.noHeadings) flags.push("pas de titres pour signaler la structure");

	if (model.diataxis !== null) {
		const d = model.diataxis;
		const lead = d.matches
			? `La structure correspond au '${d.declared}' déclaré`
			: `Déclaré '${d.declared}', mais se lit comme ${SHAPE_AS[d.looksLike]}`;
		return flags.length > 0 ? `${lead} — ${flags.join(" ; ")}` : lead;
	}

	const lead = SHAPE[model.shape];
	return flags.length > 0
		? `${lead} — ${flags.join(" ; ")}`
		: `${lead}, bien connectée`;
}
