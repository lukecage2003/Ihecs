// Séance guidée d'un chapitre.
import { test } from "node:test";
import assert from "node:assert/strict";
import { guideMinutes, guideSteps } from "../../src/domain/guide.js";
import { parseRoute } from "../../src/domain/router.js";
import { buildPlan } from "../../src/domain/planner.js";

const full = { id: "c1", titre: "Un", duree: 60, pointsCles: ["a"], fiches: [{ q: "q", r: "r" }], quiz: [{ q: "Q1 ?", choix: ["x", "y"], bonne: 0 }, { q: "Q2 ?", choix: ["x", "y"], bonne: 0 }, { q: "Q3 ?", choix: ["x", "y"], bonne: 0 }, { q: "Q4 ?", choix: ["x", "y"], bonne: 0 }] };

test("séance guidée : pré-test, lecture, rappel, quiz, fiches, voix haute", () => {
  const s = guideSteps(full);
  assert.deepEqual(s.map((x) => x.id), ["survol", "lecture", "rappel", "quiz", "fiches", "feynman"]);
  assert.deepEqual(s[0].pretest, ["Q1 ?", "Q2 ?", "Q3 ?"]);
  assert.equal(s[1].min, 35);
  assert.equal(guideMinutes(full), 3 + 35 + 10 + 7 + 5 + 2);
  assert.deepEqual(s.map((x) => x.tab), ["resume", "resume", "essentiel", "quiz", "fiches", "essentiel"]);
});

test("séance guidée : les étapes sans contenu sont sautées", () => {
  const s = guideSteps({ id: "c2", titre: "Deux", duree: 20 });
  assert.deepEqual(s.map((x) => x.id), ["survol", "lecture", "feynman"]);
  assert.equal(s[1].min, 10);
  assert.deepEqual(s[0].pretest, []);
});

test("séance guidée : route #guide et lien depuis le planning", () => {
  const c = { matieres: [{ id: "a", nom: "Alpha", couleur: "#000000", examen: { date: "2027-01-20T09:00" }, chapitres: [full] }] };
  const r = parseRoute("#guide-a-c1", c);
  assert.equal(r.name, "guide"); assert.equal(r.c.id, "c1");
  assert.equal(parseRoute("#guide-a-c9", c).c, undefined);
  const st = { lu: {}, quiz: {}, cartes: {}, plan: {}, journal: {} };
  const t = buildPlan(c, st, new Date(2027, 0, 2)).flatMap((d) => d.tasks).find((x) => x.key === "a|etude|c1");
  assert.equal(t.href, "#guide-a-c1");
});
