// Révision du jour, examens, planning.

import { addDays, cap, daysBetween, dayKey, examDate, fmt, fmtTime } from "../../core/dates.js";
import { esc } from "../../core/html.js";
import { ic } from "../../core/icons.js";
import { buildIcs, icsFileName } from "../../domain/ics.js";
import { buildPlan, HOURS_CHOICES, hoursOf } from "../../domain/planner.js";
import { subjectProgress } from "../../domain/progress.js";
import { allCards, cardState, dueCards, orderDue, weakCards } from "../../domain/srs.js";
import { app } from "../app.js";
import { mountFlashcards } from "../components/flashcards.js";
import { mountQuiz } from "../components/quiz.js";
import { errorItems } from "../../domain/errors.js";
import { analyseChapter, recitChapter } from "./ateliers.js";
import { $, $$, shuffle, toast } from "../dom.js";
import { banner, bar, dot, ring, taskRow } from "../widgets.js";

let revFilter = "";
let revMode = "jour"; // "jour" : fiches dues · "faibles" : fiches vues mais encore fragiles · "erreurs" : carnet d'erreurs
export const setRevMode = (m) => { revMode = m; };

/**
 * Rythme : combien de fiches jamais vues il faut découvrir par jour pour les avoir toutes vues
 * avant la veille de chaque examen (la veille sert à la relecture). Les 4 examens les plus proches.
 */
function paceCard(t0, cartes) {
  const rows = app.M.map((m) => ({ m, ex: examDate(m) })).filter((x) => x.ex && (!revFilter || x.m.id === revFilter))
    .map((x) => ({ ...x, n: daysBetween(t0, x.ex) })).filter((x) => x.n >= 1).sort((a, b) => a.n - b.n).slice(0, 4)
    .map((x) => {
      const all = allCards(app.content, x.m.id), neuves = all.filter((c) => !cardState(cartes, c.k).due).length;
      const jours = Math.max(1, x.n - 1), parJour = Math.ceil(neuves / jours);
      const etat = !all.length ? "" : !neuves ? '<span class="pace-n ok">toutes vues</span>' : '<span class="pace-n"><b>' + parJour + "</b> / jour</span>";
      return all.length ? '<li>' + dot(x.m) + '<span class="pace-m">' + esc(x.m.nom.split(" (")[0]) + '<span class="small muted">' + (neuves ? neuves + " nouvelle" + (neuves > 1 ? "s" : "") + " · " + jours + " jour" + (jours > 1 ? "s" : "") + " avant la veille" : "examen dans " + x.n + " jour" + (x.n > 1 ? "s" : "")) + "</span></span>" + etat + "</li>" : "";
    }).join("");
  return rows ? '<section class="card pace" id="pace"><div class="eyebrow">Ton rythme pour finir à temps</div><p class="small muted" style="margin:4px 0 10px">Nouvelles fiches à découvrir chaque jour pour les avoir toutes vues avant la veille de l\'examen, en plus des fiches à revoir.</p><ul>' + rows + "</ul></section>" : "";
}

