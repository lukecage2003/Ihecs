// Chapitre : onglets Résumé, L'essentiel, Fiches, Quiz, Questions d'examen (motif ARIA « tabs »).

import { esc, safeColor } from "../../core/html.js";
import { ic } from "../../core/icons.js";
import { inline, md } from "../../core/markdown.js";
import { chapKey, chapStats } from "../../domain/progress.js";
import { cardKey } from "../../domain/srs.js";
import { app } from "../app.js";
import { dayKey } from "../../core/dates.js";
import { mountFlashcards } from "../components/flashcards.js";
import { mountQuiz } from "../components/quiz.js";
import { bindGrade, gradeHtml } from "../components/grade.js";
import { clozeSegments } from "../../domain/cloze.js";
import { $, $$, shuffle, toast } from "../dom.js";
import { statusPill } from "../widgets.js";
import { bindGuide, guideBanner, guideButton } from "../components/guide.js";
import { audioPlayer, bindAudio, chapterAudio } from "../components/audio.js";
import { lessonFor } from "../../domain/pasapas.js";
import { qeKey } from "../../domain/oral.js";
import { bindGlossary, glossToggle } from "../components/glossary.js";
import { qrSegments, resumeSegments } from "../../domain/speech.js";

export function chapterView(m, c, tab) {
  const s = chapStats(app.state, m, c);
  const ch = m.chapitres;
  const idx = ch.indexOf(c);
  const base = "#c-" + m.id + "-" + c.id + "-";
  const tabs = [["resume", "Résumé"], ["essentiel", "L'essentiel"], ["fiches", "Fiches · " + (c.fiches || []).length], ["quiz", "Quiz · " + (c.quiz || []).length]];
  const nqe = (c.questionsExamen || []).length;
  if (nqe || tab === "examen") tabs.push(["examen", "Examen · " + nqe]);
  const seg = '<div class="seg seg-lg" role="tablist" aria-label="Sections du chapitre">' + tabs.map((t) => {
    const on = t[0] === tab;
    return '<button type="button" role="tab" id="tab-' + t[0] + '" aria-controls="chap-panel" aria-selected="' + on + '" tabindex="' + (on ? 0 : -1) + '" class="' + (on ? "on" : "") + '" data-go="' + base + t[0] + '">' + t[1] + "</button>";
  }).join("") + "</div>";

  let body = "";
  if (tab === "resume") {
    const r = md(c.resume);
    const aud = chapterAudio(m, c).resume;
    const tts = !aud && typeof window !== "undefined" && "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";
    body = '<div class="reader"><article class="card" style="padding:clamp(22px,4vw,44px);min-width:0">' +
      audioPlayer(aud, "Écouter le résumé", "tous les chapitres à la suite", "#audio-" + m.id) +
      (tts ? '<div class="tts" id="tts"><button class="btn btn-plain btn-sm" id="tts-play" type="button" aria-pressed="false">' + ic("play", 14) + '<span>Écouter le résumé</span></button><button class="btn btn-plain btn-sm" id="tts-stop" type="button" hidden>' + ic("reset", 14) + "Arrêter</button></div>" : "") +
      glossToggle(m) + '<div class="prose" id="prose">' + r.html + "</div>" +
      '<div class="card-flat read-done"><div><b>' + (s.lu ? "Chapitre lu" : "Tu as fini de lire ?") + '</b><div class="small muted">' + (s.lu ? "Passe aux fiches pour mémoriser." : "Marque-le comme lu pour suivre ta progression.") + "</div></div>" +
      (s.lu ? '<a class="btn" href="' + base + 'fiches">Passer aux fiches</a>' : '<button class="btn" id="mark-read" type="button">' + ic("check", 16) + "Marquer comme lu</button>") + "</div></article>" +
      (r.toc.length ? '<nav class="toc" aria-label="Sommaire"><div class="eyebrow">Sommaire</div>' + r.toc.map((t) => '<a href="#' + t.id + '" data-anchor="' + t.id + '">' + inline(t.t) + "</a>").join("") + "</nav>" : "") + "</div>";
  } else if (tab === "essentiel") {
    const nk = (c.pointsCles || []).length;
    const recall = nk ? '<div class="card recall" id="recall"><div class="recall-head"><div><h2 class="h-card">Rappel de mémoire</h2><p class="small muted" style="margin:4px 0 0">Sans regarder le cours, écris tout ce dont tu te souviens. Puis compare avec les ' + nk + ' points clés. Se forcer à retrouver, c\'est ce qui fait retenir.</p></div>' +
      '<button class="btn" id="recall-start" type="button">' + ic("pen", 16) + "Commencer</button></div>" +
      '<div id="recall-zone" hidden><label class="small muted" for="recall-text">Tout ce que tu sais (mots-clés, phrases, schémas en texte) :</label><textarea id="recall-text" class="recall-text" rows="8" placeholder="Écris de mémoire…"></textarea>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px"><button class="btn" id="recall-check" type="button">' + ic("check", 16) + 'Comparer avec le cours</button><button class="btn btn-plain" id="recall-cancel" type="button">Annuler</button></div></div>' +
      '<div id="recall-result" hidden></div></div>' : "";
    const astuces = (c.astuces || []).length ? '<div class="card astuces" id="essentiel-astuces"><div class="astuces-head">' + ic("brain", 20) + '<div><h2 class="h-card">Pour retenir</h2><p class="small muted" style="margin:2px 0 0">Moyens mnémotechniques construits uniquement avec le contenu du chapitre.</p></div></div><div class="astuces-grid">' +
      c.astuces.map((a) => '<div class="astuce"><div class="astuce-t">' + inline(a.titre) + '</div><div class="astuce-x">' + inline(a.texte) + "</div></div>").join("") + "</div></div>" : "";
    body = '<div class="grid" style="gap:16px">' + recall + astuces + '<div class="card" id="essentiel-points"><div class="kp-head"><h2 class="h-card">Points clés</h2>' + (nk ? '<button class="btn btn-plain btn-sm" id="cloze-toggle" type="button" aria-pressed="false">' + ic("eye", 14) + "<span>Texte à trous</span></button>" : "") + '</div><div class="cloze-bar" id="cloze-bar" role="status" hidden></div><div class="keypoints" id="keypoints">' + keypointsHtml(c, false) + "</div></div>" +
      ((c.definitions || []).length ? '<div class="card" id="essentiel-defs"><h2 class="h-card" style="margin-bottom:16px">Définitions</h2><dl class="defs">' + c.definitions.map((d) => '<div class="def"><dt>' + esc(d.terme) + "</dt><dd>" + inline(d.def) + (d.clair ? '<span class="def-clair"><b>En clair :</b> ' + inline(d.clair) + "</span>" : "") + "</dd></div>").join("") + "</dl></div>" : "") + "</div>";
  } else if (tab === "fiches") {
    // La carte d'abord (c'est l'exercice principal) ; l'audio en dessous, pour réviser les yeux fermés.
    body = '<div id="fc-slot"></div><div style="max-width:720px;margin:28px auto 0">' + audioPlayer(chapterAudio(m, c).qr, "Questions-réponses en audio", "réponds pendant le silence", "#audio-" + m.id + "-qr") + "</div>";
  } else if (tab === "examen") {
    const qs = c.questionsExamen || [];
    body = qs.length ? '<div class="grid" style="gap:16px"><div class="card-flat qe-intro"><b>Questions de type examen.</b> <span class="muted">Réponds par écrit sans regarder le cours, puis affiche la réponse modèle (tirée du cours) : le site coche les idées que tu as retrouvées, à toi de vérifier. Ce que tu écris n\'est pas enregistré.</span></div>' +
      qs.map((q, i) => {
        const ok = !!app.state.plan[qeKey(m, c, q, i)];
        return '<div class="card qe" data-qe="' + i + '"><div class="qe-head"><span class="qe-num">' + (i + 1) + '</span><h2 class="h-card qe-q">' + inline(q.q) + "</h2>" + (ok ? '<span class="pill pill-good" data-qe-ok>Maîtrisée</span>' : "") + "</div>" + (q.marge ? '<div class="qe-marge">' + ic("book", 13) + "Question officielle du syllabus · " + esc(String(q.marge)) + "</div>" : "") +
          '<label class="sr-only" for="qe-text-' + i + '">Ta réponse</label><textarea class="recall-text" id="qe-text-' + i + '" rows="4" placeholder="Ta réponse…"></textarea>' +
          '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px"><button class="btn btn-sm" type="button" data-qe-show="' + i + '">' + ic("eye", 14) + "Voir la réponse modèle</button></div>" +
          '<div class="qe-answer" id="qe-answer-' + i + '" hidden><div class="eyebrow">Réponse modèle (cours)</div><div class="qe-model">' + inline(q.r) + "</div>" +
          '<div class="qe-rate" role="group" aria-label="Auto-évaluation"><span class="small muted">Tu l\'avais ?</span><button class="btn btn-sm" type="button" data-qe-rate="2" data-i="' + i + '">Oui</button><button class="btn btn-plain btn-sm" type="button" data-qe-rate="1" data-i="' + i + '">En partie</button><button class="btn btn-plain btn-sm" type="button" data-qe-rate="0" data-i="' + i + '">Non</button></div></div></div>';
      }).join("") + "</div>"
      : '<div class="card empty"><p>Pas de questions d\'examen pour ce chapitre.</p></div>';
  } else {
    body = '<div id="quiz-slot"></div>';
  }
  const prev = ch[idx - 1], nextC = ch[idx + 1];
  const nav = '<div style="display:flex;justify-content:space-between;gap:12px;margin-top:28px;flex-wrap:wrap">' +
    (prev ? '<a class="btn btn-plain" href="#c-' + m.id + "-" + prev.id + '-resume">' + ic("back", 16) + esc(prev.titre) + "</a>" : "<span></span>") +
    (nextC ? '<a class="btn btn-plain" href="#c-' + m.id + "-" + nextC.id + '-resume">' + esc(nextC.titre) + ic("chev", 16) + "</a>" : "") + "</div>";
  const html = '<nav class="crumbs" aria-label="Fil d\'Ariane"><a href="#accueil">Tableau de bord</a>' + ic("chev", 12) + '<a href="#m-' + m.id + '">' + esc(m.nom) + "</a>" + ic("chev", 12) + "<span>" + (/^(chapitre|code|le[çc]on|partie|séance|introduction|conclusion)\b/i.test(c.titre) ? esc(c.titre.split(/\s[—:–-]\s/)[0]) : "Chapitre " + (idx + 1)) + "</span></nav>" +
    '<header class="chap-head"><div><div class="eyebrow" style="color:color-mix(in srgb, ' + safeColor(m.couleur) + ' 70%, var(--fg))">' + esc(m.nom) + (/^(chapitre|code|le[çc]on|partie|séance|introduction|conclusion)\b/i.test(c.titre) ? "" : " · Chapitre " + (idx + 1)) + '</div><h1 class="h-large">' + esc(c.titre) + "</h1>" + guideButton(m, c) + '</div><div class="chap-tabs">' + seg + '<div style="display:flex;align-items:center;gap:10px">' + statusPill(s.p) + '<span class="small muted tnum">' + Math.round(s.p * 100) + " %</span></div></div></header>" +
    guideBanner(m, c, tab) +
    (lessonFor(m, c) && (tab === "resume" || tab === "quiz") ? '<div class="card pp-cta"><div><b>Tu ne comprends pas ce chapitre ?</b><div class="small muted">' + (c.titre.startsWith("Code #") ? "Regarde le code s'exécuter ligne par ligne." : "Son idée la plus difficile, expliquée étape par étape.") + '</div></div><a class="btn" href="#pasapas-' + m.id + '-' + lessonFor(m, c) + '">' + ic("play", 16) + "Voir pas à pas</a></div>" : "") +
    '<div role="tabpanel" id="chap-panel" aria-labelledby="tab-' + tab + '">' + body + "</div>" + nav;

  return { html, bind: () => { bindChapter(m, c, tab); bindGuide(m, c); } };
}

