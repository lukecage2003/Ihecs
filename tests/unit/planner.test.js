// Planning : ordre des examens, budget par jour, triage, entraînements au format réel.
import { test } from "node:test";
import assert from "node:assert/strict";
import { buildPlan, DAILY_MIN, dailyBudget, hoursOf } from "../../src/domain/planner.js";
import COURS from "../../src/content/cours-integres.js";

const matieres = COURS.flatMap((p) => p.pack.subjects);
const TODAY = new Date(2026, 11, 23, 9);
const st = (heures) => ({ lu: {}, quiz: {}, cartes: {}, plan: heures ? { heures } : {}, journal: {} });
const tasks = (plan) => plan.flatMap((d) => d.tasks.map((t) => Object.assign({ k: d.k }, t)));
const exam = (id) => matieres.find((m) => m.id === id).examen.date.slice(0, 10);
const minus = (iso, n) => { const d = new Date(iso + "T12:00:00"); d.setDate(d.getDate() - n); return d.toISOString().slice(0, 10); };

test("planning : heures par jour réglables (6 h par défaut)", () => {
  assert.equal(hoursOf(st()), 6);
  assert.equal(hoursOf(st(8)), 8);
  assert.equal(hoursOf({ plan: { heures: 42 } }), 6);
  assert.equal(dailyBudget(st()), DAILY_MIN);
  assert.ok(dailyBudget(st(8)) > dailyBudget(st(4)));
});

test("planning : jamais de première lecture après J-2, au plus deux matières par jour", () => {
  for (const h of [4, 6, 8]) {
    const all = tasks(buildPlan({ matieres }, st(h), TODAY));
    for (const t of all.filter((x) => /\|etude\|/.test(x.key))) assert.ok(t.k <= minus(exam(t.m.id), 2), h + " h : " + t.key + " le " + t.k);
    const byDay = {};
    all.filter((x) => /\|etude\|/.test(x.key)).forEach((t) => { (byDay[t.k] = byDay[t.k] || new Set()).add(t.m.id); });
    Object.entries(byDay).forEach(([k, s]) => assert.ok(s.size <= 2, h + " h, " + k + " : " + [...s]));
  }
});

test("planning : plus d'heures = plus de chapitres lus en entier ; sinon lecture de l'essentiel", () => {
  const full = (h) => tasks(buildPlan({ matieres }, st(h), TODAY)).filter((t) => /\|etude\|/.test(t.key) && !t.quick).length;
  const quick = tasks(buildPlan({ matieres }, st(4), TODAY)).filter((t) => t.quick);
  assert.ok(quick.length > 0);
  assert.ok(quick.every((t) => t.titre.startsWith("Lire l'essentiel") && /-essentiel$/.test(t.href)));
  assert.ok(full(8) >= full(7) && full(7) >= full(6) && full(6) >= full(4));
  assert.ok(full(8) > full(4));
});

test("planning : entraînements au format réel de chaque examen", () => {
  const all = tasks(buildPlan({ matieres }, st(), TODAY));
  const at = (key) => all.find((t) => t.key === key);
  // Veille : examen blanc au format réel ; jour J : fiche dernière heure.
  assert.equal(at("code|blanc").href, "#epreuve-code");
  assert.equal(at("code|blanc").k, minus(exam("code"), 1));
  assert.equal(at("filo|flash").k, exam("filo"));
  // Dictée chaque jour jusqu'à l'examen d'expression écrite ; trois récits de BD.
  const dictees = all.filter((t) => t.key.startsWith("ecri|dictee|"));
  assert.ok(dictees.length >= 14 && dictees.every((t) => t.k < exam("ecri") && t.href === "#dictee"));
  assert.equal(all.filter((t) => t.key.startsWith("ecri|recit|")).length, 3);
  // Analyse d'image chronométrée avant le Code ; dates d'histoire chaque jour.
  assert.equal(all.filter((t) => t.key.startsWith("code|analyse|")).length, 3);
  assert.ok(all.filter((t) => t.key.startsWith("hist|dates|")).every((t) => t.k < exam("hist")));
  // Questions officielles du syllabus de philo, chapitre par chapitre, avant l'examen.
  const marge = all.filter((t) => t.key.startsWith("filo|marge|"));
  assert.equal(marge.length, 5);
  assert.ok(marge.every((t) => t.k < exam("filo") && /-examen$/.test(t.href)));
});

