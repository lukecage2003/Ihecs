// Ateliers d'écriture : analyse d'image (#analyse-<matière>) et récit de BD (#recit-<matière>).
// La grille, les étapes, les consignes et le corrigé viennent du texte du cours.
// L'image choisie reste sur l'appareil (adresse locale blob:), rien n'est envoyé.

import { esc, safeColor } from "../../core/html.js";
import { ic } from "../../core/icons.js";
import { inline, md } from "../../core/markdown.js";
import { analysisGrid, connectors, criteria, findChapter, hasDialogue, section, sentences, storySteps } from "../../domain/ateliers.js";
import { keywords, normalize } from "../../domain/grading.js";
import { app } from "../app.js";
import { $, $$, toast } from "../dom.js";
import { ring } from "../widgets.js";

const crumbs = (m, label) => '<nav class="crumbs" aria-label="Fil d\'Ariane"><a href="#accueil">Tableau de bord</a>' + ic("chev", 12) + '<a href="#m-' + m.id + '">' + esc(m.nom) + "</a>" + ic("chev", 12) + "<span>" + label + "</span></nav>";
const head = (m, title, lead) => crumbs(m, title) + '<header class="page-head"><div><div class="eyebrow" style="color:' + safeColor(m.couleur) + '">' + esc(m.nom) + '</div><h1 class="h-large">' + title + '</h1><p class="lead">' + lead + "</p></div></header>";
const mmss = (s) => Math.floor(Math.max(0, s) / 60) + ":" + String(Math.max(0, s) % 60).padStart(2, "0");

