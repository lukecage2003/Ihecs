// Ateliers d'écriture : grille, étapes et critères lus dans le cours.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { analysisGrid, connectors, criteria, findChapter, hasDialogue, sentences, storySteps, tableAfter } from "../../src/domain/ateliers.js";

const pack = (f) => JSON.parse(readFileSync(new URL("../../cours/" + f, import.meta.url), "utf8")).subjects[0];

test("tableau sous un titre : en-tête et séparateur ignorés", () => {
  const r = "## Autre\n| a | b |\n|---|---|\n| x | y |\n## La grille\nTexte\n| Axe | Q |\n|---|---|\n| **1. Un** | a, b |\n| 2. Deux | c |\n\nFin";
  assert.deepEqual(tableAfter(r, /grille/i), [["1. Un", "a, b"], ["2. Deux", "c"]]);
});

test("analyse d'image : la croix d'analyse du cours de Code, 16 points", () => {
  const g = analysisGrid(findChapter(pack("code-fabrique.json"), /croix d'analyse/i));
  assert.deepEqual(g.map((a) => a.points), [0, 3, 3, 10, 0]);
  assert.ok(g[2].questions.includes("lois de la Gestalt"));
});

test("récit de BD : 6 étapes et critères fond/forme du cours", () => {
  const c = findChapter(pack("expression-ecrite.json"), /récit de BD/i);
  assert.deepEqual(storySteps(c).map((s) => s.name), ["Situation initiale", "Élément perturbateur", "Réaction du protagoniste", "Développement de l'action", "Coup de théâtre", "Situation finale"]);
  const cr = criteria(c);
  assert.ok(cr.some((x) => x.group === "Fond" && x.text === "cohérence (début, fin, progression)"));
  assert.ok(cr.some((x) => x.group === "Forme" && x.text === "orthographe"));
});

test("récit de BD : phrases, mots de liaison, dialogues", () => {
  assert.equal(sentences("Un oiseau rit. Le chat, distrait, casse un vase ! Quelle stupeur… Fin").length, 4);
  assert.deepEqual(connectors("Il prend alors un marqueur, puis dessine. Finalement il gagne."), ["alors", "puis", "finalement"]);
  assert.equal(hasDialogue("Il dit : « non »."), true);
  assert.equal(hasDialogue("Le chat-huant passe."), false);
});
