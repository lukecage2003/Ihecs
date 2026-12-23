// Entraînement à l'oral (#oral-<matière>) : la question est lue à voix haute, on prépare,
// on répond à voix haute en temps limité, puis réponse modèle (lue aussi) et auto-évaluation.
// Pas de reconnaissance vocale : celle des navigateurs envoie la voix à des serveurs externes.

import { esc, safeColor } from "../../core/html.js";
import { ic } from "../../core/icons.js";
import { inline } from "../../core/markdown.js";
import { oralAudio, oralCount, oralDeck } from "../../domain/oral.js";
import { app } from "../app.js";
import { audioBase } from "../components/audio.js";
import { bindGrade, gradeHtml } from "../components/grade.js";
import { $, $$, toast } from "../dom.js";

const KEY = "ihecs-oral";
const PREP = [15, 30, 60], TALK = [60, 120, 180], NB = [3, 5, 10];
let O = null, ticker = null;

function settings() {
  let s = {};
  try { s = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { s = {}; }
  return { prep: PREP.includes(s.prep) ? s.prep : 30, talk: TALK.includes(s.talk) ? s.talk : 120, n: NB.includes(s.n) ? s.n : 5 };
}
function saveSettings(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* sans mémoire des réglages */ } }

const crumbs = (m) => '<nav class="crumbs" aria-label="Fil d\'Ariane"><a href="#accueil">Tableau de bord</a>' + ic("chev", 12) + '<a href="#m-' + m.id + '">' + esc(m.nom) + "</a>" + ic("chev", 12) + "<span>Oral</span></nav>";
const clock = (s) => (s < 0 ? "+" : "") + Math.floor(Math.abs(s) / 60) + ":" + String(Math.abs(s) % 60).padStart(2, "0");
const seg = (name, vals, cur, fmt) => '<div class="aud-speed" role="group" aria-label="' + name + '">' + vals.map((v) => '<button type="button" data-set="' + name + '" data-v="' + v + '" class="' + (v === cur ? "on" : "") + '" aria-pressed="' + (v === cur) + '">' + fmt(v) + "</button>").join("") + "</div>";

export function oralView(m) {
  if (O && O.mid !== m.id) O = null;
  const head = crumbs(m) + '<header class="page-head"><div><div class="eyebrow" style="color:' + safeColor(m.couleur) + '">' + esc(m.nom) + '</div><h1 class="h-large">Entraînement à l\'oral</h1><p class="lead">Une question d\'examen lue à voix haute, un temps pour préparer, puis tu réponds <b>à voix haute</b>, chronométré, comme devant le professeur.</p></div></header>';
  const n = oralCount(m);
  if (!n) return { html: head + '<div class="card empty"><p>Pas de questions d\'examen dans cette matière.</p></div>' };
  return { html: head + '<div id="oral-slot"></div><audio id="oral-audio" preload="none" hidden></audio>', bind: () => render(m) };
}

function render(m) {
  clearInterval(ticker);
  const slot = $("#oral-slot");
  if (!slot) return;
  if (!O) return setup(m, slot);
  if (O.idx >= O.deck.length) return done(m, slot);
  question(m, slot);
}

