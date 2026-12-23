// Audios des cours (voix neuronale, générés à la publication par scripts/audio.py).
// Un audio n'est proposé que si le chapitre est identique au cours intégré : sinon la voix
// lirait un texte différent de celui affiché.

import COURS from "../content/cours-integres.js";

const WPM = 150;        // débit mesuré de la voix (mots par minute)
const QR_PAUSE = 5.4;   // secondes de silence et d'enchaînement par question

let INDEX = null;
const sigFiches = (f) => JSON.stringify((f || []).map((x) => [String(x.q || ""), String(x.r || "")]));

function index(cours) {
  const map = new Map();
  for (const file of cours) for (const m of (file.pack && file.pack.subjects) || []) for (const c of m.chapitres || []) {
    map.set(m.id + "-" + c.id, { resume: c.resume || "", fiches: sigFiches(c.fiches) });
  }
  return map;
}

const words = (t) => (String(t || "").match(/[\wÀ-ÿ'’]+/g) || []).length;

/**
 * Audios disponibles pour un chapitre : { resume, qr } (null si absent).
 * base : adresse du dossier audio (« audio/ » sur le site en ligne).
 */
export function audioFor(m, c, base, cours = COURS) {
  if (!m || !c) return { resume: null, qr: null };
  if (cours === COURS) { INDEX = INDEX || index(COURS); }
  const idx = cours === COURS ? INDEX : index(cours);
  const ref = idx.get(m.id + "-" + c.id);
  if (!ref) return { resume: null, qr: null };
  const key = m.id + "-" + c.id;
  const fiches = (c.fiches || []).filter((f) => f && f.q && f.r);
  const resume = c.resume && c.resume === ref.resume
    ? { kind: "resume", src: base + key + "-resume.mp3", min: Math.max(1, Math.round(words(c.resume) / WPM)), titre: c.titre }
    : null;
  const qr = fiches.length && sigFiches(c.fiches) === ref.fiches
    ? { kind: "qr", src: base + key + "-qr.mp3", n: fiches.length, min: Math.max(1, Math.round(fiches.reduce((s, f) => s + words(f.q) + words(f.r), 0) / WPM + fiches.length * QR_PAUSE / 60)), titre: c.titre }
    : null;
  return { resume, qr };
}

/** Liste de lecture d'une matière : résumés, ou questions-réponses, dans l'ordre des chapitres. */
export function playlist(m, base, kind, cours = COURS) {
  return (m.chapitres || []).map((c) => ({ c, a: audioFor(m, c, base, cours)[kind] })).filter((x) => x.a);
}

/** Format « 1 h 05 » / « 12 min ». */
export function fmtMin(n) {
  return n >= 60 ? Math.floor(n / 60) + " h " + String(n % 60).padStart(2, "0") : n + " min";
}
