// Entraînement à l'oral : série de questions, ordre (ratées puis syllabus d'abord), audios.
import { test } from "node:test";
import assert from "node:assert/strict";
import { oralAudio, oralCount, oralDeck, qeKey } from "../../src/domain/oral.js";
import { parseRoute } from "../../src/domain/router.js";

const qs = (p, n) => Array.from({ length: n }, (_, i) => ({ id: p + i, q: "Q" + p + i + " ?", r: "R" + i }));
const c1 = { id: "c1", titre: "Un", questionsExamen: qs("a", 4) };
const c2 = { id: "c2", titre: "Deux", questionsExamen: [...qs("b", 2), { id: "bm", q: "Syllabus ?", r: "Oui", marge: "p. 3" }, { q: "sans réponse" }] };
const m = { id: "x", nom: "X", chapitres: [c1, c2] };

test("oral : compte, taille de la série, filtre par chapitre", () => {
  assert.equal(oralCount(m), 7);
  assert.equal(oralDeck(m, { n: 5 }).length, 5);
  assert.ok(oralDeck(m, { n: 10, chapters: ["c1"] }).every((x) => x.c.id === "c1"));
  assert.equal(oralDeck(m, { n: 10 }).length, 7, "les questions sans réponse modèle sont écartées");
});

test("oral : non maîtrisées d'abord, puis questions du syllabus en premier", () => {
  const plan = {};
  for (const q of c1.questionsExamen) plan[qeKey(m, c1, q, 0)] = true;
  const d = oralDeck(m, { n: 7, plan, seed: 42 });
  assert.equal(d[0].q.id, "bm");
  assert.deepEqual(d.slice(0, 3).map((x) => x.c.id), ["c2", "c2", "c2"]);
  assert.ok(d.slice(3).every((x) => x.mastered));
  assert.deepEqual(oralDeck(m, { n: 7, seed: 3 }).map((x) => x.q.id), oralDeck(m, { n: 7, seed: 3 }).map((x) => x.q.id), "même graine, même tirage");
});

test("oral : audios de la question et de la réponse, seulement si le texte est celui du cours intégré", () => {
  const cours = [{ name: "t", pack: { subjects: [m] } }];
  assert.deepEqual(oralAudio(m, c1, c1.questionsExamen[2], 2, "audio/", cours), { q: "audio/oral/x-c1-2-q.mp3", r: "audio/oral/x-c1-2-r.mp3" });
  assert.equal(oralAudio(m, c1, { q: "autre ?", r: "R2" }, 2, "audio/", cours), null);
  assert.equal(parseRoute("#oral-x", { matieres: [m] }).name, "oral");
});
