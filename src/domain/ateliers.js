// Ateliers d'écriture : analyse d'image (Code) et récit de BD (Expression écrite).
// La grille, les étapes et les critères sont lus dans le texte du cours. Pur.

// Découpe aux virgules qui ne sont pas entre parenthèses.
const splitTop = (s) => { const out = []; let depth = 0, cur = ""; for (const ch of String(s || "")) { if (ch === "(") depth++; if (ch === ")") depth = Math.max(0, depth - 1); if (ch === "," && !depth) { out.push(cur); cur = ""; } else cur += ch; } out.push(cur); return out.map((x) => x.trim()).filter(Boolean); };
const clean = (s) => String(s || "").replace(/\*\*|==/g, "").replace(/\s+/g, " ").trim();

/** Premier chapitre d'une matière dont le titre ou le résumé correspond. */
export function findChapter(m, re) {
  return ((m && m.chapitres) || []).find((c) => re.test(c.titre || "") || re.test(c.resume || "")) || null;
}

/** Lignes du premier tableau qui suit un titre (## …) correspondant à `heading`. */
export function tableAfter(resume, heading) {
  const lines = String(resume || "").split("\n");
  let i = lines.findIndex((l) => /^#{1,4}\s/.test(l) && heading.test(l));
  if (i < 0) return [];
  const rows = [];
  for (i++; i < lines.length; i++) {
    const l = lines[i].trim();
    if (/^#{1,4}\s/.test(l)) break;
    if (!l.startsWith("|")) { if (rows.length) break; continue; }
    const cells = l.replace(/^\||\|$/g, "").split("|").map(clean);
    if (cells.every((c) => /^:?-+:?$/.test(c))) continue;
    rows.push(cells);
  }
  return rows.slice(1); // sans la ligne d'en-tête
}

/** Section d'un résumé (de son titre au titre suivant de même niveau). */
export function section(resume, heading) {
  const lines = String(resume || "").split("\n");
  const i = lines.findIndex((l) => /^##\s/.test(l) && heading.test(l));
  if (i < 0) return "";
  const out = [];
  for (let j = i + 1; j < lines.length && !/^##\s/.test(lines[j]); j++) out.push(lines[j]);
  return out.join("\n").trim();
}

// Points de l'analyse d'image d'après la simulation d'examen du cours :
// description/dénotation /3, perception /3, significations /10 (information et conclusion : sans points propres).
const AXIS_POINTS = [[/description|dénot/i, 3], [/perception/i, 3], [/signification/i, 10]];

/** Grille d'analyse (croix d'analyse) : axes, questions et points. */
export function analysisGrid(chapter) {
  return tableAfter(chapter && chapter.resume, /croix d'analyse/i).map(([axe, q]) => {
    const name = axe.replace(/^\d+\.\s*/, "");
    const pts = (AXIS_POINTS.find(([re]) => re.test(name)) || [null, 0])[1];
    return { name, questions: String(q || "").split(/\s*:\s*/).flatMap(splitTop), points: pts };
  });
}

/** Étapes du schéma de récit (tableau « La préparation » du cours). */
export function storySteps(chapter) {
  return tableAfter(chapter && chapter.resume, /préparation|schéma/i).map(([step, ex]) => ({ name: step.replace(/^\d+\.\s*/, ""), example: ex || "" }));
}

/** Critères de notation (« Fond : a, b… », « Forme : … ») d'une section du cours. */
export function criteria(chapter, heading = /comment c'est noté/i) {
  const out = [];
  for (const l of section(chapter && chapter.resume, heading).split("\n")) {
    const m = clean(l.replace(/^-\s*/, "")).match(/^(Fond|Forme)\s*:\s*(.+)$/i);
    if (!m) continue;
    for (const c of splitTop(m[2].replace(/\.$/, ""))) out.push({ group: m[1], text: c });
  }
  return out;
}

/** Phrases d'un texte (terminées par . ! ? ou …). */
export function sentences(text) {
  return String(text || "").replace(/\s+/g, " ").split(/(?<=[.!?…])\s+/).map((s) => s.trim()).filter((s) => /[A-Za-zÀ-ÿ]/.test(s));
}

// Repérage indicatif des mots de liaison (outil d'aide, pas une liste du cours).
const LINKS = ["alors", "ensuite", "puis", "soudain", "tout à coup", "aussitôt", "mais", "cependant", "pourtant", "toutefois", "donc", "ainsi", "finalement", "enfin", "d'abord", "maintenant", "pendant que", "tandis que", "car", "en effet", "c'est pourquoi", "par conséquent", "au même moment", "dès lors", "lorsque", "quand"];
export function connectors(text) {
  const t = " " + String(text || "").toLowerCase().replace(/[’]/g, "'").replace(/[^a-zà-ÿ' ]+/g, " ") + " ";
  return LINKS.filter((w) => t.includes(" " + w + " "));
}

/** Dialogue (guillemets ou tirets de dialogue) : interdit dans le récit de BD. */
export const hasDialogue = (text) => /[«»"“”]|(^|\n)\s*[–—-]\s/.test(String(text || ""));
