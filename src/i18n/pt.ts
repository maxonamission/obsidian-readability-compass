/**
 * Português (BC_E6_S2). Tradução manual — um plugin de legibilidade não pode
 * ter erros de tradução na própria interface.
 */

import { DiataxisCluster, StructureConclusionModel } from "../readability/structure";
import { Strings } from "./types";

const SHAPE: Record<DiataxisCluster, string> = {
	procedural: "Passo a passo",
	reference: "Escaneável, estilo referência",
	explanation: "Prosa fluida",
	mixed: "Estrutura mista",
};

const SHAPE_AS: Record<DiataxisCluster, string> = {
	procedural: "passo a passo",
	reference: "obra de consulta escaneável",
	explanation: "prosa fluida",
	mixed: "estrutura mista",
};

export const PT: Strings = {
	panelEmpty:
		"Nenhuma nota ativa. Abra uma nota Markdown para ver a sua legibilidade.",
	tooShortForScore: (minWords, found) =>
		`Adicione mais texto para uma pontuação estável (mín. ${minWords} palavras; encontradas ${found}).`,
	cjkNotMeaningful:
		"Texto CJK: o LIX supõe palavras separadas por espaços e aqui não faz sentido — nenhuma pontuação mostrada.",
	cjkStatus: "LIX n/a (CJK)",
	scoreLabelLix: "LIX",
	onTarget: (maxLix) => `✓ dentro da meta (máx ${maxLix})`,
	aboveTarget: (maxLix) => `▲ acima da meta (máx ${maxLix})`,
	targetLine: (band, source) => `Meta ${band} · de ${source}`,
	languageUnknown: "idioma desconhecido — só LIX",
	fleschLine: (name, score, label) => `${name} ${score} (${label})`,
	countWords: "Palavras",
	countSentences: "Frases",
	countWordsPerSentence: "Palavras por frase",
	countLongWords: "Palavras longas (>6 letras)",
	countParagraphs: "Parágrafos",
	countReadingTime: "Tempo de leitura",
	footnoteMeasured: (tablesIncluded) =>
		tablesIncluded
			? "Medido no texto corrido incluindo tabelas — front matter, código, links e URLs não contam."
			: "Medido no texto corrido — front matter, código, tabelas, links e URLs não contam.",

	notesSelected: (count) => (count === 1 ? "1 nota" : `${count} notas`),
	backToCurrentNote: "Voltar à nota atual",
	selectionTooShort:
		"Texto insuficiente nesta seleção para uma pontuação estável.",
	scoreLabelLixCombined: "LIX (combinado)",
	mixedTargets:
		"As notas têm metas diferentes — veja as marcas por nota abaixo.",
	notesHardestFirst: "Notas (a mais difícil primeiro)",
	clickToOpenNote: "Clique para abrir esta nota",
	footnoteMulti:
		"Combinado sobre as notas selecionadas; as marcas seguem a meta de cada nota.",

	sectionsTitle: "Seções",
	sectionIntro: "(introdução)",
	clickToJumpSection: "Clique para ir a esta seção",
	sectionValue: (words, lix, mark) =>
		lix === null
			? `${words} p · curta demais para pontuar`
			: `${words} p · LIX ${lix}${mark}`,

	structureTitle: "Estrutura & coesão",
	structureConclusion: (model) => conclusion(model),
	cohesionLabel: "Sobreposição entre frases sucessivas",
	cohesionValue: (percent, topicShift) =>
		`${percent}%${topicShift ? " — as frases mudam de assunto com frequência" : ""}`,
	connectivesLabel: "Densidade de conectivos",
	headingsLabel: "Títulos",
	headingsValue: (count, maxDepth, skips) =>
		`${count} (profundidade ${maxDepth})${skips ? " · nível pulado" : ""}`,
	wallOfTextLabel: "Seções longas (sem subtítulo)",
	wallOfTextValue: (count, longestWords) => `${count} · até ${longestWords} p`,
	diataxisLabel: "Aderência ao Diátaxis",
	diataxisMatch: (declared) => `corresponde a '${declared}'`,
	diataxisMismatch: (declared, looksLike) =>
		`declarado '${declared}', mas lê-se como ${SHAPE_AS[looksLike]}`,
	footnoteStructure:
		"Indicações descritivas, fora da pontuação LIX — estrutura e coesão são um eixo à parte que as fórmulas não captam.",

	hardestParagraphs: "Parágrafos mais densos",
	longestSentences: "Frases mais longas",
	paragraphPrefix: (lix, words) => `LIX ${lix} · ${words} p · `,
	sentencePrefix: (words, noteLabel) =>
		`${words} p · ${noteLabel !== null ? `${noteLabel} · ` : ""}`,
	clickToJumpParagraph: "Clique para ir a este parágrafo",
	clickToJumpSentence: "Clique para ir a esta frase",
	showMore: (hidden) => `Mostrar mais (${hidden} ocultos)`,

	lixBand: {
		"very easy": "muito fácil",
		easy: "fácil",
		average: "médio",
		difficult: "difícil",
		"very difficult": "muito difícil",
	},
	fleschLabel: {
		"very easy": "muito fácil",
		easy: "fácil",
		"fairly easy": "bastante fácil",
		plain: "simples",
		"fairly difficult": "bastante difícil",
		difficult: "difícil",
		"very difficult": "muito difícil",
	},

	wordsSelected: (words) => `${words} selecionadas`,
	statusAria: "Legibilidade — clique para detalhes",
	statusAriaWithTarget: (band, maxLix, source) =>
		`Legibilidade — meta ${band} (LIX ≤ ${maxLix}) de ${source} — clique para detalhes`,

	noticeTitleSelection: "Seleção",
	noticeTitleCurrentNote: "Nota atual",
	noticeTooShort: (minWords, found) =>
		`Curta demais para uma pontuação estável (mín. ${minWords} palavras; encontradas ${found}).`,
	noticeTargetOn: (maxLix, sourceSuffix) => `dentro da meta (máx ${maxLix}${sourceSuffix})`,
	noticeTargetAbove: (maxLix, sourceSuffix) =>
		`acima da meta (máx ${maxLix}${sourceSuffix})`,
	noticeCounts: (words, sentences, wordsPerSentence) =>
		`${words} palavras · ${sentences} frases · ${wordsPerSentence} palavras/frase`,
	noticeLongWords: (percent, readingTime) =>
		`${percent} palavras longas · ${readingTime} de leitura`,
	calloutTitle: (dateIso) => `Legibilidade — ${dateIso}`,
	targetSource: (source) => {
		switch (source.kind) {
			case "note":
				return "front matter da nota";
			case "diataxis":
				return source.detail ?? "tipo diátaxis";
			case "tag":
				return `etiqueta ${source.detail}`.trim();
			case "folder":
				return `pasta ${source.detail}`.trim();
			case "global":
				return "configuração global";
		}
	},
	propertiesUpdated: "Propriedades de legibilidade atualizadas.",
	propertiesUnchanged: "As propriedades de legibilidade já estavam atualizadas.",
	propertiesBatch: (updated, total) =>
		`Propriedades de legibilidade: ${updated} de ${total} notas atualizadas.`,
};

function conclusion(model: StructureConclusionModel): string {
	const flags: string[] = [];
	if (model.cohesion === "loose") {
		flags.push("pouco conectadas (o assunto muda entre frases)");
	} else if (model.cohesion === "tight") {
		flags.push("fortemente conectadas");
	}
	if (model.wallOfText > 0) {
		flags.push(
			model.wallOfText === 1
				? "1 seção longa sem subtítulo"
				: `${model.wallOfText} seções longas sem subtítulos`,
		);
	}
	if (model.headingSkip) flags.push("um nível de título é pulado");
	if (model.noHeadings) flags.push("sem títulos que mostrem a estrutura");

	if (model.diataxis !== null) {
		const d = model.diataxis;
		const lead = d.matches
			? `A estrutura corresponde ao '${d.declared}' declarado`
			: `Declarado '${d.declared}', mas lê-se como ${SHAPE_AS[d.looksLike]}`;
		return flags.length > 0 ? `${lead} — ${flags.join("; ")}` : lead;
	}

	const lead = SHAPE[model.shape];
	return flags.length > 0 ? `${lead} — ${flags.join("; ")}` : `${lead}, bem conectada`;
}
