// Réussir en une journée : 5 heures par examen, des liens qui existent, un contenu complet.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { JOURNEE } from "../../src/content/journee.js";
import { blocKey, journeeOf, lienValide, questionKey } from "../../src/domain/journee.js";
import { parseRoute } from "../../src/domain/router.js";

const matieres = readdirSync("cours").filter((f) => f.endsWith(".json")).flatMap((f) => JSON.parse(readFileSync("cours/" + f, "utf8")).subjects);

test("chaque matière a sa journée de 5 heures, complète", () => {
  for (const m of matieres) {
    const j = journeeOf(m);
    assert.ok(j, m.id);
    assert.equal(j.blocs.reduce((a, b) => a + b.min, 0), 300, m.id);
    assert.ok(j.prio && j.piege && j.jour.length === 2 && j.modele.titre && j.modele.q, m.id);
    assert.ok(j.questions.length >= 10 && j.modele.etapes.length >= 3, m.id);
    for (const [a, b] of j.questions.concat(j.modele.etapes)) assert.ok(a && b, m.id);
    assert.equal(new Set(j.questions.map((q) => q[0])).size, j.questions.length, m.id);
  }
  assert.equal(Object.keys(JOURNEE).length, matieres.length);
  assert.equal(journeeOf({ id: "constructor", chapitres: [{}] }), null);
  assert.equal(journeeOf({ id: "hist", chapitres: [] }), null);
});

test("chaque bloc a des liens, et chaque lien mène à une vraie page", () => {
  for (const [id, j] of Object.entries(JOURNEE)) for (const b of j.blocs) {
    assert.ok(b.liens.length, id + " : " + b.t);
    for (const [t, h] of b.liens) assert.ok(t && lienValide(h, { matieres }), id + " : " + h);
  }
  for (const h of ["#c-hist-zz-quiz", "#pasapas-hist-rien", "#epreuve-rien", "#nulle"]) assert.equal(lienValide(h, { matieres }), false, h);
});

test("routes et clés", () => {
  const m = matieres.find((x) => x.id === "hist");
  assert.equal(parseRoute("#journee", { matieres }).name, "journees");
  const r = parseRoute("#journee-hist", { matieres });
  assert.equal(r.name, "journee"); assert.equal(r.m, m);
  assert.notEqual(blocKey(m, 1), questionKey(m, 1));
});
