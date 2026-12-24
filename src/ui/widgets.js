// Petits composants d'affichage réutilisables (chaînes HTML).

import { esc, safeColor } from "../core/html.js";
import { ic } from "../core/icons.js";
import { app } from "./app.js";

export const statusPill = (p) => p >= 0.85 ? '<span class="pill pill-good">' + ic("check", 12) + "Maîtrisé</span>"
  : p >= 0.4 ? '<span class="pill pill-info">En cours</span>'
  : p > 0 ? '<span class="pill pill-warn">Commencé</span>'
  : '<span class="pill pill-neutral">À faire</span>';

export const bar = (p, color) => '<div class="bar"><i style="width:' + Math.round(p * 100) + "%" + (color ? ";background:" + safeColor(color) : "") + '"></i></div>';

export function ring(p, size, stroke, color, label) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r;
  const col = color && color.startsWith("var(") ? color : safeColor(color, "var(--accent)");
  return '<div class="ring" style="width:' + size + "px;height:" + size + 'px"><svg width="' + size + '" height="' + size + '" aria-hidden="true"><circle class="ring-track" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke-width="' + stroke + '"/><circle class="ring-val" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="' + col + '" stroke-width="' + stroke + '" stroke-linecap="round" stroke-dasharray="' + c + '" stroke-dashoffset="' + c * (1 - Math.max(0, Math.min(1, p))) + '"/></svg><div class="ring-label">' + (label || "") + "</div></div>";
}

export const tile = (m, lg) => '<div class="icon-tile' + (lg ? " lg" : "") + '" style="background:' + safeColor(m.couleur) + '">' + ic(m.icone) + "</div>";

export const dot = (m, icon, size = 13, extraStyle = "") => '<span class="nav-dot" style="background:' + safeColor(m.couleur) + (extraStyle ? ";" + extraStyle : "") + '">' + ic(icon || m.icone, size) + "</span>";

export const banner = () => app.workspace && app.workspace.kind === "copy" && app.workspace.source !== "local"
  ? '<div class="banner">' + ic("info", 18) + "<div><b>Copie de tes cours</b> du " + new Date(app.workspace.importedAt).toLocaleDateString("fr-BE", { day: "numeric", month: "long" }) + ". Ta progression est gardée sur cet appareil. Pour récupérer les nouveautés, rouvre <code>structure.json</code> dans les <a href=\"#parametres\">Réglages</a>.</div></div>"
  : app.workspace && app.workspace.kind === "demo"
  ? '<div class="banner">' + ic("info", 18) + "<div><b>Mode démonstration.</b> Ces matières, examens et résumés sont fictifs. Ils servent à découvrir et tester l'application et ne feront jamais partie de ton véritable espace académique.</div></div>"
  : "";

export function statTile(icon, color, label, val, unit, foot) {
  return '<div class="card stat"><div class="stat-top"><span style="color:' + color + '">' + ic(icon, 18) + "</span>" + label + '</div><div class="stat-val">' + val + (unit ? " <small>" + unit + "</small>" : "") + "</div>" + foot + "</div>";
}

export function taskRow(t) {
  const on = !!app.state.plan[t.key];
  return '<div class="task' + (on ? " done" : "") + '"><button class="check' + (on ? " on" : "") + '" data-task="' + esc(t.key) + '" type="button" aria-label="Marquer comme fait" aria-pressed="' + on + '">' + ic("check", 13) + '</button><span class="dot" style="background:' + safeColor(t.m.couleur) + '"></span><div class="tx"><div class="tt">' + esc(t.titre) + '</div><div class="ts">' + esc(t.sub || "") + (t.min ? " · " + t.min + " min" : "") + "</div></div>" + (t.href ? '<a class="btn btn-plain btn-sm" href="' + t.href + '">Ouvrir</a>' : "") + "</div>";
}

/** Couleurs du bandeau d'examen : une couleur claire est assombrie pour que le texte blanc reste lisible. */
export function heroColors(hex) {
  const h = String(hex).replace("#", "");
  const v = (i) => { const c = parseInt(h.slice(i, i + 2), 16) / 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
  const lum = h.length === 6 ? 0.2126 * v(0) + 0.7152 * v(2) + 0.0722 * v(4) : 0;
  return lum > 0.35
    // Couleurs claires (jaune, cyan…) : mélange avec un ton chaud et profond plutôt qu'avec du noir (qui donne un kaki terne).
    ? { a: "color-mix(in srgb, " + hex + " 48%, #8a2c0d)", b: "color-mix(in srgb, " + hex + " 22%, #3b1406)" }
    : { a: hex, b: "color-mix(in srgb, " + hex + " 55%, #000)" };
}

/** Matières triées : examens à venir (le plus proche d'abord), puis sans date, puis passés. */
export function sortByExam(list, today) {
  const t = +today;
  const rank = (m) => { const d = m.examen && m.examen.date ? Date.parse(m.examen.date) : NaN; return isNaN(d) ? [1, 0] : d < t ? [2, -d] : [0, d]; };
  return list.slice().sort((a, b) => { const x = rank(a), y = rank(b); return x[0] - y[0] || x[1] - y[1]; });
}
