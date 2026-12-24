// Frise des dates : apprendre les dates des tableaux « Date | Événement » du cours.
// Quatre modes : retenir (accroches et blocs), remettre dans l'ordre, retrouver la date, réviser la frise.
// Seuls les records sont enregistrés (plan["frise|ordre"], plan["frise|date"]).

import { esc, safeColor } from "../../core/html.js";
import { ic } from "../../core/icons.js";
import { dateBlocks, dateHooks } from "../../domain/datehooks.js";
import { extractDates, nearbyDates, pickDistinct, yearOf } from "../../domain/timeline.js";
import { app } from "../app.js";
import { $, $$, shuffle, toast } from "../dom.js";
import { confetti } from "./defi.js";

let mode = "retenir";
const ROUNDS = 10;
const best = (k) => Number(app.state.plan["frise|" + k]) || 0;
function saveBest(k, v) {
  if (v > best(k)) { app.state.plan["frise|" + k] = v; app.save(); toast("Nouveau record : " + v); if (v >= 8) confetti(); return true; }
  app.save();
  return false;
}

export function friseView() {
  const items = extractDates(app.content);
  const seg = (id, label) => '<button type="button" class="' + (mode === id ? "on" : "") + '" aria-pressed="' + (mode === id) + '" data-fmode="' + id + '">' + label + "</button>";
  const subj = [...new Set(items.map((x) => x.m))];
  const html = '<header class="page-head"><div><div class="eyebrow">Jeu · Dates par cœur</div><h1 class="h-large">Frise des dates</h1><p class="lead">' +
    (items.length ? "<b>" + items.length + " dates</b> tirées des tableaux de ton cours (" + subj.map((m) => esc(m.nom)).join(", ") + "). Place-les dans le temps, retrouve-les, puis révise la frise complète." : "") + "</p></div></header>" +
    (items.length
      ? '<div class="seg" role="group" aria-label="Mode" style="margin-bottom:18px">' + seg("retenir", "Retenir") + seg("ordre", "Remettre en ordre") + seg("date", "Quelle date ?") + seg("frise", "La frise") + "</div><div id=\"frise-slot\"></div>"
      : '<div class="card empty"><p>Aucun tableau « Date | Événement » dans tes cours pour l\'instant.</p></div>');
  return { html, bind: () => bind(items) };
}

function bind(items) {
  $$("[data-fmode]").forEach((b) => (b.onclick = () => { mode = b.dataset.fmode; app.render(); }));
  const slot = $("#frise-slot");
  if (!slot) return;
  if (mode === "retenir") showHooks(slot, items);
  else if (mode === "ordre") playOrder(slot, items);
  else if (mode === "date") playDate(slot, items);
  else showFrise(slot, items);
}

const tag = (x) => '<span class="dot" style="background:' + safeColor(x.m.couleur) + '"></span>';

// --- Mode 1 : remettre 5 événements dans l'ordre chronologique (touche-les dans l'ordre).
function playOrder(slot, items, round = 1, total = 0) {
  const set = pickDistinct(items, 5, Math.random, (x) => yearOf(x.key));
  const order = [];
  const render = (checked) => {
    const right = set.slice().sort((a, b) => a.key - b.key);
    slot.innerHTML = '<div class="card frise-game"><div class="frise-top"><span class="small muted">Manche ' + round + " / " + ROUNDS + ' · Score <b class="tnum">' + total + '</b></span><span class="small muted">Record : <b class="tnum">' + best("ordre") + "</b> / " + ROUNDS * 5 + "</span></div>" +
      '<h2 class="h-card">' + (checked ? "Correction" : "Touche les événements du plus ancien au plus récent") + "</h2>" +
      '<div class="order-list">' + set.map((x, i) => {
        const r = order.indexOf(i);
        const ok = checked && right[r] === x;
        return '<button type="button" class="order-it' + (r >= 0 ? " picked" : "") + (checked ? (ok ? " ok" : " ko") : "") + '" data-oi="' + i + '"' + (checked ? " disabled" : "") + '><span class="order-n">' + (r >= 0 ? r + 1 : "") + '</span><span class="order-tx">' + esc(x.evt) + "</span>" +
          (checked ? '<span class="order-d tnum">' + esc(x.date) + "</span>" : "") + "</button>";
      }).join("") + "</div>" +
      (checked ? '<div class="frise-right"><div class="eyebrow">Le bon ordre</div><ol>' + right.map((x) => "<li><b class=\"tnum\">" + esc(x.date) + "</b> · " + esc(x.evt) + "</li>").join("") + "</ol></div>" : "") +
      '<div class="frise-actions">' + (checked ? '<button class="btn" type="button" id="o-next">' + (round < ROUNDS ? "Manche suivante" : "Voir le score") + ic("chev", 16) + "</button>"
        : '<button class="btn btn-plain" type="button" id="o-undo"' + (order.length ? "" : " disabled") + ">Annuler le dernier</button>") + "</div></div>";
    if (!checked) {
      $$("[data-oi]", slot).forEach((b) => (b.onclick = () => {
        const i = +b.dataset.oi;
        if (order.includes(i)) return;
        order.push(i);
        if (order.length === set.length) {
          const pts = order.filter((j, r) => right[r] === set[j]).length;
          total += pts;
          app.log(1);
          render(true);
        } else render(false);
      }));
      const u = $("#o-undo", slot);
      if (u) u.onclick = () => { order.pop(); render(false); };
    } else {
      $("#o-next", slot).onclick = () => (round < ROUNDS ? playOrder(slot, items, round + 1, total) : endScreen(slot, "ordre", total, ROUNDS * 5, () => playOrder(slot, items)));
    }
  };
  render(false);
}

