// « Le code pas à pas » (#pasapas-<matière>[-<leçon>]) : on avance ligne par ligne,
// la ligne lue est surlignée et les variables sont des boîtes.

import { esc, safeColor } from "../../core/html.js";
import { ic } from "../../core/icons.js";
import { inline } from "../../core/markdown.js";
import { LESSONS, lessonKey } from "../../domain/pasapas.js";
import { app } from "../app.js";
import { $, $$ } from "../dom.js";

const codeHtml = (lines, s) => '<ol class="pp-code">' + lines.map((x, i) => {
  const on = s && s.l === i, off = s && (s.saute || []).includes(i);
  return '<li class="' + (on ? "on" : "") + (off ? " off" : "") + '"' + (on ? ' aria-current="step"' : "") + "><code>" + esc(x) + "</code></li>";
}).join("") + "</ol>";

function boxesHtml(s, prev) {
  const names = Object.keys(s.v);
  if (!names.length) return "";
  return '<div class="pp-boxes">' + names.map((n) => {
    const changed = !prev || prev.v[n] !== s.v[n];
    return '<div class="pp-box' + (changed ? " new" : "") + '"><b>' + esc(s.v[n]) + "</b><span>" + esc(n) + "</span></div>";
  }).join("") + "</div>";
}

function drawingHtml(s) {
  if (!s.formes) return "";
  return '<svg class="pp-draw" viewBox="-34 -26 460 452" role="img" aria-label="La feuille de 400 sur 400 après cette ligne"><rect class="sheet" x="0" y="0" width="400" height="400"/><text x="0" y="-9">0</text><text x="376" y="-9">400</text><text x="-34" y="400">400</text>' +
    s.formes.map(([k, x, y, d]) => k === "circle" ? '<circle class="c" cx="' + x + '" cy="' + y + '" r="' + d / 2 + '"/>' : '<rect class="s" x="' + x + '" y="' + y + '" width="' + d + '" height="' + d + '"/>').join("") +
    (s.point ? '<path class="guide" d="M0 ' + s.point[1] + "H" + s.point[0] + "M" + s.point[0] + " 0V" + s.point[1] + '"/><circle class="pt" cx="' + s.point[0] + '" cy="' + s.point[1] + '" r="7"/>' : "") + "</svg>";
}

