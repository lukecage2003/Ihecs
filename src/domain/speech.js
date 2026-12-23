// Texte à lire par la voix du téléphone (synthèse du navigateur) : même préparation que
// scripts/audio.py pour les fichiers audio, en plus simple. Pur.

const ORD = ["", "premier", "deuxième", "troisième", "quatrième", "cinquième", "sixième", "septième", "huitième", "neuvième", "dixième",
  "onzième", "douzième", "treizième", "quatorzième", "quinzième", "seizième", "dix-septième", "dix-huitième", "dix-neuvième", "vingtième", "vingt-et-unième"];
const ROM = { I: 1, V: 5, X: 10 };
function roman(s) {
  let n = 0, prev = 0;
  for (const ch of s.split("").reverse()) { const v = ROM[ch]; n = v < prev ? n - v : n + v; prev = Math.max(prev, v); }
  return n;
}
const ordinal = (n, fem) => (n === 1 ? (fem ? "première" : "premier") : ORD[n] || n + "e");

/** Markdown du cours -> texte à dire (sans symboles, abréviations développées). */
export function speakable(t) {
  let s = String(t || "").replace(/\u00a0|\u202f/g, " ");
  s = s.replace(/```[\s\S]*?```/g, " ").replace(/`([^`]*)`/g, (_, x) => x.replace(/[^\wÀ-ÿ]+/g, " "));
  s = s.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/\*\*|==|__|\*/g, "").replace(/^\s*>\s?/gm, "").replace(/^\s*[-•]\s+/gm, "");
  s = s.replace(/\b(av|apr)\.\s*J\.-C\./g, (_, a) => (a === "av" ? "avant" : "après") + " Jésus-Christ").replace(/J\.-C\./g, "Jésus-Christ");
  s = s.replace(/\b([IVX]+)(e|ème|er|re)\b/g, (_, r, e) => ordinal(roman(r), e === "re"));
  s = s.replace(/\b(\d{1,2})(e|ème)\b/g, (_, n) => ordinal(+n)).replace(/\b1er\b/g, "premier").replace(/\b1re\b/g, "première");
  s = s.replace(/(\d) (?=\d{3}\b)/g, "$1").replace(/\b(\d{3,4}) ?[-–] ?(\d{2,4})\b/g, "$1 à $2").replace(/(\d) ?– ?(\d)/g, "$1 à $2");
  s = s.replace(/(^|[^\w])[−-](?=\d)/g, "$1moins ").replace(/(^|[^\w])\+(?=\d)/g, "$1plus ");
  s = s.replace(/‰/g, " pour mille").replace(/%/g, " pour cent").replace(/€/g, " euros").replace(/\$/g, " dollars");
  s = s.replace(/<=/g, " inférieur ou égal à ").replace(/>=/g, " supérieur ou égal à ").replace(/=/g, " égale ").replace(/ \+ /g, " plus ").replace(/ \/ /g, " sur ");
  const rep = { "→": ", puis ", "⇒": ", donc ", "↔": " et ", "←": ", à cause de ", "↑": " en hausse", "↓": " en baisse", "≈": " environ ", "~": " environ ",
    "≠": ", à ne pas confondre avec, ", "≤": " au plus ", "≥": " au moins ", "×": " fois ", "&": " et ", "·": ", ", "—": ", ", "|": ", ", "«": "", "»": "", "[": "", "]": "", "{": "", "}": "", "#": "", "_": " " };
  s = s.replace(/[→⇒↔←↑↓≈~≠≤≥×&·—|«»[\]{}#_]/g, (c) => rep[c]);
  s = s.replace(/\bex\./g, "par exemple").replace(/\bart\./g, "article").replace(/\bcf\./g, "voir").replace(/\bvs\b/g, "contre").replace(/(\w)\/(\w)/g, "$1 ou $2");
  return s.replace(/[ \t]+/g, " ").replace(/ +([,.;:!?])/g, "$1").replace(/,\s*,/g, ",").trim();
}

const end = (t) => (/[.!?:;]$/.test(t) ? t : t + ".");

/** Résumé d'un chapitre en segments [{ text, pause }] (pause en secondes). */
export function resumeSegments(m, c) {
  const out = [{ text: speakable(m.nom) + ". " + speakable(c.titre) + ".", pause: 0.8 }];
  for (const line of String(c.resume || "").split("\n")) {
    const s = line.trim();
    if (!s) continue;
    if (s.startsWith("|")) {
      const cells = s.replace(/^\||\|$/g, "").split("|").map((x) => x.trim()).filter(Boolean);
      if (cells.every((x) => /^:?-{2,}:?$/.test(x))) continue;
      out.push({ text: end(speakable(cells.join(" : "))), pause: 0.4 });
      continue;
    }
    const h = s.match(/^#{1,6}\s+(.*)/);
    if (h) out.push({ text: end(speakable(h[1]).replace(/[.:]$/, "")), pause: 0.7 });
    else { const t = speakable(s); if (t) out.push({ text: end(t), pause: 0.4 }); }
  }
  return out.filter((x) => /\w/.test(x.text));
}

/** Fiches d'un chapitre en questions-réponses, avec un silence pour répondre. */
export function qrSegments(m, c, pause = 4) {
  const f = (c.fiches || []).filter((x) => x && x.q && x.r);
  if (!f.length) return [];
  const out = [{ text: speakable(m.nom) + ". " + speakable(c.titre) + ". Questions-réponses : réponds pendant le silence.", pause: 1 }];
  f.forEach((x, i) => {
    out.push({ text: "Question " + (i + 1) + ". " + speakable(x.q), pause });
    out.push({ text: end(speakable(x.r)), pause: 1.2 });
  });
  return out;
}