function setup(m, slot) {
  const s = settings();
  const chs = (m.chapitres || []).filter((c) => (c.questionsExamen || []).length);
  slot.innerHTML = '<div class="card oral-setup"><h2 class="h-card">Comment ça marche</h2><ol class="methode-steps oral-how">' +
    "<li><div><b>Écoute la question</b> (voix naturelle), puis <b>prépare</b> ton plan dans ta tête : définition, auteur ou notion du cours, exemple.</div></li>" +
    "<li><div><b>Réponds à voix haute</b>, en phrases complètes, jusqu'à la fin du chrono. Tu peux noter ou dicter des mots-clés (micro du clavier) : le site cochera les idées retrouvées.</div></li>" +
    "<li><div><b>Écoute la réponse modèle</b> et note-toi honnêtement. Les questions ratées reviennent en premier la prochaine fois.</div></li></ol>" +
    '<div class="oral-opts"><div><div class="small muted">Préparation</div>' + seg("prep", PREP, s.prep, (v) => v + " s") + '</div><div><div class="small muted">Temps de parole</div>' + seg("talk", TALK, s.talk, (v) => v / 60 + " min") + '</div><div><div class="small muted">Questions</div>' + seg("n", NB, s.n, String) + "</div></div>" +
    '<label class="small muted" for="oral-ch">Chapitres</label><select id="oral-ch" class="input"><option value="">Tous les chapitres</option>' + chs.map((c) => '<option value="' + esc(c.id) + '">' + esc(c.titre) + "</option>").join("") + "</select>" +
    '<button class="btn" type="button" id="oral-go" style="margin-top:14px">' + ic("play", 16) + "Commencer l'oral</button>" +
    '<p class="small muted" style="margin:12px 0 0">Pourquoi pas de reconnaissance de la voix ? Celle des navigateurs envoie ta voix aux serveurs de Google ou d\'Apple. Ici, rien ne sort de ton appareil : c\'est toi qui juges, avec la réponse modèle du cours.</p></div>';
  $$("[data-set]", slot).forEach((b) => { b.onclick = () => { const st = settings(); st[b.dataset.set] = Number(b.dataset.v); saveSettings(st); setup(m, slot); }; });
  $("#oral-go").onclick = () => {
    const st = settings(), ch = $("#oral-ch").value;
    window.addEventListener("hashchange", hush, { once: true });
    O = { mid: m.id, idx: 0, deck: oralDeck(m, { n: st.n, chapters: ch ? [ch] : [], seed: Date.now() % 100000, plan: app.state.plan }), res: [], phase: "prep", at: Date.now() };
    render(m);
  };
}

function hush() {
  const au = $("#oral-audio");
  if (au) au.pause();
  try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) { /* rien */ }
}

/** Lit un texte : audio de la voix naturelle, sinon synthèse du navigateur. */
function speak(src, text) {
  const au = $("#oral-audio");
  hush();
  const tts = () => {
    if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") return;
    const u = new SpeechSynthesisUtterance(text); u.lang = "fr-FR";
    try { window.speechSynthesis.speak(u); } catch (e) { /* lecture impossible : le texte reste affiché */ }
  };
  if (!au || !src) return tts();
  au.onerror = tts;
  au.setAttribute("src", src);
  au.play().catch(() => { /* lecture bloquée ou hors ligne : onerror bascule si besoin */ });
}

