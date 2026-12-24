// Mots expliqués : dans le texte du cours, les termes définis dans la matière deviennent
// touchables ; leur définition (celle du cours) s'affiche dans une bulle.

import { esc } from "../../core/html.js";
import { ic } from "../../core/icons.js";
import { inline } from "../../core/markdown.js";
import { glossary, termMatcher } from "../../domain/glossary.js";

const KEY = "ihecs-mots";
export const glossOn = () => { try { return localStorage.getItem(KEY) !== "0"; } catch (e) { return true; } };
const setOn = (v) => { try { localStorage.setItem(KEY, v ? "1" : "0"); } catch (e) { /* rien */ } };
const SKIP = /^(CODE|PRE|A|BUTTON|SCRIPT|STYLE|H1|H2|TEXTAREA|INPUT)$/;

/** Interrupteur « Mots expliqués ». */
export function glossToggle(m) {
  const n = glossary(m).length;
  if (!n) return "";
  const on = glossOn();
  return '<div class="gloss-bar"><button type="button" class="btn btn-plain btn-sm" id="gloss-toggle" aria-pressed="' + on + '">' + ic("book", 14) + "<span>Mots expliqués : " + (on ? "activés" : "désactivés") + '</span></button><a class="small" href="#lexique-' + esc(m.id) + '">Lexique · ' + n + " mots</a></div>";
}

/** Rend les termes du cours touchables dans `root`, une fois par terme. */
export function bindGlossary(root, m, onToggle) {
  const t = document.getElementById("gloss-toggle");
  if (t && onToggle) t.onclick = () => { setOn(!glossOn()); onToggle(); };
  if (!root || !glossOn()) return;
  const entries = glossary(m), mt = termMatcher(entries);
  if (!mt) return;
  const done = new Set(), list = [];
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => { for (let p = n.parentNode; p && p !== root; p = p.parentNode) if (SKIP.test(p.nodeName) || (p.classList && p.classList.contains("term"))) return NodeFilter.FILTER_REJECT; return n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT; }
  });
  const nodes = [];
  while (walk.nextNode()) nodes.push(walk.currentNode);
  for (const node of nodes) {
    const text = node.nodeValue;
    mt.re.lastIndex = 0;
    let m2, last = 0, frag = null;
    while ((m2 = mt.re.exec(text))) {
      const word = m2[2], e = mt.find(word);
      if (!e || done.has(e)) continue;
      done.add(e);
      frag = frag || document.createDocumentFragment();
      const start = m2.index + m2[1].length;
      frag.appendChild(document.createTextNode(text.slice(last, start)));
      const b = document.createElement("button");
      b.type = "button"; b.className = "term"; b.textContent = word; b.dataset.term = String(list.length);
      list.push(e);
      frag.appendChild(b);
      last = start + word.length;
    }
    if (frag) { frag.appendChild(document.createTextNode(text.slice(last))); node.parentNode.replaceChild(frag, node); }
  }
  root.addEventListener("click", (ev) => {
    const b = ev.target.closest && ev.target.closest(".term");
    if (!b || !root.contains(b)) return;
    show(list[Number(b.dataset.term)], m, b);
  });
}

function show(e, m, from) {
  let pop = document.getElementById("term-pop");
  if (!pop) {
    pop = document.createElement("div");
    pop.id = "term-pop"; pop.className = "term-pop"; pop.setAttribute("role", "dialog"); pop.setAttribute("aria-live", "polite");
    document.body.appendChild(pop);
    document.addEventListener("click", (ev) => { if (pop.hidden || pop.contains(ev.target) || (ev.target.closest && ev.target.closest(".term"))) return; pop.hidden = true; });
    document.addEventListener("keydown", (ev) => { if (ev.key === "Escape") pop.hidden = true; });
    window.addEventListener("hashchange", () => { pop.hidden = true; });
  }
  pop.innerHTML = '<div class="term-pop-head"><b>' + inline(e.terme) + '</b><button type="button" class="term-x" aria-label="Fermer">×</button></div>' + termBody(e) + '<a class="small" href="#c-' + esc(m.id) + "-" + esc(e.c.id) + '-essentiel">' + esc(e.c.titre) + "</a>";
  pop.hidden = false;
  pop.querySelector(".term-x").onclick = () => { pop.hidden = true; if (from) from.focus(); };
}

/** Corps d'une entrée : l'explication simple d'abord, puis la définition du cours (celle à savoir pour l'examen). */
export function termBody(e) {
  return (e.clair ? '<p class="term-clair"><span class="eyebrow">En clair</span>' + inline(e.clair) + "</p>" : "") +
    (e.def ? '<p class="term-def"><span class="eyebrow">Définition du cours · à savoir</span>' + inline(e.def) + "</p>" : '<p class="small muted term-def">Mot employé dans le cours sans y être défini : explication ajoutée pour comprendre.</p>');
}
