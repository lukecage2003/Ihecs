// Salle de jeux : tous les jeux de révision au même endroit, plus « Associer » et « Vrai ou faux »
// (construits avec les définitions du cours) et « Surprends-moi ».
// Records : plan["assoc|<matière>"] (secondes, plus bas = mieux), plan["vf|<matière>"] (bonnes réponses).

import { esc, safeColor } from "../../core/html.js";
import { ic } from "../../core/icons.js";
import { inline } from "../../core/markdown.js";
import { examDate, startOfDay } from "../../core/dates.js";
import { errorItems } from "../../domain/errors.js";
import { definitionsOf, makeTrueFalse, pickPairs, suggest } from "../../domain/games.js";
import { dueCards } from "../../domain/srs.js";
import { extractDates } from "../../domain/timeline.js";
import { app } from "../app.js";
import { $, $$, shuffle, toast } from "../dom.js";
import { sortByExam } from "../widgets.js";
import { confetti, setDefiPick } from "./defi.js";
import { setRevMode } from "./study.js";

let game = null;
const GAME_HASH = { assoc: "#associer", vf: "#vrai-faux" };
const goGame = (g) => { if (location.hash === GAME_HASH[g]) app.render(); else location.hash = GAME_HASH[g]; };
let pick = "all";
const VF_N = 15, PAIRS = 5;

const rec = (k) => Number(app.state.plan[k + "|" + pick]) || 0;
const subjectsWithDefs = () => sortByExam(app.M, app.today()).filter((m) => definitionsOf(app.content, m.id).length >= PAIRS);

export function jeuxView() {
  game = location.hash === "#associer" ? "assoc" : location.hash === "#vrai-faux" ? "vf" : null;
  const subs = subjectsWithDefs();
  if (pick !== "all" && !subs.some((m) => m.id === pick)) pick = "all";
  const nDates = extractDates(app.content).length;
  const defi = Math.max(0, ...Object.entries(app.state.plan).filter(([k]) => k.startsWith("defi|")).map(([, v]) => Number(v) || 0));
  const card = (cls, icon, titre, sub, recTxt, attr) => '<' + (attr.startsWith("href") ? "a " : 'button type="button" ') + attr + ' class="game-card ' + cls + '"><span class="game-ico">' + ic(icon, 24) + '</span><span class="game-tx"><b>' + titre + "</b><span>" + sub + "</span>" + (recTxt ? '<span class="game-rec">' + ic("award", 12) + recTxt + "</span>" : "") + "</span>" + ic("chev", 16) + "</" + (attr.startsWith("href") ? "a" : "button") + ">";
  const chips = '<div class="defi-chips" role="group" aria-label="Matière des jeux">' + [["all", "Toutes les matières", ""]].concat(subs.map((m) => [m.id, m.nom, m.couleur])).map(([id, nom, col]) =>
    '<button type="button" class="defi-chip' + (pick === id ? " on" : "") + '" aria-pressed="' + (pick === id) + '" data-jpick="' + esc(id) + '">' + (col ? '<span class="dot" style="background:' + safeColor(col) + '"></span>' : ic("shuffle", 14)) + "<span>" + esc(nom) + "</span></button>").join("") + "</div>";
  const hub = '<section class="card surprise"><div><div class="eyebrow">Pas envie de choisir ?</div><h2 class="h-sec">Surprends-moi</h2><p class="small muted" style="margin:4px 0 0">Je choisis l\'activité la plus utile maintenant (erreurs, fiches du jour, prochain examen), avec une part de hasard.</p></div><button class="btn btn-lg" type="button" id="surprise">' + ic("shuffle", 18) + "Au hasard</button></section>" +
    '<div class="game-grid">' +
    card("g-defi", "flame", "Défi éclair", "60 s de quiz, combo jusqu'à ×5", defi ? "Record " + defi + " pts" : "", 'href="#defi"') +
    card("g-assoc", "people", "Associer", PAIRS + " termes ↔ " + PAIRS + " définitions, chrono", rec("assoc") ? "Record " + rec("assoc") + " s" : "", 'href="#associer"') +
    card("g-vf", "check", "Vrai ou faux", VF_N + " définitions : vraies ou échangées ?", rec("vf") ? "Record " + rec("vf") + "/" + VF_N : "", 'href="#vrai-faux"') +
    (nDates ? card("g-frise", "clock", "Frise des dates", nDates + " dates à remettre dans l'ordre", "", 'href="#frise"') : "") +
    (app.M.some((m) => m.examen && /dictée/i.test(m.examen.type || "")) ? card("g-dictee", "pen", "Dictée", "Le site dicte, puis corrige avec le barème du cours", app.state.plan.dictee ? "Dernière : " + app.state.plan.dictee.last + " faute(s)" : "", 'href="#dictee"') : "") +
    card("g-err", "target", "Carnet d'erreurs", errorItems(app.content, app.state.plan).length + " question(s) ratée(s) à retravailler", "", 'href="#revision" data-err') +
    card("g-cloze", "eye", "Texte à trous", "Les points clés d'un chapitre, mots cachés", "", 'href="' + clozeHref() + '"') +
    "</div>";
  const html = '<header class="page-head"><div><div class="eyebrow">Réviser sans s\'ennuyer</div><h1 class="h-large">Jeux</h1><p class="lead">Change de jeu dès que tu sens la lassitude : chaque format fait travailler ta mémoire autrement, et c\'est toujours ton cours.</p></div></header>' +
    (game ? '<div class="jeu-back"><a class="btn btn-plain btn-sm" href="#jeux">' + ic("back", 16) + 'Tous les jeux</a></div><div class="card" style="margin-bottom:14px"><h2 class="h-card" style="margin-bottom:10px">' + (game === "assoc" ? "Associer" : "Vrai ou faux") + " · matière</h2>" + chips + '</div><div id="jeu-slot"></div>' : hub);
  return { html, bind };
}

