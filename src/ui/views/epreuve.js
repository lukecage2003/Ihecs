// Entraînement au vrai examen : examen blanc au format réel (#epreuve-<matière>),
// dictée d'Expression écrite (#dictee) et fiche « dernière heure » (#flash-<matière>).

import { cap, examDate, fmtLong, fmtTime } from "../../core/dates.js";
import { esc, safeColor } from "../../core/html.js";
import { ic } from "../../core/icons.js";
import { inline } from "../../core/markdown.js";
import { DICTEES } from "../../content/dictees.js";
import { buildDictation, compare, groups, isPunct, plain, spoken } from "../../domain/dictee.js";
import { recordAnswer } from "../../domain/errors.js";
import { buildMock, noteSur20, POINTS } from "../../domain/mock.js";
import { extractDates } from "../../domain/timeline.js";
import { app } from "../app.js";
import { bindGrade, gradeHtml } from "../components/grade.js";
import { $, $$, toast } from "../dom.js";
import { ring } from "../widgets.js";

const mmss = (s) => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60; return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(x).padStart(2, "0"); };
const fmtMin = (n) => (n >= 60 ? Math.floor(n / 60) + " h" + (n % 60 ? " " + String(n % 60).padStart(2, "0") : "") : n + " min");
const crumbs = (m, label) => '<nav class="crumbs" aria-label="Fil d\'Ariane"><a href="#accueil">Tableau de bord</a>' + ic("chev", 12) + (m ? '<a href="#m-' + m.id + '">' + esc(m.nom) + "</a>" + ic("chev", 12) : "") + "<span>" + label + "</span></nav>";
const seg = (name, label, opts, def) => '<div class="form-row"><div class="fl"><b id="sg-' + name + '">' + label + '</b></div><div class="seg" role="group" aria-labelledby="sg-' + name + '">' +
  opts.map((o) => '<button type="button" data-' + name + '="' + esc(o[0]) + '" aria-pressed="' + (o[0] === def) + '" class="' + (o[0] === def ? "on" : "") + '">' + esc(o[1]) + "</button>").join("") + "</div></div>";
const bindSeg = (root, name) => $$("[data-" + name + "]", root).forEach((b) => (b.onclick = () => {
  $$("[data-" + name + "]", root).forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", String(x === b)); });
}));
const segVal = (root, name) => { const b = $("[data-" + name + "].on", root); return b ? b.getAttribute("data-" + name) : null; };
const noteColor = (n, max) => (n / max >= 0.7 ? "var(--good)" : n / max >= 0.5 ? "var(--accent)" : "var(--warn)");

/* ====================== Examen blanc au format réel ====================== */

const PART = { qcm: "QCM", short: "Réponses courtes", open: "Questions ouvertes" };
const PART_HINT = { qcm: "une seule bonne réponse, corrigée à la fin", short: "quelques mots ou une phrase", open: "réponds de façon structurée, avec les notions du cours" };

export function epreuveView(m) {
  const html = crumbs(m, "Examen blanc") + '<header class="page-head"><div><div class="eyebrow" style="color:' + safeColor(m.couleur) + '">' + esc(m.nom) + '</div><h1 class="h-large">Examen blanc au format réel</h1><p class="lead">Les mêmes types de questions que ton examen, chronométrés, sans correction avant la fin. Ensuite : ta note sur 20, la correction détaillée et les idées qui te manquaient.</p></div></header><div id="ep-slot"></div>';
  return { html, bind: () => startScreen($("#ep-slot"), m) };
}

