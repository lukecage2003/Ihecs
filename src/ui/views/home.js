// Tableau de bord.

import { cap, daysBetween, dayKey, examDate, fmt, fmtLong, fmtTime, startOfDay } from "../../core/dates.js";
import { esc, safeColor } from "../../core/html.js";
import { ic } from "../../core/icons.js";
import { lastWeek, streak } from "../../domain/activity.js";
import { gameProfile } from "../../domain/gamify.js";
import { buildPlan } from "../../domain/planner.js";
import { overall, subjectProgress } from "../../domain/progress.js";
import { dueCards, orderDue, weakCards } from "../../domain/srs.js";
import { journeeOf } from "../../domain/journee.js";
import { setRevMode } from "./study.js";
import { app } from "../app.js";
import { renderTimer } from "../components/timer.js";
import { banner, bar, heroColors, ring, sortByExam, statTile, taskRow, tile } from "../widgets.js";

export function homeView() {
  const st = app.state;
  const o = overall(app.content, st);
  const t0 = app.today();
  const upcoming = app.M.filter((m) => examDate(m) && startOfDay(examDate(m)) >= t0).sort((a, b) => examDate(a) - examDate(b));
  const next = upcoming[0];
  const hour = app.now().getHours();
  const hello = (hour < 5 ? "Bonne nuit" : hour < 18 ? "Bonjour" : "Bonsoir") + (st.prenom ? " " + esc(st.prenom) : "");
  const dueList = dueCards(app.content, st.cartes, t0);
  const due = dueList.length;
  const split = orderDue(dueList, st.cartes, st.lu, t0);
  const plan = buildPlan(app.content, st, t0);
  const todayPlan = (plan.find((d) => d.k === dayKey(t0)) || { tasks: [] }).tasks.filter((x) => !x.exam);
  const str = streak(st.journal || {}, t0);

  let hero;
  if (next) {
    const ex = examDate(next), n = daysBetween(t0, ex);
    const ready = subjectProgress(st, next);
    const hc = heroColors(safeColor(next.couleur));
    hero = '<div class="hero-exam" style="--hero-a:' + hc.a + ";--hero-b:" + hc.b + '">' +
      '<div><div class="eyebrow">Prochain examen</div><h2 class="h-exam">' + esc(next.nom) + '</h2><div class="meta">' + cap(fmtLong(ex)) + " à " + fmtTime(ex) + " · " + esc(next.examen.type || "") + "</div></div>" +
      '<div class="countdown"><div><div class="num">' + (n === 0 ? "Auj." : n) + '</div><div class="unit">' + (n === 0 ? "c'est aujourd'hui" : n === 1 ? "jour restant" : "jours restants") + '</div></div><div><div class="num">' + Math.round(ready * 100) + '<span style="font-size:.45em">%</span></div><div class="unit">préparé</div></div>' +
      '<a class="btn" href="#m-' + next.id + '" style="margin-left:auto">Réviser ' + ic("chev", 16) + "</a></div></div>";
  } else {
    hero = '<div class="hero-exam"><div><div class="eyebrow">Examens</div><h2 class="h-exam">Aucun examen à venir</h2><div class="meta">Aucune date d\'examen n\'est enregistrée.</div></div></div>';
  }

  const subjects = sortByExam(app.M, t0).map((m) => {
    const p = subjectProgress(st, m), ex = examDate(m), n = ex ? daysBetween(t0, ex) : null;
    const chip = n == null ? "" : n < 0 ? '<span class="pill pill-neutral">Passé</span>' : n <= 7 ? '<span class="pill pill-bad">J-' + n + "</span>" : n <= 21 ? '<span class="pill pill-warn">J-' + n + "</span>" : '<span class="pill pill-neutral">J-' + n + "</span>";
    const nch = (m.chapitres || []).length;
    return '<a class="card subject-card' + (n != null && n < 0 ? " is-past" : "") + '" href="#m-' + m.id + '"><div class="top">' + tile(m) + chip + '</div><div><div class="name">' + esc(m.nom) + '</div><div class="prof">' + esc([m.prof, m.credits ? m.credits + " ECTS" : ""].filter(Boolean).join(" · ")) + "</div></div>" + bar(p, m.couleur) +
      '<div class="foot"><span>' + (nch ? nch + " chapitre" + (nch > 1 ? "s" : "") : "Cours à ajouter") + '</span><span class="tnum">' + Math.round(p * 100) + " %</span></div></a>";
  }).join("");

  const week = lastWeek(st.journal || {}, t0);
  const max = Math.max(5, ...week.map((w) => w.v));
  const weekHtml = '<div class="week" role="img" aria-label="Activité des 7 derniers jours : ' + week.map((w) => w.v).join(", ") + '">' + week.map((w) => '<div class="col' + (w.today ? " today" : "") + '"><span class="v">' + (w.v || "") + '</span><div class="b' + (w.v ? "" : " zero") + '" style="height:' + Math.max(3, (w.v / max) * 82) + '%"></div><span class="lbl">' + cap(fmt(w.d, { weekday: "narrow" })) + "</span></div>").join("") + "</div>";

  const todo = todayPlan.filter((x) => !st.plan[x.key]);
  const doneN = todayPlan.length - todo.length;
  const leftMin = todo.reduce((a, x) => a + (x.min || 0), 0);
  const dur = (n) => (n >= 60 ? Math.floor(n / 60) + "\u00a0h" + (n % 60 ? "\u00a0" + String(n % 60).padStart(2, "0") : "") : n + "\u00a0min");
  const nextT = todo[0];
  const mission = !todayPlan.length ? "" :
    '<section class="card mission" aria-labelledby="mission-title"><div class="mission-head"><div><div class="eyebrow">Ta mission du jour</div><h2 class="h-sec" id="mission-title">' +
    (todo.length ? todo.length + " tâche" + (todo.length > 1 ? "s" : "") + " · <span class=\"nowrap\">≈\u00a0" + dur(leftMin) + "</span> restantes" : "Mission accomplie pour aujourd'hui") + "</h2></div>" +
    ring(todayPlan.length ? doneN / todayPlan.length : 0, 56, 6, "var(--good)", '<span class="small tnum" style="font-weight:600">' + doneN + "/" + todayPlan.length + "</span>") + "</div>" +
    (nextT ? '<div class="mission-next"><div class="mn-label">' + ic("play", 14) + 'À faire maintenant</div><div class="mn-body"><span class="dot" style="background:' + safeColor(nextT.m.couleur) + '"></span><div class="mn-tx"><div class="mn-title">' + esc(nextT.titre) + '</div><div class="small muted">' + esc(nextT.sub || "") + (nextT.min ? " · " + nextT.min + " min" : "") + "</div></div>" +
      (nextT.href ? '<a class="btn" href="' + nextT.href + '">Commencer ' + ic("chev", 16) + "</a>" : "") + "</div></div>" +
      (todo.length > 1 ? '<div class="task-list">' + todo.slice(1, 5).map(taskRow).join("") + "</div>" : "") +
      '<div class="mission-foot"><a href="#planning">' + (todo.length > 5 ? "+ " + (todo.length - 5) + " autres tâches · " : "") + 'Tout le planning</a><span class="mission-links"><a href="#jeux">Lassé ? Change de format</a><a href="#methode">Comment travailler ?</a></span></div>'
      : '<p class="muted" style="margin:8px 0 0">Bravo. Si tu as encore de l\'énergie : <a href="#revision">tes points faibles</a>, puis repos.</p>') + "</section>";

  // Le soir : revoir les fiches fragiles juste avant de dormir (Mazza et al., 2016).
  const nWeak = hour >= 19 ? weakCards(app.content, st.cartes).length : 0;
  const soir = nWeak ? '<section class="card soir" id="soir"><div class="soir-ico">' + ic("clock", 20) + '</div><div><div class="eyebrow">Avant de dormir · 10 min</div><p style="margin:4px 0 8px">Revois tes <b>' + nWeak + " fiche" + (nWeak > 1 ? "s" : "") + " fragile" + (nWeak > 1 ? "s" : "") + "</b>, puis dors : le sommeil fixe ce que tu viens de revoir. Demain matin, elles reviennent dans les fiches du jour.</p>" +
    '<a class="btn btn-sm" href="#revision" data-soir>' + ic("cards", 14) + "Mes points faibles</a></div></section>" : "";
  const g = gameProfile(app.content, st, t0);
  const got = g.badges.filter((b) => b.got).length;
  const journee = app.M.some(journeeOf) ? '<a class="card jr-cta" href="#journee">' + ic("target", 22) + '<span><b>Réussir en une journée</b><span class="small muted">Une page par examen : quoi faire, dans quel ordre, quoi savoir expliquer.</span></span>' + ic("chev", 16) + "</a>" : "";
  const quick = '<section class="quick" aria-label="Accès rapides">' +
    '<a class="quick-card q-defi" href="#jeux"><span class="quick-ico">' + ic("flame", 22) + '</span><span><b>Jeux</b><span class="small">Défi, Associer, Vrai ou faux…</span></span>' + ic("chev", 16) + "</a>" +
    '<a class="quick-card q-pdf" href="#telecharger"><span class="quick-ico">' + ic("doc", 22) + '</span><span><b>Fiches PDF</b><span class="small">Télécharger et partager</span></span>' + ic("chev", 16) + "</a>" +
    '<a class="quick-card q-frise" href="#frise"><span class="quick-ico">' + ic("clock", 22) + '</span><span><b>Frise des dates</b><span class="small">Les dates par cœur, en jouant</span></span>' + ic("chev", 16) + "</a>" +
    '<a class="quick-card q-memo" href="#methode"><span class="quick-ico">' + ic("brain", 22) + '</span><span><b>Mémoriser vite</b><span class="small">Les techniques qui marchent</span></span>' + ic("chev", 16) + "</a></section>";
  const game = '<section class="section card game" aria-labelledby="game-title"><div class="game-top"><div class="game-lvl">' +
    ring(g.ratio, 84, 8, "#ff9f0a", '<div class="game-lvl-n">' + g.level + '</div><div class="small muted">niveau</div>') +
    '<div><div class="eyebrow">Ta progression</div><h2 class="h-sec" id="game-title">' + esc(g.title) + ' · <span class="tnum">' + g.xp + ' XP</span></h2><p class="small muted" style="margin:4px 0 0">Encore <b class="tnum">' + (g.need - g.into) + " XP</b> pour le niveau " + (g.level + 1) + ". Gagne de l'XP en lisant (+20), en maîtrisant des fiches (+3), en réussissant les quiz, les questions d'examen (+15) et en révisant chaque jour (+10).</p></div></div>" +
    '<div class="badges-head"><h3 class="h-card">Badges</h3><span class="small muted tnum">' + got + " / " + g.badges.length + '</span></div><div class="badges">' +
    g.badges.map((b) => '<div class="badge-it' + (b.got ? " got" : "") + '" title="' + esc(b.desc) + '"><span class="badge-ico">' + ic(b.icon, 18) + '</span><span class="badge-t">' + esc(b.titre) + '</span><span class="badge-d">' + esc(b.desc) + "</span></div>").join("") + "</div></section>";

  const emptyReal = app.workspace.kind === "real" && !app.M.length
    ? '<div class="card empty" style="margin-bottom:16px"><div class="icon-tile" style="background:var(--good-soft);color:var(--good)">' + ic("check") + '</div><h2 class="h-sec">Ton espace est prêt</h2><p>Il est enregistré dans ton dossier Google Drive « ' + esc(app.workspace.folderName || "") + " ». Il est vide pour l'instant, sans aucun cours d'exemple. Ajoute tes cours avec un fichier de cours préparé avec Claude.</p><a class=\"btn\" href=\"#importer\">Importer mes cours</a></div>"
    : "";
  const html = banner() +
    '<header class="page-head"><div><div class="eyebrow">' + cap(fmtLong(app.now())) + '</div><h1 class="h-large">' + hello + "</h1></div></header>" + emptyReal +
    mission + soir + journee + quick + '<section class="hero">' + hero +
    '<div class="card overall"><div class="h-card">Progression globale</div><div class="overall-top">' + ring(o.p, 132, 14, "var(--accent)", '<div style="font-size:30px;font-weight:700;letter-spacing:-.03em">' + Math.round(o.p * 100) + '%</div><div class="small muted">global</div>') +
    '<div class="legend"><div><i style="background:var(--accent)"></i>' + o.lu + "/" + o.chapters + ' chapitres lus</div><div><i style="background:var(--good)"></i>' + o.mast + "/" + o.cards + ' fiches maîtrisées</div><div><i style="background:var(--warn)"></i>' + o.done + "/" + o.chapters + " chapitres maîtrisés</div></div></div>" +
    '<a class="btn btn-ghost" href="#revision">' + ic("cards", 16) + (due ? "Réviser mes fiches" : "Toutes les fiches sont à jour") + "</a></div></section>" +
    '<section class="grid g-4 section" style="margin-top:16px">' +
    statTile("cards", "var(--accent)", "Fiches à revoir", split.revoir, "", '<span class="small muted">+ ' + split.nouvelles + ' nouvelles · <a href="#revision">Commencer</a></span>') +
    statTile("flame", "#ff9f0a", "Série", str, str > 1 ? "jours" : "jour", '<span class="small muted">Révise chaque jour</span>') +
    statTile("target", "var(--good)", "Chapitres maîtrisés", o.done, "/ " + o.chapters, '<span class="small muted">Au moins 85 %</span>') +
    statTile("timer", "#bf5af2", "Temps de focus", Math.round(st.focus.min || 0), "min", '<span class="small muted">Au total</span>') +
    "</section>" +
    game +
    '<section class="section"><div class="section-head"><h2 class="h-sec">Mes matières</h2><a href="#examens">Voir les examens</a></div><div class="grid g-auto">' + subjects + "</div></section>" +
    '<section class="section grid g-3">' +
    '<div class="card" style="grid-column:span 2;min-width:0"><div class="section-head" style="margin-bottom:0"><h2 class="h-card">Activité des 7 derniers jours</h2><span class="small muted">Fiches et questions travaillées</span></div>' + weekHtml + "</div>" +
    '<div class="card"><h2 class="h-card">Focus</h2><p class="small muted" style="margin:4px 0 14px">25 minutes sans téléphone, puis 5 minutes de pause.</p><div id="focus-slot"></div></div>' +
    "</section>";
  return { html, bind: () => { const a = document.querySelector("[data-soir]"); if (a) a.onclick = () => setRevMode("faibles"); renderTimer(); } };
}
