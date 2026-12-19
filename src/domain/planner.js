// Planning automatique, « plan d'attaque ».
// Méthodes appliquées (voir la page Méthode) :
// - charge quotidienne limitée (DAILY_MIN minutes de cours, hors fiches) ;
// - chaque matière avance à son rythme pour finir 3 jours avant son examen,
//   et la capacité restante va à l'examen le plus proche : la première lecture
//   est terminée tôt, il reste du temps pour réviser ;
// - plusieurs matières le même jour (pratique entrelacée) ;
// - le lendemain d'un chapitre : rappel de mémoire (pratique de récupération) ;
// - chaque jour : fiches en répétition espacée ;
// - J-2 : toutes les fiches ; J-1 : examen blanc.
// Fonction pure : la date du jour est fournie par l'appelant.

import { addDays, dayKey, daysBetween, examDate, fmtTime, parseDay, startOfDay } from "../core/dates.js";
import { chapStats, MASTERED_THRESHOLD } from "./progress.js";

export const DAILY_MIN = 240;
export const QUIZ_MIN = 10;
export const RECALL_MIN = 10;
export const CARDS_MIN = 30;
const DEFAULT_CHAPTER_MIN = 45;
/** Pseudo-matière des tâches communes à toutes les matières. */
const ALL = { id: "toutes", nom: "Toutes matières", couleur: "#0a84ff" };

/**
 * @returns {{k: string, d: Date, tasks: object[], min: number}[]} jours triés,
 *   chacun avec ses tâches et sa charge estimée en minutes.
 */
export function buildPlan(content, state, today) {
  const t0 = startOfDay(today);
  const days = {};
  const push = (d, task) => { const k = dayKey(d); (days[k] = days[k] || []).push(task); };
  const queues = [];
  let lastExam = null;

  (content.matieres || []).forEach((m) => {
    const ex = examDate(m);
    if (!ex) return;
    const exDay = startOfDay(ex);
    if (exDay < t0) return;
    if (!lastExam || exDay > lastExam) lastExam = exDay;
    push(exDay, { exam: true, m, key: m.id + "|exam", titre: "Examen : " + m.nom, sub: fmtTime(ex) + " · " + ((m.examen && m.examen.type) || "") });
    const ch = m.chapitres || [];
    if (!ch.length) {
      push(t0, { m, key: m.id + "|ajout", titre: "Ajouter les cours de " + m.nom, sub: "Aucun chapitre enregistré pour cette matière", href: "#m-" + m.id });
      return;
    }
    const items = ch.filter((c) => chapStats(state, m, c).p < MASTERED_THRESHOLD).map((c) => ({ c, min: (c.duree || DEFAULT_CHAPTER_MIN) + ((c.quiz || []).length ? QUIZ_MIN : 0) }));
    let deadline = addDays(exDay, -3);
    if (deadline < t0) deadline = t0;
    queues.push({ m, exDay, deadline, items });
    const d2 = addDays(exDay, -2), d1 = addDays(exDay, -1);
    if (d2 >= t0) push(d2, { m, key: m.id + "|fiches-final", titre: "Révision de toutes les fiches", sub: m.nom + " · fiches de toute la matière, mélangées", href: "#revision", min: 60 });
    if (d1 >= t0) push(d1, { m, key: m.id + "|blanc", titre: "Examen blanc", sub: m.nom + " · toutes les questions, sans regarder le cours", href: "#blanc-" + m.id, min: 45 });
  });

  queues.sort((a, b) => a.deadline - b.deadline || a.exDay - b.exDay);
  const remaining = (q) => q.items.reduce((a, x) => a + x.min, 0);

  const place = (d, q, it) => {
    const m = q.m, c = it.c, base = "#c-" + m.id + "-" + c.id + "-";
    push(d, { m, key: m.id + "|etude|" + c.id, titre: "Étudier : " + c.titre, sub: m.nom + " · lis le résumé en te posant des questions, puis les fiches", href: base + "resume", min: c.duree || DEFAULT_CHAPTER_MIN });
    if ((c.quiz || []).length) push(d, { m, key: m.id + "|quiz|" + c.id, titre: "Quiz : " + c.titre, sub: m.nom + " · vise 80 % ou plus", href: base + "quiz", min: QUIZ_MIN });
    const next = addDays(d, 1);
    if (next <= addDays(q.exDay, -2)) push(next, { m, key: m.id + "|rappel|" + c.id, titre: "Rappel de mémoire : " + c.titre, sub: m.nom + " · écris tout ce dont tu te souviens, puis vérifie", href: base + "essentiel", min: RECALL_MIN });
  };

  queues.forEach((q) => { q.total = remaining(q); q.done = 0; q.span = daysBetween(t0, q.deadline) + 1; q.last = null; });
  const take = (d, q) => { const it = q.items.shift(); place(d, q, it); q.done += it.min; q.last = d; return it.min; };
  for (let d = t0; queues.some((q) => q.items.length); d = addDays(d, 1)) {
    let used = (days[dayKey(d)] || []).reduce((a, t) => a + (t.min || 0), 0);
    const idx = daysBetween(t0, d) + 1;
    // 1. Rythme régulier : chaque matière suit sa part pour finir 3 jours avant l'examen.
    queues.forEach((q) => {
      const target = q.total * Math.min(1, idx / q.span);
      while (q.items.length && (d >= q.deadline || q.done + q.items[0].min / 2 <= target)) used += take(d, q);
    });
    // 2. La capacité restante va aux examens les plus proches (on prend de l'avance).
    for (const q of queues) while (q.items.length && used + q.items[0].min <= DAILY_MIN) used += take(d, q);
  }

  // Deuxième passage : entre la fin de la première lecture et J-2.
  queues.forEach((q) => {
    const from = q.last ? addDays(q.last, 1) : t0;
    for (let d = from; d <= addDays(q.exDay, -3); d = addDays(d, 1)) {
      push(d, { m: q.m, key: q.m.id + "|passage2|" + dayKey(d), titre: "Deuxième passage : " + q.m.nom, sub: "Récite un chapitre de mémoire, refais un quiz raté, revois les points faibles", href: "#m-" + q.m.id, min: 45 });
    }
  });

  // Fiches du jour, chaque jour jusqu'au dernier examen.
  if (lastExam) {
    for (let d = t0; d < lastExam; d = addDays(d, 1)) {
      const k = dayKey(d);
      const tasks = days[k] || [];
      if (tasks.some((t) => t.key.endsWith("|fiches-final"))) continue;
      (days[k] = tasks).unshift({ m: ALL, key: "srs|" + k, titre: "Fiches du jour (répétition espacée)", sub: "Toutes matières · d'abord les fiches à revoir, puis les nouvelles", href: "#revision", min: CARDS_MIN, daily: true });
    }
  }

  return Object.keys(days).sort().map((k) => ({ k, d: parseDay(k), tasks: days[k], min: days[k].reduce((a, t) => a + (t.min || 0), 0) }));
}
