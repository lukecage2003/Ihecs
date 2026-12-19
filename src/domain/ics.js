// Export du planning vers un agenda (fichier .ics, RFC 5545). Fonctions pures.
// Une séance de révision par jour (heure choisie, durée = somme des tâches) et un
// événement par examen. Les séances sont en heure « flottante » : elles s'affichent
// à l'heure choisie dans le fuseau de l'appareil qui importe le fichier.

import { dayKey } from "../core/dates.js";

const pad = (n) => String(n).padStart(2, "0");

/** Échappe un texte pour une propriété iCalendar. */
export function icsEscape(s) {
  return String(s == null ? "" : s).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
}

/** Replie une ligne à 75 octets (UTF-8), sans couper un caractère. */
export function icsFold(line) {
  const enc = new TextEncoder();
  if (enc.encode(line).length <= 75) return line;
  const out = [];
  let cur = "", size = 0, limit = 75;
  for (const ch of line) {
    const b = enc.encode(ch).length;
    if (size + b > limit) { out.push(cur); cur = ""; size = 0; limit = 74; }
    cur += ch; size += b;
  }
  out.push(cur);
  return out.join("\r\n ");
}

const utcStamp = (d) => d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) + "T" + pad(d.getUTCHours()) + pad(d.getUTCMinutes()) + pad(d.getUTCSeconds()) + "Z";
const floating = (k, h, m) => k.replace(/-/g, "") + "T" + pad(h) + pad(m) + "00";

/**
 * @param {Array<{k:string,d:Date,tasks:object[],min:number}>} plan  résultat de buildPlan
 * @param {{hour?:number, now?:Date, url?:string}} opts
 * @returns {string} contenu du fichier .ics
 */
export function buildIcs(plan, opts = {}) {
  const hour = Number.isInteger(opts.hour) && opts.hour >= 0 && opts.hour <= 23 ? opts.hour : 9;
  const now = opts.now || new Date();
  const url = opts.url || "";
  const L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//IHECS STUDY OS//Planning//FR", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "X-WR-CALNAME:Révisions IHECS"];
  const alarm = (desc, before) => ["BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + icsEscape(desc), "TRIGGER:-" + before, "END:VALARM"];
  for (const day of plan || []) {
    const work = (day.tasks || []).filter((t) => !t.exam);
    for (const t of (day.tasks || []).filter((x) => x.exam)) {
      const ex = t.m && t.m.examen && t.m.examen.date ? new Date(t.m.examen.date) : null;
      if (!ex || Number.isNaN(ex.getTime())) continue;
      const end = new Date(ex.getTime() + 60 * 60000);
      const cons = (t.m.examen.consignes || [])[0] || "";
      L.push("BEGIN:VEVENT", "UID:exam-" + t.m.id + "-" + day.k + "@ihecs-study-os", "DTSTAMP:" + utcStamp(now),
        "DTSTART:" + utcStamp(ex), "DTEND:" + utcStamp(end), "SUMMARY:" + icsEscape(t.titre),
        "DESCRIPTION:" + icsEscape(cons + (cons ? "\n" : "") + "Heure de fin : voir l'horaire d'examens."));
      L.push(...alarm("Examen demain : " + t.m.nom, "PT15H"), "END:VEVENT");
    }
    if (!work.length) continue;
    const min = Math.max(30, Math.round(day.min || work.reduce((a, t) => a + (t.min || 0), 0)) || 30);
    const endMin = hour * 60 + min;
    const endDay = endMin >= 24 * 60 ? null : endMin;
    const lines = work.map((t) => "• " + t.titre + (t.min ? " (" + t.min + " min)" : "") + (t.sub ? " — " + t.sub : ""));
    const h = Math.floor(min / 60), mm = min % 60;
    const dur = (h ? h + " h" + (mm ? " " + pad(mm) : "") : mm + " min");
    L.push("BEGIN:VEVENT", "UID:revision-" + day.k + "@ihecs-study-os", "DTSTAMP:" + utcStamp(now),
      "DTSTART:" + floating(day.k, hour, 0),
      endDay === null ? "DURATION:PT" + min + "M" : "DTEND:" + floating(day.k, Math.floor(endDay / 60), endDay % 60),
      "SUMMARY:" + icsEscape("Révisions (≈ " + dur + ", " + work.length + " tâche" + (work.length > 1 ? "s" : "") + ")"),
      "DESCRIPTION:" + icsEscape(lines.join("\n") + (url ? "\n\nOuvrir le site : " + url : "") + "\nFais des pauses : 25 min de travail, 5 min de pause."));
    if (url) L.push("URL:" + url);
    L.push(...alarm("Révisions dans 10 minutes", "PT10M"), "END:VEVENT");
  }
  L.push("END:VCALENDAR");
  return L.map(icsFold).join("\r\n") + "\r\n";
}

export const icsFileName = (today) => "revisions-ihecs-" + dayKey(today) + ".ics";
