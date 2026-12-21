// Jeux construits uniquement avec les définitions du cours : « Associer » et « Vrai ou faux ».
// Une affirmation fausse associe un terme à la définition d'un AUTRE terme de la même matière :
// aucun contenu n'est inventé. Pur : aucun accès au DOM.

const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();

function shuffled(a, rnd) {
  const x = a.slice();
  for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; }
  return x;
}

/** Définitions du cours (une par terme et par matière), sans celles qui citent leur propre terme. */
export function definitionsOf(content, filter) {
  const out = [], seen = new Set();
  for (const m of (content && content.matieres) || []) {
    if (filter && filter !== "all" && m.id !== filter) continue;
    for (const c of m.chapitres || []) for (const d of c.definitions || []) {
      if (!d || !d.terme || !d.def) continue;
      const k = m.id + "|" + norm(d.terme);
      if (seen.has(k)) continue;
      seen.add(k);
      const t = norm(d.terme);
      // Une définition qui contient son propre terme rendrait le jeu trivial.
      if (t.length > 3 && norm(d.def).includes(t)) continue;
      out.push({ m, c, terme: d.terme, def: d.def });
    }
  }
  return out;
}

/** n paires terme/définition, de préférence d'un même chapitre (plus difficile, plus cohérent). */
export function pickPairs(defs, n = 5, rnd = Math.random) {
  const byChap = new Map();
  for (const d of defs) { const k = d.m.id + "|" + d.c.id; if (!byChap.has(k)) byChap.set(k, []); byChap.get(k).push(d); }
  const rich = shuffled([...byChap.values()].filter((l) => l.length >= n), rnd);
  const pool = rich.length ? rich[0] : defs;
  const out = [], defsSeen = new Set();
  for (const d of shuffled(pool, rnd)) {
    const k = norm(d.def);
    if (defsSeen.has(k)) continue;
    defsSeen.add(k);
    out.push(d);
    if (out.length === n) break;
  }
  return out;
}

/**
 * n affirmations « terme : définition », environ la moitié fausses.
 * Une fausse utilise la définition d'un autre terme de la même matière (du même chapitre si possible).
 */
export function makeTrueFalse(defs, n = 15, rnd = Math.random) {
  const out = [];
  for (const d of shuffled(defs, rnd).slice(0, n)) {
    let truth = rnd() < 0.5;
    let shown = d.def;
    if (!truth) {
      const same = defs.filter((x) => x.m === d.m && x.c === d.c && norm(x.def) !== norm(d.def));
      const others = same.length ? same : defs.filter((x) => x.m === d.m && norm(x.def) !== norm(d.def));
      if (others.length) shown = others[Math.floor(rnd() * others.length)].def;
      else truth = true;
    }
    out.push({ m: d.m, c: d.c, terme: d.terme, real: d.def, shown, truth });
  }
  return out;
}

/** Suggestion « Surprends-moi » : l'activité la plus utile maintenant, avec un peu de hasard. */
export function suggest({ errors = 0, due = 0, nextExam = null, hasDates = false, hasDefs = false }, rnd = Math.random) {
  const opts = [];
  if (errors > 0) opts.push({ w: 3, href: "#revision", mode: "erreurs", titre: "Vide ton carnet d'erreurs", sub: errors + " question" + (errors > 1 ? "s" : "") + " ratée" + (errors > 1 ? "s" : "") + " à retravailler" });
  if (due > 0) opts.push({ w: 3, href: "#revision", titre: "Tes fiches du jour", sub: due + " fiche" + (due > 1 ? "s" : "") + " à revoir" });
  if (nextExam) opts.push({ w: 2, href: "#defi", pick: nextExam.id, titre: "Défi éclair : " + nextExam.nom, sub: "60 secondes sur la matière de ton prochain examen" });
  if (hasDates) opts.push({ w: 1, href: "#frise", titre: "Frise des dates", sub: "Remets 5 événements dans l'ordre" });
  if (hasDefs) {
    opts.push({ w: 1, href: "#jeux", game: "assoc", titre: "Associer", sub: "5 termes, 5 définitions : le plus vite possible" });
    opts.push({ w: 1, href: "#jeux", game: "vf", titre: "Vrai ou faux", sub: "15 définitions : vraies ou échangées ?" });
  }
  if (!opts.length) return null;
  const total = opts.reduce((a, o) => a + o.w, 0);
  let r = rnd() * total;
  for (const o of opts) { r -= o.w; if (r < 0) return o; }
  return opts[opts.length - 1];
}
