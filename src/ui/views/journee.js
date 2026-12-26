// « Réussir en une journée » (#journee, #journee-<matière>) : 5 heures en blocs à cocher,
// des questions à se poser avant de voir la réponse, une réponse modèle.

import { cap, examDate, fmtLong, fmtTime } from "../../core/dates.js";
import { esc, safeColor } from "../../core/html.js";
import { ic } from "../../core/icons.js";
import { inline } from "../../core/markdown.js";
import { EXPORTS } from "../../content/exports.js";
import { blocKey, journeeOf, liensValides, questionKey } from "../../domain/journee.js";
import { app } from "../app.js";
import { $, $$ } from "../dom.js";
import { sortByExam, tile } from "../widgets.js";
import { pdfHref } from "./downloads.js";
import { typo } from "./pasapas.js";

const PDF = "Une-journee-par-examen.pdf";
const txt = (t) => typo(inline(t));
const dur = (n) => (n >= 60 ? Math.floor(n / 60) + "\u00a0h" + (n % 60 ? "\u00a0" + String(n % 60).padStart(2, "0") : "") : n + "\u00a0min");
const quand = (m) => { const d = examDate(m); return d ? cap(fmtLong(d)) + " à " + fmtTime(d) : "Date à vérifier sur Learn"; };
const on = (k) => !!app.state.plan[k];

/** Coche ou décoche un repère, puis l'enregistre. */
function mark(k, v) {
  app.state.plan[k] = v;
  if (v) app.log(1); else app.save();
}

const pdfLink = () => EXPORTS.some((x) => x.file === PDF) ? '<a class="btn btn-plain" href="' + esc(pdfHref(PDF, typeof location !== "undefined" ? location : null)) + '" download="' + PDF + '">' + ic("doc", 16) + "Version PDF</a>" : "";

export function journeesView() {
  const list = sortByExam(app.M, app.today()).filter(journeeOf);
  const html = '<header class="page-head"><div><div class="eyebrow">5 heures par examen</div><h1 class="h-large">Réussir en une journée</h1><p class="lead">Une page par examen : quoi faire, dans quel ordre, et ce qu\'il faut savoir expliquer.</p></div></header>' +
    '<div class="card-flat dl-note">' + ic("info", 16) + "<span>Une journée ne permet pas de voir toute la matière. Elle sert à comprendre les idées principales, à s'entraîner au bon format et à repérer ce qui manque.</span></div>" +
    (list.length ? '<div class="list">' + list.map((m) => {
      const j = journeeOf(m), n = j.blocs.filter((_, i) => on(blocKey(m, i))).length;
      return '<a class="row" href="#journee-' + m.id + '">' + tile(m) + '<div class="rx"><div class="rt">' + esc(m.nom) + '</div><div class="rs">Examen : ' + esc(quand(m)) + "</div><div class=\"rs\">Journée conseillée : " + esc(j.jour[0].replace(/^./, (c) => c.toLowerCase())) + '</div></div><span class="small muted tnum">' + n + " / " + j.blocs.length + '</span><span class="chev">' + ic("chev", 16) + "</span></a>";
    }).join("") + "</div>" : '<div class="card empty"><p>Aucune journée préparée pour ces matières.</p></div>') +
    '<section class="card section"><h2 class="h-card">La méthode, la même chaque jour</h2><ol class="jr-method"><li><b>Comprendre</b> avec les leçons pas à pas.</li><li><b>Redire</b> avec tes mots, cours fermé.</li><li><b>T\'entraîner</b> au format de l\'examen, avec un chronomètre.</li><li><b>Corriger</b> et revoir seulement ce que tu as raté.</li></ol></section>' +
    (pdfLink() ? '<div class="section">' + pdfLink() + "</div>" : "");
  return { html };
}

export function journeeView(m) {
  const j = journeeOf(m), e = m.examen || {};
  const html = '<nav class="crumbs" aria-label="Fil d\'Ariane"><a href="#journee">Réussir en une journée</a>' + ic("chev", 12) + "<span>" + esc(m.nom) + "</span></nav>" +
    '<header class="page-head"><div><div class="eyebrow" style="color:color-mix(in srgb, ' + safeColor(m.couleur) + ' 70%, var(--fg))">Réussir en une journée</div><h1 class="h-large">' + esc(m.nom) + '</h1><p class="lead">' + esc([quand(m), e.duree && !/\d h – /.test(e.duree) ? e.duree : "", e.lieu].filter(Boolean).join(" · ")) + "</p></div></header>" +
    '<div class="grid" style="gap:16px"><section class="card pp-keep"><h2 class="h-card">La priorité</h2><p class="pp-text">' + txt(j.prio) + '</p><p class="small" style="margin:8px 0 0"><b>' + esc(j.jour[0]) + "</b> : " + esc(j.jour[1]) + "</p></section>" +
    '<section class="card" id="jr-blocs"></section>' +
    '<section class="card" id="jr-questions"><h2 class="h-card">À savoir expliquer sans regarder</h2><p class="small muted" style="margin:6px 0 0">Réponds d\'abord à voix haute. Regarde ensuite la réponse, puis dis si tu savais.</p><div class="jr-bar"><b class="tnum" id="jr-score" role="status"></b><button class="btn btn-plain btn-sm" type="button" id="jr-filter" aria-pressed="false">Seulement ce que je ne sais pas</button></div><ol class="jr-q">' +
    j.questions.map(([q], i) => '<li data-q="' + i + '"></li>').join("") + '</ol><p id="jr-done" class="pp-text" hidden><b>Tu sais tout expliquer.</b> Refais le test demain pour vérifier.</p></section>' +
    '<section class="card"><h2 class="h-card">Réponse modèle : ' + esc(j.modele.titre.replace(/^./, (c) => c.toLowerCase())) + '</h2><p class="pp-text">' + txt(j.modele.q) + '</p><dl class="jr-model">' + j.modele.etapes.map(([a, b]) => "<div><dt>" + typo(esc(a)) + "</dt><dd>" + txt(b) + "</dd></div>").join("") + "</dl></section>" +
    '<section class="card"><h2 class="h-card">Attention</h2><p class="pp-text">' + txt(j.piege) + "</p></section></div>" +
    '<div class="jr-end"><a class="btn btn-plain" href="#m-' + m.id + '">Tous les chapitres</a><a class="btn btn-plain" href="#journee">Les autres examens</a>' + pdfLink() + "</div>";
  return { html, bind: () => { bindBlocs(m, j); bindQuestions(m, j); } };
}

