// « Réussir en une journée » : accès au contenu, clés d'enregistrement et liens. Pur.

import { JOURNEE } from "../content/journee.js";
import { lessonsOf } from "./pasapas.js";
import { parseRoute } from "./router.js";

export const journeeOf = (m) => (m && (m.chapitres || []).length && Object.prototype.hasOwnProperty.call(JOURNEE, m.id) ? JOURNEE[m.id] : null);
export const blocKey = (m, i) => m.id + "|journee|b" + i;
export const questionKey = (m, i) => m.id + "|journee|q" + i;

/** Le lien mène-t-il à une page qui existe dans ces cours ? */
export function lienValide(href, content) {
  const r = parseRoute(href, content);
  if (r.name === "unknown") return false;
  if (r.name === "chapter") return !!r.c;
  if (r.name === "pasapas") return lessonsOf(r.m).some((l) => l.id === r.lesson);
  return !/^#[a-z]+-/.test(href) || !!r.m;
}
export const liensValides = (liens, content) => liens.filter(([, h]) => lienValide(h, content));
