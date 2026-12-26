// Liste des matières et page d'une matière.

import { cap, daysBetween, examDate, fmtLong, fmtTime } from "../../core/dates.js";
import { playlist } from "../../domain/audio.js";
import { oralCount } from "../../domain/oral.js";
import { glossary } from "../../domain/glossary.js";
import { readiness } from "../../domain/readiness.js";
import { audioBase } from "../components/audio.js";
import { esc } from "../../core/html.js";
import { ic } from "../../core/icons.js";
import { chapStats, MASTERED_THRESHOLD, subjectProgress } from "../../domain/progress.js";
import { app } from "../app.js";
import { $, $$, toast } from "../dom.js";
import { editSubject } from "../../data/v2/course-pack.js";
import { contentFromStructure } from "../../data/v2/workspace.js";
import { readStructure, saveStructure } from "../../storage/real-workspace.js";
import { LOCAL_MANIFEST, readLocal, saveLocal } from "../workspace.js";
import { fileAt } from "../../storage/folder.js";
import { banner, bar, ring, statusPill, tile } from "../widgets.js";
import { EXPORTS } from "../../content/exports.js";
import { pdfHref } from "./downloads.js";
import { analyseChapter, recitChapter } from "./ateliers.js";
import { lessonKey, lessonsOf } from "../../domain/pasapas.js";
import { journeeOf } from "../../domain/journee.js";
import { extractDates } from "../../domain/timeline.js";

export function subjectsView() {
  const html = banner() + '<header class="page-head"><div><div class="eyebrow">' + esc(app.content.annee || "") + '</div><h1 class="h-large">Matières</h1></div></header><div class="list">' +
    app.M.map((m) => { const p = subjectProgress(app.state, m); return '<a class="row" href="#m-' + m.id + '">' + tile(m) + '<div class="rx"><div class="rt">' + esc(m.nom) + '</div><div class="rs">' + (m.chapitres || []).length + " chapitres" + (m.credits ? " · " + m.credits + " ECTS" : "") + '</div></div><div class="rbar">' + bar(p, m.couleur) + '</div><span class="tnum small muted">' + Math.round(p * 100) + '%</span><span class="chev">' + ic("chev", 16) + "</span></a>"; }).join("") + "</div>";
  return { html };
}

const VERDICT = { pret: ["pill-good", "Prêt"], presque: ["pill-warn", "Presque"], pas: ["pill-bad", "Pas encore"] };

/** « Prêt pour l'examen ? » : ce qui est fait, ce qui manque, et la prochaine action. */
function readyCard(m, days) {
  if (!(m.chapitres || []).length || (days !== null && days < 0)) return "";
  const r = readiness(app.state, m), v = VERDICT[r.verdict];
  return '<section class="card ready" id="ready"><div class="ready-head"><h2 class="h-card">Prêt pour l\'examen ?</h2><span class="pill ' + v[0] + '">' + v[1] + "</span></div>" +
    '<div class="ready-grid">' + r.criteria.map((x) => {
      const pct = x.note ? (x.done || 0) / 20 : x.total ? x.done / x.total : 0;
      const val = x.note ? (x.done === null ? "pas fait" : String(x.done).replace(".", ",") + " / 20") : x.done + " / " + x.total;
      return '<div class="ready-item' + (x.ok ? " ok" : "") + '"><div class="ready-row"><span>' + (x.ok ? ic("check", 14) : "") + esc(x.label) + '</span><b class="tnum">' + val + '</b></div><div class="bar"><i style="width:' + Math.round(Math.min(1, pct) * 100) + '%"></i></div></div>';
    }).join("") + "</div>" +
    (r.next ? '<a class="btn ready-next" href="' + esc(r.next.href) + '">' + ic("play", 16) + "Prochaine action : " + esc(r.next.label) + "</a>" : '<p class="small" style="margin:12px 0 0"><b>Tous les repères sont atteints.</b> Garde le rythme : fiches du jour, un oral, et l\'examen blanc la veille.</p>') +
    '<p class="small muted" style="margin:10px 0 0">Repères : tous les chapitres étudiés, 90 % des quiz à 80 %, 80 % des fiches sues, 70 % des questions d\'examen maîtrisées, 12/20 à l\'examen blanc. Ce sont des objectifs de travail, pas une prédiction de note.</p></section>';
}

