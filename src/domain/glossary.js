// Lexique d'une matière : toutes les définitions du cours, et les formes sous lesquelles
// un terme apparaît dans le texte (pour l'expliquer au toucher). Pur.

const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

/** Formes cherchées pour un terme : « Déclarer / affecter » -> déclarer, affecter ; sans parenthèses. */
export function termForms(terme) {
  const base = String(terme || "").replace(/\*+/g, "").replace(/\([^)]*\)/g, " ");
  return [...new Set(base.split(/\s+\/\s+|\s*;\s*|,\s+(?=[A-ZÀ-Ý])/).map((x) => x.replace(/\s+/g, " ").trim()).filter((x) => x.length >= 3))];
}

/** Entrées du lexique d'une matière, triées alphabétiquement : { terme, def, c, forms }. */
export function glossary(m) {
  const out = [], seen = new Set();
  for (const c of (m && m.chapitres) || []) for (const d of c.definitions || []) {
    if (!d || !d.terme || !d.def) continue;
    const k = norm(d.terme).trim();
    if (seen.has(k)) continue;
    seen.add(k);
    out.push({ terme: d.terme, def: d.def, c, forms: termForms(d.terme) });
  }
  return out.sort((a, b) => norm(a.terme).localeCompare(norm(b.terme)));
}

/**
 * Expression régulière qui trouve les termes dans un texte (mots entiers, insensible à la casse ;
 * les plus longs d'abord). Renvoie { re, index } : index[forme normalisée] = entrée.
 */
export function termMatcher(entries) {
  const index = {}, forms = [];
  for (const e of entries) for (const f of e.forms) { const k = norm(f); if (!index[k]) { index[k] = e; forms.push(f); } }
  if (!forms.length) return null;
  forms.sort((a, b) => b.length - a.length);
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return { re: new RegExp("(^|[^\\p{L}\\p{N}])(" + forms.map(esc).join("|") + ")(?=$|[^\\p{L}\\p{N}])", "giu"), index, norm };
}

/** Recherche dans le lexique (terme ou définition). */
export function searchGlossary(entries, q) {
  const t = norm(q).trim();
  if (!t) return entries;
  return entries.filter((e) => norm(e.terme).includes(t) || norm(e.def).includes(t));
}
