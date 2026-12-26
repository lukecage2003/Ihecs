// « Le code pas à pas » : de petits programmes exécutés ligne par ligne, avec les
// variables montrées comme des boîtes. Pur : les tests exécutent chaque programme
// pour vérifier que les valeurs affichées sont les vraies.
//
// Étape : { l: ligne (0 = la première), v: { boîte: valeur }, t: explication,
//           test: "vrai" | "faux", saute: [lignes ignorées], out: [textes affichés], formes: [...] }
// Mini-question : { code, q, choix: [[réponse, explication]], bonne }

import { COMPRENDRE } from "../content/comprendre.js";

export const LESSONS = [
  {
    id: "boite", titre: "Une variable, c'est une boîte",
    idee: "Imagine une boîte avec une étiquette. L'étiquette, c'est le **nom** (`x`). Dans la boîte, il y a **un seul nombre** à la fois. Si tu mets un nouveau nombre, l'ancien disparaît.",
    signes: [["let x", "je crée une boîte appelée x"], ["=", "je range dans la boîte (ça ne veut pas dire « égal »)"]],
    code: ["let x = 10;", "x = 3;", "x = x + 1;"],
    etapes: [
      { l: 0, v: { x: 10 }, t: "Je crée une boîte `x` et j'y range 10." },
      { l: 1, v: { x: 3 }, t: "Je range 3 dans la boîte `x`. Le 10 disparaît." },
      { l: 2, v: { x: 4 }, t: "Je commence **à droite** du `=`. `x` contient 3, donc x + 1 = 3 + 1 = 4. Ensuite je range 4 dans la boîte." }
    ],
    retenir: "Calcule d'abord ce qui est **à droite** du `=`. Range ensuite le résultat dans la boîte de gauche.",
    essai: { code: ["let x = 5;", "x = x + 2;"], q: "Que contient la boîte x à la fin ?", bonne: 1, choix: [["5", "5 est le nombre du départ. La deuxième ligne range un nouveau nombre dans la boîte."], ["7", "x contient 5, donc 5 + 2 = 7. On range 7 dans la boîte."], ["2", "2 est ce qu'on ajoute. Il faut partir de ce que contient déjà la boîte : 5."]] }
  },
  {
    id: "deux", titre: "Deux boîtes : une copie, pas un lien",
    idee: "Quand on écrit `b = a`, on regarde ce qu'il y a dans `a` et on en met une **copie** dans `b`. Après, les deux boîtes vivent chacune leur vie.",
    signes: [["b++", "j'ajoute 1 à ce que contient b"], ["*", "multiplié par"]],
    code: ["let a = 4;", "let b = a + 2;", "a = a * 2;", "b++;"],
    etapes: [
      { l: 0, v: { a: 4 }, t: "Je crée la boîte `a` et j'y range 4." },
      { l: 1, v: { a: 4, b: 6 }, t: "`a` contient 4, donc 4 + 2 = 6. Je crée la boîte `b` et j'y range 6." },
      { l: 2, v: { a: 8, b: 6 }, t: "4 × 2 = 8 : je range 8 dans `a`. **`b` ne bouge pas** : la ligne ne parle pas de `b`." },
      { l: 3, v: { a: 8, b: 7 }, t: "`b++` ajoute 1 à `b` : 6 + 1 = 7." }
    ],
    retenir: "Une ligne ne change que la boîte écrite **à gauche** du `=`. Toutes les autres restent comme elles sont.",
    essai: { code: ["let a = 1;", "let b = a;", "a = 9;"], q: "Que contient b à la fin ?", bonne: 0, choix: [["1", "b a reçu une copie de a quand a contenait 1. La dernière ligne ne change que a."], ["9", "C'est le piège : changer a ne change pas b. b a gardé sa copie, 1."], ["10", "Rien n'est additionné ici : b reçoit seulement une copie de a."]] }
  },
  {
    id: "si", titre: "if : une question, oui ou non",
    idee: "`if` veut dire « **si** ». L'ordinateur se pose la question entre parenthèses. Si la réponse est **oui** (vrai), il fait ce qui est entre `{ }`. Si c'est **non** (faux), il saute ce qui est entre `{ }`.",
    signes: [[">", "plus grand que"], [">=", "plus grand ou égal"], ["<", "plus petit que"], ["===", "exactement égal à (c'est une question)"]],
    code: ["let age = 16;", "let prix = 10;", "if (age < 18) {", "  prix = 5;", "}", "if (age > 60) {", "  prix = 0;", "}"],
    etapes: [
      { l: 0, v: { age: 16 }, t: "Je range 16 dans la boîte `age`." },
      { l: 1, v: { age: 16, prix: 10 }, t: "Je range 10 dans la boîte `prix`." },
      { l: 2, v: { age: 16, prix: 10 }, test: "vrai", t: "Question : 16 est-il plus petit que 18 ? **Oui.** J'entre entre les `{ }`." },
      { l: 3, v: { age: 16, prix: 5 }, t: "Je range 5 dans `prix`." },
      { l: 5, v: { age: 16, prix: 5 }, test: "faux", saute: [6], t: "Question : 16 est-il plus grand que 60 ? **Non.** Je saute ce qui est entre `{ }`. `prix` reste à 5." }
    ],
    retenir: "Une question ne change **aucune** boîte. Seul ce qui est entre `{ }` peut changer quelque chose, et seulement si la réponse est oui.",
    essai: { code: ["let x = 5;", "if (x > 5) {", "  x = 100;", "}"], q: "Que contient x à la fin ?", bonne: 0, choix: [["5", "5 est-il plus grand que 5 ? Non, il est égal. On saute, et x reste à 5."], ["100", "Pour cela, il faudrait que 5 soit plus grand que 5. Or il est égal. Avec >=, la réponse serait oui."]] }
  },
  {
    id: "suite", titre: "Plusieurs if à la suite",
    idee: "L'ordinateur pose les questions **une par une**, dans l'ordre. Chaque fois, il regarde ce que contient la boîte **maintenant**, pas ce qu'elle contenait au début.",
    signes: [[">=", "plus grand ou égal"], ["===", "exactement égal à"], ["-", "moins"]],
    code: ["let x = 10;", "if (x >= 10) { x = x - 4; }", "if (x > 8) { x = x * 2; }", "if (x === 6) { x = x + 1; }"],
    etapes: [
      { l: 0, v: { x: 10 }, t: "Je range 10 dans la boîte `x`." },
      { l: 1, v: { x: 10 }, test: "vrai", t: "Question : 10 est-il plus grand ou égal à 10 ? **Oui**, il est égal. Je fais ce qui est entre `{ }`." },
      { l: 1, v: { x: 6 }, t: "10 − 4 = 6. Je range 6 dans `x`. À partir d'ici, **oublie le 10**." },
      { l: 2, v: { x: 6 }, test: "faux", saute: [2], t: "Question : 6 est-il plus grand que 8 ? **Non.** Je saute. Je ne multiplie pas : `x` reste à 6." },
      { l: 3, v: { x: 6 }, test: "vrai", t: "Question : 6 est-il exactement égal à 6 ? **Oui.** Je fais ce qui est entre `{ }`." },
      { l: 3, v: { x: 7 }, t: "6 + 1 = 7. Je range 7 dans `x`. C'est fini : la réponse est **7**." }
    ],
    retenir: "Avant chaque question, regarde la boîte **maintenant**.",
    essai: { code: ["let x = 3;", "if (x < 5) { x = x + 4; }", "if (x < 5) { x = 0; }"], q: "Que contient x à la fin ?", bonne: 1, choix: [["0", "À la deuxième question, x ne vaut plus 3 mais 7. 7 est-il plus petit que 5 ? Non : on saute."], ["7", "3 < 5 : oui, donc x = 7. Ensuite 7 < 5 : non, on saute."], ["3", "3 est-il plus petit que 5 ? Oui, donc la première ligne change x : 3 + 4 = 7."]] }
  },
  {
    id: "sinon", titre: "else if : on s'arrête au premier oui",
    idee: "`else` veut dire « **sinon** ». Avec `else if`, l'ordinateur descend les questions et **s'arrête au premier oui**. Il ne lit même pas les suivantes.",
    signes: [["else if", "sinon, si…"], ["else", "sinon (dans tous les autres cas)"], ["print()", "j'affiche dans la console"]],
    code: ["let note = 14;", "if (note >= 16) {", "  print(\"super\");", "} else if (note >= 12) {", "  print(\"bien\");", "} else if (note >= 10) {", "  print(\"réussi\");", "} else {", "  print(\"raté\");", "}"],
    etapes: [
      { l: 0, v: { note: 14 }, t: "Je range 14 dans la boîte `note`." },
      { l: 1, v: { note: 14 }, test: "faux", saute: [2], t: "14 est-il plus grand ou égal à 16 ? **Non.** Je passe à la question suivante." },
      { l: 3, v: { note: 14 }, test: "vrai", t: "Sinon : 14 est-il plus grand ou égal à 12 ? **Oui.** J'entre." },
      { l: 4, v: { note: 14 }, out: ["bien"], saute: [5, 6, 7, 8], t: "J'affiche « bien ». J'ai eu un oui, donc **je saute tout le reste**, même si 14 est aussi plus grand que 10." }
    ],
    retenir: "Des `if` séparés : je pose **toutes** les questions. Avec `else if` : je m'arrête au **premier oui**.",
    essai: { code: ["let t = 30;", "if (t > 10) { print(\"doux\"); }", "else if (t > 25) { print(\"chaud\"); }"], q: "Qu'affiche la console ?", bonne: 0, choix: [["doux", "30 > 10 : oui. On affiche « doux » et on s'arrête là."], ["chaud", "30 est bien plus grand que 25, mais cette question n'est jamais posée : la première a déjà répondu oui."], ["doux puis chaud", "Ce serait vrai avec deux if séparés. Ici, il y a else : on s'arrête au premier oui."]] }
  },
  {
    id: "boucle", titre: "for : refaire plusieurs fois",
    idee: "`for` sert à **répéter**. La boîte `i` compte les tours. Avant chaque tour, l'ordinateur demande : « est-ce que je continue ? ».",
    signes: [["let i = 1", "je commence à compter à 1"], ["i <= 3", "je continue tant que i est plus petit ou égal à 3"], ["i++", "à la fin de chaque tour, j'ajoute 1 à i"]],
    code: ["let total = 0;", "for (let i = 1; i <= 3; i++) {", "  total = total + i;", "}"],
    etapes: [
      { l: 0, v: { total: 0 }, t: "Je range 0 dans `total`." },
      { l: 1, v: { total: 0, i: 1 }, test: "vrai", t: "`i` commence à 1. 1 est-il plus petit ou égal à 3 ? **Oui** : je fais le tour." },
      { l: 2, v: { total: 1, i: 1 }, t: "**Tour 1.** total + i = 0 + 1 = 1." },
      { l: 1, v: { total: 1, i: 2 }, test: "vrai", t: "`i` passe à 2. Plus petit ou égal à 3 ? **Oui.**" },
      { l: 2, v: { total: 3, i: 2 }, t: "**Tour 2.** 1 + 2 = 3." },
      { l: 1, v: { total: 3, i: 3 }, test: "vrai", t: "`i` passe à 3. Plus petit ou égal à 3 ? **Oui**, il est égal." },
      { l: 2, v: { total: 6, i: 3 }, t: "**Tour 3.** 3 + 3 = 6." },
      { l: 1, v: { total: 6, i: 4 }, test: "faux", saute: [2], t: "`i` passe à 4. Plus petit ou égal à 3 ? **Non** : la boucle est finie. `total` vaut 6." }
    ],
    retenir: "Pour compter les tours, écris toutes les valeurs de `i` (ici 1, 2, 3) et compte-les : 3 tours.",
    essai: { code: ["for (let i = 0; i < 4; i++) {", "  print(\"bonjour\");", "}"], q: "Combien de fois « bonjour » s'affiche-t-il ?", bonne: 1, choix: [["3", "i vaut 0, 1, 2, 3. N'oublie pas le tour où i vaut 0 : cela fait 4 tours."], ["4", "i vaut 0, 1, 2, 3 : cela fait 4 tours. À 4, on s'arrête, car 4 n'est pas plus petit que 4."], ["5", "Ce serait vrai avec i <= 4 (0, 1, 2, 3, 4). Avec <, le 4 ne compte pas."]] }
  },
  {
    id: "draw", titre: "draw() : le même code qui recommence",
    idee: "`draw()` est relu **60 fois par seconde**, comme les images d'un dessin animé. Une boîte créée **avant** `draw()` garde son nombre d'une fois à l'autre. C'est ce qui fait bouger les choses.",
    signes: [["draw()", "ce bloc recommence sans arrêt"], ["un passage", "une lecture complète de draw()"]],
    code: ["let x = 0;", "function draw() {", "  x = x + 150;", "  if (x > 400) { x = 0; }", "  print(x);", "}"],
    etapes: [
      { l: 0, v: { x: 0 }, t: "Je crée la boîte `x` **une seule fois**, avant `draw()`." },
      { l: 2, v: { x: 150 }, t: "**1er passage.** 0 + 150 = 150." },
      { l: 3, v: { x: 150 }, test: "faux", t: "150 est-il plus grand que 400 ? **Non** : je saute ce qui est entre `{ }`." },
      { l: 4, v: { x: 150 }, out: ["150"], t: "J'affiche 150. Fin du passage : je retourne en haut de `draw()`." },
      { l: 2, v: { x: 300 }, out: ["150"], t: "**2e passage.** La boîte a gardé 150 : 150 + 150 = 300." },
      { l: 3, v: { x: 300 }, test: "faux", out: ["150"], t: "300 est-il plus grand que 400 ? **Non.**" },
      { l: 4, v: { x: 300 }, out: ["150", "300"], t: "J'affiche 300." },
      { l: 2, v: { x: 450 }, out: ["150", "300"], t: "**3e passage.** 300 + 150 = 450." },
      { l: 3, v: { x: 0 }, test: "vrai", out: ["150", "300"], t: "450 est-il plus grand que 400 ? **Oui** : je range 0 dans `x`." },
      { l: 4, v: { x: 0 }, out: ["150", "300", "0"], t: "J'affiche 0, et **pas 450** : `x` a été remis à 0 juste avant." }
    ],
    retenir: "Boîte créée **avant** `draw()` : elle garde son nombre. Boîte créée **dans** `draw()` : elle est refaite à neuf à chaque passage.",
    essai: { code: ["function draw() {", "  let x = 0;", "  x = x + 2;", "  print(x);", "}"], q: "Qu'affiche la console, passage après passage ?", bonne: 1, choix: [["2, 4, 6, 8…", "Ce serait vrai si la boîte était créée avant draw(). Ici, elle est refaite à 0 à chaque passage."], ["2, 2, 2, 2…", "À chaque passage, x repart de 0, puis 0 + 2 = 2. Rien n'avance."], ["0, 0, 0, 0…", "On ajoute 2 avant d'afficher : c'est donc 2 qui s'affiche."]] }
  },
  {
    id: "tableau", titre: "Un tableau : des casiers numérotés",
    idee: "Un tableau est une rangée de casiers. Attention : le premier casier porte le numéro **0**, pas le numéro 1.",
    signes: [["t[0]", "ce qu'il y a dans le premier casier"], ["t.length", "le nombre de casiers"]],
    code: ["let t = [5, 20, 10];", "let a = t[0];", "let b = t[2];", "let n = t.length;"],
    etapes: [
      { l: 0, v: { "t[0]": 5, "t[1]": 20, "t[2]": 10 }, t: "Je crée trois casiers, numérotés 0, 1 et 2." },
      { l: 1, v: { "t[0]": 5, "t[1]": 20, "t[2]": 10, a: 5 }, t: "Le casier numéro 0 est le **premier**. Il contient 5 : je le copie dans `a`." },
      { l: 2, v: { "t[0]": 5, "t[1]": 20, "t[2]": 10, a: 5, b: 10 }, t: "Le casier numéro 2 est le **troisième**. Il contient 10 : je le copie dans `b`." },
      { l: 3, v: { "t[0]": 5, "t[1]": 20, "t[2]": 10, a: 5, b: 10, n: 3 }, t: "Il y a 3 casiers, donc `t.length` vaut 3. Mais le dernier porte le numéro 2 !" }
    ],
    retenir: "Numéro du casier = position − 1. Le dernier casier porte le numéro `length − 1`.",
    essai: { code: ["let prix = [5, 20, 10, 40];", "print(prix[1]);"], q: "Qu'affiche la console ?", bonne: 1, choix: [["5", "5 est dans le premier casier, qui porte le numéro 0."], ["20", "Casier 0 : 5. Casier 1 : 20."], ["1", "1 est le numéro du casier. On affiche ce qu'il y a dedans."]] }
  },
  {
    id: "dessin", titre: "Dessiner : trouver la place d'une forme",
    idee: "La feuille mesure 400 sur 400. On compte à partir du **coin en haut à gauche**. Le 1er nombre : combien je vais vers la **droite**. Le 2e : combien je **descends**.",
    signes: [["circle(x, y, taille)", "x, y = le centre du cercle"], ["square(x, y, taille)", "x, y = le coin en haut à gauche du carré"]],
    code: ["createCanvas(400, 400);", "square(200, 200, 100);", "circle(200, 200, 100);"],
    etapes: [
      { l: 0, v: {}, formes: [], t: "Je prépare une feuille de 400 sur 400. Le point (0, 0) est en haut à gauche." },
      { l: 1, v: {}, formes: [["square", 200, 200, 100]], point: [200, 200], t: "Je vais de 200 vers la droite et je descends de 200 : c'est le point rouge. C'est le **coin** du carré, qui se dessine donc vers la droite et vers le bas." },
      { l: 2, v: {}, formes: [["square", 200, 200, 100], ["circle", 200, 200, 100]], point: [200, 200], t: "Même point, mais pour un cercle, c'est le **centre**. Il est dessiné après le carré, donc il passe **devant**." }
    ],
    retenir: "Cercle : le point est au **centre**. Carré et rectangle : le point est au **coin** en haut à gauche. Le dernier dessiné passe devant.",
    essai: { code: ["// feuille de 400 sur 400", "circle(200, 400, 100);"], q: "Où est le centre du cercle ?", bonne: 1, choix: [["Au milieu du bord du haut", "Le haut, c'est y = 0. Ici, on descend de 400 : on arrive tout en bas."], ["Au milieu du bord du bas", "200 vers la droite : le milieu. 400 vers le bas : tout en bas."], ["Au milieu du bord de droite", "Il faudrait circle(400, 200, 100) : le 1er nombre va vers la droite."]] }
  }
];