function startScreen(slot, m) {
  const mock = buildMock(m), f = mock.format, rec = app.state.plan["blanc|" + m.id];
  const lines = mock.parts.map((p, i) => "<li><b>Partie " + (i + 1) + " — " + PART[p.kind] + "</b> : " + p.items.length + " question" + (p.items.length > 1 ? "s" : "") + " (" + POINTS[p.kind] + " point" + (POINTS[p.kind] > 1 ? "s" : "") + " chacune) · " + PART_HINT[p.kind] + "</li>").join("");
  const notes = [];
  if (f.dictee) notes.push('<div class="banner" style="margin:0 0 14px">' + ic("pen", 18) + '<div><b>Ton examen de janvier est une dictée et un récit de BD.</b> Entraîne-toi d\'abord avec la <a href="#dictee">dictée</a>. L\'examen blanc ci-dessous porte sur la théorie du cours.</div></div>');
  if (f.unspecified) notes.push('<p class="small muted">Le format de cet examen n\'est pas précisé dans tes documents : cet examen blanc mélange QCM et questions ouvertes.</p>');
  if (f.image) notes.push('<p class="small muted">L\'analyse d\'image (16 points, environ 40 minutes) n\'est pas dans cet examen blanc : fais-la dans l\'<a href="#analyse-' + m.id + '">atelier Analyse d\'image</a>.</p>');
  if (!mock.parts.length) { slot.innerHTML = '<div class="card empty"><p>Pas encore assez de questions dans cette matière pour un examen blanc.</p></div>'; return; }
  slot.innerHTML = notes.filter((n) => n.startsWith("<div")).join("") + '<div class="card"><h2 class="h-card">Ton examen blanc</h2><ul class="methode-list" style="margin:10px 0">' + lines + "</ul>" +
    '<p style="margin:6px 0"><b>Temps : ' + fmtMin(Math.round(mock.seconds / 60)) + "</b>" + (mock.realMinutes ? ' <span class="muted">· durée de l\'examen : ' + fmtMin(mock.realMinutes) + "</span>" : "") + "</p>" +
    notes.filter((n) => !n.startsWith("<div")).join("") +
    '<p class="small muted">Conditions d\'examen : cours fermé, téléphone dans une autre pièce. Note indicative : 1 point par QCM et par réponse courte, 4 points par question ouverte, ramenés sur 20.</p>' +
    (rec ? '<p class="small">Dernière note : <b>' + rec.last + "/20</b> · meilleure : <b>" + rec.best + "/20</b> · " + rec.n + " examen" + (rec.n > 1 ? "s" : "") + " blanc" + (rec.n > 1 ? "s" : "") + "</p>" : "") +
    '<div class="confirm" style="margin-top:14px"><button class="btn" id="ep-go" type="button">' + ic("play", 16) + 'Commencer</button><a class="btn btn-plain" href="#flash-' + m.id + '">Fiche dernière heure</a></div></div>';
  $("#ep-go", slot).onclick = () => examScreen(slot, m, mock);
}

function examScreen(slot, m, mock) {
  let left = mock.seconds, timer = null, armed = null;
  const qHtml = (p, pi) => p.items.map((q, i) => {
    const n = i + 1, id = pi + "-" + i;
    if (p.kind === "qcm") return '<fieldset class="card ep-q" data-q="' + id + '"><legend class="ep-legend"><span class="qe-num">' + n + "</span>" + inline(q.q) + "</legend>" +
      q.choix.map((c, j) => '<label class="ep-choice"><input type="radio" name="ep-' + id + '" value="' + j + '"><span class="letter">' + "ABCD"[j] + "</span><span>" + inline(c) + "</span></label>").join("") + "</fieldset>";
    return '<div class="card ep-q" data-q="' + id + '"><label class="ep-legend" for="ep-t-' + id + '"><span class="qe-num">' + n + "</span>" + inline(q.q) + "</label>" +
      '<textarea class="recall-text" id="ep-t-' + id + '" rows="' + (p.kind === "open" ? 7 : 2) + '" placeholder="Ta réponse…"></textarea></div>';
  }).join("");
  slot.innerHTML = '<div class="ep-bar"><span class="tnum ep-clock" id="ep-clock" role="timer" aria-label="Temps restant">' + ic("timer", 16) + " " + mmss(left) + '</span><span class="small muted tnum" id="ep-count"></span><button class="btn btn-sm" id="ep-submit" type="button">Rendre ma copie</button></div>' +
    mock.parts.map((p, pi) => '<section class="ep-part"><h2 class="h-sec">Partie ' + (pi + 1) + " — " + PART[p.kind] + ' <span class="small muted">(' + p.items.length + " × " + POINTS[p.kind] + " pt)</span></h2>" + qHtml(p, pi) + "</section>").join("") +
    '<div class="confirm" style="margin:18px 0"><button class="btn" id="ep-submit2" type="button">Rendre ma copie</button></div>';
  const total = mock.parts.reduce((s, p) => s + p.items.length, 0);
  const answered = () => mock.parts.reduce((s, p, pi) => s + p.items.filter((_, i) => p.kind === "qcm" ? !!$('input[name="ep-' + pi + "-" + i + '"]:checked', slot) : !!$("#ep-t-" + pi + "-" + i, slot).value.trim()).length, 0);
  const count = () => { const el = $("#ep-count", slot); if (el) el.textContent = answered() + " / " + total + " répondues"; };
  slot.oninput = count; slot.onchange = count; count();
  const stop = () => { if (timer) clearInterval(timer); timer = null; };
  const collect = (timeUp) => {
    stop();
    const answers = mock.parts.map((p, pi) => p.items.map((_, i) => {
      if (p.kind === "qcm") { const r = $('input[name="ep-' + pi + "-" + i + '"]:checked', slot); return r ? +r.value : null; }
      return $("#ep-t-" + pi + "-" + i, slot).value;
    }));
    resultScreen(slot, m, mock, answers, timeUp, mock.seconds - left);
  };
  timer = setInterval(() => {
    if (!document.body.contains(slot) || !$("#ep-clock", slot)) { stop(); return; }
    left--;
    const el = $("#ep-clock", slot);
    el.innerHTML = ic("timer", 16) + " " + mmss(left);
    el.classList.toggle("low", left <= 300);
    if (left === 300) toast("Plus que 5 minutes");
    if (left <= 0) collect(true);
  }, 1000);
  const submit = (b) => () => {
    const miss = total - answered();
    if (miss && armed !== b) {
      armed = b; b.textContent = "Rendre quand même ? (" + miss + " vide" + (miss > 1 ? "s" : "") + ")";
      setTimeout(() => { if (document.body.contains(b)) { armed = null; b.textContent = "Rendre ma copie"; } }, 5000);
      return;
    }
    collect(false);
  };
  $("#ep-submit", slot).onclick = submit($("#ep-submit", slot));
  $("#ep-submit2", slot).onclick = submit($("#ep-submit2", slot));
  window.scrollTo(0, 0);
}

