// Texte lu par la voix du téléphone : symboles développés, segments du résumé et des questions-réponses.
import { test } from "node:test";
import assert from "node:assert/strict";
import { qrSegments, resumeSegments, speakable } from "../../src/domain/speech.js";

test("voix du téléphone : texte sans Markdown ni symboles", () => {
  assert.equal(speakable("**Socrate** (470-399 av. J.-C.) → la ==maïeutique=="), "Socrate (470 à 399 avant Jésus-Christ), puis la maïeutique");
  assert.equal(speakable("Le XIXe siècle : 40 % ≈ 100 000 €"), "Le dix-neuvième siècle: 40 pour cent environ 100000 euros");
  assert.equal(speakable("ville/campagne, ex. Bruxelles"), "ville ou campagne, par exemple Bruxelles");
});

test("voix du téléphone : segments du résumé et des questions-réponses", () => {
  const m = { nom: "Histoire" }, c = { titre: "Chapitre 1", resume: "## Titre\nUn paragraphe\n| A | B |\n|---|---|\n| 1789 | Révolution |", fiches: [{ q: "Quand ?", r: "1789" }] };
  assert.deepEqual(resumeSegments(m, c).map((x) => x.text), ["Histoire. Chapitre 1.", "Titre.", "Un paragraphe.", "A: B.", "1789: Révolution."]);
  const q = qrSegments(m, c, 4);
  assert.equal(q.length, 3);
  assert.equal(q[1].text, "Question 1. Quand?");
  assert.equal(q[1].pause, 4);
  assert.deepEqual(qrSegments(m, { titre: "x" }), []);
});