export function pasapasView(m, id) {
  const idx = Math.max(0, LESSONS.findIndex((x) => x.id === id));
  const l = LESSONS[idx], next = LESSONS[idx + 1], url = (x) => "#pasapas-" + m.id + "-" + x.id;
  const html = '<nav class="crumbs" aria-label="Fil d\'Ariane"><a href="#accueil">Tableau de bord</a>' + ic("chev", 12) + '<a href="#m-' + m.id + '">' + esc(m.nom) + "</a>" + ic("chev", 12) + "<span>Le code pas à pas</span></nav>" +
    '<header class="page-head"><div><div class="eyebrow" style="color:color-mix(in srgb, ' + safeColor(m.couleur) + ' 70%, var(--fg))">Le code pas à pas · ' + (idx + 1) + " / " + LESSONS.length + '</div><h1 class="h-large">' + esc(l.titre) + "</h1></div></header>" +
    '<nav class="pp-nav" aria-label="Leçons">' + LESSONS.map((x, i) => '<a href="' + url(x) + '"' + (i === idx ? ' aria-current="page"' : "") + ' aria-label="Leçon ' + (i + 1) + " : " + esc(x.titre) + (app.state.plan[lessonKey(m, x)] ? " (comprise)" : "") + '">' + (app.state.plan[lessonKey(m, x)] ? ic("check", 14) : i + 1) + "</a>").join("") + "</nav>" +
    '<div class="grid pp" style="gap:16px"><section class="card"><h2 class="h-card">L\'idée</h2><p class="pp-text">' + inline(l.idee) + '</p><dl class="pp-signs">' + l.signes.map(([a, b]) => "<div><dt><code>" + esc(a) + "</code></dt><dd>" + esc(b) + "</dd></div>").join("") + "</dl></section>" +
    '<section class="card"><h2 class="h-card">Regarde l\'ordinateur travailler</h2><div class="pp-run"><div id="pp-code"></div><div id="pp-state"></div></div><div class="pp-say" id="pp-say" role="status"></div>' +
    '<div class="pp-ctl"><button class="btn btn-plain" type="button" id="pp-prev">' + ic("back", 16) + 'Avant</button><span class="small muted tnum" id="pp-count"></span><button class="btn" type="button" id="pp-next"></button></div></section>' +
    '<section class="card pp-keep"><h2 class="h-card">À retenir</h2><p class="pp-text">' + inline(l.retenir) + "</p></section>" +
    '<section class="card"><h2 class="h-card">À toi</h2>' + codeHtml(l.essai.code) + '<p class="pp-text"><b>' + esc(l.essai.q) + '</b></p><div class="pp-opts">' + l.essai.choix.map((c, i) => '<button type="button" class="btn btn-plain" data-pp="' + i + '">' + esc(c[0]) + '</button>').join("") + '</div><div id="pp-fb" role="status"></div></section></div>' +
    '<div style="display:flex;justify-content:flex-end;margin-top:20px">' + (next ? '<a class="btn btn-plain" href="' + url(next) + '">' + esc(next.titre) + ic("chev", 16) + "</a>" : '<a class="btn btn-plain" href="#m-' + m.id + '">Retour à la matière</a>') + "</div>";

  const bind = () => {
    let i = -1;
    const n = l.etapes.length;
    const show = () => {
      const s = i < 0 ? null : l.etapes[i];
      $("#pp-code").innerHTML = codeHtml(l.code, s);
      $("#pp-state").innerHTML = s ? boxesHtml(s, l.etapes[i - 1]) + drawingHtml(s) + (s.out ? '<div class="pp-out"><span class="small muted">Console</span>' + s.out.map((x) => "<code>" + esc(x) + "</code>").join("") + "</div>" : "") : '<p class="muted pp-empty">Pas encore de boîte.</p>';
      $("#pp-say").innerHTML = s ? (s.test ? '<span class="pill ' + (s.test === "vrai" ? "pill-good" : "pill-bad") + '">' + (s.test === "vrai" ? "Oui · vrai" : "Non · faux") + "</span> " : "") + inline(s.t) : "Appuie sur « Lire la première ligne ». À chaque étape, essaie de deviner avant d'appuyer.";
      $("#pp-count").textContent = i < 0 ? "" : i + 1 + " / " + n;
      $("#pp-prev").disabled = i < 0;
      $("#pp-next").innerHTML = i < 0 ? "Lire la première ligne" : i === n - 1 ? ic("reset", 16) + "Revoir" : "Étape suivante" + ic("chev", 16);
    };
    $("#pp-next").onclick = () => { i = i === n - 1 ? -1 : i + 1; show(); };
    $("#pp-prev").onclick = () => { if (i >= 0) { i--; show(); } };
    show();
    $$("[data-pp]").forEach((b) => (b.onclick = () => {
      const k = +b.dataset.pp, ok = k === l.essai.bonne;
      $$("[data-pp]").forEach((x) => { x.classList.remove("ok", "ko"); });
      b.classList.add(ok ? "ok" : "ko");
      $("#pp-fb").innerHTML = '<div class="pp-fb ' + (ok ? "ok" : "ko") + '"><b>' + (ok ? "Oui, c'est ça." : "Pas encore.") + "</b> " + esc(l.essai.choix[k][1]) + (ok ? "" : " Essaie encore.") + "</div>";
      if (ok && !app.state.plan[lessonKey(m, l)]) { app.state.plan[lessonKey(m, l)] = true; app.log(1); }
    }));
  };
  return { html, bind };
}