function resultScreen(slot, m, mock, answers, timeUp, used) {
  // Scores : QCM exact ; réponses écrites d'après les idées cochées (modifiables).
  const scores = mock.parts.map((p, pi) => p.items.map((q, i) => (p.kind === "qcm" ? (answers[pi][i] === q.bonne ? 1 : 0) : 0)));
  mock.parts.forEach((p, pi) => { if (p.kind === "qcm") p.items.forEach((q, i) => recordAnswer(app.state.plan, q, answers[pi][i] === q.bonne)); });
  app.log(Math.max(1, Math.round(used / 300)));
  const grades = [];
  const sections = mock.parts.map((p, pi) => {
    const body = p.items.map((q, i) => {
      const n = i + 1;
      if (p.kind === "qcm") {
        const a = answers[pi][i], ok = a === q.bonne;
        return '<div class="card ep-q"><div class="ep-legend"><span class="qe-num">' + n + "</span>" + inline(q.q) + "</div>" +
          '<p style="margin:6px 0"><b style="color:' + (ok ? "var(--good)" : "var(--bad)") + '">' + (ok ? "Correct" : a == null ? "Sans réponse" : "Incorrect") + "</b>" +
          (ok ? " : " + inline(q.choix[q.bonne]) : (a != null ? " · ta réponse : " + inline(q.choix[a]) : "") + " · bonne réponse : <b>" + inline(q.choix[q.bonne]) + "</b>") + "</p>" +
          (!ok && q.explication ? '<p class="small muted" style="margin:0">' + inline(q.explication) + "</p>" : "") + '<p class="small muted" style="margin:4px 0 0">' + esc(q._m || "") + "</p></div>";
      }
      const g = gradeHtml(answers[pi][i], q.r);
      grades.push({ pi, i, key: g.key });
      return '<div class="card ep-q"><div class="ep-legend"><span class="qe-num">' + n + "</span>" + inline(q.q) + "</div>" +
        '<div class="ep-cols"><div><div class="eyebrow">Ta réponse</div><div class="recall-written">' + (String(answers[pi][i]).trim() ? esc(answers[pi][i]).replace(/\n/g, "<br>") : '<span class="muted">(rien écrit)</span>') + "</div></div>" +
        '<div><div class="eyebrow">Réponse modèle (cours)</div><div class="qe-model">' + inline(q.r) + "</div></div></div>" + g.html + '<p class="small muted" style="margin:4px 0 0">' + esc(q._m || "") + "</p></div>";
    }).join("");
    return '<section class="ep-part"><h2 class="h-sec">Partie ' + (pi + 1) + " — " + PART[p.kind] + '</h2><div id="ep-ps-' + pi + '" class="small muted" style="margin:-6px 0 10px"></div>' + body + "</section>";
  }).join("");
  slot.innerHTML = '<div class="card result" id="ep-head"></div>' + sections +
    '<div class="confirm" style="margin:18px 0"><button class="btn" id="ep-again" type="button">' + ic("reset", 16) + 'Nouvel examen blanc</button><a class="btn btn-ghost" href="#revision">Mes erreurs</a><a class="btn btn-ghost" href="#m-' + m.id + '">Retour à la matière</a></div>';
  const rec0 = app.state.plan["blanc|" + m.id] || { best: 0, n: 0 };
  const update = () => {
    const note = noteSur20(mock.parts.map((p, pi) => ({ kind: p.kind, scores: scores[pi] })));
    const msg = note >= 14 ? "Très bien : tu es prêt·e pour ce format." : note >= 10 ? "Réussi : retravaille les questions ratées pour assurer." : "Pas encore : revois les chapitres où tu as perdu des points, puis refais un examen blanc.";
    $("#ep-head", slot).innerHTML = ring(note / 20, 140, 14, noteColor(note, 20), '<div style="font-size:30px;font-weight:700" id="ep-note">' + String(note).replace(".", ",") + '</div><div class="small muted">/ 20</div>') +
      '<h3 class="h-sec">' + (timeUp ? "Temps écoulé. " : "") + msg + '</h3><p class="muted" style="margin:0">Temps utilisé : ' + mmss(used) + ". Note indicative ; pour les réponses écrites, vérifie les idées cochées plus bas : la note se met à jour.</p>";
    mock.parts.forEach((p, pi) => {
      const got = scores[pi].reduce((s, x) => s + x, 0) * POINTS[p.kind], max = p.items.length * POINTS[p.kind];
      const el = $("#ep-ps-" + pi, slot); if (el) el.textContent = (Math.round(got * 2) / 2).toString().replace(".", ",") + " / " + max + " points";
    });
    app.state.plan["blanc|" + m.id] = { last: note, best: Math.max(rec0.best || 0, note), n: (rec0.n || 0) + 1, at: new Date().toISOString() };
    app.save();
  };
  grades.forEach((g) => bindGrade(slot, g.key, (r) => { scores[g.pi][g.i] = r; if ($("#ep-head", slot).innerHTML) update(); }));
  update();
  $("#ep-again", slot).onclick = () => startScreen(slot, m);
  app.refreshChrome();
  window.scrollTo(0, 0);
}

