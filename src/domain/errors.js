// Carnet d'erreurs : chaque question de quiz ratée (quiz, examen blanc, Défi éclair) est notée
// dans plan["err|<id de la question>"] = nombre d'erreurs ; une bonne réponse l'efface.
// Seules les questions avec un identifiant stable sont suivies. Pur : aucun accès au DOM.

export const errKey = (q) => (q && typeof q.id === "string" && q.id ? "err|" + q.id : null);

/** Met à jour `plan` (modifié sur place) après une réponse. Renvoie true si quelque chose a changé. */
export function recordAnswer(plan, q, good) {
  const k = errKey(q);
  if (!k || !plan) return false;
  if (good) {
    if (!(k in plan)) return false;
    Reflect.deleteProperty(plan, k);
    return true;
  }
  plan[k] = (Number(plan[k]) || 0) + 1;
  return true;
}

/** Questions du carnet d'erreurs (les plus ratées d'abord), éventuellement filtrées par matière. */
export function errorItems(content, plan, filter) {
  const out = [];
  for (const m of (content && content.matieres) || []) {
    if (filter && m.id !== filter) continue;
    for (const c of m.chapitres || []) for (const q of c.quiz || []) {
      const k = errKey(q);
      const n = k && Number(plan && plan[k]);
      if (n > 0) out.push({ m, c, q, n });
    }
  }
  return out.sort((a, b) => b.n - a.n);
}
