// Frise chronologique : extrait les tableaux « Date | Événement » des résumés de cours
// et calcule une clé de tri (année, mois, jour). Pur : aucun accès au DOM.

const MONTHS = ["janvier", "fevrier", "mars", "avril", "mai", "juin", "juillet", "aout", "septembre", "octobre", "novembre", "decembre"];
const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();

/** Clé de tri d'une date en français (« 14 juillet 1789 », « Janvier 1789 », « 1804-1814 »). null si aucune année. */
export function dateKey(s) {
  const t = norm(s);
  const y = t.match(/(?:^|[^\d])(-?\d{3,4})(?!\d)/);
  if (!y) return null;
  const year = parseInt(y[1], 10);
  const before = t.slice(0, y.index + (y[0].length - y[1].length));
  let month = 0, day = 0;
  MONTHS.forEach((mo, i) => { if (new RegExp("\\b" + mo + "\\b").test(before)) month = i + 1; });
  const d = before.match(/(?:^|\s)(1er|\d{1,2})\s+[a-z]/);
  if (d && month) day = d[1] === "1er" ? 1 : parseInt(d[1], 10);
  return year * 10000 + month * 100 + day;
}

export const yearOf = (key) => Math.floor(key / 10000);

/** Toutes les dates des tableaux « Date | Événement », triées. */
export function extractDates(content, filter) {
  const out = [], seen = new Set();
  for (const m of (content && content.matieres) || []) {
    if (filter && m.id !== filter) continue;
    for (const c of m.chapitres || []) {
      const lines = String(c.resume || "").split("\n");
      let inTable = false;
      for (const raw of lines) {
        const l = raw.trim();
        if (!l.startsWith("|")) { inTable = false; continue; }
        const cells = l.replace(/^\||\|$/g, "").split("|").map((x) => x.trim());
        if (cells.length < 2) continue;
        if (norm(cells[0]) === "date" && /^evenement/.test(norm(cells[1]))) { inTable = true; continue; }
        if (!inTable || /^-+$/.test(cells[0].replace(/[:\s]/g, ""))) continue;
        const date = cells[0].replace(/\*+/g, ""), evt = cells[1].replace(/\*+/g, "").replace(/\s+/g, " ").trim();
        const key = dateKey(date);
        const id = date + "|" + evt;
        if (key == null || !evt || seen.has(id)) continue;
        seen.add(id);
        out.push({ m, c, date, evt, key });
      }
    }
  }
  return out.sort((a, b) => a.key - b.key);
}

/** Tire n éléments aux clés toutes différentes (ordre aléatoire) ; keyOf permet d'exiger des années différentes. */
export function pickDistinct(items, n, rnd = Math.random, keyOf = (x) => x.key) {
  const pool = items.slice();
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  const out = [], keys = new Set();
  for (const x of pool) { const k = keyOf(x); if (keys.has(k)) continue; keys.add(k); out.push(x); if (out.length === n) break; }
  return out;
}

/** Trois dates proches (dans le temps, mais d'une autre année) pour servir de mauvaises réponses. */
export function nearbyDates(items, target, n = 3) {
  const others = items.filter((x) => yearOf(x.key) !== yearOf(target.key));
  const uniq = [];
  for (const x of others.sort((a, b) => Math.abs(a.key - target.key) - Math.abs(b.key - target.key))) {
    if (!uniq.some((u) => u.date === x.date)) uniq.push(x);
    if (uniq.length === n) break;
  }
  return uniq.map((x) => x.date);
}
