// Bandeau de séance guidée : étape en cours, consigne, chronomètre, étape suivante.
// La séance vit en mémoire (pas enregistrée) : elle suit l'élève d'un onglet à l'autre du chapitre.

import { dayKey } from "../../core/dates.js";
import { esc } from "../../core/html.js";
import { ic } from "../../core/icons.js";
import { inline } from "../../core/markdown.js";
import { guideMinutes, guideSteps } from "../../domain/guide.js";
import { app } from "../app.js";
import { $, toast } from "../dom.js";

let G = null;
let ticker = null;

const base = (m, c) => "#c-" + m.id + "-" + c.id + "-";
export const guideActive = (m, c) => !!(G && G.mid === m.id && G.cid === c.id);

/** Démarre la séance et ouvre la première étape. */
export function startGuide(m, c) {
  G = { mid: m.id, cid: c.id, step: 0, at: Date.now() };
  const s = guideSteps(c)[0];
  const h = base(m, c) + s.tab;
  if (location.hash === h) app.render(); else location.hash = h;
}

function go(m, c, i) {
  const steps = guideSteps(c);
  G.step = i; G.at = Date.now();
  const h = base(m, c) + steps[i].tab;
  if (location.hash === h) app.render(); else location.hash = h;
}

/** Bouton d'entrée, dans l'en-tête du chapitre. */
export function guideButton(m, c) {
  if (guideActive(m, c)) return "";
  return '<button class="btn btn-sm" type="button" id="guide-start">' + ic("play", 14) + "Séance guidée · " + guideMinutes(c) + " min</button>";
}

/** Bandeau de l'étape en cours (vide si pas de séance pour ce chapitre). */
export function guideBanner(m, c, tab) {
  if (!guideActive(m, c)) return "";
  const steps = guideSteps(c), s = steps[G.step], last = G.step === steps.length - 1;
  const here = s.tab === tab;
  return '<section class="guide card" id="guide" aria-label="Séance guidée"><div class="guide-top"><span class="eyebrow">Séance guidée · étape ' + (G.step + 1) + " / " + steps.length + '</span><span class="guide-clock tnum" id="guide-clock" aria-live="off">' + String(s.min).padStart(2, "0") + ':00</span></div>' +
    '<div class="guide-bar" aria-hidden="true">' + steps.map((x, i) => '<span class="' + (i < G.step ? "done" : i === G.step ? "on" : "") + '"></span>').join("") + "</div>" +
    '<h2 class="h-card">' + esc(s.titre) + ' <span class="small muted">· ' + s.min + " min</span></h2>" +
    '<p class="guide-txt">' + esc(s.consigne) + "</p>" +
    (s.pretest && s.pretest.length ? '<ol class="guide-pre">' + s.pretest.map((q) => "<li>" + inline(q) + "</li>").join("") + "</ol>" : "") +
    '<div class="guide-actions">' + (here ? "" : '<a class="btn btn-plain btn-sm" href="' + base(m, c) + s.tab + '">Ouvrir l\'onglet de cette étape</a>') +
    (G.step > 0 ? '<button class="btn btn-plain btn-sm" type="button" id="guide-prev">' + ic("back", 14) + "Étape précédente</button>" : "") +
    '<button class="btn btn-sm" type="button" id="guide-next">' + (last ? ic("check", 14) + "Terminer la séance" : "Étape suivante" + ic("chev", 14)) + "</button>" +
    '<button class="btn btn-plain btn-sm" type="button" id="guide-stop">Arrêter</button></div></section>';
}

export function bindGuide(m, c) {
  const start = $("#guide-start");
  if (start) start.onclick = () => startGuide(m, c);
  if (!guideActive(m, c) || !$("#guide")) return;
  const steps = guideSteps(c), s = steps[G.step];
  clearInterval(ticker);
  const tick = () => {
    const el = $("#guide-clock");
    if (!el || !G) { clearInterval(ticker); return; }
    const left = s.min * 60 - Math.floor((Date.now() - G.at) / 1000);
    const a = Math.abs(left);
    el.textContent = (left < 0 ? "+" : "") + String(Math.floor(a / 60)).padStart(2, "0") + ":" + String(a % 60).padStart(2, "0");
    el.classList.toggle("over", left < 0);
  };
  tick();
  ticker = setInterval(tick, 1000);
  $("#guide-next").onclick = () => {
    if (G.step < steps.length - 1) return go(m, c, G.step + 1);
    // Fin : le chapitre est lu aujourd'hui ; le planning prévoit le rappel de demain.
    G = null; clearInterval(ticker);
    app.state.lu[m.id + "|" + c.id] = true;
    const pk = m.id + "|etude|" + c.id;
    if (!app.state.plan[pk]) app.state.plan[pk] = dayKey(app.today());
    app.log(3); app.save();
    toast("Séance finie : chapitre lu. Demain, le planning te propose son rappel de mémoire.");
    app.render();
  };
  const prev = $("#guide-prev");
  if (prev) prev.onclick = () => go(m, c, G.step - 1);
  $("#guide-stop").onclick = () => { G = null; clearInterval(ticker); app.render(); };
}