export function revisionView() {
  const t0 = app.today(), cartes = app.state.cartes;
  const count = (f) => revMode === "erreurs" ? errorItems(app.content, app.state.plan, f).length : (revMode === "faibles" ? weakCards(app.content, cartes, f) : dueCards(app.content, cartes, t0, f)).length;
  const btn = (id, label) => '<button type="button" aria-pressed="' + (revFilter === id) + '" class="' + (revFilter === id ? "on" : "") + '" data-filter="' + id + '">' + label + "</button>";
  const mbtn = (id, label) => '<button type="button" aria-pressed="' + (revMode === id) + '" class="' + (revMode === id ? "on" : "") + '" data-mode="' + id + '">' + label + "</button>";
  const modes = '<div class="seg seg-wrap" role="group" aria-label="Type de révision" style="margin-bottom:12px">' + mbtn("jour", "À réviser aujourd'hui · " + dueCards(app.content, cartes, t0).length) + mbtn("faibles", "Points faibles · " + weakCards(app.content, cartes).length) + mbtn("erreurs", "Mes erreurs · " + errorItems(app.content, app.state.plan).length) + "</div>";
  const chips = '<div class="seg seg-wrap" role="group" aria-label="Filtrer par matière" style="margin-bottom:22px">' + btn("", "Toutes · " + count("")) +
    app.M.filter((m) => (m.chapitres || []).length).map((m) => btn(m.id, esc(m.nom.split(" ")[0]) + " · " + count(m.id))).join("") + "</div>";
  const lead = revMode === "erreurs"
    ? "Ton carnet d'erreurs : chaque question ratée dans un quiz, un examen blanc ou le Défi éclair arrive ici, les plus ratées d'abord. Réponds juste et elle sort du carnet. C'est là que tu gagnes le plus de points."
    : revMode === "faibles"
    ? "Les fiches que tu as notées « À revoir » ou « Difficile » et pas encore consolidées, les plus fragiles d'abord. Tu peux les revoir maintenant, même si elles ne sont pas encore dues."
    : (() => { const o = orderDue(dueCards(app.content, cartes, t0, revFilter), cartes, app.state.lu, t0); return "Les fiches reviennent au bon moment : plus tu les connais, plus elles s'espacent (1, 2, 4, 8, 16 puis 32 jours), mais jamais au-delà de ton examen : à l'approche de l'épreuve, l'écart se réduit et chaque fiche repasse au plus tard la veille. Ordre de travail : <b>" + o.revoir + " à revoir</b> d'abord, puis <b>" + o.nouvelles + " nouvelles</b> (celles des chapitres déjà lus, puis celles de l'examen le plus proche). Pas besoin de tout faire en un jour : arrête-toi quand tu sens que tu ne retiens plus."; })();
  const html = '<header class="page-head"><div><div class="eyebrow">Répétition espacée</div><h1 class="h-large">Révision du jour</h1><p class="lead">' + lead + "</p></div></header>" +
    modes + chips + '<div id="fc-slot"></div>' + (revMode === "jour" ? paceCard(t0, cartes) : "");
  const bind = () => {
    $$("[data-filter]").forEach((b) => (b.onclick = () => { revFilter = b.dataset.filter; app.render(); }));
    $$("[data-mode]").forEach((b) => (b.onclick = () => { revMode = b.dataset.mode; app.render(); }));
    if (revMode === "erreurs") {
      const errs = errorItems(app.content, app.state.plan, revFilter).map((e) => Object.assign({ _m: e.m.nom + " · " + e.c.titre }, e.q));
      if (!errs.length) $("#fc-slot").innerHTML = '<div class="card empty"><div class="icon-tile" style="background:var(--good-soft);color:var(--good)">' + ic("check") + '</div><p>Aucune erreur dans ton carnet' + (revFilter ? " pour cette matière" : "") + '. Fais un quiz ou un <a href="#defi">Défi éclair</a> : les questions ratées apparaîtront ici.</p></div>';
      else mountQuiz($("#fc-slot"), errs, null, { report: true });
    } else if (revMode === "faibles") mountFlashcards($("#fc-slot"), weakCards(app.content, app.state.cartes, revFilter), { emptyText: "Aucun point faible pour l'instant : les fiches notées « À revoir » ou « Difficile » apparaîtront ici." });
    else mountFlashcards($("#fc-slot"), orderDue(dueCards(app.content, app.state.cartes, app.today(), revFilter), app.state.cartes, app.state.lu, app.today(), shuffle).list, { allCards: allCards(app.content, revFilter), emptyText: "Aucune fiche à réviser aujourd'hui. Les prochaines reviendront automatiquement." });
  };
  return { html, bind };
}

