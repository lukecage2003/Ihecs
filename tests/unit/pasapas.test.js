// Le code pas à pas : les valeurs montrées sont celles du vrai programme.
import test from "node:test";
import assert from "node:assert/strict";
import { LESSONS, hasPasAPas, lessonFor, lessonsOf } from "../../src/domain/pasapas.js";
import { readFileSync, readdirSync } from "node:fs";
import { parseRoute } from "../../src/domain/router.js";

// Exécute un programme (draw() est appelé « passes » fois) et rend variables et console.
function run(code, passes = 0) {
  const src = code.join("\n"), out = [];
  const names = [...src.matchAll(/^let (\w+)/gm)].map((m) => m[1]);
  const noop = () => {};
  const f = new Function("print", "createCanvas", "square", "circle", src + "\n" + "draw();".repeat(passes) + "\nreturn {" + names.join(",") + "};");
  const v = f((x) => out.push(String(x)), noop, noop, noop);
  return { v, out };
}

test("chaque programme finit avec les valeurs affichées", () => {
  for (const l of LESSONS) {
    const r = run(l.code, l.id === "draw" ? 3 : 0), last = l.etapes.at(-1);
    for (const [n, x] of Object.entries(r.v)) {
      if (Array.isArray(x)) x.forEach((y, i) => assert.equal(last.v[n + "[" + i + "]"], y, l.id));
      else assert.equal(last.v[n], x, l.id + " : " + n);
    }
    assert.deepEqual(last.out || [], r.out, l.id);
    l.etapes.forEach((s) => { assert.ok(l.code[s.l] !== undefined && s.t, l.id); (s.saute || []).forEach((i) => assert.ok(l.code[i] !== undefined)); });
  }
});

test("mini-questions : la bonne réponse est celle du programme, chaque choix est expliqué", () => {
  const by = Object.fromEntries(LESSONS.map((l) => [l.id, l.essai]));
  const good = (id) => by[id].choix[by[id].bonne][0];
  for (const e of Object.values(by)) e.choix.forEach((c) => assert.ok(c[0] && c[1]));
  assert.equal(good("boite"), String(run(by.boite.code).v.x));
  assert.equal(good("deux"), String(run(by.deux.code).v.b));
  assert.equal(good("si"), String(run(by.si.code).v.x));
  assert.equal(good("suite"), String(run(by.suite.code).v.x));
  assert.equal(good("sinon"), run(by.sinon.code).out.join(" puis "));
  assert.equal(good("boucle"), String(run(by.boucle.code).out.length));
  assert.equal(good("draw"), run(by.draw.code, 4).out.join(", ") + "…");
  assert.equal(good("tableau"), run(by.tableau.code).out[0]);
});

test("routes et lien depuis les chapitres", () => {
  const m = { id: "code", chapitres: [{ id: "c1", titre: "Code #3-#4 — Les conditions" }, { id: "c2", titre: "Image 1 — Le signe" }] };
  assert.equal(hasPasAPas(m), true);
  assert.equal(hasPasAPas({ chapitres: [m.chapitres[1]] }), false);
  assert.equal(lessonFor(m, m.chapitres[0]), "si");
  assert.equal(lessonFor(m, m.chapitres[1]), null);
  const r = parseRoute("#pasapas-code-suite", { matieres: [m] });
  assert.deepEqual([r.name, r.m, r.lesson], ["pasapas", m, "suite"]);
});

test("chaque matière a ses leçons, rattachées à de vrais chapitres et complètes", () => {
  for (const f of readdirSync("cours").filter((x) => x.endsWith(".json"))) {
    const m = JSON.parse(readFileSync("cours/" + f, "utf8")).subjects[0], ls = lessonsOf(m);
    assert.ok(ls.length >= 4, m.id);
    assert.equal(new Set(ls.map((l) => l.id)).size, ls.length);
    // Aucun chapitre sans leçon, et le lien mène à une leçon qui existe.
    for (const c of m.chapitres) assert.ok(ls.some((l) => l.id === lessonFor(m, c)), m.id + " " + c.id + " sans leçon");
    for (const l of ls) {
      assert.match(l.id, /^[a-z]+$/);
      assert.ok(l.titre && l.idee && l.retenir && l.etapes.length >= 3, m.id + " " + l.id);
      assert.ok(l.essai.choix[l.essai.bonne] && l.essai.choix.every((c) => c.length === 2 && c[0] && c[1]), l.id);
      if (l.code) continue;
      assert.ok(l.ch.length && l.essai.choix.length >= 2, l.id);
      l.ch.forEach((id) => assert.ok(m.chapitres.some((c) => c.id === id), m.id + " " + id));
      l.etapes.forEach((e) => assert.ok(e.length === 2 && e[0] && e[1], l.id));
    }
  }
  assert.deepEqual(lessonsOf({ id: "constructor", chapitres: [] }), []);
});
