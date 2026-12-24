// Page Méthode : comment tout apprendre en deux semaines, avec des techniques
// dont l'efficacité est bien établie par la recherche en psychologie cognitive.

import { cap, daysBetween, examDate, fmt, fmtTime, startOfDay, addDays } from "../../core/dates.js";
import { esc } from "../../core/html.js";
import { ic } from "../../core/icons.js";
import { subjectProgress } from "../../domain/progress.js";
import { examFormat } from "../../domain/mock.js";
import { findChapter } from "../../domain/ateliers.js";
import { app } from "../app.js";
import { dot } from "../widgets.js";

const TECHNIQUES = [
  ["Pratique de récupération", "Se forcer à retrouver l'info de mémoire (fiches, quiz, rappel écrit) au lieu de relire. C'est la technique la plus efficace connue.", "Fiches (réponds avant de retourner), Quiz, Rappel de mémoire dans « L'essentiel », Examen blanc."],
  ["Répétition espacée", "Revoir juste avant d'oublier, à intervalles de plus en plus longs. Bien plus efficace que tout réviser en une fois.", "Révision du jour : les fiches reviennent après 1, 2, 4, 8, 16 puis 32 jours."],
  ["Pratique entrelacée", "Mélanger plusieurs matières ou chapitres dans une même journée. Plus dur sur le moment, mais on retient mieux et on apprend à reconnaître les questions.", "Le planning mène deux matières de front, chapitre par chapitre ; les fiches du jour sont mélangées."],
  ["Interrogation élaborative", "En lisant, se demander « pourquoi ? » et « comment ça se relie à ce que je sais ? ».", "Lecture du résumé : pose-toi une question à chaque titre."],
  ["Technique Feynman", "Expliquer le chapitre à voix haute, avec des mots simples, comme à un ami. Là où tu bloques, c'est ce que tu ne sais pas encore.", "Après le rappel de mémoire, explique à voix haute les points non cochés."],
  ["Blocs de concentration (Pomodoro)", "25 à 50 minutes de travail sans téléphone, puis 5 à 10 minutes de pause.", "Minuteur Focus du tableau de bord."],
  ["Sommeil", "La mémoire se consolide pendant le sommeil. Une nuit blanche fait perdre plus qu'elle ne fait gagner.", "Le planning garde les deux derniers jours avant chaque examen pour réviser, pas pour découvrir."],
  ["Pré-test", "Essayer de répondre aux questions d'un chapitre avant de le lire. On se trompe, mais on retient ensuite mieux les bonnes réponses que si on avait seulement lu plus longtemps.", "Séance guidée, étape 1 : trois questions du quiz avant la lecture."],
  ["Réapprentissage successif", "Se tester jusqu'à une bonne réponse, puis recommencer d'autres jours. Trois séances espacées valent bien plus que trois bonnes réponses le même jour.", "Révision du jour : une fiche ratée revient le lendemain, une fiche sue revient de plus en plus tard."],
  ["Espacer selon la date d'examen", "L'écart idéal entre deux révisions dépend du temps qui reste : environ un quart à un tiers du délai avant l'épreuve. Avec 12 jours, revoir une notion tous les 3 à 4 jours vaut mieux que tous les jours ou une seule fois.", "Les fiches s'espacent, mais jamais au-delà de ton examen : chaque fiche repasse au plus tard la veille."],
  ["Revoir le soir, dormir, revoir le matin", "Revoir ce qui est fragile juste avant de dormir, puis le reprendre le lendemain : on oublie beaucoup moins, et le réapprentissage du matin est plus rapide.", "Accueil, le soir : « Avant de dormir · 10 min » (tes points faibles). Le matin : les fiches du jour."],
  ["Mélanger, mais pas tout", "Alterner des notions proches qu'on confond (deux théories, deux auteurs) aide à les distinguer. Pour une liste de mots ou la première lecture d'un texte, mieux vaut un chapitre à la fois.", "Fiches à revoir et QCM blanc mélangés ; les nouvelles fiches et la séance guidée gardent l'ordre du chapitre."],
  ["Écrire ses inquiétudes avant l'examen", "10 minutes juste avant l'examen pour écrire ce qui te stresse : chez les élèves anxieux, cela a amélioré la note (le stress occupe moins la mémoire).", "Fiche dernière heure et « Le jour J » ci-dessous."]
];