export function examsView() {
  const t0 = app.today();
  const list = app.M.filter(examDate).sort((a, b) => examDate(a) - examDate(b));
  const html = '<header class="page-head"><div><div class="eyebrow">' + esc(app.content.session ? app.content.session.nom : "") + '</div><h1 class="h-large">Examens</h1><p class="lead">Dates, formats et consignes de chaque examen. Pour chaque matière : un examen blanc au format réel et une fiche dernière heure.</p></div></header>' + banner() +
    (list.length ? "" : '<div class="card empty"><p>Aucune date d\'examen enregistrée pour l\'instant.</p></div>') +
    '<div class="timeline">' + list.map((m) => {
      const ex = examDate(m), n = daysBetween(t0, ex), p = subjectProgress(app.state, m), e = m.examen;
      const chip = n < 0 ? '<span class="pill pill-neutral">Passé</span>' : n === 0 ? '<span class="pill pill-bad">Aujourd\'hui</span>' : '<span class="pill ' + (n <= 7 ? "pill-bad" : n <= 21 ? "pill-warn" : "pill-neutral") + '">Dans ' + n + " jour" + (n > 1 ? "s" : "") + "</span>";
      return '<div class="card exam-row' + (n < 0 ? " past" : "") + '"><div class="datebox"><div class="m">' + fmt(ex, { month: "short" }) + '</div><div class="d">' + ex.getDate() + '</div><div class="w">' + fmt(ex, { weekday: "short" }) + " " + fmtTime(ex) + "</div></div>" +
        '<div style="min-width:0"><div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">' + dot(m) + '<a class="h-card" style="color:var(--fg)" href="#m-' + m.id + '">' + esc(m.nom) + "</a></div>" +
        '<div class="meta-row">' + [["exam", e.type], ["clock", e.duree], ["pin", e.lieu]].filter((x) => x[1]).map((x) => "<span>" + ic(x[0]) + esc(x[1]) + "</span>").join("") + "</div>" +
        '<div class="small muted" style="margin-top:6px">Pondération : ' + esc(e.poids || "à préciser") + "</div>" +
        trainLinks(m) +
        ((e.consignes || []).length ? "<details><summary>Consignes (" + e.consignes.length + ")</summary><ul>" + e.consignes.map((x) => "<li>" + esc(x) + "</li>").join("") + "</ul></details>" : "") + "</div>" +
        '<div class="er-right">' + chip + '<div style="width:140px;max-width:100%">' + bar(p, m.couleur) + '</div><span class="small muted tnum">Préparé à ' + Math.round(p * 100) + " %</span></div></div>";
    }).join("") + "</div>" + undatedExams();
  return { html };
}

// Entraînement au format de l'examen : examen blanc, dictée (Expression écrite), fiche dernière heure.
function trainLinks(m) {
  const hasQ = (m.chapitres || []).some((c) => (c.quiz || []).length || (c.questionsExamen || []).length);
  return '<div class="train-links">' + (hasQ ? '<a class="btn btn-sm" href="#epreuve-' + m.id + '">' + ic("exam", 14) + "Examen blanc</a>" : "") +
    (m.examen && /dictée/i.test(m.examen.type || "") ? '<a class="btn btn-sm" href="#dictee">' + ic("pen", 14) + "Dictée</a>" : "") +
    (recitChapter(m) ? '<a class="btn btn-sm" href="#recit-' + m.id + '">' + ic("pen", 14) + "Récit de BD</a>" : "") +
    (analyseChapter(m) ? '<a class="btn btn-sm" href="#analyse-' + m.id + '">' + ic("eye", 14) + "Analyse d'image</a>" : "") +
    '<a class="btn btn-plain btn-sm" href="#flash-' + m.id + '">' + ic("doc", 14) + "Dernière heure</a></div>";
}

// Matières dont l'examen est décrit mais pas encore daté : affichées à part,
// pour que leur format, leurs crédits et leurs consignes restent visibles.
function undatedExams() {
  const has = (e) => e && (e.type || e.duree || e.poids || e.lieu || (e.consignes || []).length);
  const list = app.M.filter((m) => !examDate(m) && has(m.examen));
  if (!list.length) return "";
  return '<h2 class="h-sec" style="margin:32px 0 12px">Date à confirmer</h2><div class="timeline">' + list.map((m) => {
    const e = m.examen, p = subjectProgress(app.state, m);
    const meta = [e.type ? "<span>" + ic("exam") + esc(e.type) + "</span>" : "", e.duree ? "<span>" + ic("clock") + esc(e.duree) + "</span>" : "", e.lieu ? "<span>" + ic("pin") + esc(e.lieu) + "</span>" : "", m.credits ? "<span>" + ic("award") + m.credits + " ECTS</span>" : ""].join("");
    return '<div class="card exam-row"><div class="datebox"><div class="m">date</div><div class="d">?</div><div class="w">' + esc(m.quadrimestre || "") + "</div></div>" +
      '<div style="min-width:0"><div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">' + dot(m) + '<a class="h-card" style="color:var(--fg)" href="#m-' + m.id + '">' + esc(m.nom) + "</a></div>" +
      (meta ? '<div class="meta-row">' + meta + "</div>" : "") +
      (e.poids ? '<div class="small muted" style="margin-top:6px">Pondération : ' + esc(e.poids) + "</div>" : "") +
      trainLinks(m) +
      ((e.consignes || []).length ? "<details><summary>Consignes (" + e.consignes.length + ")</summary><ul>" + e.consignes.map((x) => "<li>" + esc(x) + "</li>").join("") + "</ul></details>" : "") + "</div>" +
      '<div class="er-right"><span class="pill pill-neutral">Date à confirmer</span><div style="width:140px;max-width:100%">' + bar(p, m.couleur) + '</div><span class="small muted tnum">Préparé à ' + Math.round(p * 100) + " %</span></div></div>";
  }).join("") + "</div>";
}

