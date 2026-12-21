// Correction guidée d'une réponse écrite : la réponse modèle (tirée du cours) est découpée
// en idées ; chaque idée est « retrouvée » si 40 % au moins de ses mots-clés
// apparaissent dans ce que l'étudiant a écrit. Indicatif : l'étudiant peut corriger les cases.
// Pur (aucun accès au DOM).

const STOP = new Set(("les des une un le la de du et ou en au aux par pour sur dans avec sans sous entre vers chez " +
  "est sont etre ete etait etaient fait faire peut peuvent doit doivent ont avoir avait " +
  "qui que quoi dont quand comme mais donc car puis plus moins tres tout tous toute toutes " +
  "ce cet cette ces son sa ses leur leurs lui elle elles ils il on nous vous se sy ne pas " +
  "aussi ainsi alors meme autre autres deux trois selon cela ceci celui celle ceux celles " +
  "chaque quelque quelques avant apres depuis encore deja entre lorsque parce dautre dune " +
  "notamment surtout souvent bien fois quil quelle quils elles dun dans lors").split(" "));

/** Minuscules, sans accents, apostrophes et tirets transformés en espaces. */
export function normalize(s) {
  return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/\*\*|==|[*_`]/g, " ").replace(/[’'‘\-–—]/g, " ");
}

const stem = (w) => (/^\d+$/.test(w) ? w : w.slice(0, 6));

/** Mots-clés (racines) d'un texte : mots de 4 lettres ou plus hors mots outils, et nombres. */
export function keywords(text) {
  const out = [];
  // Sigles (BCE, PIB, UE, CECA…) : gardés même courts.
  for (const sig of String(text || "").match(/\b[A-ZÉ]{2,6}\b/g) || []) { const w = normalize(sig).trim(); if (w && !out.includes(w)) out.push(w); }
  for (const w of normalize(text).split(/[^a-z0-9]+/)) {
    if (!w) continue;
    if (/^\d+$/.test(w) ? w.length < 2 : w.length < 4 || STOP.has(w)) continue;
    const s = stem(w);
    if (!out.includes(s)) out.push(s);
  }
  return out;
}

/** Découpe une réponse modèle en idées (phrases, points-virgules ; virgules pour les longues listes). */
export function ideas(answer) {
  const clean = String(answer || "").replace(/\s+/g, " ").trim();
  const n = (p) => keywords(p).length;
  let parts = [];
  for (const p of clean.split(/(?<=[.!?])\s+(?=[A-ZÀ-ÖÉÈ«0-9])|\s*;\s*/).map((x) => x.trim()).filter(n)) {
    // Une longue énumération (plus de 12 mots-clés) est découpée aux virgules.
    if (n(p) > 12) parts.push(...p.split(/,\s+/).map((x) => x.trim()).filter(n)); else parts.push(p);
  }
  // Les fragments trop courts (moins de 3 mots-clés) sont rattachés à l'idée précédente.
  const out = [];
  for (const p of parts) {
    if (out.length && n(p) < 3) out[out.length - 1] += (/[.!?]$/.test(out[out.length - 1]) ? " " : " ; ") + p;
    else out.push(p);
  }
  if (out.length > 1 && n(out[0]) < 3) out.splice(0, 2, out[0] + " " + out[1]);
  return out;
}

/**
 * Compare ce qui a été écrit à la réponse modèle.
 * @returns {{ items: {text: string, total: number, found: number, ok: boolean}[], ok: number, total: number, ratio: number }}
 */
export function grade(written, answer) {
  const have = new Set(keywords(written));
  const items = ideas(answer).map((text) => {
    const kw = keywords(text), found = kw.filter((k) => have.has(k)).length;
    return { text, total: kw.length, found, ok: found >= Math.max(1, Math.ceil(kw.length * 0.4)) };
  });
  const ok = items.filter((x) => x.ok).length;
  return { items, ok, total: items.length, ratio: items.length ? ok / items.length : 0 };
}
