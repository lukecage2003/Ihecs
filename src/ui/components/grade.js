// Correction guidée : liste des idées de la réponse modèle, cochées automatiquement quand
// elles se retrouvent dans la réponse écrite ; l'étudiant peut corriger chaque case.

import { esc } from "../../core/html.js";
import { inline } from "../../core/markdown.js";
import { grade } from "../../domain/grading.js";
import { $$ } from "../dom.js";

let seq = 0;

/** HTML du bloc de correction. `key` sert à retrouver les cases. */
export function gradeHtml(written, answer) {
  const g = grade(written, answer), key = "g" + ++seq;
  return {
    key,
    ratio: g.ratio,
    html: '<div class="grade" data-grade="' + key + '"><div class="eyebrow">Les idées attendues</div>' +
      '<p class="small muted" style="margin:4px 0 8px">' + (String(written || "").trim() ? "Cochées automatiquement quand tes mots les retrouvent. Vérifie et corrige les cases : une idée dite avec d'autres mots compte aussi." : "Tu n'as rien écrit : coche les idées que tu avais en tête.") + "</p>" +
      '<div class="recall-list">' + g.items.map((x, i) => '<label class="recall-item"><input type="checkbox" data-gi="' + i + '"' + (x.ok ? " checked" : "") + "><span>" + inline(x.text) + "</span></label>").join("") + "</div>" +
      '<div class="small" data-gscore role="status"></div></div>'
  };
}

/** Branche les cases ; onChange(ratio) à chaque changement (et une fois au départ). */
export function bindGrade(root, key, onChange) {
  const box = root.querySelector('[data-grade="' + key + '"]');
  if (!box) return;
  const boxes = $$("[data-gi]", box), out = box.querySelector("[data-gscore]");
  const update = () => {
    const n = boxes.filter((b) => b.checked).length, r = boxes.length ? n / boxes.length : 0;
    out.innerHTML = "<b>" + n + " / " + boxes.length + "</b> idée" + (boxes.length > 1 ? "s" : "") + " · " + esc(r >= 0.8 ? "Réponse complète." : r >= 0.5 ? "Il manque des idées : relis celles non cochées." : "Réponse trop incomplète : relis le passage du cours.");
    if (onChange) onChange(r);
  };
  boxes.forEach((b) => (b.onchange = update));
  update();
}
