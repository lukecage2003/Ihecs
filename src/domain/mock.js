// Examen blanc au format réel : les parties (QCM, réponses courtes, questions ouvertes)
// sont déduites de la carte « Examen » de la matière ; les questions sont tirées dans
// tous les chapitres. Pur (aucun accès au DOM).

const minutes = (h, m) => h * 60 + (m || 0);

/** Durée réelle de l'examen en minutes, lue dans « durée » ou « de 9 h à 10 h 30 » ; null si inconnue. */
export function examMinutes(examen) {
  const e = examen || {};
  const d = String(e.duree || "").match(/(\d+)\s*h\s*(\d+)?|(\d+)\s*min/i);
  if (d) return d[3] ? +d[3] : minutes(+d[1], +(d[2] || 0));
  for (const c of e.consignes || []) {
    const r = String(c).match(/de (\d{1,2}) h(?: (\d{2}))? à (\d{1,2}) h(?: (\d{2}))?/);
    if (r) return minutes(+r[3], +(r[4] || 0)) - minutes(+r[1], +(r[2] || 0));
  }
  return null;
}

/** Format de l'examen d'après le type et les consignes. */
export function examFormat(m) {
  const e = (m && m.examen) || {};
  const txt = [e.type || ""].concat(e.consignes || []).join(" ");
  const f = {
    dictee: /dictée/i.test(e.type || ""),
    qcm: /\bQCM\b/i.test(txt),
    short: /réponses? (très )?courtes|questions en marge/i.test(txt),
    open: /questions? ouvertes|questions de synthèse/i.test(txt),
    image: /analyse d'image/i.test(txt),
    unspecified: false
  };
  if (!f.qcm && !f.short && !f.open) { f.qcm = true; f.open = true; f.unspecified = true; }
  return f;
}

// Barème indicatif : 1 point par QCM et par réponse courte, 4 points par question ouverte ;
// temps : 1 min par QCM, 1 min 30 par réponse courte, 8 min par question ouverte.
export const POINTS = { qcm: 1, short: 1, open: 4 };
const SECONDS = { qcm: 60, short: 90, open: 480 };
const COUNT = { qcm: 15, short: 8, open: 3 };

/** Tire n éléments en répartissant entre les chapitres (tour à tour, ordre aléatoire). */
export function spread(groups, n, rnd = Math.random) {
  const shuf = (a) => { const x = a.slice(); for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; };
  const pools = shuf(groups.filter((g) => g.length).map(shuf));
  const out = [];
  while (out.length < n && pools.some((p) => p.length)) for (const p of pools) { if (out.length >= n) break; if (p.length) out.push(p.shift()); }
  return out;
}

/**
 * Compose l'examen blanc d'une matière.
 * @returns {{format: object, parts: {kind: "qcm"|"short"|"open", items: object[]}[], seconds: number, realMinutes: number|null, points: number}}
 */
export function buildMock(m, rnd = Math.random) {
  const format = examFormat(m), ch = (m && m.chapitres) || [];
  const tag = (c) => (x) => Object.assign({ _m: c.titre }, x);
  const parts = [];
  if (format.qcm) parts.push({ kind: "qcm", items: spread(ch.map((c) => (c.quiz || []).map(tag(c))), COUNT.qcm, rnd) });
  if (format.short) parts.push({ kind: "short", items: spread(ch.map((c) => (c.fiches || []).map(tag(c))), COUNT.short, rnd) });
  // Si le syllabus donne ses propres questions (« en marge »), l'examen blanc tire dans celles-là.
  const hasMarge = ch.some((c) => (c.questionsExamen || []).some((q) => q.marge));
  const openOf = (c) => (c.questionsExamen || []).filter((q) => !hasMarge || q.marge);
  if (format.open) parts.push({ kind: "open", items: spread(ch.map((c) => openOf(c).map(tag(c))), COUNT.open, rnd) });
  const kept = parts.filter((p) => p.items.length);
  const realMinutes = examMinutes(m && m.examen);
  const budget = kept.reduce((s, p) => s + p.items.length * SECONDS[p.kind], 0);
  // Format connu : la durée réelle de l'examen (moins les 40 minutes de l'analyse d'image, non simulée).
  const real = realMinutes && !format.unspecified ? (realMinutes - (format.image ? 40 : 0)) * 60 : 0;
  return {
    format,
    parts: kept,
    seconds: real > 0 ? real : budget,
    realMinutes,
    points: kept.reduce((s, p) => s + p.items.length * POINTS[p.kind], 0)
  };
}

/**
 * Note sur 20 (arrondie au demi-point).
 * @param {{kind: string, scores: number[]}[]} results  score de chaque question entre 0 et 1
 */
export function noteSur20(results) {
  let got = 0, max = 0;
  for (const r of results) for (const s of r.scores) { got += Math.max(0, Math.min(1, s)) * POINTS[r.kind]; max += POINTS[r.kind]; }
  return max ? Math.round((got / max) * 40) / 2 : 0;
}
