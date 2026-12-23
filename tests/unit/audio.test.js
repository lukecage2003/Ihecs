// Audios des cours : disponibilité (texte identique au cours intégré), durées, liste de lecture.
import { test } from "node:test";
import assert from "node:assert/strict";
import { audioFor, fmtMin, playlist } from "../../src/domain/audio.js";
import { parseRoute } from "../../src/domain/router.js";
import COURS from "../../src/content/cours-integres.js";

const mots = (n) => Array.from({ length: n }, (_, i) => "mot" + i).join(" ");
const c1 = { id: "c1", titre: "Un", resume: mots(300), fiches: [{ q: "Question ?", r: "Réponse." }, { q: "Autre ?", r: "Oui." }] };
const c2 = { id: "c2", titre: "Deux", resume: mots(150) };
const cours = [{ name: "x", pack: { subjects: [{ id: "a", nom: "Alpha", chapitres: [c1, c2] }] } }];
const m = { id: "a", nom: "Alpha", chapitres: [c1, c2] };

test("audio : fichiers du résumé et des questions-réponses, durée estimée", () => {
  const a = audioFor(m, c1, "audio/", cours);
  assert.equal(a.resume.src, "audio/a-c1-resume.mp3");
  assert.equal(a.resume.min, 2);
  assert.equal(a.qr.src, "audio/a-c1-qr.mp3");
  assert.equal(a.qr.n, 2);
  assert.equal(audioFor(m, c2, "audio/", cours).qr, null, "pas de fiches, pas de questions-réponses");
});

test("audio : rien si le chapitre diffère du cours intégré (la voix lirait un autre texte)", () => {
  const edited = Object.assign({}, c1, { resume: c1.resume + " ajout" });
  assert.equal(audioFor(m, edited, "audio/", cours).resume, null);
  assert.ok(audioFor(m, edited, "audio/", cours).qr, "les fiches, elles, n'ont pas changé");
  const other = Object.assign({}, c1, { fiches: [{ q: "Question ?", r: "Autre réponse." }, c1.fiches[1]] });
  assert.equal(audioFor(m, other, "audio/", cours).qr, null);
  assert.deepEqual(audioFor({ id: "zz" }, c1, "audio/", cours), { resume: null, qr: null });
});

test("audio : liste de lecture d'une matière, format des durées, route", () => {
  assert.deepEqual(playlist(m, "audio/", "resume", cours).map((x) => x.c.id), ["c1", "c2"]);
  assert.deepEqual(playlist(m, "audio/", "qr", cours).map((x) => x.c.id), ["c1"]);
  assert.equal(fmtMin(12), "12 min");
  assert.equal(fmtMin(65), "1 h 05");
  const content = { matieres: [m] };
  assert.equal(parseRoute("#audio-a", content).kind, "resume");
  assert.equal(parseRoute("#audio-a-qr", content).kind, "qr");
  assert.equal(parseRoute("#audio-a", content).name, "audio");
});

test("audio : chaque chapitre des cours intégrés a son résumé lu", () => {
  let n = 0;
  for (const f of COURS) for (const s of f.pack.subjects) for (const c of s.chapitres) if (c.resume) { n++; assert.ok(audioFor(s, c, "audio/").resume, s.id + "-" + c.id); }
  assert.ok(n > 50);
});