// Points clés, en clair ou en « texte à trous » (chaque trou se révèle d'un clic).
function keypointsHtml(c, cloze) {
  return (c.pointsCles || []).map((k) => '<div class="keypoint"><span class="kpi">' + ic("check", 14) + "</span><div>" +
    (cloze ? clozeSegments(k).map((g) => g.hole ? '<button type="button" class="hole" data-hole aria-label="Révéler le mot masqué" style="min-width:' + Math.min(14, Math.max(3, g.t.length)) + 'ch"><span>' + esc(g.t) + "</span></button>" : esc(g.t)).join("") : kpText(k)) +
    "</div></div>").join("");
}

// « Étiquette : explication » → l'étiquette en gras, pour lire la liste d'un coup d'œil.
function kpText(k) {
  const i = k.indexOf(" : ");
  if (i > 0 && i < 48 && !/[*`[\]]/.test(k.slice(0, i))) return '<b class="kp-lbl">' + inline(k.slice(0, i)) + "</b> : " + inline(k.slice(i + 3));
  return inline(k);
}

function bindCloze(c) {
  const btn = $("#cloze-toggle"), box = $("#keypoints"), bar = $("#cloze-bar");
  let on = false, done = false;
  const update = () => {
    const all = $$("[data-hole]", box), seen = all.filter((h) => h.classList.contains("open")).length;
    bar.innerHTML = "<span><b>" + seen + " / " + all.length + "</b> trous révélés · Dis le mot <i>avant</i> de cliquer.</span>" + (seen < all.length ? ' <button class="btn btn-plain btn-sm" type="button" id="cloze-all">Tout révéler</button>' : "");
    const ca = $("#cloze-all");
    if (ca) ca.onclick = () => { all.forEach((h) => h.classList.add("open")); update(); };
    if (all.length && seen === all.length && !done) { done = true; app.log(1); app.save(); }
  };
  btn.onclick = () => {
    on = !on;
    done = false;
    btn.setAttribute("aria-pressed", String(on));
    btn.querySelector("span").textContent = on ? "Revoir en clair" : "Texte à trous";
    box.innerHTML = keypointsHtml(c, on);
    bar.hidden = !on;
    if (on) {
      $$("[data-hole]", box).forEach((h) => (h.onclick = () => { h.classList.add("open"); h.setAttribute("aria-label", h.textContent); update(); }));
      update();
    }
  };
}

function bindChapter(m, c, tab) {
  const k = chapKey(m, c);
  // Navigation au clavier entre onglets (flèches, Début, Fin).
  const tabEls = $$('[role="tab"]');
  tabEls.forEach((el, i) => (el.onkeydown = (e) => {
    let j = null;
    if (e.key === "ArrowRight") j = (i + 1) % tabEls.length;
    else if (e.key === "ArrowLeft") j = (i - 1 + tabEls.length) % tabEls.length;
    else if (e.key === "Home") j = 0;
    else if (e.key === "End") j = tabEls.length - 1;
    if (j === null) return;
    e.preventDefault();
    location.hash = tabEls[j].dataset.go;
  }));
  const mr = $("#mark-read");
  if (mr) mr.onclick = () => { app.state.lu[k] = true; const pk = m.id + "|etude|" + c.id; if (!app.state.plan[pk]) app.state.plan[pk] = dayKey(app.today()); app.log(2); app.save(); toast("Chapitre marqué comme lu"); app.render(); };
  if (tab === "essentiel" && $("#recall")) bindRecall(m, c);
  if (tab === "essentiel" && $("#cloze-toggle")) bindCloze(c);
  if (tab === "resume" && $("#tts")) bindSpeech();
  if (tab === "resume" && $("#prose")) bindGlossary($("#prose"), m, () => app.render());
  if ($(".aud")) bindAudio($(".aud"), { title: c.titre, artist: m.nom }, null, () => (tab === "fiches" ? qrSegments(m, c) : resumeSegments(m, c)));
  if (tab === "examen") bindExamQuestions(m, c);
  if (tab === "fiches") {
    const cards = (c.fiches || []).map((f, i) => ({ m, c, f, k: cardKey(m, c, i, f) }));
    if (!cards.length) $("#fc-slot").innerHTML = '<div class="card empty"><p>Pas encore de fiches pour ce chapitre.</p></div>';
    else mountFlashcards($("#fc-slot"), cards, { after: '<a class="btn btn-ghost" href="#c-' + m.id + "-" + c.id + '-quiz">Passer au quiz</a>' });
  }
  if (tab === "quiz") {
    mountQuiz($("#quiz-slot"), c.quiz || [], (ratio) => {
      const prev = app.state.quiz[k] || { best: 0, tries: 0 };
      app.state.quiz[k] = { best: Math.max(prev.best, ratio), last: ratio, tries: (prev.tries || 0) + 1 };
      app.save();
    }, { after: '<a class="btn btn-ghost" href="#m-' + m.id + '">Retour à la matière</a>' });
  }
}

// Lecture à voix haute du résumé (synthèse vocale du navigateur, hors ligne, en français).
// Le texte est découpé en phrases : certains navigateurs coupent les énoncés trop longs.
export function speechChunks(text, max = 220) {
  const parts = String(text || "").replace(/\s+/g, " ").trim().split(/(?<=[.!?…:;])\s+/);
  const out = [];
  for (const p of parts) {
    if (!p) continue;
    if (p.length <= max) { out.push(p); continue; }
    let cur = "";
    for (const w of p.split(" ")) { if ((cur + " " + w).length > max && cur) { out.push(cur); cur = w; } else cur = cur ? cur + " " + w : w; }
    if (cur) out.push(cur);
  }
  return out;
}

function bindSpeech() {
  const synth = window.speechSynthesis, play = $("#tts-play"), stop = $("#tts-stop");
  let queue = [], state = "idle"; // idle | playing | paused
  const label = (t, icon) => { play.innerHTML = ic(icon, 14) + "<span>" + t + "</span>"; };
  const setState = (st) => {
    state = st;
    play.setAttribute("aria-pressed", String(st === "playing"));
    stop.hidden = st === "idle";
    if (st === "playing") label("Pause", "pause"); else if (st === "paused") label("Reprendre", "play"); else label("Écouter le résumé", "play");
  };
  const voice = () => (synth.getVoices() || []).find((v) => /^fr(-|_|$)/i.test(v.lang)) || null;
  const next = () => {
    if (state !== "playing") return;
    const t = queue.shift();
    if (!t) { setState("idle"); return; }
    const u = new SpeechSynthesisUtterance(t);
    u.lang = "fr-FR"; u.rate = 1;
    const v = voice(); if (v) u.voice = v;
    u.onend = next;
    u.onerror = (e) => { if (e && (e.error === "interrupted" || e.error === "canceled")) return; setState("idle"); toast("Lecture impossible sur cet appareil."); };
    synth.speak(u);
  };
  const cancel = () => { queue = []; state = "idle"; try { synth.cancel(); } catch (e) { /* rien */ } };
  play.onclick = () => {
    if (state === "playing") { synth.pause(); setState("paused"); return; }
    if (state === "paused") { setState("playing"); synth.resume(); return; }
    cancel();
    queue = speechChunks($("#prose").innerText);
    setState("playing");
    next();
  };
  stop.onclick = () => { cancel(); setState("idle"); };
  window.addEventListener("hashchange", cancel, { once: true });
}

// Questions ouvertes de type examen : écrire, révéler la réponse modèle, s'auto-évaluer.
// Seul le résultat « maîtrisée » est enregistré (plan["qe|<id>"]) ; le texte écrit ne l'est pas.
// Clé de maîtrise : partagée avec l'entraînement à l'oral (domain/oral.js).

function bindExamQuestions(m, c) {
  const qs = c.questionsExamen || [];
  $$("[data-qe-show]").forEach((b) => (b.onclick = () => {
    const i = b.dataset.qeShow, box = $("#qe-answer-" + i), q = qs[+i];
    // Correction guidée : les idées de la réponse modèle retrouvées dans ce qui a été écrit.
    const g = gradeHtml($("#qe-text-" + i).value, q ? q.r : "");
    const old = box.querySelector(".grade");
    if (old) old.remove();
    box.querySelector(".qe-rate").insertAdjacentHTML("beforebegin", g.html);
    bindGrade(box, g.key);
    box.hidden = false; b.hidden = true;
  }));
  $$("[data-qe-rate]").forEach((b) => (b.onclick = () => {
    const i = +b.dataset.i, q = qs[i], r = +b.dataset.qeRate;
    if (!q) return;
    const key = qeKey(m, c, q, i);
    if (r === 2) app.state.plan[key] = true; else delete app.state.plan[key];
    app.log(1);
    app.save();
    $$('[data-qe-rate][data-i="' + i + '"]').forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    const card = $('[data-qe="' + i + '"]'), pill = card.querySelector("[data-qe-ok]");
    if (r === 2 && !pill) card.querySelector(".qe-head").insertAdjacentHTML("beforeend", '<span class="pill pill-good" data-qe-ok>Maîtrisée</span>');
    if (r !== 2 && pill) pill.remove();
    toast(r === 2 ? "Question maîtrisée" : r === 1 ? "À retravailler : relis le passage du résumé" : "Relis le résumé, puis réessaie demain");
  }));
}

// Rappel de mémoire (« blurting ») : on cache l'essentiel, on écrit de mémoire,
// puis on coche les points clés retrouvés. Le texte écrit n'est pas enregistré.
function bindRecall(m, c) {
  const hide = (on) => ["#essentiel-astuces", "#essentiel-points", "#essentiel-defs"].forEach((sel) => { const el = $(sel); if (el) el.hidden = on; });
  const zone = $("#recall-zone"), res = $("#recall-result"), start = $("#recall-start");
  start.onclick = () => { hide(true); zone.hidden = false; res.hidden = true; start.hidden = true; $("#recall-text").focus(); };
  $("#recall-cancel").onclick = () => { hide(false); zone.hidden = true; start.hidden = false; };
  $("#recall-check").onclick = () => {
    const pts = c.pointsCles || [];
    zone.hidden = true;
    res.hidden = false;
    const written = $("#recall-text").value.trim();
    res.innerHTML = (written ? '<div class="recall-written"><div class="eyebrow">Ce que tu as écrit</div><div>' + esc(written).replace(/\n/g, "<br>") + "</div></div>" : "") +
      '<p class="small muted" style="margin:12px 0 8px">Coche honnêtement chaque point que tu avais retrouvé (même avec d\'autres mots) :</p><div class="recall-list">' +
      pts.map((p, i) => '<label class="recall-item"><input type="checkbox" data-rp="' + i + '"><span>' + inline(p) + "</span></label>").join("") + "</div>" +
      '<div class="recall-score" id="recall-score" role="status"></div><div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px"><button class="btn" id="recall-done" type="button">' + ic("check", 16) + 'Terminer</button><button class="btn btn-plain" id="recall-again" type="button">Recommencer</button></div>';
    const score = () => {
      const n = $$("[data-rp]", res).filter((x) => x.checked).length, r = pts.length ? n / pts.length : 0;
      $("#recall-score").innerHTML = "<b>" + n + " / " + pts.length + "</b> point" + (pts.length > 1 ? "s" : "") + " retrouvé" + (n > 1 ? "s" : "") + " · " +
        (r >= 0.8 ? "Très bien : passe aux fiches et au quiz." : r >= 0.5 ? "Pas mal : relis les points non cochés, puis réessaie demain." : "Normal au début : relis le résumé, puis refais ce rappel demain.");
      return r;
    };
    $$("[data-rp]", res).forEach((x) => (x.onchange = score));
    score();
    $("#recall-again").onclick = () => { $("#recall-text").value = ""; res.hidden = true; zone.hidden = false; $("#recall-text").focus(); };
    $("#recall-done").onclick = () => {
      const r = score();
      hide(false);
      res.hidden = true;
      start.hidden = false;
      app.state.plan[m.id + "|rappel|" + c.id] = true;
      app.log(1);
      app.save();
      toast("Rappel enregistré : " + Math.round(r * 100) + " % des points retrouvés");
    };
  };
}

export function mockExamView(m) {
  const items = [];
  (m.chapitres || []).forEach((c) => (c.quiz || []).forEach((q) => items.push(Object.assign({ _m: c.titre }, q))));
  const html = '<nav class="crumbs" aria-label="Fil d\'Ariane"><a href="#accueil">Tableau de bord</a>' + ic("chev", 12) + '<a href="#m-' + m.id + '">' + esc(m.nom) + "</a>" + ic("chev", 12) + '<span>Examen blanc</span></nav><header class="page-head"><div><div class="eyebrow" style="color:' + safeColor(m.couleur) + '">' + esc(m.nom) + '</div><h1 class="h-large">Examen blanc</h1><p class="lead">Questions de toute la matière, dans un ordre aléatoire. À la fin : ton score par chapitre et les questions ratées à refaire.</p></div></header><div id="quiz-slot"></div>';
  const bind = () => {
    const slot = $("#quiz-slot");
    if (!items.length) { mountQuiz(slot, items); return; }
    const seg = (name, label, opts, def) => '<div class="form-row"><div class="fl"><b id="mx-' + name + '">' + label + '</b></div><div class="seg" role="group" aria-labelledby="mx-' + name + '">' +
      opts.map((o) => '<button type="button" data-' + name + '="' + o[0] + '" aria-pressed="' + (o[0] === def) + '" class="' + (o[0] === def ? "on" : "") + '">' + o[1] + "</button>").join("") + "</div></div>";
    const counts = [10, 20].filter((n) => n < items.length).map((n) => [String(n), String(n)]).concat([["all", "Toutes (" + items.length + ")"]]);
    slot.innerHTML = '<div class="card">' + seg("n", "Nombre de questions", counts, counts.length > 1 ? counts[counts.length - 2][0] : "all") +
      seg("t", "Chronomètre", [["0", "Sans"], ["30", "30 s / question"], ["60", "1 min / question"]], "0") +
      '<div class="confirm" style="margin-top:14px"><button class="btn" id="mx-go" type="button">' + ic("play", 16) + "Commencer</button></div></div>";
    ["n", "t"].forEach((name) => $$("[data-" + name + "]", slot).forEach((b) => (b.onclick = () => {
      $$("[data-" + name + "]", slot).forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", String(x === b)); });
    })));
    $("#mx-go", slot).onclick = () => {
      const n = $("[data-n].on", slot).dataset.n, per = +$("[data-t].on", slot).dataset.t;
      const chosen = n === "all" ? items : shuffle(items.slice()).slice(0, +n);
      mountQuiz(slot, chosen, null, { report: true, timeLimit: per * chosen.length, after: '<a class="btn btn-ghost" href="#m-' + m.id + '">Retour à la matière</a>' });
    };
  };
  return { html, bind };
}
