// Dictée : découpage en groupes de mots à lire, texte à prononcer (ponctuation dite à voix
// haute), comparaison mot à mot de la copie avec le texte et barème du cours
// (−4 par faute, −2 par faute de ponctuation, sur 70). Pur (aucun accès au DOM).

const L = "A-Za-zÀ-ÖØ-öø-ÿŒœÆæ0-9";
const TOKEN = new RegExp("[" + L + "]+(?:-[" + L + "]+)*'?|[.,;:!?…«»()–—]", "g");
const PUNCT = /^[.,;:!?…«»()–—]$/;

/** Uniformise apostrophes, espaces et points de suspension. */
export function clean(s) {
  return String(s || "").replace(/[’‘ʼ]/g, "'").replace(/\.\.\./g, "…").replace(/[\u00a0\u202f]/g, " ");
}

/** Mots et signes de ponctuation, dans l'ordre. « l'» et « est-ce » restent d'un seul tenant. */
export function tokens(s) {
  return clean(s).match(TOKEN) || [];
}

export const isPunct = (t) => PUNCT.test(t);

// Rectifications de 1990 : l'accent circonflexe sur i et u est facultatif (sauf mots ambigus),
// « évènement » et « événement » sont admis tous les deux.
const KEEP_HAT = new Set(["dû", "dûe", "dûs", "dûes", "sûr", "sûre", "sûrs", "sûres", "mûr", "mûre", "mûrs", "mûres", "jeûne", "jeûnes", "croît", "croîs"]);
const variant = (w) => (KEEP_HAT.has(w.toLowerCase()) ? w : w.replace(/î/g, "i").replace(/û/g, "u")).replace(/événement/g, "évènement").replace(/Événement/g, "Évènement");

/** Deux graphies équivalentes ? (casse et accents comptent, sauf variantes admises). */
export function same(a, b) {
  return a === b || variant(a) === variant(b);
}

/**
 * Aligne la copie sur le texte (distance d'édition mot à mot : un mot mal écrit compte
 * pour une substitution, un mot oublié ou ajouté pour une faute).
 * @returns {{ops: {type: "ok"|"sub"|"miss"|"extra", want?: string, got?: string}[], words: number, punct: number, fautes: number, note: number}}
 */
export function compare(expected, written) {
  const a = tokens(expected), b = tokens(written), n = a.length, m = b.length;
  const subCost = (x, y) => (same(x, y) ? 0 : isPunct(x) === isPunct(y) ? 1 : 3);
  const dp = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1));
  for (let i = n; i >= 0; i--) for (let j = m; j >= 0; j--) {
    if (i === n) dp[i][j] = m - j;
    else if (j === m) dp[i][j] = n - i;
    else dp[i][j] = Math.min(dp[i + 1][j + 1] + subCost(a[i], b[j]), dp[i + 1][j] + 1, dp[i][j + 1] + 1);
  }
  const ops = [];
  let i = 0, j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && dp[i][j] === dp[i + 1][j + 1] + subCost(a[i], b[j])) {
      ops.push(same(a[i], b[j]) ? { type: "ok", want: a[i], got: b[j] } : { type: "sub", want: a[i], got: b[j] }); i++; j++;
    } else if (i < n && dp[i][j] === dp[i + 1][j] + 1) { ops.push({ type: "miss", want: a[i] }); i++; }
    else { ops.push({ type: "extra", got: b[j] }); j++; }
  }
  // « daccord » pour « d'accord » : une seule faute, pas deux.
  const flat = (s) => s.replace(/['-]/g, "");
  for (let k = 0; k + 1 < ops.length; k++) {
    const x = ops[k], y = ops[k + 1];
    if (x.type === "sub" && y.type === "miss" && flat(x.got) === flat(x.want + y.want)) { ops.splice(k, 2, { type: "sub", want: x.want + (x.want.endsWith("'") ? "" : " ") + y.want, got: x.got }); }
    else if (x.type === "miss" && y.type === "sub" && flat(y.got) === flat(x.want + y.want)) { ops.splice(k, 2, { type: "sub", want: x.want + (x.want.endsWith("'") ? "" : " ") + y.want, got: y.got }); }
  }
  let words = 0, punct = 0;
  for (const o of ops) {
    if (o.type === "ok") continue;
    if (isPunct(o.want || o.got)) punct++; else words++;
  }
  return { ops, words, punct, fautes: words + punct, note: Math.max(0, 70 - 4 * words - 2 * punct) };
}

const SAY = { ",": "virgule", ";": "point-virgule", ":": "deux-points", ".": "point", "?": "point d'interrogation", "!": "point d'exclamation", "…": "points de suspension", "«": "ouvrez les guillemets", "»": "fermez les guillemets", "(": "ouvrez la parenthèse", ")": "fermez la parenthèse", "–": "tiret", "—": "tiret" };

/** Groupes de mots à dicter (coupés à la ponctuation, 7 mots au plus). */
export function groups(sentence, max = 7) {
  const out = [];
  let cur = [], words = 0;
  for (const t of tokens(sentence)) {
    cur.push(t);
    if (isPunct(t)) { if (/[,;:.!?…)»]/.test(t)) { out.push(cur); cur = []; words = 0; } continue; }
    words++;
    if (words >= max) { out.push(cur); cur = []; words = 0; }
  }
  if (cur.length) out.push(cur);
  // Une ponctuation seule est rattachée au groupe précédent.
  return out.reduce((acc, g) => { if (acc.length && g.every(isPunct)) acc[acc.length - 1].push(...g); else acc.push(g); return acc; }, []);
}

/** Texte à prononcer pour un groupe : la ponctuation est dite en toutes lettres. */
export function spoken(group) {
  return group.map((t) => (isPunct(t) ? ", " + (SAY[t] || "") + "," : t)).join(" ").replace(/\s+,/g, ",").replace(/' /g, "'").trim();
}

/** Texte lu en entier, sans dire la ponctuation (première et dernière lecture). */
export function plain(sentence) {
  return clean(sentence);
}

/**
 * Compose une dictée d'environ `target` mots en tirant des phrases au hasard.
 * @param {{t: string, theme: string}[]} pool
 */
export function buildDictation(pool, target, rnd = Math.random) {
  const idx = pool.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  const out = [];
  let words = 0;
  for (const i of idx) {
    if (words >= target) break;
    const w = tokens(pool[i].t).filter((t) => !isPunct(t)).length;
    if (words && words + w > target * 1.15) continue;
    out.push(pool[i]); words += w;
  }
  return { sentences: out, words };
}