/** La matière contient-elle le cours de programmation ? */
const hasCode = (m) => ((m && m.chapitres) || []).some((c) => /^Code #\d/.test(c.titre));

/** Leçons pas à pas d'une matière : programmation ligne par ligne, ou idées étape par étape. */
export function lessonsOf(m) {
  if (!m) return [];
  const own = Object.prototype.hasOwnProperty.call(COMPRENDRE, m.id) ? COMPRENDRE[m.id] : [];
  // Dans l'ordre du cours : la leçon suit son premier chapitre.
  const rank = (l) => (m.chapitres || []).findIndex((c) => c.id === l.ch[0]);
  const sorted = own.map((l) => [rank(l), l]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  return hasCode(m) ? LESSONS.concat(sorted) : sorted;
}
export const hasPasAPas = (m) => lessonsOf(m).length > 0;

/** Leçons utiles pour un chapitre (identifiants), la première étant la plus proche. */
export function lessonFor(m, c) {
  const n = /^Code #(\d+)/.exec((c && c.titre) || "");
  if (!n) { const l = lessonsOf(m).find((x) => c && x.ch && x.ch.includes(c.id)); return l ? l.id : null; }
  return { 0: "dessin", 2: "boite", 3: "si", 5: "boucle", 7: "draw" }[n[1]] || "boite";
}

export const lessonKey = (m, l) => m.id + "|pasapas|" + l.id;
