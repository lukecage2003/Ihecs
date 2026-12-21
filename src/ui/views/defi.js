// Défi éclair : 60 secondes pour enchaîner un maximum de bonnes réponses (questions des quiz).
// Série de bonnes réponses = multiplicateur (×1 à ×5) ; une erreur coûte 3 secondes.
// Seul le record par matière est enregistré (plan["defi|<matière>"]).

import { esc, safeColor } from "../../core/html.js";
import { ic } from "../../core/icons.js";
import { inline } from "../../core/markdown.js";
import { defiPoints } from "../../domain/gamify.js";
import { recordAnswer } from "../../domain/errors.js";
import { SITE_URL, share } from "./downloads.js";
import { app } from "../app.js";
import { $, $$, shuffle, toast } from "../dom.js";
import { sortByExam } from "../widgets.js";

const DURATION = 60;
const PENALTY = 3;
let pick = "all";
export const setDefiPick = (k) => { pick = k; };

const poolOf = (key) => app.M.filter((m) => key === "all" || m.id === key).flatMap((m) =>
  (m.chapitres || []).flatMap((c) => (c.quiz || []).filter((q) => q && Array.isArray(q.choix) && q.choix.length >= 2).map((q) => Object.assign({ _m: m, _c: c }, q))));
const best = (key) => Number(app.state.plan["defi|" + key]) || 0;

export function defiView() {
  const subs = sortByExam(app.M, app.today()).filter((m) => poolOf(m.id).length);
  if (pick !== "all" && !subs.some((m) => m.id === pick)) pick = "all";
  const chip = (key, label, color, n) => '<button type="button" class="defi-chip' + (pick === key ? " on" : "") + '" data-pick="' + esc(key) + '" aria-pressed="' + (pick === key) + '">' +
    (color ? '<span class="dot" style="background:' + safeColor(color) + '"></span>' : ic("shuffle", 14)) + "<span>" + esc(label) + '</span><span class="defi-chip-n tnum">' + n + " q.</span>" + (best(key) ? '<span class="defi-chip-rec tnum" title="Ton record">' + ic("award", 12) + best(key) + "</span>" : "") + "</button>";
  const total = poolOf("all").length;
  const html = '<header class="page-head"><div><div class="eyebrow">Jeu · Mémoire rapide</div><h1 class="h-large">Défi éclair</h1></div></header>' +
    '<div id="defi-slot"><section class="card defi-intro">' +
    '<div class="defi-rules"><div class="defi-rule">' + ic("timer", 22) + "<div><b>60 secondes</b><span>Réponds au plus de questions possible.</span></div></div>" +
    '<div class="defi-rule">' + ic("flame", 22) + "<div><b>Combo jusqu'à ×5</b><span>Chaque série de 3 bonnes réponses augmente le multiplicateur.</span></div></div>" +
    '<div class="defi-rule">' + ic("reset", 22) + "<div><b>Erreur = −3 s</b><span>Et le combo repart à zéro. Tu verras la bonne réponse.</span></div></div></div>" +
    (total ? '<h2 class="h-card" style="margin:22px 0 10px">Choisis ta matière</h2><div class="defi-chips" role="group" aria-label="Matière du défi">' + chip("all", "Toutes les matières", "", total) + subs.map((m) => chip(m.id, m.nom, m.couleur, poolOf(m.id).length)).join("") + "</div>" +
      '<div class="defi-go"><button class="btn btn-lg" id="defi-start" type="button">' + ic("play", 18) + "Lancer le défi</button><span class=\"small muted\">Raccourcis : touches 1 à 4.</span></div>"
      : '<p class="muted">Aucune question de quiz disponible pour l\'instant.</p>') +
    "</section></div>";
  return { html, bind };
}

function bind() {
  $$("[data-pick]").forEach((b) => (b.onclick = () => { pick = b.dataset.pick; app.render(); }));
  const s = $("#defi-start");
  if (s) s.onclick = () => play($("#defi-slot"), pick);
}