/* ====================== Dictée ====================== */

const THEMES = [...new Set(DICTEES.map((d) => d.theme))];

export function dicteeView() {
  const tts = typeof window !== "undefined" && "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";
  const rec = app.state.plan.dictee;
  const html = crumbs(null, "Dictée") + '<header class="page-head"><div><div class="eyebrow">Expression écrite</div><h1 class="h-large">Dictée</h1><p class="lead">Le site te dicte des phrases à voix haute, groupe par groupe, ponctuation comprise. Ensuite il corrige ta copie mot à mot avec le barème du cours : −4 par faute, −2 par faute de ponctuation, sur 70.</p></div></header>' +
    '<div id="dt-slot"><div class="card">' +
    seg("len", "Longueur", [["60", "Courte · ≈ 60 mots"], ["150", "Moyenne · ≈ 150 mots"], ["270", "Format examen · ≈ 270 mots"]], "150") +
    seg("theme", "Difficultés", [["", "Tout mélanger"]].concat(THEMES.map((t) => [t, t])), "") +
    seg("rate", "Vitesse", [["0.8", "Lente"], ["0.95", "Normale"]], "0.8") +
    (tts ? "" : '<p class="small" style="color:var(--warn)">Ce navigateur ne sait pas lire à voix haute : demande à quelqu\'un de te dicter le texte (bouton ci-dessous).</p>') +
    '<p class="small muted">Les phrases viennent des corrigés des exercices du CCDMD fournis au cours et du modèle de récit de BD du cours : elles contiennent les pièges de l\'examen (accords du verbe, participes passés, paronymes). À l\'examen, toutes les ressources sont permises sauf le téléphone : après la dictée, vérifie chaque mot dont tu n\'es pas sûr·e à 100 %.</p>' +
    (rec ? '<p class="small">Dernière dictée : <b>' + rec.last + " fautes</b> sur " + rec.words + " mots · " + rec.n + " dictée" + (rec.n > 1 ? "s" : "") + " faite" + (rec.n > 1 ? "s" : "") + "</p>" : "") +
    '<div class="confirm" style="margin-top:14px">' + (tts ? '<button class="btn" id="dt-go" type="button">' + ic("play", 16) + "Commencer la dictée</button>" : "") + '<button class="btn btn-plain" id="dt-friend" type="button">Sans voix : un ami me dicte le texte</button></div></div></div>';
  const bind = () => {
    const slot = $("#dt-slot");
    ["len", "theme", "rate"].forEach((n) => bindSeg(slot, n));
    const make = () => {
      const theme = segVal(slot, "theme"), pool = theme ? DICTEES.filter((d) => d.theme === theme) : DICTEES;
      return buildDictation(pool, +segVal(slot, "len"));
    };
    const go = $("#dt-go", slot);
    if (go) go.onclick = () => runDictation(slot, make(), +segVal(slot, "rate"), true);
    $("#dt-friend", slot).onclick = () => runDictation(slot, make(), 1, false);
  };
  return { html, bind };
}