/** Entrée vers les leçons pas à pas (programmation ou grandes idées de la matière). */
function pasapasCard(m) {
  const ls = lessonsOf(m);
  if (!ls.length) return "";
  const code = !!ls[0].code, done = ls.filter((l) => app.state.plan[lessonKey(m, l)]).length, next = ls.find((l) => !app.state.plan[lessonKey(m, l)]) || ls[0];
  return '<div class="card pp-cta"><div><b>' + (code ? "Tu ne comprends pas le code, le son ou l'image ?" : "Tu as les réponses, mais tu ne comprends pas ?") + '</b><div class="small muted">' + (code ? "Le code ligne par ligne, puis le son et l'image étape par étape : " + ls.length + " leçons depuis zéro." : ls.length + " idées difficiles, expliquées étape par étape avec des exemples simples.") + (done ? " Comprises : " + done + " / " + ls.length + "." : "") + '</div></div><a class="btn" href="#pasapas-' + m.id + "-" + next.id + '">' + ic("play", 16) + (next.code ? "Le code pas à pas" : "Comprendre pas à pas") + "</a></div>";
}

export function subjectView(m) {
  const p = subjectProgress(app.state, m);
  const ex = examDate(m);
  const n = ex ? daysBetween(app.today(), ex) : null;
  const ch = m.chapitres || [];
  const nQuiz = ch.reduce((a, c) => a + (c.quiz || []).length, 0);
  const chapters = ch.length ? '<div class="list">' + ch.map((c, i) => {
    const s = chapStats(app.state, m, c);
    const ok = s.p >= MASTERED_THRESHOLD;
    return '<a class="row" href="#c-' + m.id + "-" + c.id + '-resume"><span class="num' + (ok ? " ok" : "") + '">' + (ok ? ic("check", 16) : i + 1) + '</span><div class="rx"><div class="rt">' + esc(c.titre) + '</div><div class="rs">' + (c.duree ? c.duree + " min · " : "") + (c.fiches || []).length + " fiches · " + (c.quiz || []).length + " questions" + (s.quizBest != null ? " · meilleur quiz " + Math.round(s.quizBest * 100) + " %" : "") + "</div></div>" + statusPill(s.p) + '<span class="chev">' + ic("chev", 16) + "</span></a>";
  }).join("") + "</div>"
    : '<div class="card empty"><div class="icon-tile">' + ic("folder") + '</div><h3 class="h-card">Pas encore de cours</h3><p>Aucun chapitre n\'est enregistré pour cette matière.</p></div>';

  const e = m.examen || {};
  const editable = app.real || (app.workspace.kind === "copy" && app.workspace.source === "local");
  const editBtn = editable ? '<button type="button" class="btn btn-plain btn-sm" id="exam-edit">' + ic("pen", 16) + "Modifier</button>" : "";
  const examCard = '<div class="card" id="exam-card"><div style="display:flex;align-items:center;justify-content:space-between;gap:10px"><h2 class="h-card">Examen</h2>' + editBtn + "</div>" + (ex ? '<div style="display:flex;align-items:baseline;gap:10px;margin-top:10px"><span class="stat-val">' + (n < 0 ? "Passé" : "J-" + n) + '</span><span class="muted small">' + cap(fmtLong(ex)) + ", " + fmtTime(ex) + "</span></div>" : "") +
    (() => { const kv = [["Type", e.type], ["Durée", e.duree], ["Pondération", e.poids], ["Lieu", e.lieu]].filter((x) => x[1]); return kv.length ? '<dl class="kv">' + kv.map((x) => "<dt>" + x[0] + "</dt><dd>" + esc(x[1]) + "</dd>").join("") + "</dl>" : ""; })() +
    ((e.consignes || []).length ? '<div class="eyebrow" style="margin:20px 0 10px">Consignes</div><ul class="bullets">' + e.consignes.map((x) => "<li>" + ic("check", 16) + "<span>" + esc(x) + "</span></li>").join("") + "</ul>" : "") + "</div>";

  const files = (m.fichiers || []).length ? '<div class="files">' + m.fichiers.map((f, i) => {
    const ext = (String(f.chemin).split(".").pop() || "").toLowerCase().replace(/[^a-z0-9]/g, "");
    const inner = '<span class="ext ' + ext + '">' + ext + '</span><span><b style="font-weight:500">' + esc(f.nom) + '</b><br><span class="small muted">' + esc(f.chemin) + "</span></span>";
    // Documents de l'espace réel : lus dans le dossier Drive, jamais téléchargés depuis Internet.
    return f.local ? '<button type="button" class="file" data-doc="' + i + '" style="border:0;background:none;text-align:left;width:100%;font:inherit;cursor:pointer">' + inner + "</button>" : '<a class="file" href="' + esc(f.chemin) + '" target="_blank" rel="noopener">' + inner + "</a>";
  }).join("") + "</div>"
    : '<p class="small muted" style="margin:6px 0 0">Aucun document enregistré pour cette matière.</p>';

  const pdfs = EXPORTS.filter((x) => x.m === m.id);
  const pdfCard = pdfs.length ? '<div class="card" id="pdf-card"><div style="display:flex;align-items:center;justify-content:space-between;gap:10px"><h2 class="h-card">Fiches PDF</h2><a class="small" href="#telecharger">Partager</a></div><div class="files">' +
    pdfs.map((x) => '<a class="file" href="' + esc(pdfHref(x.file, typeof location !== "undefined" ? location : null)) + '" download="' + esc(x.file) + '"><span class="ext pdf">pdf</span><span><b style="font-weight:500">' + esc(x.titre) + '</b><br><span class="small muted">' + x.pages + " pages · Télécharger</span></span></a>").join("") + "</div></div>" : "";
  const nDates = extractDates(app.content, m.id).length;
  const frise = nDates ? '<a class="btn btn-plain btn-sm" href="#frise">' + ic("clock", 16) + "Frise · " + nDates + " dates</a>" : "";
  const defi = (m.chapitres || []).some((c) => (c.quiz || []).length) ? '<a class="btn btn-plain btn-sm" href="#defi">' + ic("flame", 16) + "Défi éclair</a>" : "";
  const html = '<nav class="crumbs" aria-label="Fil d\'Ariane"><a href="#accueil">Tableau de bord</a>' + ic("chev", 12) + "<span>" + esc(m.nom) + "</span></nav>" +
    '<header class="subject-hero">' + tile(m, true) + '<div class="info"><h1 class="h-large">' + esc(m.nom) + '</h1><div class="meta-row">' + (m.prof ? "<span>" + ic("people") + esc(m.prof) + "</span>" : "") + (m.credits ? "<span>" + ic("award") + m.credits + " ECTS</span>" : "") + (m.quadrimestre ? "<span>" + ic("calendar") + esc(m.quadrimestre) + "</span>" : "") + "</div></div>" +
    ring(p, 96, 10, m.couleur, '<div style="font-size:22px;font-weight:700">' + Math.round(p * 100) + "%</div>") + "</header>" +
    (journeeOf(m) ? '<a class="card jr-cta" href="#journee-' + m.id + '">' + ic("target", 22) + "<span><b>Réussir en une journée</b><span class=\"small muted\">5 heures en blocs à cocher, l'essentiel à savoir expliquer et une réponse modèle.</span></span>" + ic("chev", 16) + "</a>" : "") +
    pasapasCard(m) +
    readyCard(m, n) +
    '<div class="split"><div style="min-width:0"><div class="section-head"><h2 class="h-sec">Chapitres</h2>' + (nQuiz ? '<a class="btn btn-ghost btn-sm" href="#epreuve-' + m.id + '">' + ic("exam", 16) + "Examen blanc</a>" : "") + (m.examen && /dictée/i.test(m.examen.type || "") ? '<a class="btn btn-ghost btn-sm" href="#dictee">' + ic("pen", 16) + "Dictée</a>" : "") + (recitChapter(m) ? '<a class="btn btn-ghost btn-sm" href="#recit-' + m.id + '">' + ic("pen", 16) + "Récit de BD</a>" : "") + (analyseChapter(m) ? '<a class="btn btn-ghost btn-sm" href="#analyse-' + m.id + '">' + ic("eye", 16) + "Analyse d'image</a>" : "") + '<a class="btn btn-plain btn-sm" href="#flash-' + m.id + '">' + ic("doc", 16) + "Dernière heure</a>" + ((m.chapitres || []).some((c) => c.resume) ? '<a class="btn btn-plain btn-sm" href="#lire-' + m.id + '">' + ic("book", 16) + "Lire tout le cours</a>" : "") + (glossary(m).length ? '<a class="btn btn-plain btn-sm" href="#lexique-' + m.id + '">' + ic("search", 16) + "Lexique · " + glossary(m).length + "</a>" : "") + (oralCount(m) ? '<a class="btn btn-ghost btn-sm" href="#oral-' + m.id + '">' + ic("mic", 16) + "Oral</a>" : "") + (playlist(m, audioBase(), "resume").length ? '<a class="btn btn-plain btn-sm" href="#audio-' + m.id + '">' + ic("headphones", 16) + "Écouter</a>" : "") + (nQuiz ? '<a class="btn btn-plain btn-sm" href="#blanc-' + m.id + '">' + ic("cards", 16) + "QCM blanc · " + nQuiz + "</a>" : "") + defi + frise + "</div>" + chapters + "</div>" +
    '<div class="grid" style="min-width:0">' + examCard + pdfCard + '<div class="card"><h2 class="h-card">Documents du cours</h2>' + files + "</div></div></div>";
  return { html, bind: () => { bindDocuments(m); bindEdit(m); } };
}

