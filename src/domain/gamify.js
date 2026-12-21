// Points d'expérience, niveaux et badges, entièrement déduits de l'état (rien de stocké en plus).
// Pur : aucun accès au DOM.

import { streak } from "./activity.js";
import { chapKey } from "./progress.js";
import { MASTERED_BOX, cardKey } from "./srs.js";

/** XP cumulée nécessaire pour atteindre le niveau L (L ≥ 1). */
export const levelFloor = (L) => 50 * L * (L - 1);

export function levelOf(xp) {
  let L = 1;
  while (levelFloor(L + 1) <= xp) L++;
  const lo = levelFloor(L), hi = levelFloor(L + 1);
  return { level: L, into: xp - lo, need: hi - lo, ratio: (xp - lo) / (hi - lo) };
}

const TITLES = ["Débutant", "Curieux", "Appliqué", "Sérieux", "Solide", "Expert", "Maître", "Légende"];
export const levelTitle = (L) => TITLES[Math.min(TITLES.length - 1, Math.floor((L - 1) / 2))];

/** Statistiques brutes utilisées pour l'XP et les badges. */
export function gameStats(content, state, today) {
  const M = (content && content.matieres) || [];
  const plan = state.plan || {};
  let lu = 0, mastered = 0, perfect = 0, quizSum = 0, qe = 0;
  for (const m of M) for (const c of m.chapitres || []) {
    const k = chapKey(m, c);
    if (state.lu && state.lu[k]) lu++;
    const q = state.quiz && state.quiz[k];
    if (q) { quizSum += q.best || 0; if ((q.best || 0) >= 1) perfect++; }
    (c.fiches || []).forEach((f, i) => { const s = state.cartes && state.cartes[cardKey(m, c, i, f)]; if (s && s.box >= MASTERED_BOX) mastered++; });
  }
  let rappels = 0, defiBest = 0;
  for (const [k, v] of Object.entries(plan)) {
    if (!v) continue;
    if (k.startsWith("qe|")) qe++;
    else if (k.includes("|rappel|")) rappels++;
    else if (k.startsWith("defi|") && Number.isFinite(v)) defiBest = Math.max(defiBest, v);
  }
  const days = Object.values(state.journal || {}).filter((v) => v > 0).length;
  const friseBest = Number(plan["frise|date"]) || 0;
  const played = new Set(Object.keys(plan).filter((k) => plan[k] && /^(defi|frise|assoc|vf)\|/.test(k)).map((k) => k.split("|")[0])).size;
  const vfBest = Math.max(0, ...Object.entries(plan).filter(([k]) => k.startsWith("vf|")).map(([, v]) => Number(v) || 0));
  return { lu, mastered, perfect, quizSum, qe, rappels, defiBest, friseBest, played, vfBest, days, streak: streak(state.journal || {}, today), focus: Math.round((state.focus && state.focus.min) || 0) };
}

export function xpOf(s) {
  return s.lu * 20 + s.mastered * 3 + Math.round(s.quizSum * 30) + s.qe * 15 + s.rappels * 10 + s.days * 10 + Math.floor(s.focus / 5) + Math.min(200, Math.floor(s.defiBest / 10));
}

export const BADGES = [
  { id: "lu1", icon: "book", titre: "Premier chapitre", desc: "Lire un chapitre", ok: (s) => s.lu >= 1 },
  { id: "lu10", icon: "book", titre: "Lecteur", desc: "Lire 10 chapitres", ok: (s) => s.lu >= 10 },
  { id: "lu30", icon: "award", titre: "Rat de bibliothèque", desc: "Lire 30 chapitres", ok: (s) => s.lu >= 30 },
  { id: "c50", icon: "cards", titre: "Mémoire en marche", desc: "Maîtriser 50 fiches", ok: (s) => s.mastered >= 50 },
  { id: "c200", icon: "brain", titre: "Cerveau d'acier", desc: "Maîtriser 200 fiches", ok: (s) => s.mastered >= 200 },
  { id: "q100", icon: "check", titre: "Sans faute", desc: "Réussir un quiz à 100 %", ok: (s) => s.perfect >= 1 },
  { id: "q10", icon: "target", titre: "Tireur d'élite", desc: "10 quiz à 100 %", ok: (s) => s.perfect >= 10 },
  { id: "qe5", icon: "exam", titre: "Prêt pour l'écrit", desc: "Maîtriser 5 questions d'examen", ok: (s) => s.qe >= 5 },
  { id: "r3", icon: "pen", titre: "Rappel actif", desc: "Faire 3 rappels de mémoire", ok: (s) => s.rappels >= 3 },
  { id: "s3", icon: "flame", titre: "En route", desc: "3 jours de suite", ok: (s) => s.streak >= 3 },
  { id: "s7", icon: "flame", titre: "Inarrêtable", desc: "7 jours de suite", ok: (s) => s.streak >= 7 },
  { id: "d200", icon: "timer", titre: "Éclair", desc: "200 points au Défi éclair", ok: (s) => s.defiBest >= 200 },
  { id: "t8", icon: "clock", titre: "Maître du temps", desc: "8/10 à « Quelle date ? »", ok: (s) => s.friseBest >= 8 },
  { id: "vf15", icon: "check", titre: "Infaillible", desc: "15/15 à Vrai ou faux", ok: (s) => s.vfBest >= 15 },
  { id: "j4", icon: "award", titre: "Touche-à-tout", desc: "Jouer aux 4 jeux", ok: (s) => s.played >= 4 },
  { id: "f120", icon: "clock", titre: "Concentré", desc: "2 h de focus au total", ok: (s) => s.focus >= 120 },
];

/** Profil de jeu complet. */
export function gameProfile(content, state, today) {
  const s = gameStats(content, state, today);
  const xp = xpOf(s);
  const lv = levelOf(xp);
  return Object.assign({ xp, stats: s, title: levelTitle(lv.level), badges: BADGES.map((b) => ({ id: b.id, icon: b.icon, titre: b.titre, desc: b.desc, got: b.ok(s) })) }, lv);
}

/** Points d'une bonne réponse au Défi éclair selon la série en cours (combo ×1 à ×5). */
export const defiPoints = (combo) => 10 * Math.min(5, 1 + Math.floor(combo / 3));
