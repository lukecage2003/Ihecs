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
  assert.deepEqual(found, ["variable système", "BOOLÉEN", "variables"]);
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

test("explications « En clair » : chaque définition des cours intégrés en a une, et les mots ajoutés sont marqués", async () => {
  const { readFileSync, readdirSync } = await import("node:fs");
  let n = 0;
  for (const f of readdirSync("cours").filter((x) => x.endsWith(".json"))) {
    const d = JSON.parse(readFileSync("cours/" + f, "utf8"));
    for (const s of d.subjects) for (const c of s.chapitres) {
      for (const x of c.definitions || []) { assert.ok(x.clair && x.clair.length > 15, f + " " + c.id + " " + x.terme); n++; }
      for (const a of c.aide || []) assert.ok(a.terme && a.clair, f + " aide");
    }
  }
  assert.ok(n >= 800);
  const g = glossary({ chapitres: [{ id: "c1", definitions: [{ terme: "Commentaire", def: "d", clair: "simple" }], aide: [{ terme: "Pixel", clair: "carré" }] }] });
  assert.equal(g.find((e) => e.terme === "Pixel").ajout, true);
  assert.equal(g.find((e) => e.terme === "Commentaire").clair, "simple");
  const mt = termMatcher(g);
  const w = [...("Des commentaires et des pixels.").matchAll(mt.re)].map((x) => x[2]);
  assert.deepEqual(w, ["commentaires", "pixels"]);
  assert.equal(mt.find("pixels").terme, "Pixel");
  assert.equal(searchGlossary(g, "carré").length, 1);
});

test("fiches : explications présentes dans toutes les matières, texte non vide", async () => {
  const fs = await import("node:fs");
  for (const [fn, min] of [["code-fabrique", 265], ["economie", 196], ["histoire", 251], ["philosophie", 160], ["medias", 289], ["critique-sources", 92], ["expression-ecrite", 200], ["narration", 171]]) {
    const d = JSON.parse(fs.readFileSync(new URL("../../cours/" + fn + ".json", import.meta.url), "utf8"));
    const fiches = d.subjects.flatMap((s) => s.chapitres.flatMap((c) => c.fiches || []));
    const ex = fiches.filter((f) => f.explication !== undefined);
    assert.ok(ex.length >= min, fn + " : " + ex.length);
    for (const f of ex) assert.ok(typeof f.explication === "string" && f.explication.length > 30, f.id);
  }
});
