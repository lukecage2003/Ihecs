// Accroches pour retenir les dates : calculées à partir des dates du cours uniquement
// (même jour de l'année, écarts ronds, années chargées), et découpage en blocs. Pur.

import { yearOf } from "./timeline.js";

const MOIS = ["", "janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const ROUND = [10, 20, 25, 50, 75, 100, 150, 200];

/** Blocs d'environ `size` dates consécutives (la mémoire immédiate tient 4 à 7 éléments). */
export function dateBlocks(items, size = 6) {
  const n = Math.max(1, Math.round(items.length / size));
  const per = Math.ceil(items.length / n), out = [];
  for (let i = 0; i < items.length; i += per) out.push(items.slice(i, i + per));
  return out;
}

/**
 * Accroches entre dates : { kind, titre, items }.
 * - « jour » : même jour et même mois, années différentes ;
 * - « annee » : au moins deux événements la même année ;
 * - « ecart » : écart rond (10, 25, 50, 100… ans) entre deux dates précises.
 */
export function dateHooks(items, max = 30) {
  const out = [];
  const byDay = new Map(), byYear = new Map();
  for (const x of items) {
    const md = x.key % 10000, y = yearOf(x.key);
    if (md % 100 && Math.floor(md / 100)) { const k = md; if (!byDay.has(k)) byDay.set(k, []); byDay.get(k).push(x); }
    if (!byYear.has(y)) byYear.set(y, []); byYear.get(y).push(x);
  }
  for (const [k, arr] of byDay) {
    const ys = new Set(arr.map((x) => yearOf(x.key)));
    if (arr.length > 1 && ys.size > 1) out.push({ kind: "jour", titre: "Le " + (k % 100 === 1 ? "1er" : k % 100) + " " + MOIS[Math.floor(k / 100)] + ", " + arr.length + " fois", items: arr });
  }
  for (const [y, arr] of byYear) if (arr.length > 1) out.push({ kind: "annee", titre: y + " : " + arr.length + " événements la même année", items: arr });
  const precise = items.filter((x) => x.key % 10000);
  const seen = new Set();
  for (let i = 0; i < precise.length; i++) for (let j = i + 1; j < precise.length; j++) {
    const a = precise[i], b = precise[j], gap = yearOf(b.key) - yearOf(a.key);
    if (!ROUND.includes(gap)) continue;
    // Une seule accroche par couple d'années ; les petits écarts seulement entre dates au jour près.
    if (gap < 50 && (!(a.key % 100) || !(b.key % 100))) continue;
    const id = yearOf(a.key) + "|" + yearOf(b.key);
    if (seen.has(id)) continue;
    seen.add(id);
    out.push({ kind: "ecart", titre: gap + " ans d'écart", items: [a, b], gap });
  }
  // Les plus parlantes d'abord : même jour, puis grands écarts ronds, puis années chargées.
  const rank = (h) => (h.kind === "jour" ? 0 : h.kind === "ecart" ? (h.gap >= 100 ? 1 : 2) : 3);
  return out.sort((a, b) => rank(a) - rank(b) || (b.gap || 0) - (a.gap || 0)).slice(0, max);
}
