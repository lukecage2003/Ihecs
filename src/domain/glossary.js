// Lexique d'une matière : toutes les définitions du cours, et les formes sous lesquelles
// un terme apparaît dans le texte (pour l'expliquer au toucher). Pur.

const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

/** Formes cherchées pour un terme : « Déclarer / affecter » -> déclarer, affecter ; sans parenthèses. */
export function termForms(terme) {
  const base = String(terme || "").replace(/\*+/g, "").replace(/\([^)]*\)/g, " ");
  return [...new Set(base.split(/\s+\/\s+|\s*;\s*|,\s+(?=[A-ZÀ-Ý])/).map((x) => x.replace(/\s+/g, " ").trim()).filter((x) => x.length >= 3))];
}

/**
 * Entrées du lexique d'une matière, triées : { terme, def, clair, ajout, c, forms }.
 * def = définition du cours ; clair = explication simple ; ajout = mot employé mais non défini par le cours.
 */
export function glossary(m) {
  const out = [], seen = new Set();
  const add = (c, terme, def, clair, ajout) => {
    const k = norm(terme).trim();
    if (!terme || seen.has(k)) return;
    seen.add(k);
    out.push({ terme, def: def || "", clair: clair || "", ajout: !!ajout, c, forms: termForms(terme) });
  };
  for (const c of (m && m.chapitres) || []) for (const d of c.definitions || []) if (d && d.terme && d.def) add(c, d.terme, d.def, d.clair, false);
  for (const c of (m && m.chapitres) || []) for (const a of c.aide || []) if (a && a.terme && a.clair) add(c, a.terme, "", a.clair, true);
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
  // Le pluriel (s, x) est reconnu : « commentaires » renvoie à « Commentaire ».
  const find = (w) => { const k = norm(w); return index[k] || index[k.replace(/[sx]$/, "")] || null; };
  return { re: new RegExp("(^|[^\\p{L}\\p{N}])((?:" + forms.map(esc).join("|") + ")[sx]?)(?=$|[^\\p{L}\\p{N}])", "giu"), index, find, norm };
}

/** Recherche dans le lexique (terme ou définition). */
export function searchGlossary(entries, q) {
  const t = norm(q).trim();
  if (!t) return entries;
  return entries.filter((e) => norm(e.terme).includes(t) || norm(e.def).includes(t) || norm(e.clair).includes(t));
}
