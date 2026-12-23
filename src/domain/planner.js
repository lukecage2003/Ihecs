// Planning automatique, « plan d'attaque ».
// Méthodes appliquées (voir la page Méthode) :
// - les matières passent dans l'ordre de leurs examens (échéance la plus proche
//   d'abord), deux à la fois au plus : la première lecture finit tôt et il reste
//   du temps pour réviser, sans éparpillement ;
// - chaque matière finit sa première lecture 3 jours avant son examen ;
// - charge limitée : les heures choisies par jour (tout compris,
//   hors routine courte), moins la veille d'un examen et le jour d'un examen ;
//   une matière en retard peut lire jusqu'à J-2, jamais après ;
// - le lendemain d'un chapitre : rappel de mémoire (pratique de récupération) ;
// - entre la fin de la lecture et J-3 : deuxièmes passages, dans le temps qui reste ;
// - chaque jour : fiches en répétition espacée ;
// - entraînement au format réel de l'examen : dictée, analyse d'image, récit,
//   questions officielles du syllabus, dates, selon ce que le cours contient ;
// - J-2 : toutes les fiches ; J-1 : examen blanc au format réel ; jour J : fiche dernière heure.
// Fonction pure : la date du jour est fournie par l'appelant.

import { addDays, dayKey, daysBetween, examDate, fmtTime, parseDay, startOfDay } from "../core/dates.js";
import { findChapter } from "./ateliers.js";
import { examFormat, examMinutes } from "./mock.js";
import { chapStats, MASTERED_THRESHOLD } from "./progress.js";

/** Heures de travail par jour (tout compris), réglables dans le Planning. */
export const DEFAULT_HOURS = 6;
export const HOURS_CHOICES = [3, 4, 5, 6, 7, 8];
/** Routine quotidienne courte (fiches, dictée, dates), comptée à part. */
export const ROUTINE_MIN = 55;
/** Heures choisies (state.plan.heures), sinon la valeur par défaut. */
export const hoursOf = (state) => { const h = Number(state && state.plan && state.plan.heures); return HOURS_CHOICES.includes(h) ? h : DEFAULT_HOURS; };
/** Budget d'un jour normal (cours, quiz, rappels, entraînements), hors routine quotidienne. */
export const dailyBudget = (state) => hoursOf(state) * 60 - ROUTINE_MIN;
export const DAILY_MIN = DEFAULT_HOURS * 60 - ROUTINE_MIN;
export const QUIZ_MIN = 10;
export const RECALL_MIN = 10;
export const CARDS_MIN = 30;
/** Au plus deux matières en première lecture le même jour. */
export const MAX_SUBJECTS = 2;
const DEFAULT_CHAPTER_MIN = 45;
/** Routine quotidienne courte (fiches, dictée, dates), hors budget du jour. */
const ROUTINE = /^srs\||\|(dictee|dates)\|/;
/** Pseudo-matière des tâches communes à toutes les matières. */
const ALL = { id: "toutes", nom: "Toutes matières", couleur: "#0a84ff" };

/**
 * @returns {{k: string, d: Date, tasks: object[], min: number}[]} jours triés,
 *   chacun avec ses tâches et sa charge estimée en minutes.
 */