// Chapitre au hasard (lu de préférence) de la matière du prochain examen, onglet « L'essentiel ».
function clozeHref() {
  const t0 = app.today();
  const next = app.M.filter((m) => examDate(m) && startOfDay(examDate(m)) >= t0 && (m.chapitres || []).length).sort((a, b) => examDate(a) - examDate(b))[0] || app.M.find((m) => (m.chapitres || []).length);
  if (!next) return "#matieres";
  const ch = next.chapitres.filter((c) => (c.pointsCles || []).length);
  const read = ch.filter((c) => app.state.lu[next.id + "|" + c.id]);
  const list = read.length ? read : ch;
  const c = list[Math.floor(Math.random() * list.length)] || next.chapitres[0];
  return "#c-" + next.id + "-" + c.id + "-essentiel";
}

function bind() {
  $$("[data-err]").forEach((a) => (a.onclick = () => setRevMode("erreurs")));
  $$("[data-jpick]").forEach((b) => (b.onclick = () => { pick = b.dataset.jpick; app.render(); }));
  const s = $("#surprise");
  if (s) s.onclick = surprise;
  const slot = $("#jeu-slot");
  if (slot && game === "assoc") playAssoc(slot);
  if (slot && game === "vf") playVF(slot);
}

function surprise() {
  const t0 = app.today();
  const nextExam = app.M.filter((m) => examDate(m) && startOfDay(examDate(m)) >= t0 && (m.chapitres || []).some((c) => (c.quiz || []).length)).sort((a, b) => examDate(a) - examDate(b))[0] || null;
  const o = suggest({ errors: errorItems(app.content, app.state.plan).length, due: dueCards(app.content, app.state.cartes, t0).length, nextExam, hasDates: extractDates(app.content).length > 0, hasDefs: definitionsOf(app.content).length >= PAIRS });
  if (!o) { toast("Rien à proposer pour l'instant."); return; }
  if (o.mode) setRevMode(o.mode);
  if (o.pick) setDefiPick(o.pick);
  toast(o.titre + " · " + o.sub);
  if (o.game) goGame(o.game);
  else if (location.hash === o.href) app.render();
  else location.hash = o.href;
}

function saveRecord(k, v, better) {
  const key = k + "|" + pick, prev = Number(app.state.plan[key]) || 0;
  const isRec = v > 0 && (!prev || better(v, prev));
  if (isRec) app.state.plan[key] = v;
  app.save();
  app.refreshChrome();
  return { isRec, prev };
}