// Les 5 règles pour partir de zéro, avec l'endroit du site qui les applique.
const REGLES = [
  ["target", "Teste-toi avant de te sentir prêt", "Lis une partie, ferme, redis ou écris ce que tu sais. C'est l'effort de te souvenir qui fait retenir : relire et surligner donnent l'impression de savoir, sans plus.", "#revision", "Fiches du jour"],
  ["calendar", "Espace : demain, dans 3 jours, dans 7 jours", "Revoir une notion juste avant de l'oublier la fait durer de plus en plus longtemps. Bourrer la veille, c'est oublier la semaine d'après.", "#planning", "Mon planning"],
  ["eye", "Demande-toi « pourquoi ? » et trouve un exemple", "Une notion reliée à une cause, un exemple ou l'actualité tient bien mieux qu'une phrase isolée.", "#matieres", "Mes cours"],
  ["mic", "Explique à voix haute", "Comme à un ami qui n'y connaît rien, sans notes. Là où tu bloques, c'est ce que tu ne sais pas encore : relis seulement ce passage.", "#matieres", "Entraînement à l'oral (page d'une matière)"],
  ["clock", "Dors 8 heures", "C'est pendant le sommeil que la mémoire se fixe. Une nuit blanche fait perdre une partie de ce que tu as appris dans la journée.", "#planning", "Jours off et heures par jour"]
];

// Sources des techniques (recherche en psychologie cognitive).
const SOURCES = [
  ["Dunlosky et al. (2013), synthèse de 10 techniques : le test de soi et la pratique espacée sont les plus utiles ; relire, surligner et résumer, les moins utiles", "https://www.psychologicalscience.org/news/releases/which-study-strategies-make-the-grade.html"],
  ["Méta-analyse des 10 techniques (2021, 242 études) : mêmes conclusions", "https://www.doi.org/10.3389/feduc.2021.581216"],
  ["Richland, Kornell et Kao (2009) : l'effet du pré-test", "https://pubmed.ncbi.nlm.nih.gov/19751074/"],
  ["Dunlosky, Rawson et al. (2022) : le réapprentissage successif", "https://journals.sagepub.com/doi/full/10.1177/09637214221100484"],
  ["Ramirez et Beilock (2011, Science) : écrire ses inquiétudes avant un examen", "https://pubmed.ncbi.nlm.nih.gov/21233387/"],
  ["Cepeda et al. (2008) : l'écart idéal entre deux révisions dépend du délai avant l'examen", "https://pubmed.ncbi.nlm.nih.gov/19076480/"],
  ["Mazza et al. (2016) : le sommeil entre deux séances fait réapprendre plus vite et oublier moins", "https://www.psychologicalscience.org/news/releases/sleep-makes-relearning-faster-and-longer-lasting.html"],
  ["Brunmair et Richter (2019), méta-analyse : mélanger aide pour les notions proches, pas pour les listes de mots ni les textes", "https://pubmed.ncbi.nlm.nih.gov/31556629/"]
];

const MEMO = [
  ["search", "Un mot que tu ne comprends pas ? D'abord le comprendre", "On retient mal ce qu'on ne comprend pas. Touche le mot souligné dans le cours (ou cherche-le dans le Lexique), redis la définition avec tes mots, puis trouve un exemple à toi.", "« Booléen » : une valeur qui ne peut être que vrai ou faux, comme un interrupteur allumé ou éteint."],
  ["pen", "Acronymes et phrases-clés", "Prends la première lettre de chaque élément d'une liste et fabrique un mot ou une phrase absurde. Plus c'est drôle, mieux ça colle.", "les causes de 14-18 : « Nos Rivaux Arment Tous leurs Alliés » (nationalismes, rivalités, armements, territoires, alliances)."],
  ["home", "Palais de mémoire", "Imagine un trajet que tu connais par cœur (ta maison). Pose chaque élément à retenir dans une pièce, avec une image frappante. Pour réciter, refais le trajet.", "les dates d'histoire : 1789 dans l'entrée, 1815 dans la cuisine…"],
  ["eye", "Images mentales et double codage", "Associe chaque notion à une image ou un petit schéma. Mot + image = deux chemins vers le souvenir.", "le roseau pensant de Pascal : un roseau qui plie mais réfléchit."],
  ["cards", "Découper en blocs (chunking)", "La mémoire immédiate tient environ 4 à 7 éléments. Regroupe : une liste de 66 dates = 11 blocs de 6, par période.", "1989 · 1990 · 1991 : la fin de la guerre froide en un seul bloc."],
  ["mic", "S'enseigner à voix haute", "Explique le chapitre comme à un ami, sans notes (technique Feynman). Ce que tu n'arrives pas à dire, tu ne le sais pas encore.", "utilise « Écouter le résumé », puis redis-le avec tes mots."],
  ["calendar", "Répéter : 1 jour, 3 jours, 7 jours", "Revois une notion le lendemain, puis 3 jours après, puis une semaine après. Chaque rappel réussi fait durer le souvenir plus longtemps.", "c'est ce que fait la Révision du jour avec tes fiches."],
  ["timer", "Se tester sous pression (en jouant)", "Le Défi éclair et le texte à trous obligent à retrouver l'info vite : c'est de la pratique de récupération, en plus ludique.", "60 secondes, combo ×5 : bats ton record chaque soir."],
  ["clock", "Les dates : frise et ordre", "Place les dates les unes par rapport aux autres plutôt que de les apprendre isolées : on retient mieux une histoire qu'une liste.", "Frise des dates : remets 5 événements dans l'ordre, puis retrouve la date exacte."],
  ["check", "Le carnet d'erreurs", "Tes erreurs sont tes meilleures fiches : retravaille d'abord ce que tu as raté, jusqu'à ce que ce soit juste.", "Révision › Mes erreurs : chaque question ratée y revient jusqu'à la bonne réponse."]
];