const fmtDur = (n) => (n >= 60 ? Math.floor(n / 60) + " h" + (n % 60 ? " " + String(n % 60).padStart(2, "0") : "") : n + " min");

/** Bilan du planning : chapitres lus en entier ou en lecture de l'essentiel. */
const planStats = (plan) => {
  const st = plan.flatMap((d) => d.tasks).filter((t) => /\|etude\|/.test(t.key));
  return { full: st.filter((t) => !t.quick).length, quick: st.filter((t) => t.quick).length };
};

export function planningView() {
  const t0 = app.today();
  const plan = buildPlan(app.content, app.state, t0);
  const tk = dayKey(t0), tomorrow = dayKey(addDays(t0, 1));
  const total = plan.reduce((a, d) => a + d.tasks.filter((t) => !t.exam).length, 0);
  const done = plan.reduce((a, d) => a + d.tasks.filter((t) => !t.exam && app.state.plan[t.key]).length, 0);
  const h = hoursOf(app.state), ps = planStats(plan), heavy = plan.filter((d) => d.min > h * 60 + 30).length;
  // Ce que changerait une heure de plus par jour.
  const more = HOURS_CHOICES.includes(h + 1) && ps.quick ? planStats(buildPlan(app.content, Object.assign({}, app.state, { plan: Object.assign({}, app.state.plan, { heures: h + 1 }) }), t0)) : null;
  const budget = '<div class="card plan-budget"><div class="recall-head"><div><h2 class="h-card">Mon temps de travail par jour</h2><p class="small muted" style="margin:4px 0 0">Tout compris : cours, quiz, rappels, entraînements et fiches. La veille d\'un examen et le jour même, le planning t\'en demande moins.</p></div></div>' +
    '<div class="seg" role="group" aria-label="Heures de travail par jour" style="margin-top:12px">' + HOURS_CHOICES.map((x) => '<button type="button" class="seg-btn' + (x === h ? " on" : "") + '" data-hours="' + x + '" aria-pressed="' + (x === h) + '">' + x + " h</button>").join("") + "</div>" +
    (ps.full + ps.quick ? '<p class="plan-verdict' + (ps.quick ? " warn" : "") + '" id="plan-verdict">' + (ps.quick
      ? "Avec " + h + " h par jour, il n\'y a pas le temps de tout lire en détail : <b>" + ps.full + " chapitre" + (ps.full > 1 ? "s" : "") + " en entier</b> et <b>" + ps.quick + " en lecture de l\'essentiel</b> (points clés, définitions, astuces et quiz : deux fois plus court)." + (more ? " Avec " + (h + 1) + " h : " + more.full + " chapitres en entier." : "")
      : "Avec " + h + " h par jour, tous les chapitres (" + ps.full + ") sont lus en entier, avec du temps pour réviser.") +
      (heavy ? " <b>" + heavy + " journée" + (heavy > 1 ? "s dépassent" : " dépasse") + " quand même " + h + " h</b> : rattrape dès que tu peux, ou choisis plus d\'heures." : "") + "</p>" : "") + "</div>";
  const html = '<header class="page-head"><div><div class="eyebrow">Généré automatiquement</div><h1 class="h-large">Planning de révision</h1><p class="lead">Les matières passent dans l\'ordre des examens, deux à la fois au plus, pour finir chaque première lecture 3 jours avant l\'examen. Le lendemain d\'un chapitre : rappel de mémoire. Chaque jour : fiches, et les entraînements au format de l\'examen (dictée, analyse d\'image, récit, questions du syllabus, dates). J-2 : toutes les fiches ; J-1 : examen blanc ; jour J : fiche dernière heure. Le planning se recalcule avec ta progression. <a href="#methode">Pourquoi cette méthode ?</a></p></div>' +
    '<div class="card" style="padding:16px 20px;display:flex;align-items:center;gap:14px">' + ring(total ? done / total : 0, 52, 6, "var(--good)", '<span class="small" style="font-weight:600">' + (total ? Math.round((done / total) * 100) : 0) + "%</span>") + '<div><b class="tnum">' + done + " / " + total + '</b><div class="small muted">tâches faites</div></div></div></header>' +
    (plan.length ? budget : "") +
    (plan.length ? '<div class="card ics-card" id="ics-card"><div class="recall-head"><div><h2 class="h-card">Ajouter le planning à mon agenda</h2><p class="small muted" style="margin:4px 0 0">Un fichier .ics avec une séance de révision par jour (et la liste des tâches) et tes examens, avec rappels. Ouvre-le sur ton téléphone ou importe-le dans Google Agenda, Outlook ou Calendrier. Si ton planning change, télécharge-le à nouveau.</p></div></div>' +
      '<div class="ics-row"><label class="small" for="ics-hour">Heure de début des révisions</label><select class="input" id="ics-hour" style="width:auto">' + [8, 9, 10, 13, 14, 15, 17, 19].map((h) => '<option value="' + h + '"' + (h === 9 ? " selected" : "") + ">" + h + " h</option>").join("") + '</select><button class="btn" id="ics-dl" type="button">' + ic("calendar", 16) + "Télécharger (.ics)</button></div></div>" : "") +
    '<div class="card">' + (plan.length ? plan.map((d) => {
      const isT = d.k === tk;
      return '<div class="plan-day' + (isT ? " is-today" : "") + '"><div class="pd-date">' + (isT ? "Aujourd'hui" : d.k === tomorrow ? "Demain" : cap(fmt(d.d, { weekday: "long" }))) + "<small>" + fmt(d.d, { day: "numeric", month: "long" }) + "</small>" + (d.min ? '<small class="tnum">≈ ' + fmtDur(d.min) + "</small>" : "") + (d.min > h * 60 + 30 ? '<small class="pill pill-warn">Journée chargée</small>' : "") +
        (d.tasks.some((t) => t.exam) ? "" : '<button type="button" class="btn btn-plain btn-sm pd-off" data-off="' + d.k + '" aria-pressed="' + !!d.off + '">' + (d.off ? "Je travaille ce jour-là" : "Jour off") + "</button>") + '</div><div class="task-list" style="min-width:0">' +
        (d.off ? '<div class="pd-offnote small muted">Jour off : le travail de ce jour est réparti sur les autres jours.' + (d.tasks.some((t) => !t.exam) ? " Seule la préparation de l\'examen du lendemain reste ici." : "") + "</div>" : "") +
        d.tasks.map((t) => t.exam ? '<div class="exam-flag">' + ic("exam", 18) + esc(t.titre) + '<span style="font-weight:400;margin-left:auto">' + esc(t.sub) + "</span></div>" : taskRow(t)).join("") + "</div></div>";
    }).join("") : '<div class="empty"><p>Aucun examen à venir.</p></div>') + "</div>";
  const bind = () => {
    $$("[data-off]").forEach((x) => (x.onclick = () => {
      const k = "off|" + x.dataset.off, on = !app.state.plan[k];
      if (on) app.state.plan[k] = true; else Reflect.deleteProperty(app.state.plan, k);
      app.save();
      app.render();
      toast(on ? "Jour off : le planning est réparti sur les autres jours" : "Ce jour revient dans le planning");
    }));
    $$("[data-hours]").forEach((x) => (x.onclick = () => {
      app.state.plan.heures = +x.dataset.hours;
      app.save();
      app.render();
      toast("Planning recalculé pour " + x.dataset.hours + " h par jour");
    }));
    const b = $("#ics-dl");
    if (!b) return;
    b.onclick = () => {
      try {
        const url = /^https?:/.test(location.protocol) ? location.origin + location.pathname : "";
        const txt = buildIcs(plan, { hour: parseInt($("#ics-hour").value, 10), now: new Date(), url });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(new Blob([txt], { type: "text/calendar;charset=utf-8" }));
        a.download = icsFileName(t0);
        document.body.appendChild(a); a.click(); a.remove();
        toast("Fichier d'agenda téléchargé : ouvre-le pour l'ajouter");
      } catch (e) { toast("Téléchargement impossible ici."); }
    };
  };
  return { html, bind };
}
