// « Lire tout le cours » (#lire-<matière>) : tous les résumés d'une matière à la suite,
// avec les mots expliqués, et « Marquer comme lu » chapitre par chapitre.
// Lexique (#lexique-<matière>) : toutes les définitions du cours, avec recherche.

import { dayKey } from "../../core/dates.js";
import { esc, safeColor } from "../../core/html.js";
import { ic } from "../../core/icons.js";
import { inline, md } from "../../core/markdown.js";
import { fmtMin } from "../../domain/audio.js";
import { glossary, searchGlossary } from "../../domain/glossary.js";
import { app } from "../app.js";
import { bindGlossary, glossToggle, termBody } from "../components/glossary.js";
import { $, $$, toast } from "../dom.js";

const crumbs = (m, label) => '<nav class="crumbs" aria-label="Fil d\'Ariane"><a href="#accueil">Tableau de bord</a>' + ic("chev", 12) + '<a href="#m-' + m.id + '">' + esc(m.nom) + "</a>" + ic("chev", 12) + "<span>" + label + "</span></nav>";
const words = (t) => (String(t || "").match(/[\wÀ-ÿ'’]+/g) || []).length;

export function lireView(m) {
  const ch = (m.chapitres || []).filter((c) => c.resume);
  const lu = (c) => !!(app.state.lu && app.state.lu[m.id + "|" + c.id]);
  const total = Math.max(1, Math.round(ch.reduce((s, c) => s + words(c.resume), 0) / 200));
  const nLu = ch.filter(lu).length;
  const toc = '<nav class="card lire-toc" aria-label="Chapitres"><div class="eyebrow">' + nLu + " / " + ch.length + ' chapitres lus</div><div class="bar" style="margin:8px 0 10px"><i style="width:' + Math.round(nLu / Math.max(1, ch.length) * 100) + '%"></i></div><ol>' +
    ch.map((c) => '<li><a href="#lire-' + m.id + '" data-to="lc-' + esc(c.id) + '">' + (lu(c) ? ic("check", 13) : "") + esc(c.titre) + "</a></li>").join("") + "</ol></nav>";
  const body = ch.map((c, i) => {
    const r = md(c.resume);
    return '<article class="card lire-ch" id="lc-' + esc(c.id) + '"><div class="eyebrow">Chapitre ' + (i + 1) + " / " + ch.length + " · " + fmtMin(Math.max(1, Math.round(words(c.resume) / 200))) + ' de lecture</div><h2 class="h-sec">' + inline(c.titre) + "</h2>" +
      '<div class="prose lire-prose">' + r.html + "</div>" +
      '<div class="lire-foot">' + (lu(c) ? '<span class="pill pill-good">' + ic("check", 13) + "Lu</span>" : '<button class="btn btn-sm" type="button" data-lu="' + esc(c.id) + '">' + ic("check", 14) + "Marquer comme lu</button>") +
      '<a class="btn btn-plain btn-sm" href="#c-' + m.id + "-" + c.id + '-fiches">Fiches</a><a class="btn btn-plain btn-sm" href="#c-' + m.id + "-" + c.id + '-quiz">Quiz</a></div></article>';
  }).join("");
  const html = crumbs(m, "Lire tout le cours") + '<header class="page-head"><div><div class="eyebrow" style="color:' + safeColor(m.couleur) + '">' + esc(m.nom) + '</div><h1 class="h-large">Lire tout le cours</h1><p class="lead">Les ' + ch.length + " chapitres à la suite, environ " + fmtMin(total) + " de lecture. Touche un mot souligné pour voir sa définition du cours. Lire ne suffit pas pour retenir : après chaque chapitre, fais ses fiches ou son quiz, le jour même ou le lendemain.</p></div></header>" +
    glossToggle(m) + '<div class="lire">' + toc + '<div class="lire-main">' + body + "</div></div>";
  return { html, bind: () => bindLire(m) };
}

function bindLire(m) {
  let first = true;
  $$(".lire-prose").forEach((p) => { bindGlossary(p, m, first ? () => app.render() : null); first = false; });
  $$("[data-to]").forEach((a) => (a.onclick = (e) => { e.preventDefault(); const t = document.getElementById(a.dataset.to); if (t) t.scrollIntoView({ behavior: "smooth", block: "start" }); }));
  $$("[data-lu]").forEach((b) => (b.onclick = () => {
    const cid = b.dataset.lu;
    app.state.lu[m.id + "|" + cid] = true;
    const pk = m.id + "|etude|" + cid;
    if (!app.state.plan[pk]) app.state.plan[pk] = dayKey(app.today());
    app.log(2); app.save();
    toast("Chapitre marqué comme lu : son rappel de mémoire est prévu demain");
    const y = window.scrollY;
    app.render();
    window.scrollTo(0, y);
  }));
}

let lexQ = "";
export function lexiqueView(m) {
  const all = glossary(m);
  const html = crumbs(m, "Lexique") + '<header class="page-head"><div><div class="eyebrow" style="color:' + safeColor(m.couleur) + '">' + esc(m.nom) + '</div><h1 class="h-large">Lexique</h1><p class="lead">Les ' + all.length + " mots du cours, de A à Z, chacun expliqué simplement (« En clair »), puis avec la définition du cours, celle à savoir pour l'examen. Pour retenir un mot : comprends-le d'abord, redis la définition de mémoire, puis donne un exemple à toi.</p></div></header>" +
    '<label class="sr-only" for="lex-q">Chercher un mot</label><input id="lex-q" class="input lex-q" type="search" placeholder="Chercher un mot ou une idée…" value="' + esc(lexQ) + '">' +
    '<div class="card"><dl class="defs" id="lex-list"></dl><p class="small muted" id="lex-n"></p></div>';
  return { html, bind: () => {
    const draw = () => {
      const r = searchGlossary(all, lexQ);
      $("#lex-list").innerHTML = r.map((e) => '<div class="def"><dt>' + esc(e.terme) + "</dt><dd>" + termBody(e) + '<a class="small" href="#c-' + m.id + "-" + e.c.id + '-essentiel">' + esc(e.c.titre) + "</a></dd></div>").join("");
      $("#lex-n").textContent = r.length + " mot" + (r.length > 1 ? "s" : "");
    };
    $("#lex-q").oninput = (e) => { lexQ = e.target.value; draw(); };
    draw();
  } };
}
