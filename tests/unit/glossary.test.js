import { test } from "node:test";
import assert from "node:assert/strict";
import { glossary, searchGlossary, termForms, termMatcher } from "../../src/domain/glossary.js";
import { dateBlocks, dateHooks } from "../../src/domain/datehooks.js";
import { dateKey } from "../../src/domain/timeline.js";

test("termForms découpe les variantes et retire les parenthèses", () => {
  assert.deepEqual(termForms("Déclarer / affecter"), ["Déclarer", "affecter"]);
  assert.deepEqual(termForms("Synthèse additive (RVB)"), ["Synthèse additive"]);
  assert.deepEqual(termForms("Or"), []);
});

test("glossary dédoublonne et trie, termMatcher trouve les mots entiers, sans tenir compte de la casse", () => {
  const m = { chapitres: [
    { id: "c1", definitions: [{ terme: "Booléen", def: "vrai ou faux" }, { terme: "Variable", def: "nom" }] },
    { id: "c2", definitions: [{ terme: "booléen", def: "doublon" }, { terme: "Variable système", def: "mouseX" }] }
  ] };
  const g = glossary(m);
  assert.deepEqual(g.map((e) => e.terme), ["Booléen", "Variable", "Variable système"]);
  const mt = termMatcher(g);
  const found = [...("Une variable système, un BOOLÉEN, des variables.").matchAll(mt.re)].map((x) => x[2]);
  assert.deepEqual(found, ["variable système", "BOOLÉEN"]);
  assert.equal(searchGlossary(g, "mousex").length, 1);
});

test("dateHooks : même jour, écarts ronds, années chargées ; dateBlocks : blocs réguliers", () => {
  const it = [["18 juin 1815", "Waterloo"], ["14 juillet 1789", "Bastille"], ["9 novembre 1989", "Mur"], ["18 juin 1940", "Appel"], ["1940", "Autre"]]
    .map(([date, evt]) => ({ date, evt, key: dateKey(date) })).sort((a, b) => a.key - b.key);
  const h = dateHooks(it);
  assert.equal(h[0].kind, "jour");
  assert.ok(h.some((x) => x.kind === "ecart" && x.gap === 200));
  assert.ok(h.some((x) => x.kind === "annee" && x.titre.startsWith("1940")));
  const b = dateBlocks(Array.from({ length: 71 }, (_, i) => i));
  assert.equal(b.length, 12);
  assert.equal(b.flat().length, 71);
});