function runDictation(slot, dict, rate, voice) {
  const sentences = dict.sentences.map((s) => s.t), full = sentences.join(" ");
  const seq = [];
  sentences.forEach((s, si) => {
    seq.push({ text: plain(s), wait: 600, si, label: "lecture de la phrase" });
    groups(s).forEach((g, gi, all) => seq.push({ text: spoken(g), wait: 1200 + 1300 * g.filter((t) => !isPunct(t)).length / rate, si, label: "groupe " + (gi + 1) + " / " + all.length }));
  });
  seq.push({ text: plain(full), wait: 0, si: sentences.length - 1, label: "relecture complète" });
  let idx = 0, playing = false, token = 0, wait = null;
  const synth = voice ? window.speechSynthesis : null;
  slot.innerHTML = '<div class="card dt-run">' +
    (voice ? '<div class="dt-status" id="dt-status" role="status">Prêt·e ? Clique sur Lire.</div><div class="confirm"><button class="btn" id="dt-play" type="button">' + ic("play", 16) + 'Lire</button><button class="btn btn-plain" id="dt-repeat" type="button">' + ic("reset", 16) + 'Répéter</button><button class="btn btn-plain" id="dt-next" type="button">Suivant' + ic("chev", 16) + "</button></div>"
      : '<details class="dt-friend"><summary>Texte à dicter (pour la personne qui dicte)</summary><p>' + esc(full) + "</p></details>") +
    '<label class="sr-only" for="dt-text">Ta copie</label><textarea class="recall-text dt-text" id="dt-text" rows="10" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off" placeholder="Écris ici ce que tu entends…"></textarea>' +
    '<div class="confirm" style="margin-top:12px"><button class="btn" id="dt-correct" type="button">' + ic("check", 16) + "Corriger ma copie</button></div>" +
    '<p class="small muted" style="margin:8px 0 0">' + dict.sentences.length + " phrases · " + dict.words + " mots. Tu peux corriger quand tu veux, même avant la fin.</p></div>";
  const status = (t) => { const el = $("#dt-status", slot); if (el) el.textContent = t; };
  const setPlay = (on) => { const b = $("#dt-play", slot); if (b) b.innerHTML = ic(on ? "pause" : "play", 16) + (on ? "Pause" : idx ? "Reprendre" : "Lire"); };
  const halt = () => { token++; if (wait) clearTimeout(wait); wait = null; if (synth) try { synth.cancel(); } catch (e) { /* rien */ } };
  const play = () => {
    if (!document.body.contains(slot) || !$("#dt-text", slot)) { halt(); return; }
    if (idx >= seq.length) { playing = false; setPlay(false); status("Dictée terminée : relis ta copie, vérifie les mots douteux, puis clique sur « Corriger ma copie »."); return; }
    const it = seq[idx], my = ++token;
    status("Phrase " + (it.si + 1) + " / " + sentences.length + " · " + it.label);
    let done = false;
    const finish = () => {
      if (done || my !== token) return;
      done = true;
      wait = setTimeout(() => { if (my !== token || !playing) return; idx++; play(); }, it.wait);
    };
    const u = new SpeechSynthesisUtterance(it.text);
    u.lang = "fr-FR"; u.rate = rate;
    const v = (synth.getVoices() || []).find((x) => /^fr(-|_|$)/i.test(x.lang)); if (v) u.voice = v;
    u.onend = finish;
    u.onerror = (e) => { if (e && (e.error === "interrupted" || e.error === "canceled")) return; finish(); };
    synth.speak(u);
    // Certains navigateurs n'envoient pas « fin de lecture » : on avance quand même.
    setTimeout(finish, 3000 + (it.text.length * 85) / rate);
  };
  if (voice) {
    $("#dt-play", slot).onclick = () => { if (playing) { playing = false; halt(); setPlay(false); status("En pause."); } else { playing = true; setPlay(true); play(); } };
    $("#dt-repeat", slot).onclick = () => { halt(); playing = true; setPlay(true); play(); };
    $("#dt-next", slot).onclick = () => { halt(); idx = Math.min(idx + 1, seq.length); playing = true; setPlay(true); play(); };
    window.addEventListener("hashchange", halt, { once: true });
  }
  $("#dt-correct", slot).onclick = () => { halt(); dictationResult(slot, dict, $("#dt-text", slot).value, rate, voice); };
  $("#dt-text", slot).focus({ preventScroll: true });
}

