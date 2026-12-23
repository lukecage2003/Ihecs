// « Prêt pour l'examen ? » : critères, verdict et prochaine action ; séances d'oral du planning.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readiness } from "../../src/domain/readiness.js";
import { buildPlan } from "../../src/domain/planner.js";

const qz = (n) => Array.from({ length: n }, (_, i) => ({ q: "Q" + i, choix: ["a", "b"], bonne: 0 }));
const qe = (p, n) => Array.from({ length: n }, (_, i) => ({ id: p + i, q: "Question " + i + " ?", r: "Réponse " + i }));
const m = { id: "a", nom: "A", couleur: "#000000", examen: { date: "2027-01-20T09:00", type: "Écrit" },
  chapitres: [{ id: "c1", titre: "Un", duree: 30, quiz: qz(5), questionsExamen: qe("x", 3) }, { id: "c2", titre: "Deux", duree: 30, quiz: qz(5), questionsExamen: qe("y", 3) }] };
const empty = () => ({ lu: {}, quiz: {}, cartes: {}, plan: {}, journal: {} });

test("prêt ? : rien de fait, la prochaine action est d'étudier le premier chapitre", () => {
  const r = readiness(empty(), m);
  assert.equal(r.verdict, "pas");
  assert.deepEqual(r.criteria.map((x) => x.id), ["lu", "quiz", "qe", "blanc"]);
  assert.equal(r.next.href, "#guide-a-c1");
});

test("prêt ? : tout atteint, verdict « Prêt » sans prochaine action", () => {
  const st = empty();
  st.lu = { "a|c1": true, "a|c2": true };
  st.quiz = { "a|c1": { best: 0.9 }, "a|c2": { best: 0.8 } };
  for (const p of ["x", "y"]) for (let i = 0; i < 3; i++) st.plan["qe|" + p + i] = true;
  st.plan["blanc|a"] = { best: 13.5 };
  const r = readiness(st, m);
  assert.equal(r.verdict, "pret");
  assert.equal(r.next, null);
  st.plan["blanc|a"] = { best: 9 };
  const r2 = readiness(st, m);
  assert.equal(r2.verdict, "presque");
  assert.equal(r2.next.href, "#epreuve-a");
});

test("prêt ? : quiz le plus faible proposé en premier", () => {
  const st = empty();
  st.lu = { "a|c1": true, "a|c2": true };
  st.quiz = { "a|c1": { best: 0.6 }, "a|c2": { best: 0.3 } };
  assert.equal(readiness(st, m).next.href, "#c-a-c2-quiz");
});

test("planning : oral à J-4 et J-2 pour une matière à questions d'examen", () => {
  const big = Object.assign({}, m, { chapitres: m.chapitres.map((c) => Object.assign({}, c, { questionsExamen: qe(c.id, 4) })) });
  const days = buildPlan({ matieres: [big] }, empty(), new Date(2027, 0, 2));
  const oral = days.flatMap((d) => d.tasks.filter((t) => /\|oral\|/.test(t.key)).map((t) => [t.key, t.href]));
  assert.deepEqual(oral.map((x) => x[0]).sort(), ["a|oral|2", "a|oral|4"]);
  assert.equal(oral[0][1], "#oral-a");
});
