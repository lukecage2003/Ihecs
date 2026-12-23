// Page Méthode : comment tout apprendre en deux semaines, avec des techniques
// dont l'efficacité est bien établie par la recherche en psychologie cognitive.

import { cap, daysBetween, examDate, fmt, fmtTime, startOfDay, addDays } from "../../core/dates.js";
import { esc } from "../../core/html.js";
import { ic } from "../../core/icons.js";
import { subjectProgress } from "../../domain/progress.js";
import { app } from "../app.js";
import { dot } from "../widgets.js";

const TECHNIQUES = [
  ["Pratique de récupération", "Se forcer à retrouver l'info de mémoire (fiches, quiz, rappel écrit) au lieu de relire. C'est la technique la plus efficace connue.", "Fiches (réponds avant de retourner), Quiz, Rappel de mémoire dans « L'essentiel », Examen blanc."],
  ["Répétition espacée", "Revoir juste avant d'oublier, à intervalles de plus en plus longs. Bien plus efficace que tout réviser en une fois.", "Révision du jour : les fiches reviennent après 1, 2, 4, 8, 16 puis 32 jours."],
  ["Pratique entrelacée", "Mélanger plusieurs matières ou chapitres dans une même journée. Plus dur sur le moment, mais on retient mieux et on apprend à reconnaître les questions.", "Le planning mène deux matières de front, chapitre par chapitre ; les fiches du jour sont mélangées."],
  ["Interrogation élaborative", "En lisant, se demander « pourquoi ? » et « comment ça se relie à ce que je sais ? ».", "Lecture du résumé : pose-toi une question à chaque titre."],
  ["Technique Feynman", "Expliquer le chapitre à voix haute, avec des mots simples, comme à un ami. Là où tu bloques, c'est ce que tu ne sais pas encore.", "Après le rappel de mémoire, explique à voix haute les points non cochés."],
  ["Blocs de concentration (Pomodoro)", "25 à 50 minutes de travail sans téléphone, puis 5 à 10 minutes de pause.", "Minuteur Focus du tableau de bord."],
  ["Sommeil", "La mémoire se consolide pendant le sommeil. Une nuit blanche fait perdre plus qu'elle ne fait gagner.", "Le planning garde les deux derniers jours avant chaque examen pour réviser, pas pour découvrir."]
];