// --- Associer : toucher un terme puis sa définition.
function playAssoc(slot) {
  const pairs = pickPairs(definitionsOf(app.content, pick), PAIRS);
  if (pairs.length < 2) { slot.innerHTML = '<div class="card empty"><p>Pas assez de définitions pour ce jeu.</p></div>'; return; }
  const terms = shuffle(pairs.map((p, i) => i)), defs = shuffle(pairs.map((p, i) => i));
  const start = Date.now();
  let sel = null, found = 0, errors = 0, over = false;
  const from = pairs[0].c;
  slot.innerHTML = '<div class="card assoc"><div class="frise-top"><span class="small muted">' + esc(pairs[0].m.nom) + (pairs.every((p) => p.c === from) ? " · " + esc(from.titre) : "") + '</span><span class="small muted"><span class="tnum" id="as-time">0</span> s · <span class="tnum" id="as-err">0</span> erreur(s)</span></div>' +
    '<p class="small muted" style="margin:0">Touche un terme, puis sa définition.</p><div class="assoc-terms">' + terms.map((i) => '<button type="button" class="assoc-t" data-at="' + i + '">' + esc(pairs[i].terme) + "</button>").join("") + '</div><div class="assoc-defs">' +
    defs.map((i) => '<button type="button" class="assoc-d" data-ad="' + i + '">' + inline(pairs[i].def) + "</button>").join("") + "</div></div>";
  const tick = setInterval(() => { if (over || !document.body.contains(slot)) { clearInterval(tick); return; } $("#as-time", slot).textContent = Math.floor((Date.now() - start) / 1000); }, 250);
  const t = (i) => $('[data-at="' + i + '"]', slot), d = (i) => $('[data-ad="' + i + '"]', slot);
  $$("[data-at]", slot).forEach((b) => (b.onclick = () => {
    if (b.disabled) return;
    $$("[data-at]", slot).forEach((x) => x.classList.remove("sel"));
    sel = +b.dataset.at;
    b.classList.add("sel");
  }));
  $$("[data-ad]", slot).forEach((b) => (b.onclick = () => {
    if (b.disabled || sel === null) { if (sel === null && !b.disabled) toast("Touche d'abord un terme"); return; }
    const j = +b.dataset.ad;
    if (j === sel) {
      [t(sel), b].forEach((x) => { x.classList.remove("sel"); x.classList.add("ok"); x.disabled = true; });
      found++; sel = null; app.log(1);
      if (found === pairs.length) finish();
    } else {
      errors++;
      $("#as-err", slot).textContent = errors;
      [t(sel), b].forEach((x) => { x.classList.add("ko"); setTimeout(() => x.classList.remove("ko"), 450); });
    }
  }));
  function finish() {
    over = true;
    clearInterval(tick);
    const secs = Math.max(1, Math.round((Date.now() - start) / 1000)) + errors * 3;
    const r = saveRecord("assoc", secs, (a, b) => a < b);
    if (r.isRec) confetti();
    slot.insertAdjacentHTML("beforeend", '<section class="card defi-end" style="margin-top:14px"><div class="eyebrow">' + (r.isRec ? "Nouveau record !" : "Bravo") + '</div><div class="defi-big tnum">' + secs + '<span style="font-size:.4em"> s</span></div><div class="muted">temps (+3 s par erreur)' + (r.prev ? " · record : " + Math.min(r.prev, secs) + " s" : "") + '</div><div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:8px"><button class="btn" type="button" id="as-again">' + ic("reset", 16) + 'Encore 5</button><button class="btn btn-plain" type="button" id="as-vf">Jouer à Vrai ou faux</button></div></section>');
    $("#as-again", slot).onclick = () => playAssoc(slot);
    $("#as-vf", slot).onclick = () => goGame("vf");
    $("#as-again", slot).focus({ preventScroll: true });
  }
}

