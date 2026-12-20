// Texte à trous : on masque dans un point clé les éléments les plus « mémorisables »
// (nombres et dates, puis noms propres, puis mots longs). Pur : aucun accès au DOM.

const STOP = new Set(["Le", "La", "Les", "Un", "Une", "Des", "Il", "Elle", "Ils", "Elles", "On", "En", "Au", "Aux", "Du", "De", "Ce", "Cet", "Cette", "Ces", "Si", "Et", "Ou", "Mais", "Pour", "Par", "Avec", "Sans", "Dans", "Sur", "Quand", "Qui", "Que", "Quoi", "Ne", "Pas", "Tout", "Tous", "Toute", "Toutes", "Son", "Sa", "Ses", "Leur", "Leurs", "Nous", "Vous", "Je", "Tu", "Y", "À", "A", "C", "L", "D", "N", "S", "J", "Q", "Chaque", "Après", "Avant", "Selon"]);

/** Retire la mise en forme Markdown en ligne (gras, italique, surlignage, code). */
export const plainText = (s) => String(s || "").replace(/\*\*|==|`/g, "").replace(/(^|[^*])\*([^*\s][^*]*)\*/g, "$1$2");

const TOKEN = /[−-]?(?:\d{1,3}(?:[ \u00a0]\d{3})+|\d+(?:[.,]\d+)?)(?:\s?%)?|[\p{L}][\p{L}'’-]*/gu;

/**
 * Découpe un texte en segments, certains masqués.
 * @returns {{t: string, hole: boolean}[]}
 */
export function clozeSegments(text, max = 3) {
  const s = plainText(text);
  const toks = [];
  let m;
  TOKEN.lastIndex = 0;
  while ((m = TOKEN.exec(s))) {
    const w = m[0].replace(/\s+$/, "");
    const i = m.index;
    const before = s.slice(0, i).replace(/\s+$/, "");
    const sentenceStart = !before || /[.!?:;]$/.test(before);
    let kind = 0;
    if (/\d/.test(w)) kind = 3;
    else if (/^\p{Lu}/u.test(w) && !sentenceStart && !STOP.has(w.split(/['’]/)[0])) kind = 2;
    else if (w.length >= 9 && !/['’]/.test(w)) kind = 1;
    toks.push({ i, w, kind });
  }
  // Priorité : nombres > noms propres > mots longs ; on garde l'ordre du texte.
  const chosen = toks.filter((t) => t.kind > 0).sort((a, b) => b.kind - a.kind || a.i - b.i).slice(0, max).sort((a, b) => a.i - b.i);
  if (!chosen.length) return [{ t: s, hole: false }];
  const out = [];
  let pos = 0;
  for (const t of chosen) {
    if (t.i > pos) out.push({ t: s.slice(pos, t.i), hole: false });
    out.push({ t: t.w, hole: true });
    pos = t.i + t.w.length;
  }
  if (pos < s.length) out.push({ t: s.slice(pos), hole: false });
  return out;
}
