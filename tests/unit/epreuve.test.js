// Examen blanc au format réel, correction guidée et dictée.
import { test } from "node:test";
import assert from "node:assert/strict";
import { grade, ideas, keywords } from "../../src/domain/grading.js";
import { buildDictation, compare, groups, spoken, tokens } from "../../src/domain/dictee.js";
import { buildMock, examFormat, examMinutes, noteSur20, spread } from "../../src/domain/mock.js";
import { DICTEES } from "../../src/content/dictees.js";

const seeded = (s = 1) => () => ((s = (s * 16807) % 2147483647) / 2147483647);

test("correction guidée : mots-clés sans accents ni mots outils, sigles et années gardés", () => {
  assert.deepEqual(keywords("La BCE fixe les taux en 1957"), ["bce", "fixe", "taux", "1957"]);
  assert.ok(keywords("Révolution française").includes("revolu"));
});

test("correction guidée : idées découpées, fragments courts rattachés", () => {
  const r = "Trois fonctions de la monnaie : moyen d'échange, réserve de valeur, unité de compte. BCE : mandat de stabilité des prix ; Eurosystème = BCE + BCN. Taux de refinancement principal ; QE.";
  const it = ideas(r);
  assert.ok(it.length >= 3);
  assert.ok(it.every((x) => keywords(x).length >= 3), JSON.stringify(it));
});

test("correction guidée : une réponse complète retrouve toutes les idées, une réponse vide aucune", () => {
  const r = "Le libéralisme défend la liberté individuelle. La démocratie vise l'égalité et le suffrage universel.";
  assert.equal(grade("", r).ok, 0);
  const g = grade("Le libéralisme défend surtout la liberté de l'individu, la démocratie cherche l'égalité avec le suffrage universel.", r);
  assert.equal(g.ok, g.total);
  assert.equal(g.ratio, 1);
});

test("dictée : jetons, ponctuation et élisions", () => {
  assert.deepEqual(tokens("J’estime qu'on est-ce là, non ?"), ["J'", "estime", "qu'", "on", "est-ce", "là", ",", "non", "?"]);
});

test("dictée : comparaison et barème du cours (−4 mot, −2 ponctuation, sur 70)", () => {
  const t = "Je crois que toi et moi sommes d'accord pour que les moniteurs obtiennent de meilleures conditions.";
  assert.equal(compare(t, t).fautes, 0);
  assert.equal(compare(t, t).note, 70);
  const r = compare(t, "Je crois que toi et moi sommes daccord, pour que les moniteur obtienne de meilleurs conditions.");
  assert.equal(r.words, 4);
  assert.equal(r.punct, 1);
  assert.equal(r.note, 70 - 16 - 2);
  assert.ok(r.ops.some((o) => o.type === "sub" && o.want === "d'accord" && o.got === "daccord"));
});

test("dictée : rectifications de 1990 admises, sauf accents qui changent le sens", () => {
  assert.equal(compare("Il naît. Un événement.", "Il nait. Un évènement.").fautes, 0);
  assert.equal(compare("C'est sûr.", "C'est sur.").fautes, 1);
});

test("dictée : groupes à dicter et ponctuation dite à voix haute", () => {
  const g = groups("Aux parents, qui s'étaient inquiétés, ça ne leur avait pas plu du tout.");
  assert.ok(g.length >= 3);
  assert.match(spoken(g[0]), /virgule/);
  assert.match(spoken(g[g.length - 1]), /point/);
});

test("dictée : phrases du corpus correctes et dictée de la longueur demandée", () => {
  assert.ok(DICTEES.length >= 80);
  for (const d of DICTEES) assert.match(d.t, /[.!?…]$/, d.t);
  const d = buildDictation(DICTEES, 270, seeded(3));
  assert.ok(d.words >= 230 && d.words <= 320, String(d.words));
  assert.equal(new Set(d.sentences.map((s) => s.t)).size, d.sentences.length);
});

test("examen blanc : durée et format lus dans la carte Examen", () => {
  assert.equal(examMinutes({ duree: "1 h 30" }), 90);
  assert.equal(examMinutes({ consignes: ["Examen : mardi 5 janvier 2027, de 14 h à 15 h, salle B155."] }), 60);
  assert.equal(examMinutes({ consignes: ["de 9 h à 10 h 30"] }), 90);
  assert.equal(examMinutes({}), null);
  const f = examFormat({ examen: { type: "Écrit", consignes: ["Trois parties : un QCM, des questions à réponses très courtes et des questions ouvertes."] } });
  assert.deepEqual([f.qcm, f.short, f.open, f.unspecified], [true, true, true, false]);
  assert.equal(examFormat({ examen: {} }).unspecified, true);
});

test("examen blanc : questions réparties entre chapitres, note sur 20", () => {
  const groupsQ = [[1, 2, 3, 4, 5], [6, 7], [8]];
  const s = spread(groupsQ, 3, seeded(5));
  assert.equal(s.length, 3);
  assert.equal(new Set(s.map((x) => (x <= 5 ? "a" : x <= 7 ? "b" : "c"))).size, 3);
  const m = { examen: { type: "Écrit : QCM et questions ouvertes", consignes: ["de 14 h à 15 h"] }, chapitres: [
    { titre: "A", quiz: [{ q: "?", choix: ["a", "b"], bonne: 0 }], questionsExamen: [{ q: "Q", r: "R" }] },
    { titre: "B", quiz: [{ q: "?", choix: ["a", "b"], bonne: 1 }], fiches: [{ q: "f", r: "r" }] }] };
  const mock = buildMock(m, seeded(2));
  assert.deepEqual(mock.parts.map((p) => p.kind), ["qcm", "open"]);
  assert.equal(mock.seconds, 3600);
  assert.equal(mock.parts[0].items[0]._m.length, 1);
  assert.equal(noteSur20([{ kind: "qcm", scores: [1, 1, 0, 0] }, { kind: "open", scores: [1] }]), 15);
});

test("examen blanc : les questions en marge du syllabus sont prioritaires", () => {
  const m = {
    examen: { consignes: ["Répondre par écrit aux questions."] },
    chapitres: [
      { titre: "A", questionsExamen: [{ id: "x:1", q: "Reformulée ?", r: "r" }, { id: "x:2", q: "Marge A ?", r: "r", marge: "p. 8" }] },
      { titre: "B", questionsExamen: [{ id: "x:3", q: "Marge B ?", r: "r", marge: "p. 9" }] }
    ]
  };
  const open = buildMock(m).parts.find((p) => p.kind === "open");
  assert.ok(open);
  assert.deepEqual(open.items.map((q) => q.id).sort(), ["x:2", "x:3"]);
});

test("philosophie : 28 questions en marge du syllabus, avec page et réponse", async () => {
  const { default: COURS } = await import("../../src/content/cours-integres.js");
  const filo = COURS.flatMap((p) => p.pack.subjects).find((s) => s.id === "filo");
  const qs = filo.chapitres.flatMap((c) => c.questionsExamen || []).filter((q) => q.marge);
  assert.equal(qs.length, 28);
  assert.ok(qs.every((q) => /^p\. \d+$/.test(q.marge) && q.r.length > 200 && q.q.endsWith("?")));
  assert.equal(new Set(qs.map((q) => q.id)).size, 28);
});