export function buildPlan(content, state, today) {
  // Triage : si une matière ne tient pas dans le temps, des chapitres passent en
  // lecture de l'essentiel (deux fois plus courte), un à la fois et répartis entre
  // les matières qui se disputent ce temps (même échéance ou plus proche).
  const fast = new Set();
  const subjects = (content.matieres || []).filter((m) => examDate(m) && startOfDay(examDate(m)) >= startOfDay(today));
  const open = (m) => (m.chapitres || []).filter((c) => !fast.has(m.id + "|" + c.id) && chapStats(state, m, c).p < MASTERED_THRESHOLD);
  let r = schedule(content, state, today, fast);
  for (let pass = 0; pass < 200 && r.late.size; pass++) {
    const limit = Math.max(...[...r.late.keys()].map((id) => examDate(subjects.find((m) => m.id === id))));
    const pool = subjects.filter((m) => examDate(m) <= limit && open(m).length);
    if (!pool.length) break;
    // La matière la moins « allégée » jusqu'ici cède son chapitre le plus long.
    const share = (m) => (m.chapitres || []).filter((c) => fast.has(m.id + "|" + c.id)).length / Math.max(1, (m.chapitres || []).length);
    const m = pool.sort((x, y) => share(x) - share(y) || examDate(y) - examDate(x))[0];
    const c = open(m).sort((x, y) => (y.duree || DEFAULT_CHAPTER_MIN) - (x.duree || DEFAULT_CHAPTER_MIN))[0];
    fast.add(m.id + "|" + c.id);
    r = schedule(content, state, today, fast);
  }
  return r.plan;
}