// --- Vrai ou faux : la définition affichée est-elle celle du terme ?
function playVF(slot) {
  const items = makeTrueFalse(definitionsOf(app.content, pick), VF_N);
  if (!items.length) { slot.innerHTML = '<div class="card empty"><p>Pas assez de définitions pour ce jeu.</p></div>'; return; }
  let i = 0, score = 0, streak = 0, best = 0, locked = false;
  const missed = [];
  const show = () => {
    if (!document.body.contains(slot)) return;
    if (i >= items.length) return finish();
    const x = items[i];
    locked = false;
    slot.innerHTML = '<div class="card vf"><div class="frise-top"><span class="small muted">' + (i + 1) + " / " + items.length + " · " + esc(x.m.nom) + '</span><span class="small muted">Score <b class="tnum">' + score + "</b>" + (streak >= 3 ? ' · <span class="vf-streak">' + ic("flame", 12) + streak + " d'affilée</span>" : "") + "</span></div>" +
      '<div class="vf-q"><div class="vf-term">' + esc(x.terme) + '</div><div class="vf-def">' + inline(x.shown) + "</div></div>" +
      '<div class="vf-btns"><button class="btn vf-no" type="button" data-vf="0">' + ic("reset", 16) + 'Faux <kbd>F</kbd></button><button class="btn vf-yes" type="button" data-vf="1">' + ic("check", 16) + 'Vrai <kbd>V</kbd></button></div><div id="vf-after" aria-live="polite"></div></div>';
    $$("[data-vf]", slot).forEach((b) => (b.onclick = () => answer(b.dataset.vf === "1")));
  };
  const answer = (said) => {
    if (locked) return;
    locked = true;
    const x = items[i], good = said === x.truth;
    if (good) { score++; streak++; best = Math.max(best, streak); } else { streak = 0; missed.push(x); }
    app.log(1);
    $$("[data-vf]", slot).forEach((b) => { b.disabled = true; if ((b.dataset.vf === "1") === x.truth) b.classList.add("right"); });
    $(".vf", slot).classList.add(good ? "flash-ok" : "flash-ko");
    $("#vf-after", slot).innerHTML = '<div class="explain"><b style="color:' + (good ? "var(--good)" : "var(--bad)") + '">' + (good ? "Correct" : "Raté") + "</b> " + (x.truth ? "C'est bien la définition de « " + esc(x.terme) + " »." : "Faux : la vraie définition de « " + esc(x.terme) + " » est : " + inline(x.real)) + '</div><div style="display:flex;justify-content:flex-end;margin-top:12px"><button class="btn" type="button" id="vf-next">' + (i + 1 < items.length ? "Suivante" : "Résultat") + ic("chev", 16) + "</button></div>";
    $("#vf-next", slot).onclick = () => { i++; show(); };
    $("#vf-next", slot).focus({ preventScroll: true });
  };
  const finish = () => {
    app.keyHandler = null;
    const r = saveRecord("vf", score, (a, b) => a > b);
    if (r.isRec && score >= 10) confetti();
    slot.innerHTML = '<section class="card defi-end"><div class="eyebrow">' + (r.isRec ? "Nouveau record !" : "Terminé") + '</div><div class="defi-big tnum">' + score + '<span style="font-size:.4em"> / ' + items.length + '</span></div><div class="muted">Meilleure série : ' + best + '</div><div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:8px"><button class="btn" type="button" id="vf-again">' + ic("reset", 16) + 'Rejouer</button><button class="btn btn-plain" type="button" id="vf-assoc">Jouer à Associer</button></div></section>' +
      (missed.length ? '<section class="card" style="margin-top:16px"><h2 class="h-card">À revoir</h2><div class="defi-missed">' + missed.map((x) => '<div class="defi-miss"><b>' + esc(x.terme) + '</b><div class="defi-ans">' + ic("check", 14) + "<span>" + inline(x.real) + '</span></div><div class="small muted">' + esc(x.m.nom) + " · " + esc(x.c.titre) + "</div></div>").join("") + "</div></section>" : "");
    $("#vf-again", slot).onclick = () => playVF(slot);
    $("#vf-assoc", slot).onclick = () => goGame("assoc");
  };
  app.keyHandler = (e) => {
    if (!document.body.contains(slot) || !$(".vf", slot) || e.target.closest("input, textarea")) return;
    const k = e.key.toLowerCase();
    if (!locked && (k === "v" || k === "f")) { e.preventDefault(); answer(k === "v"); }
    else if (locked && e.key === "Enter" && document.activeElement && document.activeElement.id !== "vf-next") { e.preventDefault(); i++; show(); }
  };
  show();
}