function bindBlocs(m, j) {
  const show = () => {
    const left = j.blocs.filter((_, i) => !on(blocKey(m, i))), next = j.blocs.indexOf(left[0]);
    $("#jr-blocs").innerHTML = '<h2 class="h-card">Ta journée</h2><p class="small muted" style="margin:6px 0 0" role="status">' + (left.length ? "Il reste " + dur(left.reduce((a, b) => a + b.min, 0)) + " de travail. Fais 15 minutes de pause entre deux blocs." : "Journée terminée. Repose-toi : le sommeil fixe ce que tu as appris.") + '</p><ol class="jr-blocs">' +
      j.blocs.map((b, i) => {
        const d = on(blocKey(m, i));
        return '<li class="' + (d ? "done" : "") + (i === next ? " now" : "") + '"><button class="check' + (d ? " on" : "") + '" type="button" data-bloc="' + i + '" aria-pressed="' + d + '" aria-label="Bloc ' + (i + 1) + ' fait">' + ic("check", 13) + '</button><div class="jr-tx"><div class="jr-t">' + txt(b.t) + '</div><div class="small muted">' + (i === next ? "À faire maintenant · " : "") + dur(b.min) + '</div><div class="jr-links">' + liensValides(b.liens, app.content).map(([t, h]) => '<a href="' + esc(h) + '">' + esc(t) + "</a>").join("") + "</div></div></li>";
      }).join("") + "</ol>";
    $$("[data-bloc]").forEach((b) => (b.onclick = () => { const i = +b.dataset.bloc, k = blocKey(m, i); mark(k, !on(k)); show(); $('[data-bloc="' + i + '"]').focus({ preventScroll: true }); }));
  };
  show();
}

function bindQuestions(m, j) {
  let only = false;
  const score = () => {
    const n = j.questions.filter((_, i) => on(questionKey(m, i))).length, total = j.questions.length;
    $("#jr-score").textContent = "Je sais : " + n + " / " + total;
    $("#jr-done").hidden = n < total;
    $$("[data-q]").forEach((li) => { li.hidden = only && on(questionKey(m, +li.dataset.q)); });
  };
  const draw = (li, open) => {
    const i = +li.dataset.q, k = questionKey(m, i), known = on(k), [q, a] = j.questions[i];
    li.className = known ? "known" : "";
    li.innerHTML = '<div class="pp-q">' + txt(q) + (known ? ' <span class="pill pill-good">Je sais</span>' : "") + "</div>" +
      (open ? '<div class="pp-a">' + txt(a) + '</div><div class="jr-act"><button class="btn btn-sm" type="button" data-ok="1">Je savais</button><button class="btn btn-plain btn-sm" type="button" data-ok="0">À revoir</button></div>'
        : '<div class="jr-act"><button class="btn btn-plain btn-sm" type="button" data-open aria-label="Voir la réponse : ' + esc(q.replace(/`/g, "")) + '">Voir la réponse</button></div>');
    const o = $("[data-open]", li);
    if (o) o.onclick = () => { draw(li, true); $("[data-ok]", li).focus({ preventScroll: true }); };
    $$("[data-ok]", li).forEach((b) => (b.onclick = () => {
      mark(k, b.dataset.ok === "1");
      draw(li, false); score();
      // Le clavier passe à la question suivante encore visible.
      let n = li.nextElementSibling;
      while (n && n.hidden) n = n.nextElementSibling;
      const f = n && $("button", n);
      if (f) f.focus({ preventScroll: true });
    }));
  };
  $$("[data-q]").forEach((li) => draw(li, false));
  $("#jr-filter").onclick = (e) => { only = !only; e.currentTarget.setAttribute("aria-pressed", String(only)); e.currentTarget.textContent = only ? "Voir toutes les questions" : "Seulement ce que je ne sais pas"; score(); };
  score();
}
