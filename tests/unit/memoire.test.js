// Texte à trous, XP / niveaux / badges, fiches PDF publiées, astuces des cours intégrés.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { clozeSegments, plainText } from "../../src/domain/cloze.js";
import { BADGES, defiPoints, gameProfile, levelFloor, levelOf, xpOf } from "../../src/domain/gamify.js";
import { EXPORTS } from "../../src/content/exports.js";
import { pdfHref, SITE_URL } from "../../src/ui/views/downloads.js";

test("texte à trous : nombres d'abord, puis noms propres ; le texte reconstitué est identique", () => {
  const k = "1789 : États généraux, Assemblée nationale (17 juin), Bastille (14 juillet), Déclaration (26 août).";
  const seg = clozeSegments(k);
  assert.equal(seg.map((s) => s.t).join(""), k);
  assert.deepEqual(seg.filter((s) => s.hole).map((s) => s.t), ["1789", "17", "14"]);
  const p = clozeSegments("Âge des révolutions (Palmer) ; la Révolution française.");
  assert.ok(p.some((s) => s.hole && s.t === "Palmer"));
  assert.equal(plainText("**gras** et *italique* et ==mark=="), "gras et italique et mark");
  assert.deepEqual(clozeSegments("ok"), [{ t: "ok", hole: false }]);
  assert.equal(clozeSegments("a 1, b 2, c 3 et 1 370 000", 2).filter((s) => s.hole).length, 2);
});

test("niveaux : seuils croissants et progression dans le niveau", () => {
  assert.equal(levelFloor(1), 0);
  assert.equal(levelOf(0).level, 1);
  assert.equal(levelOf(99).level, 1);
  assert.equal(levelOf(100).level, 2);
  assert.equal(levelOf(300).level, 3);
  const l = levelOf(150);
  assert.equal(l.into, 50); assert.equal(l.need, 200);
  assert.equal(defiPoints(0), 10); assert.equal(defiPoints(3), 20); assert.equal(defiPoints(50), 50);
});

test("profil de jeu : XP et badges déduits de l'état, sans rien stocker", () => {
  const content = { matieres: [{ id: "m", chapitres: [{ id: "c1", fiches: [{ id: "card:m:c1:001", q: "q", r: "r" }], quiz: [] }] }] };
  const today = new Date(2027, 0, 3);
  const empty = { lu: {}, quiz: {}, cartes: {}, plan: {}, journal: {}, focus: { min: 0 } };
  const g0 = gameProfile(content, empty, today);
  assert.equal(g0.xp, 0); assert.equal(g0.level, 1);
  assert.ok(g0.badges.every((b) => !b.got));
  const st = { lu: { "m|c1": true }, quiz: { "m|c1": { best: 1 } }, cartes: { "card:m:c1:001": { box: 3, due: "2027-01-10" } }, plan: { "qe|x": true, "m|rappel|c1": true, "defi|all": 230 }, journal: { "2027-01-02": 3, "2027-01-03": 5 }, focus: { min: 25 } };
  const g = gameProfile(content, st, today);
  assert.equal(g.stats.mastered, 1); assert.equal(g.stats.perfect, 1); assert.equal(g.stats.defiBest, 230); assert.equal(g.stats.streak, 2);
  assert.equal(g.xp, xpOf(g.stats));
  assert.equal(g.xp, 20 + 3 + 30 + 15 + 10 + 20 + 5 + 23);
  const got = g.badges.filter((b) => b.got).map((b) => b.id);
  for (const id of ["lu1", "q100", "d200"]) assert.ok(got.includes(id), id);
  assert.equal(new Set(BADGES.map((b) => b.id)).size, BADGES.length);
});

test("fiches PDF : chaque entrée existe dans exports/ et les liens sont corrects", () => {
  assert.ok(EXPORTS.length >= 6);
  for (const x of EXPORTS) {
    assert.ok(existsSync("exports/" + x.file), x.file);
    assert.ok(x.pages > 0 && x.titre && x.nom && x.m);
  }
  assert.equal(pdfHref("a b.pdf", { protocol: "https:" }), "exports/a%20b.pdf");
  assert.equal(pdfHref("a.pdf", { protocol: "file:" }), SITE_URL + "exports/a.pdf");
  assert.equal(pdfHref("a.pdf", null), SITE_URL + "exports/a.pdf");
  const wf = readFileSync(".github/workflows/pages.yml", "utf8");
  assert.match(wf, /cp exports\/\*\.pdf _site\/exports\//);
});

test("astuces des cours intégrés : bien formées", () => {
  let n = 0;
  for (const f of ["histoire", "philosophie", "code-fabrique", "medias", "critique-sources", "expression-ecrite"]) {
    const s = JSON.parse(readFileSync("cours/" + f + ".json", "utf8")).subjects[0];
    for (const c of s.chapitres) for (const a of c.astuces || []) { n++; assert.ok(a.titre.trim() && a.texte.trim(), f + " " + c.id); }
  }
  assert.ok(n >= 70, String(n));
});