function schedule(content, state, today, fast) {
  const t0 = startOfDay(today);
  const days = {};
  const push = (d, task) => { const k = dayKey(d); (days[k] = days[k] || []).push(task); };
  const queues = [];
  const examDays = new Set();
  let lastExam = null;

  (content.matieres || []).forEach((m) => {
    const ex = examDate(m);
    if (!ex) return;
    const exDay = startOfDay(ex);
    if (exDay < t0) return;
    examDays.add(dayKey(exDay));
    if (!lastExam || exDay > lastExam) lastExam = exDay;
    const ch = m.chapitres || [];
    if (ch.length) push(exDay, { m, key: m.id + "|flash", titre: "Fiche dernière heure", sub: m.nom + " · dates, définitions et pièges, juste avant d'entrer", href: "#flash-" + m.id, min: 20 });
    push(exDay, { exam: true, m, key: m.id + "|exam", titre: "Examen : " + m.nom, sub: fmtTime(ex) + " · " + ((m.examen && m.examen.type) || "") });
    if (!ch.length) {
      push(t0, { m, key: m.id + "|ajout", titre: "Ajouter les cours de " + m.nom, sub: "Aucun chapitre enregistré pour cette matière", href: "#m-" + m.id });
      return;
    }
    const items = ch.filter((c) => chapStats(state, m, c).p < MASTERED_THRESHOLD).map((c) => {
      const quick = fast.has(m.id + "|" + c.id), read = c.duree || DEFAULT_CHAPTER_MIN;
      return { c, quick, read: quick ? Math.round(read / 2) : read, min: (quick ? Math.round(read / 2) : read) + ((c.quiz || []).length ? QUIZ_MIN : 0) };
    });
    let deadline = addDays(exDay, -3);
    if (deadline < t0) deadline = t0;
    queues.push({ m, exDay, deadline, items });
    const d2 = addDays(exDay, -2), d1 = addDays(exDay, -1);
    if (d2 >= t0) push(d2, { m, key: m.id + "|fiches-final", titre: "Révision de toutes les fiches", sub: m.nom + " · fiches de toute la matière, mélangées", href: "#revision", min: 60 });
    const real = examMinutes(m.examen);
    if (d1 >= t0) push(d1, { m, key: m.id + "|blanc", titre: "Examen blanc", sub: m.nom + " · au format réel, chronométré, sans regarder le cours", href: "#epreuve-" + m.id, min: Math.min(120, real || 45) });
    practice(m, ch, t0, exDay, push);
  });

  // Budget d'un jour (tout compris, hors routine quotidienne) : moins la veille d'un examen et le jour même.
  // Veille d'un examen : 70 % (examen blanc compris) ; jour d'un examen : 40 %.
  const DAILY = dailyBudget(state), EVE = Math.round(DAILY * 0.7), EXAM_DAY = Math.round(DAILY * 0.4);
  const capOf = (d) => examDays.has(dayKey(d)) ? EXAM_DAY : examDays.has(dayKey(addDays(d, 1))) ? EVE : DAILY;
  const usedOn = (d) => (days[dayKey(d)] || []).reduce((a, t) => a + (t.exam || ROUTINE.test(t.key) ? 0 : t.min || 0), 0);
  const freeBetween = (from, to) => { let s = 0; for (let d = from; d <= to; d = addDays(d, 1)) s += Math.max(0, capOf(d) - usedOn(d)); return s; };

  queues.sort((a, b) => a.deadline - b.deadline || a.exDay - b.exDay);
  const remaining = (q) => q.items.reduce((a, x) => a + x.min, 0);

  const place = (d, q, it) => {
    const m = q.m, c = it.c, base = "#c-" + m.id + "-" + c.id + "-";
    push(d, it.quick
      ? { m, key: m.id + "|etude|" + c.id, titre: "Lire l'essentiel : " + c.titre, sub: m.nom + " · faute de temps : points clés, définitions et astuces, puis le quiz", href: base + "essentiel", min: it.read, quick: true }
      : { m, key: m.id + "|etude|" + c.id, titre: "Étudier : " + c.titre, sub: m.nom + " · lis le résumé en te posant des questions, puis les fiches", href: base + "resume", min: it.read });
    if ((c.quiz || []).length) push(d, { m, key: m.id + "|quiz|" + c.id, titre: "Quiz : " + c.titre, sub: m.nom + " · vise 80 % ou plus", href: base + "quiz", min: QUIZ_MIN });
    const next = addDays(d, 1), last = addDays(q.exDay, -2);
    if (next <= last) push(next, { m, key: m.id + "|rappel|" + c.id, titre: "Rappel de mémoire : " + c.titre, sub: m.nom + " · écris tout ce dont tu te souviens, puis vérifie", href: base + "essentiel", min: RECALL_MIN });
    // Questions officielles du syllabus : à rédiger le surlendemain, par écrit.
    const marge = (c.questionsExamen || []).filter((x) => x.marge).length;
    if (marge) {
      let when = addDays(d, 2);
      if (when > last) when = next <= last ? next : d;
      push(when, { m, key: m.id + "|marge|" + c.id, titre: "Questions du syllabus : " + c.titre, sub: m.nom + " · rédige les " + marge + " question" + (marge > 1 ? "s" : "") + " officielles sans le cours, puis compare", href: base + "examen", min: Math.min(45, 5 * marge) });
    }
  };

  queues.forEach((q) => { q.last = null; q.hard = addDays(q.exDay, -2) < t0 ? t0 : addDays(q.exDay, -2); });
  const late = new Map();
  const take = (d, q) => { const it = q.items.shift(); place(d, q, it); q.last = d; return it.min; };
  for (let d = t0; queues.some((q) => q.items.length); d = addDays(d, 1)) {
    const cap = capOf(d);
    let used = usedOn(d);
    // 1. Rattrapage : une matière en retard termine sa lecture au plus tard à J-2.
    queues.forEach((q) => {
      if (d < q.hard) return;
      while (q.items.length) {
        const room = capOf(d) - used, n = take(d, q);
        if (n > room) late.set(q.m.id, (late.get(q.m.id) || 0) + n - Math.max(0, room));
        used += n;
      }
    });
    // 2. Les deux échéances les plus proches, chapitre par chapitre (entrelacement).
    const open = queues.filter((q) => q.items.length);
    if (!open.length) continue;
    const first = open[0];
    // Si la première matière est juste dans les temps, elle prend toute la journée.
    const tight = remaining(first) >= 0.9 * freeBetween(d, first.deadline);
    const active = tight ? [first] : open.slice(0, MAX_SUBJECTS);
    let progress = true;
    while (progress) {
      progress = false;
      for (const q of active) {
        if (q.items.length && used + q.items[0].min <= cap) { used += take(d, q); progress = true; }
      }
    }
    // Journée encore libre mais chapitre trop long : on le commence quand même.
    if (cap >= DAILY && used < cap / 2 && first.items.length) used += take(d, first);
  }

  // Deuxièmes passages : entre la fin de la lecture et J-3, dans le temps qui reste,
  // deux matières par jour au plus (les examens les plus proches).
  for (let d = t0; lastExam && d < lastExam; d = addDays(d, 1)) {
    if (examDays.has(dayKey(d))) continue;
    const ready = queues.filter((q) => !q.items.length && (!q.last || q.last < d) && d <= addDays(q.exDay, -3)).sort((a, b) => a.exDay - b.exDay).slice(0, 2);
    for (const q of ready) {
      const free = capOf(d) - usedOn(d);
      if (free < 30) break;
      push(d, { m: q.m, key: q.m.id + "|passage2|" + dayKey(d), titre: "Deuxième passage : " + q.m.nom, sub: "Récite un chapitre de mémoire, refais un quiz raté, revois les points faibles", href: "#m-" + q.m.id, min: free >= 45 ? 45 : 30 });
    }
  }

  // Fiches du jour, chaque jour jusqu'au dernier examen.
  if (lastExam) {
    for (let d = t0; d < lastExam; d = addDays(d, 1)) {
      const k = dayKey(d);
      const tasks = days[k] || [];
      if (tasks.some((t) => t.key.endsWith("|fiches-final"))) continue;
      (days[k] = tasks).unshift({ m: ALL, key: "srs|" + k, titre: "Fiches du jour (répétition espacée)", sub: "Toutes matières · d'abord les fiches à revoir, puis les nouvelles", href: "#revision", min: CARDS_MIN, daily: true });
    }
  }

  const plan = Object.keys(days).sort().map((k) => ({ k, d: parseDay(k), tasks: days[k], min: days[k].reduce((a, t) => a + (t.min || 0), 0) }));
  return { plan, late };
}

