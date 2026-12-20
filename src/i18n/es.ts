/**
 * Español (BC_E6_S2). Traducción manual — un plugin de legibilidad no puede
 * permitirse errores de traducción en su propia interfaz.
 */

import { DiataxisCluster, StructureConclusionModel } from "../readability/structure";
import { Strings } from "./types";

const SHAPE: Record<DiataxisCluster, string> = {
	procedural: "Paso a paso",
	reference: "Escaneable, estilo referencia",
	explanation: "Prosa fluida",
	mixed: "Estructura mixta",
};

const SHAPE_AS: Record<DiataxisCluster, string> = {
	procedural: "paso a paso",
	reference: "obra de consulta escaneable",
	explanation: "prosa fluida",
	mixed: "estructura mixta",
};

export const ES: Strings = {
	panelEmpty:
		"No hay ninguna nota activa. Abre una nota Markdown para ver su legibilidad.",
	tooShortForScore: (minWords, found) =>
		`Añade más texto para una puntuación estable (mín. ${minWords} palabras; hay ${found}).`,
	cjkNotMeaningful:
		"Texto CJK: LIX supone palabras separadas por espacios y aquí no es significativo — no se muestra puntuación.",
	cjkStatus: "LIX n/d (CJK)",
	scoreLabelLix: "LIX",
	onTarget: (maxLix) => `✓ dentro del objetivo (máx ${maxLix})`,
	aboveTarget: (maxLix) => `▲ por encima del objetivo (máx ${maxLix})`,
	targetLine: (band, source) => `Objetivo ${band} · de ${source}`,
	languageUnknown: "idioma desconocido — solo LIX",
	fleschLine: (name, score, label) => `${name} ${score} (${label})`,
	countWords: "Palabras",
	countSentences: "Oraciones",
	countWordsPerSentence: "Palabras por oración",
	countLongWords: "Palabras largas (>6 letras)",
	countParagraphs: "Párrafos",
	countReadingTime: "Tiempo de lectura",
	footnoteMeasured: (tablesIncluded) =>
		tablesIncluded
			? "Medido sobre el texto corrido incluyendo tablas — el front matter, el código, los enlaces y las URL no cuentan."
			: "Medido sobre el texto corrido — el front matter, el código, las tablas, los enlaces y las URL no cuentan.",

	notesSelected: (count) => (count === 1 ? "1 nota" : `${count} notas`),
	backToCurrentNote: "Volver a la nota actual",
	selectionTooShort: "Hay poco texto en esta selección para una puntuación estable.",
	scoreLabelLixCombined: "LIX (combinado)",
	mixedTargets:
		"Las notas tienen objetivos distintos — mira las marcas por nota más abajo.",
	notesHardestFirst: "Notas (la más difícil primero)",
	clickToOpenNote: "Clic para abrir esta nota",
	footnoteMulti:
		"Combinado sobre las notas seleccionadas; las marcas siguen el objetivo de cada nota.",

	sectionsTitle: "Secciones",
	sectionIntro: "(introducción)",
	clickToJumpSection: "Clic para ir a esta sección",
	sectionValue: (words, lix, mark) =>
		lix === null
			? `${words} p · demasiado corta para puntuar`
			: `${words} p · LIX ${lix}${mark}`,

	structureTitle: "Estructura y cohesión",
	structureConclusion: (model) => conclusion(model),
	cohesionLabel: "Solapamiento entre oraciones sucesivas",
	cohesionValue: (percent, topicShift) =>
		`${percent}%${topicShift ? " — las oraciones cambian a menudo de tema" : ""}`,
	connectivesLabel: "Densidad de conectores",
	headingsLabel: "Encabezados",
	headingsValue: (count, maxDepth, skips) =>
		`${count} (profundidad ${maxDepth})${skips ? " · nivel omitido" : ""}`,
	wallOfTextLabel: "Secciones largas (sin subtítulo)",
	wallOfTextValue: (count, longestWords) => `${count} · hasta ${longestWords} p`,
	diataxisLabel: "encaje con Diátaxis",
	diataxisMatch: (declared) => `encaja con '${declared}'`,
	diataxisMismatch: (declared, looksLike) =>
		`declarado '${declared}', pero se lee como ${SHAPE_AS[looksLike]}`,
	footnoteStructure:
		"Indicaciones descriptivas, no parte de la puntuación LIX — la estructura y la cohesión son un eje aparte que las fórmulas no captan.",

	hardestParagraphs: "Párrafos más difíciles",
	longestSentences: "Oraciones más largas",
	paragraphPrefix: (lix, words) => `LIX ${lix} · ${words} p · `,
	sentencePrefix: (words, noteLabel) =>
		`${words} p · ${noteLabel !== null ? `${noteLabel} · ` : ""}`,
	clickToJumpParagraph: "Clic para ir a este párrafo",
	clickToJumpSentence: "Clic para ir a esta oración",
	showMore: (hidden) => `Mostrar más (${hidden} ocultos)`,

	lixBand: {
		"very easy": "muy fácil",
		easy: "fácil",
		average: "medio",
		difficult: "difícil",
		"very difficult": "muy difícil",
	},
	fleschLabel: {
		"very easy": "muy fácil",
		easy: "fácil",
		"fairly easy": "bastante fácil",
		plain: "sencillo",
		"fairly difficult": "bastante difícil",
		difficult: "difícil",
		"very difficult": "muy difícil",
	},

	wordsSelected: (words) => `${words} p seleccionadas`,
	statusAria: "Legibilidad — clic para ver detalles",
	statusAriaWithTarget: (band, maxLix, source) =>
		`Legibilidad — objetivo ${band} (LIX ≤ ${maxLix}) de ${source} — clic para ver detalles`,

	noticeTitleSelection: "Selección",
	noticeTitleCurrentNote: "Nota actual",
	noticeTooShort: (minWords, found) =>
		`Demasiado corta para una puntuación estable (mín. ${minWords} palabras; hay ${found}).`,
	noticeTargetOn: (maxLix, sourceSuffix) => `dentro del objetivo (máx ${maxLix}${sourceSuffix})`,
	noticeTargetAbove: (maxLix, sourceSuffix) =>
		`por encima del objetivo (máx ${maxLix}${sourceSuffix})`,
	noticeCounts: (words, sentences, wordsPerSentence) =>
		`${words} palabras · ${sentences} oraciones · ${wordsPerSentence} palabras/oración`,
	noticeLongWords: (percent, readingTime) =>
		`${percent} palabras largas · ${readingTime} de lectura`,
	calloutTitle: (dateIso) => `Legibilidad — ${dateIso}`,
	targetSource: (source) => {
		switch (source.kind) {
			case "note":
				return "front matter de la nota";
			case "diataxis":
				return source.detail ?? "tipo diátaxis";
			case "tag":
				return `etiqueta ${source.detail}`.trim();
			case "folder":
				return `carpeta ${source.detail}`.trim();
			case "global":
				return "ajuste global";
		}
	},
	propertiesUpdated: "Propiedades de legibilidad actualizadas.",
	propertiesUnchanged: "Las propiedades de legibilidad ya estaban actualizadas.",
	propertiesBatch: (updated, total) =>
		`Propiedades de legibilidad: ${updated} de ${total} notas actualizadas.`,
};

function conclusion(model: StructureConclusionModel): string {
	const flags: string[] = [];
	if (model.cohesion === "loose") {
		flags.push("poco conectadas (el tema cambia entre oraciones)");
	} else if (model.cohesion === "tight") {
		flags.push("muy conectadas");
	}
	if (model.wallOfText > 0) {
		flags.push(
			model.wallOfText === 1
				? "1 sección larga sin subtítulo"
				: `${model.wallOfText} secciones largas sin subtítulos`,
		);
	}
	if (model.headingSkip) flags.push("se omite un nivel de encabezado");
	if (model.noHeadings) flags.push("sin encabezados que muestren la estructura");

	if (model.diataxis !== null) {
		const d = model.diataxis;
		const lead = d.matches
			? `La estructura encaja con el '${d.declared}' declarado`
			: `Declarado '${d.declared}', pero se lee como ${SHAPE_AS[d.looksLike]}`;
		return flags.length > 0 ? `${lead} — ${flags.join("; ")}` : lead;
	}

	const lead = SHAPE[model.shape];
	return flags.length > 0 ? `${lead} — ${flags.join("; ")}` : `${lead}, bien conectada`;
}
