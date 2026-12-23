// Entraînement à l'oral : les questions d'examen d'une matière, posées une à une.
// Ordre : d'abord les questions pas encore maîtrisées, celles du syllabus en premier.

import COURS from "../content/cours-integres.js";

/** Clé de maîtrise d'une question d'examen (partagée avec l'onglet Examen du chapitre). */
export const qeKey = (m, c, q, i) => "qe|" + (q.id || m.id + "|" + c.id + "|" + i);

let REF = null;
function ref(cours) {
  const map = new Map();
  for (const f of cours) for (const m of (f.pack && f.pack.subjects) || []) for (const c of m.chapitres || []) {
    (c.questionsExamen || []).forEach((q, i) => map.set(m.id + "-" + c.id + "-" + i, String(q.q || "") + "\u0000" + String(q.r || "")));
  }
  return map;
}

/** Audios (voix naturelle) de la question et de sa réponse modèle, si le texte est celui du cours intégré. */
export function oralAudio(m, c, q, i, base, cours = COURS) {
  if (cours === COURS && !REF) REF = ref(COURS);
  const map = cours === COURS ? REF : ref(cours);
  const k = m.id + "-" + c.id + "-" + i;
  if (map.get(k) !== String(q.q || "") + "\u0000" + String(q.r || "")) return null;
  return { q: base + "oral/" + k + "-q.mp3", r: base + "oral/" + k + "-r.mp3" };
}

// Mélange déterministe (même tirage pour une même graine).
function shuffle(a, seed) {
  let s = seed >>> 0 || 1;
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/**
 * Série de questions : { m, c, q, i, key, mastered }.
 * opts : { n, chapters (ids, vide = tous), seed, plan (état des maîtrises) }.
 */
export function oralDeck(m, opts = {}) {
  const plan = opts.plan || {};
  const only = opts.chapters && opts.chapters.length ? new Set(opts.chapters) : null;
  const all = [];
  for (const c of m.chapitres || []) {
    if (only && !only.has(c.id)) continue;
    (c.questionsExamen || []).forEach((q, i) => { if (q && q.q && q.r) all.push({ m, c, q, i, key: qeKey(m, c, q, i), mastered: !!plan[qeKey(m, c, q, i)] }); });
  }
  const mixed = shuffle(all, opts.seed || 1);
  mixed.sort((a, b) => (a.mastered - b.mastered) || ((b.q.marge ? 1 : 0) - (a.q.marge ? 1 : 0)));
  return mixed.slice(0, opts.n || 5);
}

/** Nombre de questions d'oral disponibles dans une matière. */
export const oralCount = (m) => (m.chapitres || []).reduce((s, c) => s + (c.questionsExamen || []).filter((q) => q && q.q && q.r).length, 0);
