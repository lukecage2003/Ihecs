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
  return '<div class="aud card-flat" data-aud="' + esc(a.src) + '"><div class="aud-head">' + ic("headphones", 18) + '<div class="aud-txt"><b>' + esc(label) + '</b><span class="small muted">' + fmtMin(a.min) + (hint ? " · " + (href ? '<a href="' + esc(href) + '">' + esc(hint) + "</a>" : esc(hint)) : "") + "</span></div></div>" +
    '<audio preload="none" controls src="' + esc(a.src) + '"></audio>' + ttsPanel() +
    // Réglages repliés : le lecteur reste compact au-dessus du cours.
    '<details class="aud-opts"' + (usePhone() ? " open" : "") + "><summary>" + ic("gear", 14) + "Voix, vitesse, arrêt auto</summary>" + voiceSeg() + speedSeg() + sleepSeg() + "</details>" +
    '<p class="small aud-err" hidden>Audio indisponible pour l\'instant : il faut être connecté à Internet (les audios sont sur le site en ligne).</p></div>';
}

export const ttsOk = () => typeof window !== "undefined" && "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";
const usePhone = () => ttsOk() && prefs().voice === "telephone";

/** Choix de la voix : fichiers (voix naturelle) ou voix du téléphone. */
export function voiceSeg() {
  if (!ttsOk()) return "";
  const ph = usePhone();
  return '<div class="aud-voice" role="group" aria-label="Voix"><span class="small muted">Voix :</span><button type="button" data-voice="naturelle" class="' + (ph ? "" : "on") + '" aria-pressed="' + !ph + '">Naturelle</button><button type="button" data-voice="telephone" class="' + (ph ? "on" : "") + '" aria-pressed="' + ph + '">Mon téléphone</button></div>';
}

/** Commandes de la voix du téléphone (masquées si on utilise les fichiers). */
export function ttsPanel() {
  if (!ttsOk()) return "";
  return '<div class="tts-panel" hidden><div class="tts-row"><button type="button" class="btn btn-sm" data-tts="play">' + ic("play", 14) + '<span>Lire</span></button><button type="button" class="btn btn-plain btn-sm" data-tts="stop">' + ic("reset", 14) + 'Arrêter</button><span class="small muted tnum" data-tts-pos></span></div>' +
    '<label class="small muted">Voix du téléphone <select class="input" data-tts-voice></select></label>' +
    '<p class="small muted" style="margin:0">La plus belle voix dépend de ton téléphone : sur iPhone, Réglages › Accessibilité › Contenu énoncé › Voix › Français, télécharge une voix « améliorée » ou « premium » ; sur Android, Paramètres › Synthèse vocale, voix Google en français. Avec cette voix, la lecture peut s\'arrêter quand l\'écran se verrouille.</p></div>';
}

/** Arrêt automatique (pour écouter au lit). */
export function sleepSeg() {
  return '<div class="aud-speed aud-sleep" role="group" aria-label="Arrêt automatique"><span class="small muted">Arrêt auto :</span>' + [0, 15, 30, 45].map((n) => '<button type="button" data-sleep="' + n + '" class="' + (n === 0 ? "on" : "") + '" aria-pressed="' + (n === 0) + '">' + (n ? n + " min" : "Non") + "</button>").join("") + "</div>";
}

// ---- Voix du téléphone : lecture segment par segment, avec les silences des questions-réponses.
const T = { segs: [], i: 0, playing: false, wait: null, onEnd: null, onPos: null };
function frVoices() { return (window.speechSynthesis.getVoices() || []).filter((v) => /^fr(-|_|$)/i.test(v.lang)); }
function pickVoice() {
  const vs = frVoices(), want = prefs().voiceURI;
  return vs.find((v) => v.voiceURI === want) || vs.find((v) => /premium|enhanced|améliorée|neural|natural|google/i.test(v.name)) || vs.find((v) => /fr-FR/i.test(v.lang)) || vs[0] || null;
}
function chunks(t) {
  const out = [];
  for (const s of t.split(/(?<=[.!?;:])\s+/)) {
    if (s.length <= 220) { if (s) out.push(s); continue; }
    let cur = "";
    for (const w of s.split(" ")) { if ((cur + " " + w).length > 220 && cur) { out.push(cur); cur = w; } else cur = cur ? cur + " " + w : w; }
    if (cur) out.push(cur);
  }
  return out;
}
export function ttsStop() {
  T.playing = false; clearTimeout(T.wait);
  try { window.speechSynthesis.cancel(); } catch (e) { /* rien */ }
}
function ttsNext() {
  if (!T.playing) return;
  if (T.i >= T.segs.length) { T.playing = false; T.i = 0; if (T.onPos) T.onPos(); if (T.onEnd) T.onEnd(); return; }
  if (T.onPos) T.onPos();
  const seg = T.segs[T.i], parts = chunks(seg.text), rate = prefs().rate || 1, v = pickVoice();
  let k = 0;
  const say = () => {
    if (!T.playing) return;
    if (k >= parts.length) { T.i++; T.wait = setTimeout(ttsNext, (seg.pause || 0) * 1000 / Math.min(rate, 1.5)); return; }
    const u = new SpeechSynthesisUtterance(parts[k++]);
    u.lang = (v && v.lang) || "fr-FR"; if (v) u.voice = v; u.rate = rate;
    u.onend = say;
    u.onerror = (e) => { if (e && (e.error === "interrupted" || e.error === "canceled")) return; say(); };
    window.speechSynthesis.speak(u);
  };
  say();
}

