// Jeux Associer / Vrai ou faux et « Surprends-moi ».
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { definitionsOf, makeTrueFalse, pickPairs, suggest } from "../../src/domain/games.js";

const load = (f) => JSON.parse(readFileSync("cours/" + f + ".json", "utf8")).subjects[0];
const content = { matieres: [load("histoire"), load("philosophie")] };
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

test("définitions : uniques par matière, sans celles qui citent leur terme, filtre par matière", () => {
  const all = definitionsOf(content);
  const hist = definitionsOf(content, "hist");
  assert.ok(hist.length > 50 && hist.length < all.length);
  assert.ok(hist.every((d) => d.m.id === "hist"));
  const key = (d) => d.m.id + "|" + d.terme.toLowerCase();
  assert.equal(new Set(all.map(key)).size, all.length);
  assert.equal(definitionsOf({ matieres: [{ id: "x", chapitres: [{ id: "c1", definitions: [{ terme: "Média", def: "Un média est un moyen." }, { terme: "Canal", def: "Support physique." }] }] }] }).length, 1);
});

test("associer : 5 paires d'un même chapitre, définitions distinctes", () => {
  const p = pickPairs(definitionsOf(content, "hist"), 5, rnd);
  assert.equal(p.length, 5);
  assert.equal(new Set(p.map((x) => x.c.id)).size, 1);
  assert.equal(new Set(p.map((x) => x.def)).size, 5);
});

test("vrai ou faux : une fausse affirmation utilise la définition d'un autre terme de la même matière", () => {
  const defs = definitionsOf(content, "filo");
  const items = makeTrueFalse(defs, 40, rnd);
  assert.equal(items.length, 40);
  const t = items.filter((x) => x.truth), f = items.filter((x) => !x.truth);
  assert.ok(t.length > 5 && f.length > 5);
  for (const x of t) assert.equal(x.shown, x.real);
  for (const x of f) {
    assert.notEqual(x.shown, x.real);
    assert.ok(defs.some((d) => d.def === x.shown && d.m === x.m && d.terme !== x.terme));
  }
});

test("surprends-moi : propose seulement ce qui existe", () => {
  assert.equal(suggest({}), null);
  assert.equal(suggest({ errors: 2 }).mode, "erreurs");
  assert.equal(suggest({ hasDates: true }).href, "#frise");
  const ex = suggest({ nextExam: { id: "hist", nom: "Histoire" } });
  assert.equal(ex.pick, "hist");
  const seen = new Set();
  for (let i = 0; i < 200; i++) seen.add(suggest({ errors: 1, due: 3, hasDates: true, hasDefs: true }, rnd).titre);
  assert.ok(seen.size >= 4);
});