const PIEGES = [
  "Relire et surligner : ça donne l'impression de savoir (le texte paraît familier), mais on retient peu. Ferme le cours et teste-toi.",
  "Tout faire la veille : on oublie très vite ce qu'on bourre en une fois. Le planning étale le travail.",
  "Noter « Bien » une fiche à moitié sue : sois honnête, sinon elle ne reviendra pas assez souvent.",
  "Le téléphone à côté : même retourné, il coupe la concentration. Mets-le dans une autre pièce pendant un bloc.",
  "Travailler une seule matière toute la journée : alterne deux matières, comme le planning."
];

// Règles officielles des examens (Règlements académiques IHECS 2025-2026, dernière version publiée en ligne).
const REGLEMENT_URL = "https://www.ihecs.be/sites/default/files/uploads/docs/2025-2026/ihecs_reglement_2025-2026_pagesbd.pdf";
const JOUR_J = [
  ["Carte d'étudiant", "Sois à l'heure dans ton local avec ta carte d'étudiant. Sans carte (ni carte d'identité), l'enseignant peut refuser de te faire passer l'examen."],
  ["Retard", "Un retard n'est accepté qu'en cas de force majeure, et seulement si personne n'a encore quitté la salle. Tu n'as pas de temps en plus."],
  ["Téléphone et montre", "Tes affaires vont à l'avant de la salle. Aucun appareil sur toi, même éteint (GSM, montre connectée, oreillettes) : c'est considéré comme une tentative de fraude. La tricherie avérée donne 0/20."],
  ["QCM", "Lis la feuille de consignes : des points négatifs sont possibles en cas de mauvaise réponse. Écris nom, prénom, matricule et numéro du questionnaire sur la feuille de réponses, sinon c'est « pas présenté » (0/20)."],
  ["Sortir", "Tu ne peux pas partir avant 15 minutes, ni sans avoir remis ta copie."],
  ["Absence", "Ne pas se présenter = « PP » (pas présenté) et l'unité n'est pas validée. Avec un motif légitime, préviens vite : l'examen peut être déplacé dans la même session si c'est possible."],
  ["Réussite", "Tout est noté sur 20, la réussite est à 10/20. Dans une même unité (UE), les activités se compensent sauf exception prévue dans la fiche UE : c'est le total de l'unité qui doit atteindre 10/20."],
  ["Si ça rate en janvier", "En bloc 1, une unité du 1er quadrimestre ratée en janvier peut être représentée en juin et en août-septembre. Seule la dernière note compte. Le relevé de janvier est provisoire."],
  ["Après", "Va à la consultation des copies : c'est fait pour comprendre tes erreurs et en parler avec l'enseignant."]
];

