// Frise des dates et carnet d'erreurs.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dateKey, extractDates, nearbyDates, pickDistinct, yearOf } from "../../src/domain/timeline.js";
import { errorItems, errKey, recordAnswer } from "../../src/domain/errors.js";

test("dateKey : jour, mois et année en français", () => {
  assert.equal(dateKey("14 juillet 1789"), 17890714);
  assert.equal(dateKey("1er septembre 1939"), 19390901);
  assert.equal(dateKey("Janvier 1789"), 17890100);
  assert.equal(dateKey("26 août 1789"), 17890826);
  assert.equal(dateKey("1804-1814"), 18040000);
  assert.equal(dateKey("6 et 9 août 1945"), 19450806);
  assert.equal(dateKey("sans date"), null);
  assert.equal(yearOf(17890714), 1789);
});

test("frise : les 66 dates incontournables d'histoire sont extraites et triées", () => {
  const hist = JSON.parse(readFileSync("cours/histoire.json", "utf8")).subjects[0];
  const d = extractDates({ matieres: [hist] });
  const c12 = d.filter((x) => x.c.id === "c12");
  assert.equal(c12.length, 66);
  for (let i = 1; i < d.length; i++) assert.ok(d[i - 1].key <= d[i].key);
  assert.ok(d.every((x) => !/\*/.test(x.evt + x.date)));
  let seed = 1; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const five = pickDistinct(d, 5, rnd, (x) => yearOf(x.key));
  assert.equal(new Set(five.map((x) => yearOf(x.key))).size, 5);
  const t = d.find((x) => x.date === "14 juillet 1789");
  const near = nearbyDates(d, t);
  assert.equal(near.length, 3);
  assert.ok(near.every((x) => !x.includes("1789")));
});

test("carnet d'erreurs : une erreur ajoute, une bonne réponse retire", () => {
  const q = { id: "question:m:c1:001", q: "?", choix: ["a", "b"], bonne: 0 };
  const plan = {};
  assert.equal(errKey({}), null);
  assert.equal(recordAnswer(plan, { q: "sans id" }, false), false);
  recordAnswer(plan, q, false); recordAnswer(plan, q, false);
  assert.equal(plan["err|question:m:c1:001"], 2);
  const content = { matieres: [{ id: "m", nom: "M", chapitres: [{ id: "c1", titre: "C1", quiz: [q, { id: "question:m:c1:002", q: "?", choix: ["a", "b"], bonne: 1 }] }] }] };
  assert.deepEqual(errorItems(content, plan).map((e) => e.q.id), ["question:m:c1:001"]);
  assert.equal(errorItems(content, plan, "autre").length, 0);
  recordAnswer(plan, q, true);
  assert.deepEqual(plan, {});
  assert.equal(recordAnswer(plan, q, true), false);
});