function bindDocuments(m) {
  $$("[data-doc]").forEach((b) => (b.onclick = async () => {
    const f = m.fichiers[+b.dataset.doc];
    if (!app.real) { toast("Ouvre ce document depuis Google Drive : " + f.chemin); return; }
    const file = await fileAt(app.real.root, f.chemin);
    if (!file) { toast("Fichier introuvable dans ton dossier : " + f.chemin); return; }
    const url = URL.createObjectURL(file);
    const a = document.createElement("a");
    a.href = url; a.target = "_blank"; a.rel = "noopener";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }));
}

// Modification des infos d'examen et de la matière (espace réel uniquement).
// Écrit dans structure.json après une copie dans sauvegardes/ ; les champs modifiés
// sont gardés lors des imports suivants (userEdits).
function bindEdit(m) {
  const btn = $("#exam-edit");
  if (!btn) return;
  btn.onclick = () => {
    const e = m.examen || {};
    const val = (v) => esc(v == null ? "" : String(v));
    const dt = e.date ? String(e.date).slice(0, 16) : "";
    const row = (id, label, input) => '<div class="form-row" style="display:block"><div class="fl" style="margin-bottom:6px"><label for="' + id + '"><b>' + label + "</b></label></div>" + input.replace('class="input"', 'class="input" style="width:100%;box-sizing:border-box"') + "</div>";
    const inp = (id, v, extra) => '<input class="input" id="' + id + '" value="' + val(v) + '" ' + (extra || 'type="text" maxlength="200"') + ">";
    $("#exam-card").innerHTML = '<form id="exam-form" novalidate><h2 class="h-card">Modifier l\'examen</h2><p class="small muted">Laisse un champ vide pour l\'effacer. Tes modifications sont gardées si tu réimportes le cours.</p>' +
      row("ed-date", "Date et heure", inp("ed-date", dt, 'type="datetime-local"')) +
      row("ed-type", "Type", inp("ed-type", e.type)) +
      row("ed-duree", "Durée", inp("ed-duree", e.duree)) +
      row("ed-poids", "Pondération", inp("ed-poids", e.poids)) +
      row("ed-lieu", "Lieu", inp("ed-lieu", e.lieu)) +
      row("ed-consignes", "Consignes (une par ligne)", '<textarea class="input" id="ed-consignes" rows="5">' + val((e.consignes || []).join("\n")) + "</textarea>") +
      row("ed-credits", "Crédits ECTS", inp("ed-credits", m.credits, 'type="number" min="0" max="60" step="1" inputmode="numeric"')) +
      row("ed-quadri", "Quadrimestre", inp("ed-quadri", m.quadrimestre, 'type="text" maxlength="40"')) +
      '<div id="ed-err" role="alert" class="small" style="color:var(--bad)"></div><div class="confirm" style="margin-top:12px"><button class="btn" type="submit" id="ed-save">Enregistrer</button><button class="btn btn-plain" type="button" id="ed-cancel">Annuler</button></div></form>';
    $("#ed-cancel").onclick = () => app.render();
    $("#exam-form").onsubmit = async (ev) => {
      ev.preventDefault();
      const err = $("#ed-err"), save = $("#ed-save");
      save.disabled = true; err.textContent = "";
      const patch = { credits: $("#ed-credits").value, quadrimestre: $("#ed-quadri").value,
        examen: { date: $("#ed-date").value, type: $("#ed-type").value, duree: $("#ed-duree").value, poids: $("#ed-poids").value, lieu: $("#ed-lieu").value, consignes: $("#ed-consignes").value } };
      try {
        const cur = app.real ? await readStructure(app.real.root, app.real.manifest.workspace.id) : await readLocal();
        const r = editSubject(cur.data, m.id, patch);
        if (r.errors.length) { err.textContent = r.errors.join(" "); save.disabled = false; return; }
        const res = app.real ? await saveStructure(app.real.root, { next: r.structure, expectedHash: cur.hash, now: new Date() }) : await saveLocal(r.structure, cur.hash);
        if (!res.ok) { err.textContent = res.error; save.disabled = false; return; }
        app.content = contentFromStructure(r.structure, app.real ? app.real.manifest : LOCAL_MANIFEST);
        app.refreshChrome();
        app.render();
        toast("Modifications enregistrées");
      } catch (x) { err.textContent = "L'enregistrement a échoué : " + x.message; save.disabled = false; }
    };
    $("#ed-date").focus();
  };
}