/** Entraînements au format réel, selon ce que le cours de la matière contient. */
function practice(m, ch, t0, exDay, push) {
  const f = examFormat(m);
  const at = (n) => addDays(exDay, -n);
  const each = (fn) => { for (let d = t0; d < exDay; d = addDays(d, 1)) fn(d); };
  // Dictée : un peu chaque jour, l'orthographe se travaille dans la durée.
  if (f.dictee) each((d) => push(d, { m, key: m.id + "|dictee|" + dayKey(d), titre: "Dictée", sub: m.nom + " · le site dicte, puis corrige avec le barème du cours", href: "#dictee", min: 15 }));
  // Analyse d'image et récit de BD : trois entraînements complets avant l'examen.
  if (f.image && findChapter(m, /croix d'analyse/i)) [8, 5, 2].forEach((n) => { if (at(n) >= t0) push(at(n), { m, key: m.id + "|analyse|" + n, titre: "Analyse d'image chronométrée", sub: m.nom + " · une vraie publicité, 40 minutes, croix d'analyse du cours", href: "#analyse-" + m.id, min: 40 }); });
  if (/récit/i.test((m.examen && m.examen.type) || "") && findChapter(m, /récit de BD/i)) [6, 4, 2].forEach((n) => { if (at(n) >= t0) push(at(n), { m, key: m.id + "|recit|" + n, titre: "Récit de BD en 6 phrases", sub: m.nom + " · une planche, exactement 6 phrases, puis les critères du cours", href: "#recit-" + m.id, min: 30 }); });
  // Liste de dates à connaître : dix minutes par jour jusqu'à l'examen.
  const dates = ch.find((c) => /dates/i.test(c.titre || "") && (c.quiz || []).length >= 20);
  if (dates) each((d) => push(d, { m, key: m.id + "|dates|" + dayKey(d), titre: "10 minutes de dates", sub: m.nom + " · quiz des dates à connaître, jusqu'à les avoir toutes", href: "#c-" + m.id + "-" + dates.id + "-quiz", min: 10 }));
}
