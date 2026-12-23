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
