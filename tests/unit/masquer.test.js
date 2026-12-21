// Matières masquées (matières déjà passées) : disparaissent du site, progression gardée.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { planImport, setSubjectHidden } from "../../src/data/v2/course-pack.js";
import { newStructure, contentFromStructure, newManifest } from "../../src/data/v2/workspace.js";
import { ICON_NAMES } from "../../src/core/icons.js";

const PACK = JSON.parse(readFileSync(new URL("../../fixtures/packs/exemple-cours.json", import.meta.url), "utf8"));
const NOW = new Date("2026-11-16T10:00:00Z");
const WID = "6f1c9a52-3b7e-4d2a-9c11-2a4b5c6d7e8f";
const opts = (extra = {}) => Object.assign({ now: NOW, sourceName: "cours.json", iconNames: ICON_NAMES }, extra);
const manifest = newManifest({ workspaceId: WID, deviceId: "d", now: NOW });
const base = () => planImport(newStructure({ workspaceId: WID, now: NOW }), PACK, opts()).nextStructure;

test("masquer puis réafficher une matière, sans perdre son contenu", () => {
  const s = base(), id = s.subjects[0].id, n = s.subjects.length;
  const r = setSubjectHidden(s, id, true);
  assert.deepEqual(r.errors, []);
  assert.equal(r.structure.subjects.length, n, "la matière reste enregistrée");
  assert.equal(s.subjects[0].masquee, undefined, "l'original n'est pas modifié");
  const c = contentFromStructure(r.structure, manifest);
  assert.equal(c.matieres.length, n - 1);
  assert.ok(!c.matieres.some((m) => m.id === id));
  assert.deepEqual(c.masquees, [{ id, nom: s.subjects[0].nom }]);
  const back = setSubjectHidden(r.structure, id, false);
  assert.equal(back.structure.subjects[0].masquee, undefined);
  assert.deepEqual(back.structure.subjects[0], s.subjects[0]);
  assert.equal(contentFromStructure(back.structure, manifest).matieres.length, n);
});

test("matière inconnue : refus explicite", () => {
  const r = setSubjectHidden(base(), "zzz", true);
  assert.equal(r.structure, null);
  assert.equal(r.errors.length, 1);
});

test("une mise à jour du cours garde la matière masquée", () => {
  const s = base(), id = s.subjects[0].id;
  const hidden = setSubjectHidden(s, id, true).structure;
  const plan = planImport(hidden, PACK, opts({ replace: [id] }));
  assert.equal(plan.ok, true, JSON.stringify(plan.errors));
  assert.equal(plan.nextStructure.subjects.find((x) => x.id === id).masquee, true);
});