const NO_SPACE_BEFORE = /^[.,…)»]$/;
function correctedHtml(ops) {
  let out = "", prev = "";
  for (const o of ops) {
    const t = o.want || o.got;
    const sp = !out || NO_SPACE_BEFORE.test(t) || /'$/.test(prev) || prev === "(" || prev === "«" ? "" : " ";
    if (o.type === "ok") out += sp + esc(o.got);
    else if (o.type === "sub") out += sp + '<span class="dt-err"><del>' + esc(o.got) + "</del> <ins>" + esc(o.want) + "</ins></span>";
    else if (o.type === "miss") out += sp + '<ins class="dt-miss" title="oublié">' + esc(o.want) + "</ins>";
    else out += sp + '<del class="dt-extra" title="en trop">' + esc(o.got) + "</del>";
    prev = t;
  }
  return out;
}

function dictationResult(slot, dict, written, rate, voice) {
  const full = dict.sentences.map((s) => s.t).join(" "), r = compare(full, written);
  const prev = app.state.plan.dictee || { n: 0 };
  app.state.plan.dictee = { last: r.fautes, words: dict.words, note: r.note, n: (prev.n || 0) + 1, at: new Date().toISOString() };
  app.log(Math.max(1, Math.round(dict.words / 50)));
  const per100 = dict.words ? Math.round((r.fautes / dict.words) * 1000) / 10 : 0;
  const errs = r.ops.filter((o) => o.type !== "ok");
  const list = errs.slice(0, 40).map((o) => "<li>" + (o.type === "sub" ? "<del>" + esc(o.got) + "</del> → <b>" + esc(o.want) + "</b>" : o.type === "miss" ? "oublié : <b>" + esc(o.want) + "</b>" : "en trop : <del>" + esc(o.got) + "</del>") + (isPunct(o.want || o.got) ? ' <span class="small muted">(ponctuation)</span>' : "") + "</li>").join("");
  slot.innerHTML = '<div class="card result">' + ring(r.note / 70, 140, 14, noteColor(r.note, 70), '<div style="font-size:30px;font-weight:700">' + r.note + '</div><div class="small muted">/ 70</div>') +
    '<h3 class="h-sec">' + (r.fautes === 0 ? "Aucune faute, bravo !" : r.fautes + " faute" + (r.fautes > 1 ? "s" : "") + " · " + r.words + " de mots, " + r.punct + " de ponctuation") + "</h3>" +
    '<p class="muted" style="margin:0">' + dict.words + " mots, soit " + String(per100).replace(".", ",") + " fautes pour 100 mots. Barème du cours appliqué automatiquement (−4 par faute de mot, −2 par faute de ponctuation) : à l'examen, la dictée fait 250 à 300 mots." + "</p></div>" +
    '<div class="card"><h2 class="h-card">Ta copie corrigée</h2><p class="small muted">Barré : ce que tu as écrit ; souligné : la bonne graphie.</p><div class="dt-corrected">' + correctedHtml(r.ops) + "</div></div>" +
    (list ? '<div class="card"><h2 class="h-card">Tes fautes</h2><ul class="methode-list">' + list + "</ul>" + (errs.length > 40 ? '<p class="small muted">… et ' + (errs.length - 40) + " autres.</p>" : "") + "</div>" : "") +
    '<div class="card"><h2 class="h-card">Les phrases et leur difficulté</h2><ul class="methode-list">' + dict.sentences.map((s) => "<li>" + esc(s.t) + ' <span class="small muted">· ' + esc(s.theme) + "</span></li>").join("") + "</ul></div>" +
    '<div class="confirm" style="margin:18px 0"><button class="btn" id="dt-new" type="button">' + ic("reset", 16) + 'Nouvelle dictée</button><button class="btn btn-ghost" id="dt-same" type="button">Refaire la même</button><a class="btn btn-ghost" href="#m-ecri">Expression écrite</a></div>';
  $("#dt-new", slot).onclick = () => app.render();
  $("#dt-same", slot).onclick = () => runDictation(slot, dict, rate, voice);
  app.refreshChrome();
  window.scrollTo(0, 0);
}

