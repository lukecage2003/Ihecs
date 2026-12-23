// Séance guidée d'un chapitre : les étapes d'une première lecture efficace.
// Ordre fondé sur la recherche (voir la page Méthode) : pré-test, lecture active,
// rappel de mémoire, quiz, fiches, explication à voix haute. Pur.

const DEFAULT_CHAPTER_MIN = 45;

/**
 * @returns {{id: string, tab: string, min: number, titre: string, consigne: string, pretest?: string[]}[]}
 *   les étapes possibles pour ce chapitre (une étape sans contenu est sautée).
 */
export function guideSteps(c) {
  const quiz = (c && c.quiz) || [], fiches = (c && c.fiches) || [], points = (c && c.pointsCles) || [];
  const read = Math.max(10, ((c && c.duree) || DEFAULT_CHAPTER_MIN) - 25);
  const steps = [
    { id: "survol", tab: "resume", min: 3, titre: "Survol et pré-test",
      consigne: "Lis seulement les titres du sommaire. Puis essaie de répondre de tête aux questions ci-dessous, avant de lire : même une réponse fausse aide à retenir la bonne ensuite.",
      pretest: quiz.slice(0, 3).map((q) => q.q) },
    { id: "lecture", tab: "resume", min: read, titre: "Lecture active",
      consigne: "Lis le résumé partie par partie. À la fin de chaque partie, regarde ailleurs et redis-la en une phrase, avec tes mots. Demande-toi « pourquoi ? » et trouve un exemple." },
    { id: "rappel", tab: "essentiel", min: 10, titre: "Rappel de mémoire",
      consigne: "Clique « Commencer » dans « Rappel de mémoire » : écris tout ce dont tu te souviens sans regarder, puis compare avec les points clés. C'est l'étape qui fait le plus retenir." },
    { id: "quiz", tab: "quiz", min: 7, titre: "Quiz",
      consigne: "Réponds sans regarder le cours. Vise 80 % : en dessous, relis seulement les passages ratés et refais le quiz." },
    { id: "fiches", tab: "fiches", min: 5, titre: "Fiches",
      consigne: "Réponds dans ta tête avant de retourner chaque fiche, et note-toi honnêtement : les fiches ratées reviendront plus vite." },
    { id: "feynman", tab: "essentiel", min: 2, titre: "Explique à voix haute",
      consigne: "Sans notes, explique le chapitre en 2 minutes, comme à un ami qui n'y connaît rien. Là où tu bloques : c'est ce qu'il faudra revoir demain." }
  ];
  if (!quiz.length) steps[0].consigne = "Lis seulement les titres du sommaire, et pose-toi 2 ou 3 questions auxquelles le chapitre devrait répondre.";
  return steps.filter((s) => (s.id !== "quiz" || quiz.length) && (s.id !== "fiches" || fiches.length) && (s.id !== "rappel" || points.length));
}

/** Durée totale de la séance, en minutes. */
export const guideMinutes = (c) => guideSteps(c).reduce((a, s) => a + s.min, 0);
