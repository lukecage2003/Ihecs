// Répétition espacée — système de Leitner (comportement actuel, inchangé).
// Le remplacement par FSRS est prévu à une phase ultérieure.
// Fonctions pures : la date du jour est fournie par l'appelant.

import { addDays, dayKey, daysBetween, startOfDay } from "../core/dates.js";

export const INTERVALS = [0, 1, 2, 4, 8, 16, 32];
export const MAX_BOX = 6;
export const MASTERED_BOX = 3;

/**
 * Identifiant d'une fiche : son identifiant stable s'il existe (espace réel, v2),
 * sinon la clé v1 fondée sur la position (fixtures de démonstration, défaut C1).
 */
export const cardKey = (m, c, i, f) => (f && f.id ? f.id : m.id + "|" + c.id + "|" + i);

export const cardState = (cartes, k) => (cartes && cartes[k]) || { box: 0, due: null };

export const isDue = (cartes, k, today, exam) => {
  const s = cardState(cartes, k);
  if (!s.due || s.due <= dayKey(today)) return true;
  // Fiche programmée après l'examen (ancien espacement) : elle revient la veille.
  if (exam && s.due >= dayKey(exam)) { const left = daysBetween(startOfDay(today), startOfDay(exam)); return left >= 0 && left <= 1; }
  return false;
};

/**
 * Nouvel état d'une fiche après une note.
 * 1 = à revoir (boîte 0, aujourd'hui) · 2 = difficile (boîte ≥ 1, demain)
 * 3 = bien (boîte + 1) · 4 = facile (boîte + 2)
 */
/**
 * Espacement calé sur l'examen (Cepeda et al., 2008 : l'écart idéal entre deux révisions
 * vaut environ 20 à 40 % du temps qui reste avant l'épreuve). Une fiche sue ne revient
 * jamais après l'examen : au plus tard la veille, et au plus tôt dans un quart du temps restant.
 */
export function examCap(delay, today, exam) {
  if (!exam || delay <= 1) return delay;
  const left = daysBetween(startOfDay(today), startOfDay(exam));
  if (left <= 1) return delay;
  return Math.max(1, Math.min(delay, Math.round(left * 0.25) || 1, left - 1));
}

export function rate(prev, r, today, exam) {
  const s = { box: prev ? prev.box : 0, due: prev ? prev.due : null };
  if (r === 1) s.box = 0;
  else if (r === 2) s.box = Math.max(1, s.box);
  else if (r === 3) s.box = Math.min(MAX_BOX, s.box + 1);
  else if (r === 4) s.box = Math.min(MAX_BOX, s.box + 2);
  else throw new RangeError("Note invalide : " + r);
  const delay = r === 1 ? 0 : r === 2 ? 1 : examCap(INTERVALS[s.box], today, exam);
  s.due = dayKey(addDays(today, delay));
  return s;
}

/** Délai affiché sur le bouton de note (3 ou 4), en jours. */
export const nextDelay = (prev, r, today, exam) => {
  const d = INTERVALS[Math.min(MAX_BOX, (prev ? prev.box : 0) + (r === 3 ? 1 : 2))];
  return today ? examCap(d, today, exam) : d;
};

export function allCards(content, filter) {
  const out = [];
  (content.matieres || []).forEach((m) => {
    if (filter && filter !== m.id) return;
    (m.chapitres || []).forEach((c) => (c.fiches || []).forEach((f, i) => out.push({ m, c, f, k: cardKey(m, c, i, f) })));
  });
  return out;
}

const examOf = (m) => (m && m.examen && m.examen.date ? new Date(m.examen.date) : null);
export const dueCards = (content, cartes, today, filter) => allCards(content, filter).filter((x) => isDue(cartes, x.k, today, examOf(x.m)));

/**
 * Points faibles : fiches déjà révisées mais encore fragiles (boîte 0 ou 1),
 * qu'elles soient dues ou non. Les plus fragiles d'abord. Les fiches jamais vues n'y sont pas.
 */
export const weakCards = (content, cartes, filter) => allCards(content, filter)
  .filter((x) => { const s = cartes && cartes[x.k]; return s && s.due && s.box <= 1; })
  .sort((a, b) => cartes[a.k].box - cartes[b.k].box);

/**
 * Ordre de travail des fiches dues : d'abord celles déjà vues (à revoir),
 * puis les nouvelles des chapitres lus, puis les autres nouvelles,
 * par examen le plus proche. Les fiches à revoir sont mélangées par `mix`
 * (matières entrelacées) ; les nouvelles gardent l'ordre du cours, pour ne pas
 * tomber sur une question hors contexte. Fonction pure.
 * @returns {{list: object[], revoir: number, nouvelles: number}}
 */
export function orderDue(items, cartes, lu, today, mix = (a) => a) {
  const t = +today;
  const examRank = (m) => {
    const d = m && m.examen && m.examen.date ? Date.parse(m.examen.date) : NaN;
    return isNaN(d) || d < t - 86400000 ? Infinity : d;
  };
  const seen = [], read = [], rest = [];
  items.forEach((x) => {
    const s = cartes && cartes[x.k];
    if (s && s.due) seen.push(x);
    else if (lu && lu[x.m.id + "|" + x.c.id]) read.push(x);
    else rest.push(x);
  });
  const byExam = (arr) => {
    const groups = new Map();
    arr.forEach((x) => { const r = examRank(x.m); if (!groups.has(r)) groups.set(r, []); groups.get(r).push(x); });
    return [...groups.keys()].sort((a, b) => a - b).flatMap((r) => groups.get(r));
  };
  return { list: [...mix(seen), ...byExam(read), ...byExam(rest)], revoir: seen.length, nouvelles: read.length + rest.length };
}