function play(slot, key) {
  const pool = shuffle(poolOf(key));
  let i = 0, score = 0, combo = 0, ok = 0, answered = 0, locked = false, end = Date.now() + DURATION * 1000, over = false;
  const missed = [];
  const left = () => Math.max(0, (end - Date.now()) / 1000);
  slot.innerHTML = '<section class="defi-game"><div class="defi-hud"><div class="defi-time"><div class="defi-time-bar"><i id="defi-bar"></i></div><span class="tnum" id="defi-left" role="timer" aria-label="Secondes restantes">60</span></div>' +
    '<div class="defi-score"><span class="small muted">Score</span><b class="tnum" id="defi-score">0</b></div><div class="defi-combo" id="defi-combo">×1</div>' +
    '<button class="btn btn-plain btn-sm" id="defi-stop" type="button">Arrêter</button></div><div id="defi-q" aria-live="polite"></div></section>';
  const tick = setInterval(() => {
    if (!document.body.contains(slot) || over) { clearInterval(tick); return; }
    const l = left();
    $("#defi-left").textContent = Math.ceil(l);
    $("#defi-bar").style.width = (l / DURATION) * 100 + "%";
    $("#defi-bar").classList.toggle("low", l <= 10);
    if (l <= 0) finish();
  }, 100);
  $("#defi-stop").onclick = () => finish();

  function show() {
    if (over) return;
    if (!document.body.contains(slot) || !$("#defi-q")) { over = true; clearInterval(tick); return; } // vue quittée
    if (i >= pool.length) { i = 0; shuffle(pool); }
    const q = pool[i];
    locked = false;
    if (window.scrollY > 0) window.scrollTo({ top: 0 });
    $("#defi-q").innerHTML = '<div class="card defi-card"><div class="small muted defi-from"><span class="dot" style="background:' + safeColor(q._m.couleur) + '"></span>' + esc(q._m.nom) + " · " + esc(q._c.titre) + '</div><h2 class="quiz-q">' + inline(q.q) + '</h2><div class="choices">' +
      q.choix.map((c, j) => '<button class="choice" type="button" data-dj="' + j + '"><span class="letter">' + (j + 1) + "</span><span>" + inline(c) + "</span></button>").join("") + "</div></div>";
    $$("[data-dj]").forEach((b) => (b.onclick = () => answer(+b.dataset.dj)));
  }
  function answer(j) {
    if (locked || over) return;
    locked = true;
    const q = pool[i], good = j === q.bonne;
    answered++;
    recordAnswer(app.state.plan, q, good);
    if (good) { ok++; combo++; score += defiPoints(combo - 1); }
    else { combo = 0; end -= PENALTY * 1000; missed.push(q); }
    $("#defi-score").textContent = score;
    const mult = Math.min(5, 1 + Math.floor(combo / 3));
    const cb = $("#defi-combo");
    cb.textContent = "×" + mult;
    cb.classList.toggle("hot", mult >= 3);
    $$("[data-dj]").forEach((b, k) => { b.disabled = true; if (k === q.bonne) b.classList.add("right"); else if (k === j) b.classList.add("wrong"); });
    const card = $(".defi-card");
    if (card) card.classList.add(good ? "flash-ok" : "flash-ko");
    app.log(1);
    setTimeout(() => { i++; show(); }, good ? 380 : 1100);
  }
  function finish() {
    if (over) return;
    over = true;
    clearInterval(tick);
    app.keyHandler = null;
    const prev = best(key), rec = score > prev;
    if (rec) app.state.plan["defi|" + key] = score;
    app.save();
    app.refreshChrome();
    const acc = answered ? Math.round((ok / answered) * 100) : 0;
    slot.innerHTML = '<section class="card defi-end"><div class="eyebrow">' + (rec && score ? "Nouveau record !" : "Temps écoulé") + '</div><div class="defi-big tnum">' + score + '</div><div class="muted">points</div>' +
      '<div class="defi-stats"><div><b class="tnum">' + ok + "/" + answered + '</b><span>bonnes réponses</span></div><div><b class="tnum">' + acc + ' %</b><span>précision</span></div><div><b class="tnum">' + Math.max(prev, score) + "</b><span>record</span></div></div>" +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><button class="btn" id="defi-again" type="button">' + ic("reset", 16) + 'Rejouer</button><button class="btn btn-plain" id="defi-share" type="button">' + ic("people", 16) + 'Défier un ami</button><button class="btn btn-plain" id="defi-back" type="button">Changer de matière</button></div>' +
      (missed.length ? '<p class="small muted" style="margin:6px 0 0">Tes erreurs sont gardées dans <a href="#revision">Révision › Mes erreurs</a>.</p>' : "") + "</section>" +
      (missed.length ? '<section class="card" style="margin-top:16px"><h2 class="h-card">À revoir (' + missed.length + ")</h2><div class=\"defi-missed\">" +
        missed.map((q) => '<div class="defi-miss"><div class="small muted">' + esc(q._m.nom) + " · " + esc(q._c.titre) + "</div><div><b>" + inline(q.q) + '</b></div><div class="defi-ans">' + ic("check", 14) + inline(q.choix[q.bonne]) + "</div>" + (q.explication ? '<div class="small muted">' + inline(q.explication) + "</div>" : "") + "</div>").join("") + "</div></section>" : "");
    $("#defi-again").onclick = () => play(slot, key);
    $("#defi-back").onclick = () => app.render();
    const label = key === "all" ? "toutes matières" : ((app.M.find((m) => m.id === key) || {}).nom || "");
    $("#defi-share").onclick = () => share("Défi éclair", SITE_URL + "#defi", "J'ai fait " + score + " points au Défi éclair (" + label + ") sur le site de révision IHECS. À toi de me battre !");
    if (rec && score) { toast("Nouveau record : " + score + " points"); confetti(); }
  }
  app.keyHandler = (e) => {
    if (over || !document.body.contains(slot)) return;
    const n = parseInt(e.key, 10);
    if (n >= 1 && n <= 4 && $$("[data-dj]")[n - 1]) { e.preventDefault(); answer(n - 1); }
  };
  show();
}

/** Petite pluie de confettis (désactivée si l'utilisateur préfère moins d'animations). */
export function confetti() {
  if (typeof window === "undefined" || (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
  const box = document.createElement("div");
  box.className = "confetti";
  box.setAttribute("aria-hidden", "true");
  const colors = ["#0071e3", "#34c759", "#ff9f0a", "#ff375f", "#bf5af2", "#ffd60a"];
  for (let k = 0; k < 48; k++) {
    const p = document.createElement("i");
    p.style.left = Math.random() * 100 + "%";
    p.style.background = colors[k % colors.length];
    p.style.animationDelay = Math.random() * 0.4 + "s";
    p.style.animationDuration = 1.6 + Math.random() * 1.2 + "s";
    p.style.transform = "rotate(" + Math.random() * 360 + "deg)";
    box.appendChild(p);
  }
  document.body.appendChild(box);
  setTimeout(() => box.remove(), 3400);
}
