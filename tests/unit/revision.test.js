import { test } from "node:test";
import assert from "node:assert/strict";
import { weakCards } from "../../src/domain/srs.js";
import { quizReport } from "../../src/domain/quiz-stats.js";

const content = { matieres: [{ id: "a", chapitres: [{ id: "c1", fiches: [{ id: "f-0001", q: "1" }, { id: "f-0002", q: "2" }, { id: "f-0003", q: "3" }, { id: "f-0004", q: "4" }] }] }, { id: "b", chapitres: [{ id: "c2", fiches: [{ id: "f-0005", q: "5" }] }] }] };

test("weakCards : fiches vues en boîte 0 ou 1, plus fragiles d'abord, filtre par matière", () => {
  const cartes = { "f-0001": { box: 1, due: "2026-11-20" }, "f-0002": { box: 0, due: "2026-11-18" }, "f-0003": { box: 4, due: "2026-12-01" }, "f-0005": { box: 0, due: "2026-11-18" } };
  assert.deepEqual(weakCards(content, cartes).map((x) => x.k), ["f-0002", "f-0005", "f-0001"]);
  assert.deepEqual(weakCards(content, cartes, "a").map((x) => x.k), ["f-0002", "f-0001"]);
  assert.deepEqual(weakCards(content, {}), []);
});

test("quizReport : score par chapitre (pire d'abord), ratées et sans réponse", () => {
  const qs = [{ _m: "Ch1" }, { _m: "Ch2" }, { _m: "Ch1" }, { _m: "Ch2" }, { _m: "Ch2" }];
  const r = quizReport(qs, [true, false, true, true]);
  assert.equal(r.ok, 3);
  assert.equal(r.total, 5);
  assert.equal(r.unanswered, 1);
  assert.deepEqual(r.byChapter, [{ titre: "Ch2", ok: 1, total: 3 }, { titre: "Ch1", ok: 2, total: 2 }]);
  assert.deepEqual(r.missed, [qs[1], qs[4]]);
});

// Espacement calé sur la date d'examen (Cepeda et al., 2008).
import { examCap, isDue as isDueX, nextDelay as nextDelayX, rate as rateX } from "../../src/domain/srs.js";
test("fiches : une fiche sue revient avant l'examen, à un quart du temps restant", () => {
  const today = new Date(2026, 11, 23), exam = new Date(2027, 0, 4, 9);
  assert.equal(examCap(16, today, exam), 3, "12 jours restants : 3 jours d'écart au plus");
  assert.equal(examCap(2, today, exam), 2);
  assert.equal(examCap(8, new Date(2027, 0, 1), exam), 1, "3 jours restants : revoir demain");
  assert.equal(examCap(8, new Date(2027, 0, 3), exam), 8, "veille de l'examen : plus de plafond");
  assert.equal(examCap(8, today, null), 8, "sans date d'examen : espacement normal");
  const s = rateX({ box: 4, due: "2026-12-23" }, 3, today, exam);
  assert.equal(s.box, 5);
  assert.equal(s.due, "2026-12-26");
  assert.equal(nextDelayX({ box: 4 }, 4, today, exam), 3);
  assert.equal(nextDelayX({ box: 4 }, 4), 32, "sans date : affichage inchangé");
});
test("fiches : une fiche programmée après l'examen revient la veille", () => {
  const exam = new Date(2027, 0, 4, 9), c = { k: { box: 6, due: "2027-01-20" } };
  assert.equal(isDueX(c, "k", new Date(2027, 0, 1), exam), false);
  assert.equal(isDueX(c, "k", new Date(2027, 0, 3), exam), true);
  assert.equal(isDueX(c, "k", new Date(2027, 0, 3)), false);
});