/* ====================== Fiche « dernière heure » ====================== */

export function flashView(m) {
  const ex = examDate(m), e = m.examen || {};
  const dates = extractDates(app.content, m.id);
  const chap = (m.chapitres || []).map((c) => {
    const a = (c.astuces || []).map((x) => '<div class="astuce"><div class="astuce-t">' + inline(x.titre) + '</div><div class="astuce-x">' + inline(x.texte) + "</div></div>").join("");
    const k = (c.pointsCles || []).map((p) => "<li>" + inline(p) + "</li>").join("");
    const d = (c.definitions || []).map((x) => "<dt>" + inline(x.terme) + "</dt><dd>" + inline(x.def) + "</dd>").join("");
    return '<section class="card flash-ch"><h2 class="h-card"><a href="#c-' + m.id + "-" + c.id + '-essentiel">' + inline(c.titre) + "</a></h2>" +
      (a ? '<div class="astuces-grid" style="margin:10px 0">' + a + "</div>" : "") + (k ? '<ul class="flash-kp">' + k + "</ul>" : "") + (d ? '<dl class="flash-defs">' + d + "</dl>" : "") + "</section>";
  }).join("");
  const html = crumbs(m, "Dernière heure") + '<header class="page-head"><div><div class="eyebrow" style="color:' + safeColor(m.couleur) + '">' + esc(m.nom) + '</div><h1 class="h-large">Fiche dernière heure</h1><p class="lead">À relire juste avant l\'examen : les moyens mnémotechniques, les points clés et les définitions de chaque chapitre, sur une seule page.</p></div>' +
    '<button class="btn btn-plain no-print" id="fl-print" type="button">' + ic("doc", 16) + "Imprimer</button></header>" +
    '<div class="card flash-exam">' + (ex ? "<b>" + cap(fmtLong(ex)) + " à " + fmtTime(ex) + "</b>" : "<b>Date à confirmer</b>") + (e.type ? " · " + esc(e.type) : "") +
    ((e.consignes || []).length ? '<ul class="flash-kp" style="margin-top:8px">' + e.consignes.slice(0, 5).map((x) => "<li>" + esc(x) + "</li>").join("") + "</ul>" : "") + "</div>" +
    (dates.length ? '<section class="card flash-ch"><h2 class="h-card">Les dates (' + dates.length + ')</h2><dl class="flash-dates">' + dates.map((d) => "<dt>" + esc(d.date) + "</dt><dd>" + inline(d.evt) + "</dd>").join("") + "</dl></section>" : "") +
    chap + '<p class="small muted no-print" style="margin:18px 0">Tu bloques sur un point ? Ouvre le chapitre (titre cliquable) et refais son rappel de mémoire.</p>' +
    '<div class="card-flat no-print flash-stress"><b>Stressé ?</b> 10 minutes avant d\'entrer, écris sur une feuille ce qui t\'inquiète pour cet examen. Chez les élèves anxieux, ça a amélioré la note : le stress occupe moins la mémoire. <a href="#methode">Voir la page Méthode</a></div>';
  return { html, bind: () => { const b = $("#fl-print"); if (b) b.onclick = () => window.print(); } };
}
