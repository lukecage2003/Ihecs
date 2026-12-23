// Page « Écouter » d'une matière (#audio-<matière>, #audio-<matière>-qr) : tous les chapitres
// en audio, à la suite, comme un podcast. Les questions-réponses laissent un silence pour répondre.

import { esc, safeColor } from "../../core/html.js";
import { ic } from "../../core/icons.js";
import { fmtMin, playlist } from "../../domain/audio.js";
import { audioBase, bindAudio, heard, phoneVoice, sleepSeg, speedSeg, ttsPanel, voiceSeg } from "../components/audio.js";
import { qrSegments, resumeSegments } from "../../domain/speech.js";
import { $, $$ } from "../dom.js";

const crumbs = (m) => '<nav class="crumbs" aria-label="Fil d\'Ariane"><a href="#accueil">Tableau de bord</a>' + ic("chev", 12) + '<a href="#m-' + m.id + '">' + esc(m.nom) + "</a>" + ic("chev", 12) + "<span>Écouter</span></nav>";

export function audioView(m, kind) {
  const list = playlist(m, audioBase(), kind);
  const other = kind === "qr" ? "resume" : "qr";
  const nOther = playlist(m, audioBase(), other).length;
  const total = list.reduce((s, x) => s + x.a.min, 0);
  const tabs = '<div class="seg" role="tablist" aria-label="Type d\'audio">' +
    [["resume", "Le cours lu"], ["qr", "Questions-réponses"]].map((t) => '<a role="tab" class="' + (t[0] === kind ? "on" : "") + '" aria-selected="' + (t[0] === kind) + '" href="#audio-' + m.id + (t[0] === "qr" ? "-qr" : "") + '">' + t[1] + "</a>").join("") + "</div>";
  const how = kind === "qr"
    ? "<b>Le plus efficace en audio.</b> Après chaque question, réponds à voix haute pendant le silence, puis écoute la réponse : c'est du test de soi, comme les fiches, mais dans le bus ou en marchant."
    : "<b>Pour découvrir un chapitre ou réviser en marchant.</b> Écouter, c'est comme relire : ça aide à se familiariser, mais ça ne suffit pas pour retenir. Après un chapitre, fais ses questions-réponses ou son rappel de mémoire.";
  const html = crumbs(m) + '<header class="page-head"><div><div class="eyebrow" style="color:' + safeColor(m.couleur) + '">' + esc(m.nom) + '</div><h1 class="h-large">Écouter le cours</h1><p class="lead">Tous les chapitres lus par une voix naturelle, à la suite. Le site retient où tu t\'es arrêté.</p></div></header>' +
    (list.length || nOther ? tabs : "") +
    (list.length
      ? ''+
        '<section class="card aud-now" id="aud-now"><div class="aud-head">' + ic("headphones", 20) + '<div class="aud-txt"><span class="eyebrow">En cours</span><b id="aud-title">' + esc(list[0].c.titre) + '</b><span class="small muted">' + list.length + " chapitres · " + fmtMin(total) + " au total</span></div></div>" +
        '<div class="aud" data-aud>' + voiceSeg() + '<audio id="aud-el" preload="none" controls src="' + esc(list[0].a.src) + '"></audio>' + ttsPanel() + speedSeg() + sleepSeg() +
        '<p class="small aud-err" hidden>Audio indisponible pour l\'instant : il faut être connecté à Internet (les audios sont sur le site en ligne).</p></div>' +
        '<label class="aud-auto small"><input type="checkbox" id="aud-auto" checked> Enchaîner le chapitre suivant</label></section>' +
        '<p class="card-flat aud-how small">' + how + "</p>" +
        '<ol class="aud-list" id="aud-list">' + list.map((x, i) => '<li><button type="button" class="aud-item' + (i === 0 ? " on" : "") + '" data-i="' + i + '"><span class="aud-n">' + (heard(x.a.src) ? ic("check", 14) : i + 1) + '</span><span class="aud-t">' + esc(x.c.titre) + '</span><span class="small muted tnum">' + fmtMin(x.a.min) + (x.a.n ? " · " + x.a.n + " questions" : "") + "</span></button></li>").join("") + "</ol>" +
        '<p class="small muted" style="margin:16px 0">Voix de synthèse neuronale (Piper, voix « siwis », licence CC-BY 4.0), lisant exactement le texte de tes résumés et de tes fiches. Les noms anglais peuvent être mal prononcés.</p>'
      : '<div class="card empty"><p>Pas encore d\'audio pour ' + (kind === "qr" ? "les questions-réponses de " : "") + "cette matière.</p></div>");
  return { html, bind: () => bindList(m, list, kind) };
}

function bindList(m, list, kind) {
  const box = $("#aud-now .aud");
  if (!box) return;
  let cur = 0;
  const au = $("#aud-el");
  const pick = (i, play) => {
    cur = i;
    au.setAttribute("src", list[i].a.src);
    au.load();
    $("#aud-title").textContent = list[i].c.titre;
    meta.title = list[i].c.titre;
    $$("#aud-list .aud-item").forEach((b, j) => b.classList.toggle("on", j === i));
    if (phoneVoice()) { if (play) box.ttsRestart(); else box.ttsReset(); return; }
    if (play) au.play().catch(() => { /* lecture bloquée par le navigateur : l'élève appuie sur lecture */ });
  };
  const meta = { title: list[0].c.titre, artist: m.nom };
  const segs = () => (kind === "qr" ? qrSegments(m, list[cur].c) : resumeSegments(m, list[cur].c));
  bindAudio(box, meta, () => {
    const n = $$("#aud-list .aud-n")[cur];
    if (n) n.innerHTML = ic("check", 14);
    if ($("#aud-auto").checked && cur + 1 < list.length) pick(cur + 1, true);
  }, segs);
  // Reprendre au premier chapitre pas encore écouté jusqu'au bout.
  const first = list.findIndex((x) => !heard(x.a.src));
  if (first > 0) pick(first, false);
  $$("#aud-list .aud-item").forEach((b) => { b.onclick = () => pick(Number(b.dataset.i), true); });
}