export const analyseChapter = (m) => findChapter(m, /croix d'analyse/i);
export const recitChapter = (m) => findChapter(m, /récit de BD/i);

// Image locale : affichée seulement sur cet appareil.
const pickerHtml = (id, hint) => '<div class="atl-pic"><label class="btn btn-plain" for="' + id + '">' + ic("camera", 16) + 'Choisir une image</label><input id="' + id + '" type="file" accept="image/*" hidden><span class="small muted">' + hint + '</span><img id="' + id + '-img" alt="Image choisie" hidden></div>';
function bindPicker(id) {
  const input = $("#" + id), img = $("#" + id + "-img");
  if (!input) return;
  let url = null;
  input.onchange = () => {
    const f = input.files && input.files[0];
    if (!f) return;
    if (url) URL.revokeObjectURL(url);
    url = URL.createObjectURL(f);
    img.src = url; img.hidden = false;
  };
  window.addEventListener("hashchange", () => { if (url) URL.revokeObjectURL(url); }, { once: true });
}

/* ====================== Analyse d'image ====================== */

export function analyseView(m) {
  const c = analyseChapter(m), grid = analysisGrid(c);
  if (!c || !grid.length) return { html: head(m, "Analyse d'image", "") + '<div class="card empty"><p>Pas de grille d\'analyse dans ce cours.</p></div>' };
  const total = grid.reduce((s, a) => s + a.points, 0);
  const html = head(m, "Analyse d'image", "Entraîne-toi à l'analyse de l'examen (" + total + " points, environ 40 minutes) avec la croix d'analyse du cours : d'abord ce qui est présent, puis ce qui est perçu, et seulement ensuite le sens. Demande-toi toujours « pourquoi ? ».") +
    '<div class="card">' + pickerHtml("an-file", "Une publicité ou une affiche : photo prise avec ton téléphone ou capture d'écran. L'image reste sur ton appareil.") +
    '<div class="confirm" style="margin-top:12px"><button class="btn btn-plain btn-sm" id="an-timer" type="button">' + ic("timer", 14) + 'Lancer le chrono (40 min)</button><span class="tnum ep-clock" id="an-clock" hidden></span></div></div>' +
    grid.map((a, i) => '<div class="card ep-q"><label class="ep-legend" for="an-' + i + '"><span class="qe-num">' + (i + 1) + "</span>" + esc(a.name) + (a.points ? ' <span class="small muted">/ ' + a.points + "</span>" : "") + "</label>" +
      '<details class="small muted" style="margin-bottom:8px"><summary>Les questions de la grille</summary>' + esc(a.questions.join(" · ")) + "</details>" +
      '<textarea class="recall-text" id="an-' + i + '" rows="' + (a.points >= 10 ? 8 : 4) + '" placeholder="Rédige ici…"></textarea></div>').join("") +
    '<div class="confirm" style="margin:16px 0"><button class="btn" id="an-done" type="button">' + ic("check", 16) + "J'ai fini : corriger</button></div><div id=\"an-result\"></div>";
  const bind = () => {
    bindPicker("an-file");
    let timer = null, left = 2400;
    $("#an-timer").onclick = () => {
      if (timer) return;
      const el = $("#an-clock"); el.hidden = false; el.textContent = mmss(left);
      timer = setInterval(() => {
        if (!document.body.contains(el)) { clearInterval(timer); return; }
        left--; el.textContent = mmss(left); el.classList.toggle("low", left <= 300);
        if (left <= 0) { clearInterval(timer); toast("Les 40 minutes sont écoulées"); }
      }, 1000);
    };
    $("#an-done").onclick = () => { if (timer) clearInterval(timer); analyseResult(m, c, grid); };
  };
  return { html, bind };
}

function analyseResult(m, c, grid) {
  const texts = grid.map((_, i) => $("#an-" + i).value);
  const all = normalize(texts.join(" "));
  // Vocabulaire du cours (définitions des chapitres d'image) retrouvé dans l'analyse.
  const vocab = [...new Map((m.chapitres || []).filter((x) => /image/i.test(x.titre)).flatMap((x) => x.definitions || []).map((d) => [normalize(d.terme).trim(), d.terme])).entries()]
    .filter(([k]) => k.length >= 4);
  const used = vocab.filter(([k]) => all.includes(k)).map(([, t]) => t);
  const rows = grid.map((a, i) => {
    const have = new Set(keywords(texts[i]));
    return '<div class="card"><h3 class="h-card">' + esc(a.name) + (a.points ? ' <span class="small muted" data-anpts="' + i + '"></span>' : "") + '</h3><p class="small muted" style="margin:4px 0 8px">Coche ce que ton analyse traite vraiment (cases pré-cochées quand tes mots le mentionnent).</p><div class="recall-list">' +
      a.questions.map((q, j) => '<label class="recall-item"><input type="checkbox" data-an="' + i + '" data-j="' + j + '"' + (keywords(q).some((k) => have.has(k)) ? " checked" : "") + "><span>" + esc(q) + "</span></label>").join("") + "</div></div>";
  }).join("");
  const corrige = section(findChapter(m, /corrigé de l'analyse/i) && findChapter(m, /corrigé de l'analyse/i).resume, /corrigé de l'analyse/i);
  const out = $("#an-result");
  out.innerHTML = '<div class="card result" id="an-score"></div>' + rows +
    '<div class="card"><h3 class="h-card">Vocabulaire du cours</h3><p class="small muted">Termes des chapitres d\'image que tu as utilisés (' + used.length + ") : chaque terme exact rapporte. Souligne-les sur ta copie.</p>" +
    '<p class="atl-chips">' + (used.length ? used.map((t) => '<span class="pill pill-good">' + esc(t) + "</span>").join(" ") : '<span class="muted">Aucun terme du cours repéré : nomme précisément les figures, les lois et les variables.</span>') + "</p></div>" +
    (corrige ? '<div class="card"><h3 class="h-card">Le corrigé du cours (Nescafé Spécial Filtre)</h3><p class="small muted">Compare la forme de ton analyse à celle du correctif.</p><div class="prose">' + md(corrige).html + "</div></div>" : "") +
    '<div class="confirm" style="margin:16px 0"><button class="btn btn-ghost" id="an-again" type="button">' + ic("reset", 16) + 'Nouvelle analyse</button><a class="btn btn-ghost" href="#c-' + m.id + "-" + c.id + '-resume">Relire la croix d\'analyse</a></div>';
  const max = grid.reduce((s, a) => s + a.points, 0);
  const update = () => {
    let got = 0;
    grid.forEach((a, i) => {
      const bx = $$('[data-an="' + i + '"]', out), r = bx.length ? bx.filter((b) => b.checked).length / bx.length : 0, p = Math.round(a.points * r * 2) / 2;
      got += p;
      const el = $('[data-anpts="' + i + '"]', out); if (el) el.textContent = String(p).replace(".", ",") + " / " + a.points;
    });
    $("#an-score", out).innerHTML = ring(got / max, 120, 12, got / max >= 0.6 ? "var(--good)" : "var(--warn)", '<div style="font-size:26px;font-weight:700">' + String(got).replace(".", ",") + '</div><div class="small muted">/ ' + max + "</div>") +
      '<p class="muted" style="margin:0">Estimation d\'après la grille : le professeur juge surtout l\'<b>argumentation</b> (le « pourquoi ») et la précision du vocabulaire.</p>';
    return got;
  };
  $$("[data-an]", out).forEach((b) => (b.onchange = update));
  const got = update();
  const prev = app.state.plan.analyse || { n: 0 };
  app.state.plan.analyse = { n: (prev.n || 0) + 1, last: got, at: new Date().toISOString() };
  app.log(3);
  $("#an-again", out).onclick = () => app.render();
  out.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ====================== Récit de BD ====================== */

export function recitView(m) {
  const c = recitChapter(m), steps = storySteps(c);
  if (!c) return { html: head(m, "Récit de BD", "") + '<div class="card empty"><p>Pas de consignes de récit de BD dans ce cours.</p></div>' };
  const consignes = section(c.resume, /les consignes/i);
  const html = head(m, "Récit de BD en 6 phrases", "Comme à l'examen : raconte une planche de BD en un texte continu d'exactement 6 phrases. Le site compte tes phrases et repère les mots de liaison pendant que tu écris.") +
    (consignes ? '<div class="card"><h2 class="h-card">Les consignes du cours</h2><div class="prose">' + md(consignes).html + "</div></div>" : "") +
    '<div class="card">' + pickerHtml("rc-file", "Une planche de BD (par exemple Calvin & Hobbes) : photo ou capture d'écran. Elle reste sur ton appareil.") + "</div>" +
    (steps.length ? '<div class="card"><h2 class="h-card">1. Ton schéma en ' + steps.length + ' étapes</h2><p class="small muted">Une idée par étape, en quelques mots (comme dans l\'exemple du cours).</p>' +
      steps.map((s, i) => '<div class="form-row" style="display:block"><label for="rc-s' + i + '"><b>' + (i + 1) + ". " + esc(s.name) + '</b></label><input class="input" style="width:100%;box-sizing:border-box;margin-top:6px" id="rc-s' + i + '" placeholder="Ex. du cours : ' + esc(s.example) + '"></div>').join("") + "</div>" : "") +
    '<div class="card"><h2 class="h-card">2. Ton récit</h2><textarea class="recall-text" id="rc-text" rows="9" placeholder="Rédige ton texte en 6 phrases…"></textarea><div class="atl-live" id="rc-live" role="status"></div></div>' +
    '<div class="confirm" style="margin:16px 0"><button class="btn" id="rc-done" type="button">' + ic("check", 16) + "J'ai fini : vérifier</button></div><div id=\"rc-result\"></div>";
  const bind = () => {
    bindPicker("rc-file");
    const live = () => {
      const t = $("#rc-text").value, n = sentences(t).length, cx = connectors(t), dlg = hasDialogue(t);
      $("#rc-live").innerHTML = '<span class="pill ' + (n === 6 ? "pill-good" : n > 6 ? "pill-bad" : "pill-neutral") + '">' + n + " / 6 phrases</span>" +
        ' <span class="pill ' + (cx.length >= 3 ? "pill-good" : "pill-neutral") + '">' + cx.length + " mot" + (cx.length > 1 ? "s" : "") + " de liaison" + (cx.length ? " : " + esc(cx.join(", ")) : "") + "</span>" +
        (dlg ? ' <span class="pill pill-bad">Dialogue repéré : raconte sans dialogues</span>' : "");
    };
    $("#rc-text").oninput = live; live();
    $("#rc-done").onclick = () => recitResult(m, c);
  };
  return { html, bind };
}

function recitResult(m, c) {
  const t = $("#rc-text").value, sents = sentences(t), cx = connectors(t), dlg = hasDialogue(t);
  const crit = criteria(c);
  const model = (String(c.resume).split("\n").find((l) => l.startsWith("> ")) || "").slice(2);
  const checks = [[sents.length === 6, "Exactement 6 phrases (" + sents.length + ")"], [!dlg, "Pas de dialogue"], [cx.length >= 3, "Des mots de liaison pour articuler (" + cx.length + " repérés)"]];
  const out = $("#rc-result");
  out.innerHTML = '<div class="card"><h3 class="h-card">Vérifications automatiques</h3><ul class="methode-list">' + checks.map(([ok, x]) => '<li style="color:' + (ok ? "var(--good)" : "var(--bad)") + '">' + (ok ? "✓ " : "✗ ") + esc(x) + "</li>").join("") + "</ul>" +
    (sents.length ? '<ol class="flash-kp">' + sents.map((s) => "<li>" + esc(s) + "</li>").join("") + "</ol>" : "") + "</div>" +
    (crit.length ? '<div class="card"><h3 class="h-card">Les critères du cours</h3><p class="small muted">Relis ton texte et coche honnêtement chaque critère respecté. À l\'examen : sur 30, −2 par faute.</p><div class="recall-list">' +
      crit.map((x, i) => '<label class="recall-item"><input type="checkbox" data-rc="' + i + '"><span><b>' + esc(x.group) + "</b> : " + esc(x.text) + "</span></label>").join("") + '</div><div class="small" id="rc-score" style="margin-top:10px"></div></div>' : "") +
    (model ? '<div class="card"><h3 class="h-card">Le modèle du cours</h3><blockquote class="atl-model">' + inline(model) + "</blockquote></div>" : "") +
    '<div class="confirm" style="margin:16px 0"><button class="btn btn-ghost" id="rc-again" type="button">' + ic("reset", 16) + 'Nouveau récit</button><a class="btn btn-ghost" href="#dictee">Dictée</a></div>';
  const score = () => { const bx = $$("[data-rc]", out), n = bx.filter((b) => b.checked).length, el = $("#rc-score", out); if (el) el.innerHTML = "<b>" + n + " / " + bx.length + "</b> critères respectés"; };
  $$("[data-rc]", out).forEach((b) => (b.onchange = score)); score();
  const prev = app.state.plan.recit || { n: 0 };
  app.state.plan.recit = { n: (prev.n || 0) + 1, last: sents.length, at: new Date().toISOString() };
  app.log(2);
  $("#rc-again", out).onclick = () => app.render();
  out.scrollIntoView({ behavior: "smooth", block: "start" });
}