test("planning : un chapitre coché « Étudier » n'est plus redemandé le lendemain, son rappel oui", async () => {
  const { readDay } = await import("../../src/domain/planner.js");
  const s = st();
  const day1 = buildPlan({ matieres }, s, TODAY);
  const first = day1[0].tasks.find((t) => /\|etude\|/.test(t.key));
  assert.ok(first);
  const [mid, , cid] = first.key.split("|");
  // L'élève coche la tâche le 23 décembre (comme le fait l'interface).
  s.plan[first.key] = "2026-12-23"; s.lu[mid + "|" + cid] = true;
  const m = matieres.find((x) => x.id === mid), c = m.chapitres.find((x) => x.id === cid);
  assert.equal(readDay(s, m, c), "2026-12-23");
  // Le jour même, la tâche reste affichée (cochée).
  assert.ok(buildPlan({ matieres }, s, TODAY)[0].tasks.some((t) => t.key === first.key));
  // Le lendemain : plus d'« Étudier » pour ce chapitre, mais le rappel est là, aujourd'hui.
  const day2 = buildPlan({ matieres }, s, new Date(2026, 11, 24, 9));
  const keys = day2.flatMap((d) => d.tasks.map((t) => t.key));
  assert.ok(!keys.includes(first.key));
  assert.ok(day2[0].tasks.some((t) => t.key === mid + "|rappel|" + cid));
  // Ancienne sauvegarde (case cochée = true, sans date) : chapitre considéré comme lu.
  assert.equal(readDay({ plan: { [first.key]: true }, lu: {} }, m, c), "avant");
});

test("planning : les deuxièmes passages visent les chapitres les moins maîtrisés", () => {
  const ch = Array.from({ length: 3 }, (_, i) => ({ id: "c" + (i + 1), titre: "Ch " + (i + 1), duree: 20, fiches: [], quiz: [{ q: "?", choix: ["x", "y"], bonne: 0 }] }));
  const c = { matieres: [{ id: "a", nom: "Alpha", couleur: "#000000", examen: { date: "2027-01-20T09:00" }, chapitres: ch }] };
  const s = st(8);
  s.quiz = { "a|c1": { best: 0.9, last: 0.9, tries: 1 }, "a|c2": { best: 0.2, last: 0.2, tries: 1 }, "a|c3": { best: 0.6, last: 0.6, tries: 1 } };
  const p2 = tasks(buildPlan(c, s, TODAY)).filter((t) => t.key.startsWith("a|passage2|"));
  assert.ok(p2.length >= 3);
  assert.deepEqual(p2.slice(0, 3).map((t) => t.href), ["#c-a-c2-essentiel", "#c-a-c3-essentiel", "#c-a-c1-essentiel"]);
});

test("planning : un jour off ne contient aucun travail, réparti ailleurs", () => {
  const s = st();
  s.plan["off|2026-12-24"] = true; s.plan["off|2026-12-25"] = true;
  const plan = buildPlan({ matieres }, s, TODAY);
  const d24 = plan.find((d) => d.k === "2026-12-24"), d25 = plan.find((d) => d.k === "2026-12-25");
  assert.ok(d24 && d24.off && d24.tasks.length === 0, JSON.stringify(d24 && d24.tasks.map((t) => t.key)));
  assert.ok(d25 && d25.off && d25.tasks.length === 0);
  // Les chapitres sont toujours tous planifiés, avant J-2.
  const all = tasks(plan);
  const n = (p) => tasks(p).filter((t) => /\|etude\|/.test(t.key)).length;
  assert.equal(n(plan), n(buildPlan({ matieres }, st(), TODAY)));
  for (const t of all.filter((x) => /\|etude\|/.test(x.key))) assert.ok(t.k <= minus(exam(t.m.id), 2));
  // La veille de l'examen marquée off garde l'examen blanc.
  const s2 = st(); s2.plan["off|" + minus(exam("code"), 1)] = true;
  assert.equal(tasks(buildPlan({ matieres }, s2, TODAY)).find((t) => t.key === "code|blanc").k, minus(exam("code"), 1));
});