function question(m, slot) {
  const it = O.deck[O.idx], s = settings(), a = oralAudio(m, it.c, it.q, it.i, audioBase());
  const last = O.idx === O.deck.length - 1;
  const bar = '<div class="guide-bar" aria-hidden="true">' + O.deck.map((x, i) => '<span class="' + (i < O.idx ? "done" : i === O.idx ? "on" : "") + '"></span>').join("") + "</div>";
  const top = '<div class="guide-top"><span class="eyebrow">Question ' + (O.idx + 1) + " / " + O.deck.length + " · " + esc(it.c.titre) + "</span>" + (O.phase !== "review" ? '<span class="guide-clock tnum" id="oral-clock"></span>' : "") + "</div>" + bar;
  const qtxt = '<h2 class="oral-q">' + inline(it.q.q) + "</h2>" + (it.q.marge ? '<div class="qe-marge">' + ic("book", 13) + "Question officielle du syllabus · " + esc(String(it.q.marge)) + "</div>" : "");
  let body = "";
  if (O.phase === "prep") {
    body = '<p class="oral-phase"><b>Prépare ta réponse.</b> Dans ta tête : 1. la définition ou l\'idée centrale, 2. l\'auteur ou la notion du cours, 3. un exemple.</p>' +
      '<div class="guide-actions"><button class="btn" type="button" id="oral-talk">' + ic("mic", 16) + 'Je commence à parler</button><button class="btn btn-plain btn-sm" type="button" id="oral-replay">' + ic("headphones", 14) + "Réécouter la question</button></div>";
  } else if (O.phase === "talk") {
    body = '<p class="oral-phase"><b>Parle à voix haute</b>, en phrases complètes, jusqu\'au bout du temps.</p>' +
      '<label class="small muted" for="oral-notes">Mots-clés (facultatif : écris ou dicte avec le micro du clavier)</label><textarea id="oral-notes" class="recall-text" rows="3" placeholder="Ex. maïeutique, doxa, Ménon…">' + esc(O.notes || "") + "</textarea>" +
      '<div class="guide-actions"><button class="btn" type="button" id="oral-end">' + ic("check", 16) + "J'ai fini de répondre</button></div>";
  } else {
    const g = O.notes ? gradeHtml(O.notes, it.q.r) : null;
    body = '<div class="oral-model"><div class="eyebrow">Réponse modèle (cours)</div><div class="prose">' + inline(it.q.r) + "</div>" +
      '<button class="btn btn-plain btn-sm" type="button" id="oral-hear-r">' + ic("headphones", 14) + "Écouter la réponse modèle</button></div>" + (g ? g.html : "") +
      '<p class="small muted" style="margin:14px 0 8px">Comparé à la réponse modèle, tu avais :</p><div class="guide-actions" id="oral-rate">' +
      '<button class="btn btn-plain" type="button" data-r="0">Presque rien</button><button class="btn btn-plain" type="button" data-r="1">La moitié des idées</button><button class="btn btn-plain" type="button" data-r="2">L\'essentiel</button></div>';
    O.grade = g;
  }
  slot.innerHTML = '<section class="card oral-card">' + top + qtxt + body + "</section>" +
    '<div style="margin-top:12px"><button class="btn btn-plain btn-sm" type="button" id="oral-quit">Arrêter l\'oral</button></div>';
  if (O.grade && O.phase === "review") bindGrade(slot, O.grade.key);
  $("#oral-quit").onclick = () => { O = null; clearInterval(ticker); hush(); render(m); };

  const phaseTimer = (secs, onZero) => {
    const el = $("#oral-clock"); let fired = false;
    const tick = () => {
      const e = $("#oral-clock");
      if (!e || !O) { clearInterval(ticker); return; }
      const left = secs - Math.floor((Date.now() - O.at) / 1000);
      e.textContent = clock(left); e.classList.toggle("over", left < 0);
      if (left <= 0 && !fired) { fired = true; if (onZero) onZero(); }
    };
    if (el) { tick(); ticker = setInterval(tick, 1000); }
  };
  if (O.phase === "prep") {
    if (!O.spoken) { O.spoken = true; speak(a && a.q, it.q.q); }
    $("#oral-replay").onclick = () => speak(a && a.q, it.q.q);
    const go = () => { O.phase = "talk"; O.at = Date.now(); render(m); };
    $("#oral-talk").onclick = go;
    phaseTimer(s.prep, go);
  } else if (O.phase === "talk") {
    const t = $("#oral-notes");
    t.oninput = () => { O.notes = t.value; };
    $("#oral-end").onclick = () => { O.notes = t.value.trim(); O.phase = "review"; render(m); };
    phaseTimer(s.talk, () => toast("Temps écoulé : termine ta phrase."));
  } else {
    $("#oral-hear-r").onclick = () => speak(a && a.r, it.q.r);
    $$("#oral-rate [data-r]").forEach((b) => {
      b.onclick = () => {
        const r = Number(b.dataset.r);
        if (r === 2) app.state.plan[it.key] = true; else Reflect.deleteProperty(app.state.plan, it.key);
        app.log(1); app.save();
        O.res.push({ it, r });
        O.idx++; O.phase = "prep"; O.at = Date.now(); O.notes = ""; O.spoken = false; O.grade = null;
        hush();
        if (!last) toast(r === 2 ? "Bien : question maîtrisée" : "Elle reviendra en premier la prochaine fois");
        render(m);
      };
    });
  }
}

function done(m, slot) {
  const res = O.res, ok = res.filter((x) => x.r === 2).length, mid = res.filter((x) => x.r === 1).length;
  const redo = res.filter((x) => x.r < 2);
  slot.innerHTML = '<section class="card oral-card"><div class="eyebrow">Bilan de l\'oral</div><h2 class="h-card" style="margin:6px 0 4px">' + ok + " / " + res.length + " questions maîtrisées</h2>" +
    '<p class="small muted">' + (mid ? mid + " à moitié. " : "") + (redo.length ? "Relis le passage du cours de chaque question ci-dessous, puis refais l'oral demain : redire de mémoire après un jour, c'est ce qui fixe." : "Bravo. Refais un oral dans quelques jours pour vérifier que ça tient.") + "</p>" +
    (redo.length ? '<ul class="methode-list">' + redo.map((x) => '<li><a href="#c-' + m.id + "-" + x.it.c.id + '-examen">' + inline(x.it.q.q) + '</a> <span class="small muted">· ' + esc(x.it.c.titre) + "</span></li>").join("") + "</ul>" : "") +
    '<div class="guide-actions"><button class="btn" type="button" id="oral-again">' + ic("reset", 16) + "Un nouvel oral</button><a class=\"btn btn-plain\" href=\"#m-" + m.id + '">Retour à la matière</a></div></section>';
  $("#oral-again").onclick = () => { O = null; render(m); };
}
