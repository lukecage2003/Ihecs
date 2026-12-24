// Fiches PDF : télécharger, ouvrir ou partager (lien) les fiches publiées avec le site.
// Les PDF sont publics (dossier exports/ du site), comme les cours intégrés.

import { esc, safeColor } from "../../core/html.js";
import { ic } from "../../core/icons.js";
import { EXPORTS } from "../../content/exports.js";
import { $$, toast } from "../dom.js";
import { app } from "../app.js";
import { sortByExam } from "../widgets.js";

export const SITE_URL = "https://lukecage2003.github.io/Ihecs/";

/** Adresse d'un PDF : relative si le site est servi en ligne, absolue sinon (fichier ouvert localement). */
export function pdfHref(file, loc) {
  const online = loc && /^https?:$/.test(loc.protocol);
  return (online ? "" : SITE_URL) + "exports/" + encodeURIComponent(file);
}

const KIND_ICON = { planning: "calendar", examen: "exam", synthese: "doc", complet: "book", revision: "target" };

export function downloadsView() {
  const groups = [];
  for (const x of EXPORTS) {
    let g = groups.find((y) => y.m === x.m);
    if (!g) groups.push((g = { m: x.m, nom: x.nom, couleur: x.couleur, icone: x.icone, items: [] }));
    g.items.push(x);
  }
  // Matières dans l'ordre des examens (le plus proche d'abord), puis les autres.
  const order = sortByExam(app.M, app.today()).map((m) => m.id);
  const rank = (id) => (order.indexOf(id) < 0 ? 999 : order.indexOf(id));
  groups.sort((a, b) => rank(a.m) - rank(b.m));
  const loc = typeof location !== "undefined" ? location : null;
  const card = (x) => {
    const href = pdfHref(x.file, loc);
    return '<div class="dl-item' + (x.kind === "synthese" ? " is-main" : "") + '"><div class="dl-ico">' + ic(KIND_ICON[x.kind] || "doc", 20) + '</div><div class="dl-tx"><div class="dl-t">' + esc(x.titre) + (x.kind === "synthese" ? ' <span class="pill pill-good">À partager</span>' : "") + '</div><div class="small muted">' + esc(x.desc) + '</div><div class="small muted tnum">PDF · ' + x.pages + " page" + (x.pages > 1 ? "s" : "") + " · " + (x.ko >= 1024 ? (x.ko / 1024).toFixed(1).replace(".", ",") + " Mo" : x.ko + " Ko") + "</div></div>" +
      '<div class="dl-actions"><a class="btn btn-sm" href="' + esc(href) + '" download="' + esc(x.file) + '" data-dl="' + esc(x.file) + '">' + ic("doc", 14) + 'Télécharger</a><a class="btn btn-plain btn-sm" href="' + esc(href) + '" target="_blank" rel="noopener">' + ic("eye", 14) + 'Ouvrir</a><button class="btn btn-plain btn-sm" type="button" data-share="' + esc(x.file) + '" data-title="' + esc(x.titre + " · " + x.nom) + '">' + ic("people", 14) + "Partager</button></div></div>";
  };
  const html = '<header class="page-head"><div><div class="eyebrow">À télécharger et à partager</div><h1 class="h-large">Fiches PDF</h1><p class="lead">Les meilleures fiches de chaque matière, prêtes à imprimer ou à envoyer à ta classe. Commence par la <b>fiche de synthèse</b> (quelques pages), garde le <b>cours complet</b> pour apprendre en détail.</p></div></header>' +
    '<div class="card-flat dl-note">' + ic("info", 16) + '<span>Ces PDF sont publics, comme le site : tout le monde peut les ouvrir avec le lien. Ils contiennent uniquement le contenu des cours, jamais ta progression. <button class="linkish" type="button" data-share-site>Partager le lien du site</button></span></div>' +
    (groups.length ? groups.map((g) => '<section class="section card dl-group"><div class="dl-head"><div class="icon-tile" style="background:' + safeColor(g.couleur) + '">' + ic(g.icone) + '</div><h2 class="h-sec">' + esc(g.nom) + '</h2></div><div class="dl-list">' + g.items.map(card).join("") + "</div></section>").join("")
      : '<div class="card empty"><p>Aucune fiche PDF publiée pour l\'instant.</p></div>');
  return { html, bind };
}

export async function share(title, url, text) {
  try {
    if (navigator.share) { await navigator.share({ title, text: text || title + " (révisions IHECS)", url }); return; }
  } catch (e) { if (e && e.name === "AbortError") return; }
  const full = text ? text + " " + url : url;
  try { await navigator.clipboard.writeText(full); toast("Lien copié : colle-le dans ta conversation de classe"); }
  catch (e) { window.prompt("Copie ce lien :", full); }
}

function bind() {
  $$("[data-share]").forEach((b) => (b.onclick = () => share(b.dataset.title, SITE_URL + "exports/" + encodeURIComponent(b.dataset.share))));
  $$("[data-share-site]").forEach((b) => (b.onclick = () => share("Site de révision IHECS", SITE_URL + "#telecharger")));
}
