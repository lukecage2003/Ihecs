// Lecteur audio des cours (voix naturelle) : vitesse, reprise là où on s'était arrêté,
// commandes de l'écran verrouillé (Media Session). Les fichiers sont sur le site en ligne.

import { esc } from "../../core/html.js";
import { ic } from "../../core/icons.js";
import { audioFor, fmtMin } from "../../domain/audio.js";
import { SITE_URL } from "../views/downloads.js";

const KEY = "ihecs-audio";
const RATES = [1, 1.25, 1.5, 2];

/** Dossier des audios : celui du site si on y est, sinon le site en ligne (copie hors ligne). */
export const audioBase = () => (typeof location !== "undefined" && /^https?:$/.test(location.protocol) ? "audio/" : SITE_URL + "audio/");
export const chapterAudio = (m, c) => audioFor(m, c, audioBase());

function prefs() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
}
function setPrefs(p) {
  try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) { /* stockage plein ou interdit : on continue sans */ }
}
const fileOf = (src) => src.split("/").pop();
/** Fichiers écoutés jusqu'au bout. */
export const heard = (src) => !!(prefs().done || {})[fileOf(src)];

/** Lecteur intégré (onglet Résumé ou Fiches). */
export function audioPlayer(a, label, hint, href) {
  if (!a) return "";
  return '<div class="aud card-flat" data-aud="' + esc(a.src) + '"><div class="aud-head">' + ic("headphones", 18) + '<div class="aud-txt"><b>' + esc(label) + '</b><span class="small muted">' + fmtMin(a.min) + " · voix naturelle" + (hint ? " · " + (href ? '<a href="' + esc(href) + '">' + esc(hint) + "</a>" : esc(hint)) : "") + "</span></div></div>" +
    '<audio preload="none" controls src="' + esc(a.src) + '"></audio>' + speedSeg() +
    '<p class="small aud-err" hidden>Audio indisponible pour l\'instant : il faut être connecté à Internet (les audios sont sur le site en ligne).</p></div>';
}

export function speedSeg() {
  const r = prefs().rate || 1;
  return '<div class="aud-speed" role="group" aria-label="Vitesse de lecture">' + RATES.map((x) => '<button type="button" class="chip' + (x === r ? " on" : "") + '" data-rate="' + x + '" aria-pressed="' + (x === r) + '">' + String(x).replace(".", ",") + "×</button>").join("") + "</div>";
}

/**
 * Branche un lecteur : vitesse mémorisée, reprise de la position, fin d'écoute enregistrée.
 * meta : { title, artist } pour l'écran verrouillé ; onEnded : enchaînement (liste de lecture).
 */
export function bindAudio(box, meta, onEnded) {
  if (!box) return null;
  const au = box.querySelector("audio"), err = box.querySelector(".aud-err");
  if (!au) return null;
  const p0 = prefs();
  au.playbackRate = p0.rate || 1;
  box.querySelectorAll("[data-rate]").forEach((b) => {
    b.onclick = () => {
      const r = Number(b.dataset.rate);
      au.playbackRate = r;
      const p = prefs(); p.rate = r; setPrefs(p);
      box.querySelectorAll("[data-rate]").forEach((x) => { const on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-pressed", String(on)); });
    };
  });
  let last = 0;
  const name = () => fileOf(au.getAttribute("src") || "");
  au.addEventListener("loadedmetadata", () => {
    const t = (prefs().pos || {})[name()];
    if (t && t < au.duration - 5) au.currentTime = t;
    au.playbackRate = prefs().rate || 1;
  });
  au.addEventListener("timeupdate", () => {
    if (Math.abs(au.currentTime - last) < 5) return;
    last = au.currentTime;
    const p = prefs(); p.pos = p.pos || {}; p.pos[name()] = Math.floor(au.currentTime); setPrefs(p);
  });
  au.addEventListener("play", () => {
    if (err) err.hidden = true;
    // Un seul audio à la fois.
    document.querySelectorAll("audio").forEach((x) => { if (x !== au) x.pause(); });
    if ("mediaSession" in navigator && typeof MediaMetadata !== "undefined") {
      try { navigator.mediaSession.metadata = new MediaMetadata({ title: meta.title, artist: meta.artist, album: "IHECS Study OS" }); } catch (e) { /* non pris en charge */ }
    }
  });
  au.addEventListener("ended", () => {
    const p = prefs(); p.pos = p.pos || {}; Reflect.deleteProperty(p.pos, name()); p.done = p.done || {}; p.done[name()] = 1; setPrefs(p);
    if (onEnded) onEnded();
  });
  au.addEventListener("error", () => { if (err && au.getAttribute("src")) err.hidden = false; });
  window.addEventListener("hashchange", () => au.pause(), { once: true });
  return au;
}
