// « Prêt pour l'examen ? » : critères mesurés sur la progression réelle, et la prochaine action.
// Les seuils sont des repères de travail, pas une prédiction de note.

import { chapStats } from "./progress.js";
import { qeKey } from "./oral.js";

export const SEUILS = { quiz: 0.8, quizPart: 0.9, fiches: 0.8, qe: 0.7, blanc: 12 };

export function readiness(state, m) {
  const ch = m.chapitres || [];
  const plan = (state && state.plan) || {};
  const stats = ch.map((c) => ({ c, s: chapStats(state, m, c) }));
  const out = [];
  const unread = stats.filter((x) => !x.s.lu);
  out.push({ id: "lu", label: "Chapitres étudiés", done: ch.length - unread.length, total: ch.length, ok: !unread.length,
    next: unread.length ? { label: "Étudier « " + unread[0].c.titre + " » en séance guidée", href: "#guide-" + m.id + "-" + unread[0].c.id } : null });
  const wq = stats.filter((x) => (x.c.quiz || []).length);
  if (wq.length) {
    const good = wq.filter((x) => (x.s.quizBest || 0) >= SEUILS.quiz);
    const weak = wq.filter((x) => (x.s.quizBest || 0) < SEUILS.quiz).sort((a, b) => (a.s.quizBest || 0) - (b.s.quizBest || 0));
    out.push({ id: "quiz", label: "Quiz réussis à 80 %", done: good.length, total: wq.length, ok: good.length >= Math.ceil(wq.length * SEUILS.quizPart),
      next: weak.length ? { label: "Refaire le quiz « " + weak[0].c.titre + " »", href: "#c-" + m.id + "-" + weak[0].c.id + "-quiz" } : null });
  }
  const tf = stats.reduce((a, x) => a + x.s.total, 0);
  if (tf) {
    const mf = stats.reduce((a, x) => a + x.s.mastered, 0);
    out.push({ id: "fiches", label: "Fiches sues", done: mf, total: tf, ok: mf / tf >= SEUILS.fiches, next: { label: "Faire les fiches du jour", href: "#revision" } });
  }
  const qs = ch.flatMap((c) => (c.questionsExamen || []).map((q, i) => qeKey(m, c, q, i)));
  if (qs.length) {
    const ok = qs.filter((k) => plan[k]).length;
    out.push({ id: "qe", label: "Questions d'examen maîtrisées", done: ok, total: qs.length, ok: ok / qs.length >= SEUILS.qe, next: { label: "Un oral de 5 questions", href: "#oral-" + m.id } });
  }
  if (wq.length) {
    const rec = plan["blanc|" + m.id];
    const best = rec && typeof rec.best === "number" ? rec.best : null;
    out.push({ id: "blanc", label: "Examen blanc (meilleure note)", done: best, total: 20, ok: best !== null && best >= SEUILS.blanc, note: true,
      next: { label: "Passer l'examen blanc chronométré", href: "#epreuve-" + m.id } });
  }
  const nOk = out.filter((x) => x.ok).length;
  const verdict = nOk === out.length ? "pret" : nOk * 2 >= out.length ? "presque" : "pas";
  const first = out.find((x) => !x.ok && x.next);
  return { criteria: out, verdict, next: first ? first.next : null };
}