const MEMO = [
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

export function methodeView() {
  const t0 = app.today();
  const upcoming = app.M.filter((m) => examDate(m) && startOfDay(examDate(m)) >= t0).sort((a, b) => examDate(a) - examDate(b));
  const cal = upcoming.length ? '<div class="methode-scroll"><table class="methode-table"><thead><tr><th>Matière</th><th>Examen</th><th>Jours restants</th><th>Première lecture finie le</th><th>Préparé</th></tr></thead><tbody>' +
    upcoming.map((m) => {
      const ex = examDate(m), n = daysBetween(t0, ex), fin = addDays(startOfDay(ex), -3);
      return "<tr><td>" + dot(m) + ' <a href="#m-' + m.id + '">' + esc(m.nom) + "</a></td><td>" + cap(fmt(ex, { weekday: "short", day: "numeric", month: "short" })) + " · " + fmtTime(ex) + '</td><td class="tnum">' + n + "</td><td>" + (fin >= t0 ? cap(fmt(fin, { weekday: "short", day: "numeric", month: "short" })) : "dès que possible") + '</td><td class="tnum">' + Math.round(subjectProgress(app.state, m) * 100) + " %</td></tr>";
    }).join("") + "</tbody></table></div>" : '<p class="muted">Aucun examen daté à venir.</p>';

  const html = '<header class="page-head"><div><div class="eyebrow">Méthode</div><h1 class="h-large">Tout apprendre en deux semaines</h1><p class="lead">Partir de zéro et tout connaître, c\'est possible si tu travailles <b>tous les jours</b> avec les bonnes techniques. Le site fait le planning ; toi, tu suis la journée type et tu te testes au lieu de relire.</p></div></header>' +
    '<section class="section card"><div class="section-head"><h2 class="h-sec">' + ic("calendar", 20) + " Ton calendrier</h2><a href=\"#planning\">Planning jour par jour</a></div>" + cal + "</section>" +
    '<section class="section grid g-2">' +
    '<div class="card"><h2 class="h-card" style="margin-bottom:14px">La journée type (≈ 5 h)</h2><ol class="methode-steps">' +
    "<li><div><b>30 min · Fiches du jour.</b> Commence par <a href=\"#revision\">Révision du jour</a> : d'abord les fiches à revoir, puis les nouvelles. Réponds dans ta tête ou à voix haute <i>avant</i> de retourner.</div></li>" +
    "<li><div><b>10 min par chapitre d'hier · Rappel de mémoire.</b> Onglet « L'essentiel » &gt; Rappel de mémoire : écris tout ce que tu sais, puis coche ce que tu avais.</div></li>" +
    "<li><div><b>Le reste de ta journée · Les tâches du planning</b> (choisis tes heures par jour dans le Planning), en blocs de 25 à 50 min avec pauses. Pour chacun, suis les 6 étapes ci-contre.</div></li>" +
    "<li><div><b>Le soir · 10 min.</b> Coche tes tâches du planning. Pas d'écran juste avant de dormir, et 8 h de sommeil.</div></li>" +
    "</ol></div>" +
    '<div class="card"><h2 class="h-card" style="margin-bottom:14px">Un chapitre en 6 étapes</h2><ol class="methode-steps">' +
    "<li><div><b>Survol (5 min).</b> Lis le sommaire et les points clés pour savoir où tu vas.</div></li>" +
    "<li><div><b>Lecture active du résumé.</b> À chaque titre, pose-toi une question (« pourquoi ? », « quel exemple ? ») et réponds-y.</div></li>" +
    "<li><div><b>Marque le chapitre comme lu</b>, ferme le résumé.</div></li>" +
    "<li><div><b>Fiches du chapitre.</b> Réponds avant de retourner, note honnêtement : « À revoir » si tu hésitais.</div></li>" +
    "<li><div><b>Quiz.</b> Vise 80 % ; lis l'explication de chaque erreur. Sous 80 %, relis la partie concernée.</div></li>" +
    "<li><div><b>Le lendemain : rappel de mémoire</b> (10 min), puis les fiches reviennent seules dans la Révision du jour.</div></li>" +
    "</ol></div></section>" +
    '<section class="section card" id="memoriser"><div class="section-head"><h2 class="h-sec">' + ic("brain", 20) + " Mémoriser vite et facilement</h2><a href=\"#defi\">Jouer au Défi éclair</a></div>" +
    '<p class="muted" style="margin:0 0 14px">Des moyens mnémotechniques (« Pour retenir ») sont déjà prêts dans l\'onglet « L\'essentiel » de chaque chapitre. Voici comment en fabriquer toi-même.</p><div class="memo-grid">' +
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
    "<li><b>Une heure avant :</b> la fiche « Dernière heure » de la matière (moyens mnémotechniques, points clés, définitions, dates).</li><li><b>Le jour J :</b> lis toutes les questions d'abord, commence par ce que tu sais, garde 5 minutes pour te relire.</li>" +
    "</ul></div></section>" +
    '<section class="section card" id="jour-j"><h2 class="h-sec" style="margin-bottom:6px">' + ic("check", 20) + " Le jour J à l'IHECS : ce que dit le règlement</h2>" +
    '<p class="small muted" style="margin:0 0 12px">Résumé du règlement officiel des examens de l\'IHECS. La forme de chaque examen (questions ouvertes, QCM, oral, travail) est fixée dans la fiche de l\'unité : vérifie-la sur l\'intranet.</p>' +
    '<dl class="kv">' + JOUR_J.map((r) => "<dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd>").join("") + "</dl>" +
    '<p class="small muted" style="margin-top:12px">Source : <a href="' + REGLEMENT_URL + '" target="_blank" rel="noopener">Règlements académiques IHECS 2025-2026</a> (règlement spécifique des examens, art. 3, 5, 7, 8, 15, 19, 21, 34 ; règlement général, art. 103, 114, 132). C\'est la dernière version publiée en ligne : en cas de doute, la version 2026-2027 de l\'intranet fait foi.</p></section>';
  return { html };
}