// --- Mode 2 : un événement, quatre dates proches.
function playDate(slot, items, round = 1, total = 0, missed = []) {
  const x = pickDistinct(items, 1)[0];
  const choices = shuffle([x.date, ...nearbyDates(items, x)]);
  slot.innerHTML = '<div class="card frise-game"><div class="frise-top"><span class="small muted">Question ' + round + " / " + ROUNDS + ' · Score <b class="tnum">' + total + '</b></span><span class="small muted">Record : <b class="tnum">' + best("date") + "</b> / " + ROUNDS + "</span></div>" +
    '<div class="small muted defi-from">' + tag(x) + esc(x.m.nom) + '</div><h2 class="quiz-q">' + esc(x.evt) + '</h2><div class="choices">' +
    choices.map((d, j) => '<button class="choice" type="button" data-dd="' + j + '"><span class="letter">' + (j + 1) + "</span><span>" + esc(d) + "</span></button>").join("") + '</div><div id="d-after"></div></div>';
  let done = false;
  const answer = (j) => {
    if (done) return;
    done = true;
    const good = choices[j] === x.date;
    if (good) total++; else missed.push(x);
    app.log(1);
    $$("[data-dd]", slot).forEach((b, k) => { b.disabled = true; if (choices[k] === x.date) b.classList.add("right"); else if (k === j) b.classList.add("wrong"); });
    $("#d-after", slot).innerHTML = '<div class="frise-actions"><button class="btn" type="button" id="d-next">' + (round < ROUNDS ? "Suivante" : "Voir le score") + ic("chev", 16) + "</button></div>";
    $("#d-next", slot).onclick = () => (round < ROUNDS ? playDate(slot, items, round + 1, total, missed) : endScreen(slot, "date", total, ROUNDS, () => playDate(slot, items), missed));
    $("#d-next", slot).focus({ preventScroll: true });
  };
  $$("[data-dd]", slot).forEach((b) => (b.onclick = () => answer(+b.dataset.dd)));
  app.keyHandler = (e) => {
    if (!document.body.contains(slot)) return;
    const n = parseInt(e.key, 10);
    if (!done && n >= 1 && n <= choices.length) { e.preventDefault(); answer(n - 1); }
  };
}

function endScreen(slot, k, score, max, again, missed = []) {
  const prev = best(k), rec = saveBest(k, score);
  slot.innerHTML = '<section class="card defi-end"><div class="eyebrow">' + (rec ? "Nouveau record !" : "Terminé") + '</div><div class="defi-big tnum">' + score + '<span style="font-size:.4em"> / ' + max + '</span></div><div class="muted">' + (score / max >= 0.8 ? "Excellent, tu tiens la chronologie." : score / max >= 0.5 ? "Pas mal : refais une partie demain." : "Révise la frise, puis rejoue.") + "</div>" +
    '<div class="defi-stats"><div><b class="tnum">' + Math.max(prev, score) + "</b><span>record</span></div></div>" +
    '<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><button class="btn" type="button" id="f-again">' + ic("reset", 16) + 'Rejouer</button><button class="btn btn-plain" type="button" id="f-frise">Réviser la frise</button></div></section>' +
    (missed.length ? '<section class="card" style="margin-top:16px"><h2 class="h-card">À revoir</h2><div class="defi-missed">' + missed.map((x) => '<div class="defi-miss"><div><b class="tnum">' + esc(x.date) + "</b> · " + esc(x.evt) + "</div></div>").join("") + "</div></section>" : "");
  $("#f-again", slot).onclick = again;
  $("#f-frise", slot).onclick = () => { mode = "frise"; app.render(); };
}