/** Arrête tout ce qui est en lecture (fichiers et voix du téléphone). */
export function stopAll() {
  document.querySelectorAll("audio").forEach((x) => x.pause());
  ttsStop();
}
let sleepTimer = null;

export function speedSeg() {
  const r = prefs().rate || 1;
  return '<div class="aud-speed" role="group" aria-label="Vitesse de lecture">' + RATES.map((x) => '<button type="button" class="chip' + (x === r ? " on" : "") + '" data-rate="' + x + '" aria-pressed="' + (x === r) + '">' + String(x).replace(".", ",") + "×</button>").join("") + "</div>";
}

/**
 * Branche un lecteur : vitesse mémorisée, reprise de la position, fin d'écoute enregistrée.
 * meta : { title, artist } pour l'écran verrouillé ; onEnded : enchaînement (liste de lecture).
 */
export function bindAudio(box, meta, onEnded, segs) {
  if (!box) return null;
  const au = box.querySelector("audio"), err = box.querySelector(".aud-err");
  if (!au) return null;
  bindVoice(box, au, meta, onEnded, segs);
  box.querySelectorAll("[data-sleep]").forEach((b) => {
    b.onclick = () => {
      const n = Number(b.dataset.sleep);
      clearTimeout(sleepTimer);
      if (n) sleepTimer = setTimeout(() => { stopAll(); box.querySelectorAll("[data-sleep]").forEach((x) => { x.classList.toggle("on", x.dataset.sleep === "0"); x.setAttribute("aria-pressed", String(x.dataset.sleep === "0")); }); }, n * 60000);
      box.querySelectorAll("[data-sleep]").forEach((x) => { const on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-pressed", String(on)); });
    };
  });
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
  window.addEventListener("hashchange", () => { au.pause(); ttsStop(); clearTimeout(sleepTimer); }, { once: true });
  return au;
}

function bindVoice(box, au, meta, onEnded, segs) {
  const panel = box.querySelector(".tts-panel");
  if (!panel || !segs) { const vs = box.querySelector(".aud-voice"); if (vs) vs.hidden = true; return; }
  const play = panel.querySelector('[data-tts="play"]'), pos = panel.querySelector("[data-tts-pos]"), sel = panel.querySelector("[data-tts-voice]");
  const show = () => {
    const ph = usePhone();
    au.hidden = ph; panel.hidden = !ph;
    box.querySelectorAll("[data-voice]").forEach((b) => { const on = (b.dataset.voice === "telephone") === ph; b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); });
  };
  const fill = () => {
    const vs = frVoices(), cur = pickVoice();
    sel.innerHTML = vs.length ? vs.map((v) => '<option value="' + esc(v.voiceURI) + '"' + (cur && v.voiceURI === cur.voiceURI ? " selected" : "") + ">" + esc(v.name) + "</option>").join("") : "<option>Aucune voix française installée</option>";
  };
  fill();
  window.speechSynthesis.onvoiceschanged = fill;
  sel.onchange = () => { const p = prefs(); p.voiceURI = sel.value; setPrefs(p); if (T.playing) { ttsStop(); T.playing = true; ttsNext(); } };
  const label = () => { play.innerHTML = ic(T.playing ? "pause" : "play", 14) + "<span>" + (T.playing ? "Pause" : T.i ? "Reprendre" : "Lire") + "</span>"; pos.textContent = T.segs.length && (T.playing || T.i) ? "partie " + Math.min(T.i + 1, T.segs.length) + " / " + T.segs.length : ""; };
  box.querySelectorAll("[data-voice]").forEach((b) => {
    b.onclick = () => { const p = prefs(); p.voice = b.dataset.voice; setPrefs(p); au.pause(); ttsStop(); T.i = 0; show(); label(); };
  });
  play.onclick = () => {
    if (T.playing) { ttsStop(); label(); return; }
    au.pause();
    if (T.box !== box || !T.segs.length) { T.segs = segs(); T.i = 0; T.box = box; }
    T.onPos = label;
    T.onEnd = () => { label(); if (onEnded) onEnded(); };
    T.playing = true; label(); ttsNext();
  };
  panel.querySelector('[data-tts="stop"]').onclick = () => { ttsStop(); T.i = 0; label(); };
  // Enchaînement (liste de lecture) : le lecteur repart sur le nouveau chapitre.
  box.ttsRestart = () => { T.segs = segs(); T.i = 0; T.box = box; T.onPos = label; T.onEnd = () => { label(); if (onEnded) onEnded(); }; T.playing = true; label(); ttsNext(); };
  box.ttsReset = () => { ttsStop(); T.segs = []; T.i = 0; label(); };
  show(); label();
}
export const phoneVoice = usePhone;
