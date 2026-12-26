// Analyse du hash en route. Pur.
// Routes : #accueil #matieres #revision #examens #planning #methode #jeux #associer #vrai-faux #defi #frise #telecharger #parametres #importer #dictee #journee
//          #m-<matiere>  #c-<matiere>-<chapitre>-<onglet>  #guide-<matiere>-<chapitre>  #audio-<matiere>[-qr]  #blanc-<matiere>  #epreuve-<matiere>  #flash-<matiere>  #analyse-<matiere>  #recit-<matiere>  #oral-<matiere>  #lire-<matiere>  #lexique-<matiere>  #pasapas-<matiere>[-<lecon>]  #journee-<matiere>

export const CHAPTER_TABS = ["resume", "essentiel", "fiches", "quiz", "examen"];
const SIMPLE = { accueil: "home", revision: "revision", examens: "exams", planning: "planning", methode: "methode", jeux: "jeux", associer: "jeux", "vrai-faux": "jeux", defi: "defi", frise: "frise", telecharger: "downloads", dictee: "dictee", parametres: "settings", matieres: "subjects", journee: "journees", importer: "import" };

export function parseRoute(hash, content) {
  const M = (content && content.matieres) || [];
  const h = String(hash || "").replace(/^#/, "") || "accueil";
  let mm;
  if ((mm = h.match(/^m-([a-z0-9]+)$/i))) return { name: "subject", m: M.find((x) => x.id === mm[1]), nav: "#m-" + mm[1], tab: "#matieres" };
  if ((mm = h.match(/^c-([a-z0-9]+)-([a-z0-9]+)-(resume|essentiel|fiches|quiz|examen)$/i))) {
    const m = M.find((x) => x.id === mm[1]);
    return { name: "chapter", m, c: m && (m.chapitres || []).find((x) => x.id === mm[2]), t: mm[3], nav: "#m-" + mm[1], tab: "#matieres" };
  }
  if ((mm = h.match(/^guide-([a-z0-9]+)-([a-z0-9]+)$/i))) {
    const m = M.find((x) => x.id === mm[1]);
    return { name: "guide", m, c: m && (m.chapitres || []).find((x) => x.id === mm[2]), nav: "#m-" + mm[1], tab: "#matieres" };
  }
  if ((mm = h.match(/^blanc-([a-z0-9]+)$/i))) return { name: "blanc", m: M.find((x) => x.id === mm[1]), nav: "#m-" + mm[1], tab: "#matieres" };
  if ((mm = h.match(/^audio-([a-z0-9]+)(-qr)?$/i))) return { name: "audio", m: M.find((x) => x.id === mm[1]), kind: mm[2] ? "qr" : "resume", nav: "#m-" + mm[1], tab: "#matieres" };
  if ((mm = h.match(/^pasapas-([a-z0-9]+)(?:-([a-z]+))?$/i))) return { name: "pasapas", m: M.find((x) => x.id === mm[1]), lesson: mm[2] || null, nav: "#m-" + mm[1], tab: "#matieres" };
  if ((mm = h.match(/^(epreuve|flash|analyse|recit|oral|lire|lexique|journee)-([a-z0-9]+)$/i))) return { name: mm[1].toLowerCase(), m: M.find((x) => x.id === mm[2]), nav: "#m-" + mm[2], tab: "#matieres" };
  const GROUP = { dictee: "#jeux", defi: "#jeux", frise: "#jeux", associer: "#jeux", "vrai-faux": "#jeux" };
  if (SIMPLE[h]) return { name: SIMPLE[h], nav: GROUP[h] || "#" + h, tab: GROUP[h] || "#" + h };
  return { name: "unknown", id: h };
}