// --- Mode 3 : la frise complète, regroupée par siècle, dates cachables.
function showFrise(slot, items) {
  let hide = false;
  const render = () => {
    let cur = null, h = "";
    for (const x of items) {
      const s = Math.floor(yearOf(x.key) / 100) + 1;
      if (s !== cur) { if (cur !== null) h += "</ol>"; cur = s; h += '<h3 class="frise-cent">' + (s === 21 ? "XXIe" : s === 20 ? "XXe" : s === 19 ? "XIXe" : s === 18 ? "XVIIIe" : s + "e") + ' siècle</h3><ol class="frise-list">'; }
      h += '<li><span class="frise-dot" style="background:' + safeColor(x.m.couleur) + '"></span>' + (hide ? '<button type="button" class="hole frise-hole" data-hole aria-label="Révéler la date"><span>' + esc(x.date) + "</span></button>" : '<b class="frise-date tnum">' + esc(x.date) + "</b>") + '<span class="frise-evt">' + esc(x.evt) + "</span></li>";
    }
    if (cur !== null) h += "</ol>";
    slot.innerHTML = '<div class="card"><div class="kp-head"><h2 class="h-card">' + items.length + ' dates, dans l\'ordre</h2><button class="btn btn-plain btn-sm" type="button" id="f-hide" aria-pressed="' + hide + '">' + ic("eye", 14) + "<span>" + (hide ? "Afficher les dates" : "Cacher les dates") + '</span></button></div><p class="small muted" style="margin:-6px 0 12px">Astuce : apprends par blocs de 5 ou 6, une période à la fois. Cache les dates, dis-les à voix haute, puis clique pour vérifier.</p><div class="frise">' + h + "</div></div>";
    $("#f-hide", slot).onclick = () => { hide = !hide; render(); };
    $$("[data-hole]", slot).forEach((b) => (b.onclick = () => b.classList.add("open")));
  };
  render();
}

// --- Mode « Retenir » : des accroches entre dates du cours, puis la liste découpée en blocs.
const TIPS = [
  ["Raconte une histoire", "Relie les dates d'un bloc par « donc », « alors », « en réaction » : on retient une suite d'événements bien mieux qu'une liste."],
  ["Accroche les dates entre elles", "Une date que tu sais déjà sert de point d'appui : « 200 ans après la Révolution, le Mur tombe »."],
  ["Un bloc à la fois", "Apprends un bloc, cache les dates, récite, puis passe au suivant. Le lendemain, revois les blocs d'hier avant d'en ajouter un."],
  ["Palais de mémoire", "Pour les dates qui résistent : place chaque événement dans une pièce de ta maison, avec une image qui frappe (Napoléon trempé de pluie à Waterloo, dans la cuisine)."]
];
function showHooks(slot, items) {
  const hooks = dateHooks(items, 14), blocks = dateBlocks(items);
  const li = (x) => '<li><b class="tnum">' + esc(x.date) + "</b> " + esc(x.evt) + "</li>";
  slot.innerHTML = '<details class="card tips" style="margin-bottom:16px"><summary><b>Comment retenir les dates</b> · 4 méthodes</summary><ul class="blk-list">' + TIPS.map((t) => "<li><b>" + esc(t[0]) + "</b> : " + esc(t[1]) + "</li>").join("") + "</ul></details>" +
    (hooks.length ? '<div class="card" style="margin-bottom:16px"><h2 class="h-card">Accroches entre les dates de ton cours</h2><p class="small muted">Calculées à partir de tes tableaux : même jour, écarts ronds, années chargées.</p><div class="hooks">' +
      hooks.map((h) => '<div class="hook"><div class="eyebrow">' + esc(h.titre) + '</div><ul>' + h.items.map(li).join("") + "</ul></div>").join("") + "</div></div>" : "") +
    '<div class="card"><h2 class="h-card">' + blocks.length + " blocs de " + Math.round(items.length / blocks.length) + ' dates</h2><p class="small muted">La mémoire immédiate tient 4 à 7 éléments : apprends un bloc, touche « Cacher », récite.</p>' +
    blocks.map((b, i) => '<details class="blk"' + (i === 0 ? " open" : "") + '><summary><b>Bloc ' + (i + 1) + "</b> · " + esc(String(yearOf(b[0].key))) + " → " + esc(String(yearOf(b[b.length - 1].key))) + '</summary><ul class="blk-list">' + b.map(li).join("") + '</ul><button type="button" class="btn btn-plain btn-sm" data-blk>' + ic("eye", 14) + "<span>Cacher les dates</span></button></details>").join("") + "</div>";
  $$("[data-blk]", slot).forEach((b) => (b.onclick = () => { const d = b.closest(".blk"); const on = d.classList.toggle("hide"); b.querySelector("span").textContent = on ? "Afficher les dates" : "Cacher les dates"; }));
}