/** Ce qu'il faut savoir par cœur dans une matière, d'après son contenu et son format d'examen. */
function byHeart(m) {
  const ch = m.chapitres || [], f = examFormat(m);
  const dates = ch.find((c) => /dates/i.test(c.titre || "") && (c.quiz || []).length >= 20);
  const marge = ch.flatMap((c) => (c.questionsExamen || []).filter((q) => q.marge).map(() => c));
  if (dates) return { m, txt: "Les <b>" + dates.quiz.length + " dates</b> : 10 minutes par jour, regroupées par période, racontées comme une histoire (la cause, puis la suite). Puis la compréhension des chapitres pour les questions ouvertes.", href: "#frise", cta: "Frise des dates" };
  if (marge.length) return { m, txt: "Les <b>" + marge.length + " questions officielles du syllabus</b> : pour chacune, un squelette de 5 mots-clés, récité puis rédigé sans le cours.", href: "#c-" + m.id + "-" + marge[0].id + "-examen", cta: "Première question" };
  if (f.dictee) return { m, txt: "Les <b>règles d'orthographe et d'accord</b> : une dictée par jour, et note tes fautes. Ce sont toujours les mêmes : ce sont elles qu'il faut travailler.", href: "#dictee", cta: "Faire une dictée" };
  if (f.image && findChapter(m, /croix d'analyse/i)) return { m, txt: "Le <b>vocabulaire de l'image</b> (iconicité, figures de rhétorique, Gestalt…) : reconnais-le sur de vraies pubs, et entraîne-toi à l'analyse chronométrée.", href: "#analyse-" + m.id, cta: "Analyse d'image" };
  return { m, txt: "Pour chaque notion : <b>une définition, un auteur, un exemple</b>. C'est ce que demandent les questions ouvertes.", href: "#m-" + m.id, cta: "Le cours" };
}

export function methodeView() {
  const t0 = app.today();
  const upcoming = app.M.filter((m) => examDate(m) && startOfDay(examDate(m)) >= t0).sort((a, b) => examDate(a) - examDate(b));
  const cal = upcoming.length ? '<div class="methode-scroll"><table class="methode-table"><thead><tr><th>Matière</th><th>Examen</th><th>Jours restants</th><th>Première lecture finie le</th><th>Préparé</th></tr></thead><tbody>' +
    upcoming.map((m) => {
      const ex = examDate(m), n = daysBetween(t0, ex), fin = addDays(startOfDay(ex), -3);
      return "<tr><td>" + dot(m) + ' <a href="#m-' + m.id + '">' + esc(m.nom) + "</a></td><td>" + cap(fmt(ex, { weekday: "short", day: "numeric", month: "short" })) + " · " + fmtTime(ex) + '</td><td class="tnum">' + n + "</td><td>" + (fin >= t0 ? cap(fmt(fin, { weekday: "short", day: "numeric", month: "short" })) : "dès que possible") + '</td><td class="tnum">' + Math.round(subjectProgress(app.state, m) * 100) + " %</td></tr>";
    }).join("") + "</tbody></table></div>" : '<p class="muted">Aucun examen daté à venir.</p>';

  // Séance guidée : le premier chapitre pas encore lu de l'examen le plus proche.
  let guideLink = null;
  for (const m of upcoming) {
    const c = (m.chapitres || []).find((x) => !(app.state.lu && app.state.lu[m.id + "|" + x.id]));
    if (c) { guideLink = { href: "#guide-" + m.id + "-" + c.id, titre: m.nom + " · " + c.titre }; break; }
  }
  const coeur = upcoming.map((m) => byHeart(m)).filter(Boolean);
  const html = '<header class="page-head"><div><div class="eyebrow">Méthode</div><h1 class="h-large">Tout apprendre en deux semaines</h1><p class="lead">Partir de zéro et tout connaître, c\'est possible si tu travailles <b>tous les jours</b> avec les bonnes techniques. Le site fait le planning ; toi, tu suis la journée type et tu te testes au lieu de relire.</p></div></header>' +
    '<section class="section card" id="regles"><h2 class="h-sec" style="margin-bottom:12px">' + ic("brain", 20) + " Partir de zéro : les 5 règles qui comptent le plus</h2><div class=\"regles\">" +
    REGLES.map((r, i) => '<div class="regle"><span class="regle-n">' + (i + 1) + '</span><div><b>' + esc(r[1]) + "</b><p>" + esc(r[2]) + '</p><a class="small" href="' + r[3] + '">' + esc(r[4]) + " →</a></div></div>").join("") + "</div></section>" +
    (coeur.length ? '<section class="section card" id="par-coeur"><h2 class="h-sec" style="margin-bottom:6px">' + ic("target", 20) + " Ce qu'il faut savoir par cœur, matière par matière</h2><p class=\"small muted\" style=\"margin:0 0 12px\">D'après le contenu de tes cours et le format de chaque examen.</p><div class=\"coeur\">" +
      coeur.map((x) => '<div class="coeur-item">' + dot(x.m) + '<div><b>' + esc(x.m.nom) + "</b><p>" + x.txt + '</p><a class="small" href="' + x.href + '">' + esc(x.cta) + " →</a></div></div>").join("") + "</div></section>" : "") +
    '<section class="section card"><div class="section-head"><h2 class="h-sec">' + ic("calendar", 20) + " Ton calendrier</h2><a href=\"#planning\">Planning jour par jour</a></div>" + cal + "</section>" +
    '<section class="section grid g-2">' +
    '<div class="card"><h2 class="h-card" style="margin-bottom:14px">La journée type</h2><ol class="methode-steps">' +
    "<li><div><b>30 min · Fiches du jour.</b> Commence par <a href=\"#revision\">Révision du jour</a> : d'abord les fiches à revoir, puis les nouvelles. Réponds dans ta tête ou à voix haute <i>avant</i> de retourner.</div></li>" +
    "<li><div><b>10 min par chapitre d'hier · Rappel de mémoire.</b> Onglet « L'essentiel » &gt; Rappel de mémoire : écris tout ce que tu sais, puis coche ce que tu avais.</div></li>" +
    "<li><div><b>Le reste de ta journée · Les tâches du planning</b> (choisis tes heures par jour dans le Planning), en blocs de 25 à 50 min avec pauses. Pour chaque chapitre, lance la séance guidée (ci-contre).</div></li>" +
    "<li><div><b>Dans les transports · audio.</b> Page d'une matière › Écouter : les <b>questions-réponses</b> (tu réponds pendant le silence) valent mieux que le cours lu, qui sert surtout à découvrir.</div></li>" +
    "<li><div><b>Le soir · 15 min.</b> Coche tes tâches du planning, puis <b>10 min de points faibles juste avant de dormir</b> (fiches sur papier ou écran en mode nuit), et 8 h de sommeil. Le matin, commence par les fiches du jour.</div></li>" +
    "</ol></div>" +
    '<div class="card" id="seance"><h2 class="h-card" style="margin-bottom:14px">Un chapitre en une séance guidée</h2><ol class="methode-steps">' +
    "<li><div><b>Survol et pré-test (3 min).</b> Les titres seulement, puis trois questions du quiz <i>avant</i> de lire : même faux, ça aide.</div></li>" +
    "<li><div><b>Lecture active (20 à 35 min).</b> À la fin de chaque partie, regarde ailleurs et redis-la en une phrase. « Pourquoi ? », « quel exemple ? ».</div></li>" +
    "<li><div><b>Rappel de mémoire (10 min).</b> Écris tout ce que tu sais sans regarder, puis compare avec les points clés.</div></li>" +
    "<li><div><b>Quiz (7 min).</b> Vise 80 % ; sous 80 %, relis seulement ce que tu as raté.</div></li>" +
    "<li><div><b>Fiches (5 min).</b> Réponds avant de retourner, note honnêtement.</div></li>" +
    "<li><div><b>Explique à voix haute (2 min).</b> Sans notes. Le lendemain : rappel de mémoire (dans le planning).</div></li>" +
    "</ol>" + (guideLink ? '<div class="guide-launch"><a class="btn" href="' + guideLink.href + '">' + ic("play", 16) + 'Lancer une séance guidée</a><span class="small muted">' + esc(guideLink.titre) + "</span></div>" : "") + "</div>" +
    "</ol></div></section>" +
    '<section class="section card" id="memoriser"><div class="section-head"><h2 class="h-sec">' + ic("brain", 20) + " Mémoriser vite et facilement</h2><a href=\"#defi\">Jouer au Défi éclair</a></div>" +
    '<p class="muted" style="margin:0 0 14px">Des moyens mnémotechniques (« Pour retenir ») sont déjà prêts dans l\'onglet « L\'essentiel » de chaque chapitre. Voici comment en fabriquer toi-même. Ils servent surtout pour les <b>listes, les noms et les dates</b> ; pour comprendre un chapitre, le test de soi et l\'explication à voix haute marchent mieux.</p><div class="memo-grid">' +
    MEMO.map((t) => '<div class="memo"><div class="memo-ico">' + ic(t[0], 20) + "</div><div><b>" + esc(t[1]) + "</b><p>" + esc(t[2]) + '</p><p class="small muted"><i>Exemple :</i> ' + esc(t[3]) + "</p></div></div>").join("") + "</div></section>" +
    '<section class="section card"><h2 class="h-sec" style="margin-bottom:12px">Les techniques qui marchent</h2><div class="methode-scroll"><table class="methode-table"><thead><tr><th>Technique</th><th>Ce que c\'est</th><th>Dans le site</th></tr></thead><tbody>' +
    TECHNIQUES.map((t) => "<tr><td><b>" + esc(t[0]) + "</b></td><td>" + esc(t[1]) + "</td><td>" + esc(t[2]) + "</td></tr>").join("") +
    '</tbody></table></div><p class="small muted" style="margin-top:12px">Ces techniques sont parmi les mieux établies par la recherche sur l\'apprentissage (par exemple la synthèse de Dunlosky et collègues, 2013, qui classe le test de soi et la pratique espacée comme les plus utiles, et la relecture et le surlignage comme peu utiles).</p></section>' +
    '<section class="section grid g-2">' +
    '<div class="card"><h2 class="h-card" style="margin-bottom:12px">Les pièges à éviter</h2><ul class="methode-list">' + PIEGES.map((p) => "<li>" + esc(p) + "</li>").join("") + "</ul></div>" +
    '<div class="card"><h2 class="h-card" style="margin-bottom:12px">Les 2 derniers jours avant un examen</h2><ul class="methode-list">' +
    "<li><b>J-2 :</b> toutes les fiches de la matière, mélangées ; puis les <a href=\"#revision\">points faibles</a>.</li>" +
    "<li><b>J-1 :</b> examen blanc au format réel (page de la matière › Examen blanc : chronométré, noté sur 20), puis relis seulement ce que tu as raté. Pas de nouveau chapitre. Pour l'Expression écrite : une <a href=\"#dictee\">dictée</a> au format examen et un <a href=\"#recit-ecri\">récit de BD</a> ; pour le Code : une <a href=\"#analyse-code\">analyse d'image</a> en 40 minutes.</li>" +
    "<li><b>La veille au soir :</b> couche-toi tôt. Prépare carte d'étudiant, stylos, salle et heure (page <a href=\"#examens\">Examens</a>). Pas de montre connectée (voir les règles du jour J plus bas).</li>" +
    "<li><b>Une heure avant :</b> la fiche « Dernière heure » de la matière (moyens mnémotechniques, points clés, définitions, dates).</li><li><b>10 minutes avant, si tu stresses :</b> écris sur une feuille ce qui t\'inquiète pour cet examen. Ça libère la mémoire de travail.</li><li><b>Le jour J :</b> lis toutes les questions d'abord, commence par ce que tu sais, garde 5 minutes pour te relire.</li>" +
    "</ul></div></section>" +
    '<section class="section card" id="sources"><h2 class="h-card" style="margin-bottom:10px">Les sources</h2><ul class="methode-list small">' + SOURCES.map((x) => '<li><a href="' + x[1] + '" target="_blank" rel="noopener">' + esc(x[0]) + "</a></li>").join("") + "</ul></section>" +
    '<section class="section card" id="jour-j"><h2 class="h-sec" style="margin-bottom:6px">' + ic("check", 20) + " Le jour J à l'IHECS : ce que dit le règlement</h2>" +
    '<p class="small muted" style="margin:0 0 12px">Résumé du règlement officiel des examens de l\'IHECS. La forme de chaque examen (questions ouvertes, QCM, oral, travail) est fixée dans la fiche de l\'unité : vérifie-la sur l\'intranet.</p>' +
    '<dl class="kv">' + JOUR_J.map((r) => "<dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd>").join("") + "</dl>" +
    '<p class="small muted" style="margin-top:12px">Source : <a href="' + REGLEMENT_URL + '" target="_blank" rel="noopener">Règlements académiques IHECS 2025-2026</a> (règlement spécifique des examens, art. 3, 5, 7, 8, 15, 19, 21, 34 ; règlement général, art. 103, 114, 132). C\'est la dernière version publiée en ligne : en cas de doute, la version 2026-2027 de l\'intranet fait foi.</p></section>';
  return { html };
}
