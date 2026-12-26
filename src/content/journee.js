// « Réussir en une journée » : pour chaque examen, 5 heures découpées en blocs, l'essentiel
// à savoir expliquer et une réponse modèle.
//
// { jour: [jour conseillé, pourquoi], prio, blocs: [{ min, t, liens: [[texte, lien]] }],
//   questions: [[question, réponse courte]], modele: { titre, q, etapes: [[partie, texte]] }, piege }

export const JOURNEE = {
  code: {
    jour: ["Dimanche 3 janvier", "fin avant 18 h : c'est la veille de l'examen."],
    prio: "Écrire une analyse d'image complète en 40 minutes.",
    blocs: [
      { min: 60, t: "Code : suivre 5 petits programmes ligne par ligne (variables, `if`, `for`, tableaux)", liens: [["Variables", "#pasapas-code-boite"], ["Plusieurs if", "#pasapas-code-suite"], ["Boucle for", "#pasapas-code-boucle"], ["Tableaux", "#pasapas-code-tableau"], ["Dessiner", "#pasapas-code-dessin"]] },
      { min: 45, t: "Le QCM de révision du cours, en écrivant la valeur des variables", liens: [["QCM de révision", "#c-code-c8-quiz"]] },
      { min: 45, t: "Son : leçons 10 à 12, puis les paires de mots", liens: [["Le son, un événement", "#pasapas-code-evenement"], ["Hauteur, intensité, timbre", "#pasapas-code-hauteur"], ["Sonification", "#pasapas-code-sonification"]] },
      { min: 60, t: "Image : leçons 13 à 17, surtout la Gestalt et les figures", liens: [["Iconicité", "#pasapas-code-iconicite"], ["Gestalt", "#pasapas-code-gestalt"], ["Connotation", "#pasapas-code-connotation"], ["Figures", "#pasapas-code-figures"], ["Croix d'analyse", "#pasapas-code-croix"]] },
      { min: 40, t: "Une analyse d'image chronométrée, sans le cours", liens: [["S'entraîner à l'analyse", "#analyse-code"], ["Écrire l'analyse", "#pasapas-code-epreuve"]] },
      { min: 50, t: "Corriger, puis refaire seulement les erreurs", liens: [["Examen blanc", "#epreuve-code"], ["Fiche dernière heure", "#flash-code"]] }
    ],
    questions: [
      ["Que fait `x = x + 3` ?", "On prend la valeur actuelle, on ajoute 3, on remplace l'ancienne valeur."],
      ["Que fait `if` ?", "Si le test est vrai, on exécute le bloc. Sinon, on le saute."],
      ["Combien de tours : `i = 0 ; i < 5 ; i++` ?", "5 tours : 0, 1, 2, 3, 4."],
      ["Différence entre `setup()` et `draw()` ?", "`setup()` : une fois. `draw()` : environ 60 fois par seconde."],
      ["Hauteur, intensité, timbre ?", "Hauteur : grave ou aigu (Hz). Intensité : faible ou fort (dB). Timbre : les harmoniques."],
      ["Sonorisation ou sonification ?", "Ajouter un son à un lieu ou à une image ; concevoir le son de l'objet lui-même."],
      ["Dénotation et connotation ?", "Ce que je vois ; ce que ça évoque."],
      ["Les 5 parties de l'analyse ?", "Information, description (/3), perception (/3), signification (/10), conclusion."],
      ["Comment écrire une figure ?", "VOIR (la preuve), NOM (la figure), SENS (le message)."],
      ["Différence entre `&&` et `||` ?", "`&&` : les deux tests doivent être vrais. `||` : un seul suffit."],
      ["Que vaut `t[1]` si `t = [4, 9, 7]` ?", "9. On compte à partir de 0 : `t[0]` vaut 4."],
      ["Où est le point (0, 0) ?", "En haut à gauche. x va vers la droite, y descend."],
      ["Géophonie, biophonie, anthropophonie ?", "Nature non vivante (vent) ; êtres vivants non humains (cigales) ; humains (voix)."],
      ["Qu'est-ce qu'un son acousmatique ?", "Un son dont on ne voit pas la source, comme à la radio."],
      ["Signifiant, signifié, référent ?", "Ce que je perçois ; l'idée qui me vient ; la chose réelle."],
      ["Que fait la schématisation ?", "Elle simplifie : l'iconicité baisse, mais l'image se lit plus vite."],
      ["La loi de prégnance ?", "L'œil repère vite une figure simple et stable. C'est la loi dominante."],
      ["Métaphore ou métonymie ?", "Métaphore : on rapproche deux mondes. Métonymie : on remplace par quelque chose de lié."],
      ["Hyperbole ou litote ?", "Exagérer ; dire moins pour suggérer davantage."]
    ],
    modele: {
      titre: "Une analyse d'image courte", q: "Image inventée pour s'entraîner : une bouteille de sauce piquante, avec une mèche allumée à la place du bouchon, sur un fond noir.",
      etapes: [
        ["Information", "Il s'agit d'une **publicité** pour une sauce piquante, destinée au grand public."],
        ["Description", "On voit une bouteille rouge au **centre**, sur un fond noir. Une mèche allumée remplace le bouchon."],
        ["Perception", "Le regard entre par la flamme, très claire sur le noir : c'est la **distinction fond-forme**. Il descend ensuite vers la marque."],
        ["Signification", "La mèche fait penser à de la dynamite : c'est une **métaphore**. La sauce est comparée à un explosif, donc elle est très piquante. C'est aussi une **hyperbole**, car une sauce n'explose pas."],
        ["Conclusion", "L'image est efficace : on comprend le message sans lire de texte."]
      ]
    },
    piege: "Ne donne pas le sens dans la description. Garde-le pour la signification."
  },
  hist: {
    jour: ["Samedi 2 janvier", "la veille de l'examen est prise par Code. Revois les dates le 4 après-midi et le 5 au matin."],
    prio: "Les 66 dates, apprises par chaînes de causes.",
    blocs: [
      { min: 60, t: "Les 66 dates : cache une colonne, note les ratées, refais-les", liens: [["Fabriquer des chaînes", "#pasapas-hist-dates"], ["Frise des dates", "#frise"]] },
      { min: 75, t: "1789 à 1918 : leçons 1 à 5, puis les questions", liens: [["1789", "#pasapas-hist-periodes"], ["Révolution", "#pasapas-hist-revolution"], ["Libéralisme", "#pasapas-hist-liberal"], ["Industrie et colonies", "#pasapas-hist-vapeur"], ["14-18", "#pasapas-hist-engrenage"]] },
      { min: 75, t: "1918 à aujourd'hui : leçons 6 à 11, puis les questions", liens: [["1929 à Hitler", "#pasapas-hist-krach"], ["Question royale", "#pasapas-hist-royale"], ["Guerre froide", "#pasapas-hist-froide"], ["Europe", "#pasapas-hist-schuman"], ["Décolonisation", "#pasapas-hist-independances"], ["Trente Glorieuses", "#pasapas-hist-glorieuses"]] },
      { min: 45, t: "Le quiz des dates sur le site", liens: [["Quiz des 66 dates", "#c-hist-c12-quiz"]] },
      { min: 45, t: "Une question ouverte du XIXᵉ et une du XXᵉ siècle, à l'écrit, puis correction", liens: [["Examen blanc", "#epreuve-hist"], ["Question XIXᵉ", "#c-hist-c3-examen"], ["Question XXᵉ", "#c-hist-c7-examen"]] }
    ],
    questions: [
      ["Pourquoi commencer en 1789 ?", "Rupture politique et idéologique, pas économique. Toute périodisation est artificielle."],
      ["Causes de la Révolution française ?", "Absolutisme contesté, idées nouvelles, crise sociale, crise économique et financière (1788)."],
      ["Libéralisme ou démocratie ?", "Libéralisme : liberté, pouvoir limité, vote réservé à ceux qui paient (cens). Démocratie : égalité et suffrage universel. En Belgique : 1893, 1921, 1948."],
      ["Pourquoi l'Angleterre s'industrialise-t-elle d'abord ?", "Marché unifié, corporations faibles, révolution agricole, machine à vapeur."],
      ["Le Congo ?", "1885 : Léopold II. 1908 : la Belgique. 30 juin 1960 : indépendance. 1965 : Mobutu."],
      ["Causes de 14-18 ?", "Nationalismes, rivalités, armements, territoires, alliances. Étincelle : Sarajevo, 28 juin 1914."],
      ["De 1929 à Hitler ?", "Krach (24 octobre 1929), chômage, démocratie fragile et réparations ; Hitler chancelier en 1933."],
      ["La Question royale ?", "Capitulation du 28 mai 1940 ; le roi reste, le gouvernement part à Londres. 1950 : consultation (57,68 % de oui) et émeutes. 1951 : abdication."],
      ["La guerre froide ?", "Rivalité États-Unis / URSS sans affrontement direct, avec menace nucléaire. 1947 à 1989-1991."],
      ["L'Europe ?", "Schuman (9 mai 1950), CECA, traités de Rome (1957), Maastricht (1992), élargissement (2004), Brexit (2016)."],
      ["Les Trente Glorieuses ?", "Croissance, plein emploi, consommation. Fin : choc pétrolier de 1973."]
    ],
    modele: {
      titre: "Une réponse à une question ouverte", q: "Question : expliquez la Question royale.",
      etapes: [
        ["Cause", "Le 28 mai 1940, Léopold III capitule et reste en Belgique, alors que le gouvernement part à Londres."],
        ["Faits datés", "Après la guerre, son frère Charles est régent. Le 12 mars 1950, une consultation populaire donne 57,68 % de oui à son retour, mais des émeutes éclatent."],
        ["Conséquence", "Léopold III abdique en 1951, au profit de Baudouin. La crise a montré les divisions du pays."]
      ]
    },
    piege: "Dans une question ouverte, donne une cause, un fait daté et une conséquence. Une liste de dates ne suffit pas."
  },
  ecri: {
    jour: ["Mercredi 6 janvier", "la veille de l'examen."],
    prio: "T'entraîner à repérer et à vérifier chaque mot douteux. Les ressources sont autorisées sur PC ou tablette, mais pas le téléphone ni la communication.",
    blocs: [
      { min: 30, t: "Préparer ses outils : dictionnaire, conjugueur, règles du CCDMD, en favoris", liens: [["Accents et traits d'union", "#c-ecri-c4-resume"], ["Nouvelle orthographe", "#c-ecri-c11-resume"]] },
      { min: 75, t: "Le chapitre « Les fautes courantes » : c'est la source des dictées", liens: [["Les fautes courantes", "#c-ecri-c3-resume"], ["Quiz", "#c-ecri-c3-quiz"]] },
      { min: 60, t: "Participe passé, homonymes et -rai / -rais : leçons et quiz", liens: [["Participe passé", "#pasapas-ecri-avoir"], ["Pronominaux", "#pasapas-ecri-pronominal"], ["Homonymes", "#pasapas-ecri-homonymes"], ["-rai ou -rais", "#pasapas-ecri-rai"]] },
      { min: 60, t: "Une dictée du cahier d'entraînement : entourer, vérifier, corriger", liens: [["Dictée", "#dictee"]] },
      { min: 45, t: "Un récit de BD en 6 phrases", liens: [["Récit de BD", "#recit-ecri"], ["Une phrase par étape", "#pasapas-ecri-bd"]] },
      { min: 30, t: "Noter ses propres fautes sur une page, avec la règle", liens: [["Fiche dernière heure", "#flash-ecri"]] }
    ],
    questions: [
      ["Participe passé avec « avoir » ?", "Accord avec le COD seulement s'il est placé avant : « les pommes, il les a mangées »."],
      ["« Elle s'est lavé les mains » ?", "Pas d'accord : le COD « les mains » est après."],
      ["Toujours invariables ?", "« Ils se sont rendu compte », « ils se sont succédé »."],
      ["-rai ou -rais ?", "Remplace par « nous » : souhaiterons (futur) ou souhaiterions (conditionnel)."],
      ["Après « si » ?", "Jamais de conditionnel : « si j'avais », pas « si j'aurais »."],
      ["Après « bien que » ?", "Subjonctif : « bien que j'aie »."],
      ["Quoique ou quoi que ?", "« Bien que » marche : quoique. Sinon : quoi que."],
      ["Couleurs ?", "« Vertes » s'accorde. « Orange », « marron » et « bleu marine » sont invariables."],
      ["Belge ou Belges ?", "Majuscule pour les habitants (les Belges), minuscule pour la langue et l'adjectif."],
      ["La virgule ?", "Jamais une seule virgule entre le sujet et son verbe."],
      ["Les 6 phrases de la BD ?", "Situation, problème, réaction, développement, coup de théâtre, fin. Au présent, avec des connecteurs, sans dialogue."]
    ],
    modele: {
      titre: "Un récit de BD en 6 phrases", q: "Histoire inventée pour s'entraîner : un enfant veut faire un gâteau.",
      etapes: [
        ["Situation", "Un samedi matin, Léo décide de préparer un gâteau pour sa mère."],
        ["Problème", "Mais, en ouvrant le placard, il découvre qu'il n'y a plus de farine."],
        ["Réaction", "Il court alors chez sa voisine, qui lui en donne un grand sac."],
        ["Développement", "De retour à la cuisine, il mélange tout si vite que la pâte éclabousse les murs."],
        ["Coup de théâtre", "Au même moment, sa mère rentre avec un gâteau acheté à la boulangerie."],
        ["Fin", "Finalement, ils nettoient la cuisine ensemble, puis partagent les deux gâteaux."]
      ]
    },
    piege: "Compte tes phrases : exactement 6. Et raconte l'histoire au lieu de décrire les cases."
  },
  filo: {
    jour: ["Mercredi 30 décembre", "la veille de l'examen est prise par Expression écrite. Revois les questions le 7 après-midi."],
    prio: "Savoir rédiger les questions en marge : définition, explication, exemple.",
    blocs: [
      { min: 75, t: "Socrate, Platon, Aristote : leçon, puis 3 mots-clés pour chaque question du syllabus", liens: [["La caverne", "#pasapas-filo-caverne"], ["Les questions du syllabus", "#c-filo-c1-examen"]] },
      { min: 75, t: "Descartes et Pascal : même méthode", liens: [["Le doute", "#pasapas-filo-doute"], ["Les questions du syllabus", "#c-filo-c2-examen"]] },
      { min: 60, t: "Kant, puis Schopenhauer et Nietzsche : même méthode", liens: [["Impératif catégorique", "#pasapas-filo-imperatif"], ["Phénomène et noumène", "#pasapas-filo-phenomene"], ["Questions Kant", "#c-filo-c3-examen"], ["Questions Schopenhauer et Nietzsche", "#c-filo-c4-examen"]] },
      { min: 45, t: "Bergson, Arendt et les sept opérations : les leçons seulement", liens: [["Bergson", "#pasapas-filo-duree"], ["Arendt", "#pasapas-filo-arendt"], ["Élucider", "#pasapas-filo-lumiere"], ["Se connaître", "#pasapas-filo-miroir"], ["Prospecter", "#pasapas-filo-prospecter"], ["Le sens", "#pasapas-filo-sens"], ["Le bonheur", "#pasapas-filo-bonheur"]] },
      { min: 45, t: "Rédiger deux réponses complètes sans le cours, puis comparer", liens: [["Examen blanc", "#epreuve-filo"], ["Fiche dernière heure", "#flash-filo"]] }
    ],
    questions: [
      ["La maïeutique ?", "Socrate « accouche » les esprits par des questions, comme sa mère sage-femme."],
      ["Les deux maximes de Socrate ?", "« Je sais que je ne sais rien » et « Connais-toi toi-même »."],
      ["La caverne ?", "Le monde sensible est une illusion. La philosophie mène vers les idées et le Bien (le soleil)."],
      ["Platon ou Aristote ?", "Platon : idéaliste. Aristote : empiriste, fondateur de la logique, morale du juste milieu."],
      ["Le cogito ?", "Je doute de tout, mais je ne peux pas douter que je pense : « je pense donc je suis »."],
      ["Le morceau de cire ?", "Tout change, pourtant c'est la même cire : on connaît par l'entendement, pas par les sens."],
      ["Pascal ?", "L'homme est un roseau pensant. Le pari : croire, c'est tout gagner ou ne rien perdre."],
      ["Phénomène et noumène (Kant) ?", "Ce qui nous apparaît ; la chose en soi, qu'on ne peut pas connaître."],
      ["L'impératif catégorique ?", "Agis seulement selon une règle que tu peux vouloir pour tous, sans condition."],
      ["La volonté ?", "Schopenhauer : un vouloir-vivre aveugle, source de souffrance. Nietzsche : une volonté de puissance, créatrice et destructrice."],
      ["Morale des esclaves, des maîtres ?", "La première dit « non » par ressentiment ; la seconde s'affirme elle-même."],
      ["Bergson ?", "Le temps de l'horloge se découpe ; la durée se vit, comme une mélodie."],
      ["Arendt ?", "Travail (ce qui ne dure pas), œuvre (ce qui dure), action (publique). Banalité du mal : cesser de penser."],
      ["Le triangle du sens ?", "Sensation, signification, orientation."]
    ],
    modele: {
      titre: "Une réponse à une question du syllabus", q: "Question : qu'est-ce que l'allégorie de la caverne nous enseigne ?",
      etapes: [
        ["Définition", "L'allégorie de la caverne est un récit de Platon sur la connaissance."],
        ["Explication", "Des prisonniers prennent des ombres pour la réalité. De même, le monde sensible, celui des sens, n'est qu'une illusion."],
        ["Exemple", "Celui qui sort voit peu à peu le soleil, qui représente l'idée du Bien : la philosophie mène du sensible à l'intelligible."],
        ["Conclusion", "Connaître demande donc un effort : il faut se détourner des apparences."]
      ]
    },
    piege: "La précision des définitions et l'argumentation comptent. Écris des phrases, pas une liste de mots."
  },
  medi: {
    jour: ["Samedi 9 janvier", "le 10 sert à l'examen blanc et aux erreurs."],
    prio: "Les grandes théories (qui, quoi, un exemple) et les lois européennes.",
    blocs: [
      { min: 60, t: "Théories : chapitres « Socio des médias » 2, 3 et 4", liens: [["Les écoles", "#pasapas-medi-ecoles"], ["Les effets", "#pasapas-medi-effets"], ["Propagande", "#pasapas-medi-propagande"]] },
      { min: 75, t: "Internet, recherche, réseaux, gouvernance : chapitres IAMN 1 à 5", liens: [["Internet", "#pasapas-medi-internet"], ["Bulles", "#pasapas-medi-bulle"], ["Producteurs", "#pasapas-medi-zones"], ["Identité", "#pasapas-medi-identite"], ["Gouvernance", "#pasapas-medi-gouvernance"]] },
      { min: 75, t: "Économie, culture, fractures, politique, éducation : chapitres IAMN 6 à 10", liens: [["Géants du Web", "#pasapas-medi-gagnant"], ["Mèmes", "#pasapas-medi-meme"], ["Fractures", "#pasapas-medi-fractures"], ["Surveillance", "#pasapas-medi-panoptique"], ["Éducation", "#pasapas-medi-eduquer"]] },
      { min: 45, t: "Histoire des médias, défis actuels et les deux lectures", liens: [["Télégraphe", "#pasapas-medi-telegraphe"], ["Le médium", "#pasapas-medi-medium"], ["Deux lectures", "#pasapas-medi-confident"]] },
      { min: 45, t: "Les questions sans regarder, puis les quiz des chapitres faibles", liens: [["Examen blanc", "#epreuve-medi"], ["Fiche dernière heure", "#flash-medi"]] }
    ],
    questions: [
      ["Internet ou le Web ?", "Internet : le réseau de réseaux. Le Web : un service qui passe dessus (Berners-Lee, 1991)."],
      ["La neutralité du Net ?", "Aucun paquet de données ne doit être discriminé."],
      ["Les bulles de filtres ?", "La personnalisation montre surtout ce qui nous ressemble."],
      ["L'identité numérique ?", "Déclarative (ce que je dis), agissante (ce que je fais), calculée (les chiffres)."],
      ["RGPD, DSA, IA Act ?", "Données personnelles ; contenus et plateformes ; intelligence artificielle, par niveaux de risque."],
      ["Pourquoi les géants gagnent-ils ?", "Effets de réseau et rendements croissants : « winner takes all »."],
      ["Mème ou buzz ?", "Le mème est transformé par ceux qui le partagent."],
      ["Les trois fractures ?", "Accès ; compétences et usages ; participation sociale."],
      ["Fonctionnalisme ou Francfort ?", "Les médias assurent la cohésion ; ils produisent du conformisme (industrie culturelle)."],
      ["Two-step flow ?", "Médias, puis leaders d'opinion, puis groupes proches (Katz et Lazarsfeld)."],
      ["Agenda setting ?", "Les médias disent à quoi penser, pas quoi penser (McCombs et Shaw)."],
      ["Spirale du silence ?", "On se tait par peur d'être isolé (Noelle-Neumann)."],
      ["L'opinion publique selon Bourdieu ?", "Elle « n'existe pas » : les sondages reposent sur trois postulats faux."],
      ["Publicité ou propagande ?", "Mêmes techniques ; but commercial ou politique."],
      ["McLuhan ?", "« Le message, c'est le médium » : le média transforme la société plus que son contenu."]
    ],
    modele: {
      titre: "Une réponse sur une théorie", q: "Question : expliquez l'agenda setting.",
      etapes: [
        ["Qui et quand", "L'agenda setting est une théorie de McCombs et Shaw (1972)."],
        ["Idée", "Les médias ne nous disent pas quoi penser, mais **à quoi** penser."],
        ["Exemple", "Si tous les journaux parlent d'un sujet pendant une semaine, le public le juge important."],
        ["Limite", "Ce n'est pas une influence totale : les effets des médias sont surtout indirects, et chacun choisit ce qu'il regarde."]
      ]
    },
    piege: "Associe toujours une théorie à son auteur et à un exemple."
  },
  crit: {
    jour: ["Mardi 12 janvier", "la veille de l'examen."],
    prio: "Savoir définir la propagande et la distinguer du reste, avec un exemple.",
    blocs: [
      { min: 75, t: "Chapitres 1 à 3 : leçons, puis résumés", liens: [["Critiquer", "#pasapas-crit-critiquer"], ["Les mots", "#pasapas-crit-langue"], ["Résumé du chapitre 1", "#c-crit-c1-resume"], ["Chapitre 2", "#c-crit-c2-resume"], ["Chapitre 3", "#c-crit-c3-resume"]] },
      { min: 90, t: "Chapitres 4 à 6 : propagande, langue, cinéma", liens: [["Propagande", "#pasapas-crit-propagande"], ["Film de commande", "#pasapas-crit-commande"], ["Arendt et Klemperer", "#c-crit-c5-resume"]] },
      { min: 45, t: "Chapitre 7 : les fausses informations", liens: [["Illusion de vérité", "#pasapas-crit-verite"], ["Résumé", "#c-crit-c7-resume"]] },
      { min: 45, t: "Analyser un vrai reportage : musique, mots, qui parle, équilibre", liens: [["Les questions à se poser", "#c-crit-c1-examen"]] },
      { min: 45, t: "Les questions à l'écrit, puis correction", liens: [["Examen blanc", "#epreuve-crit"], ["Fiche dernière heure", "#flash-crit"]] }
    ],
    questions: [
      ["Critiquer, est-ce rejeter ?", "Non. C'est être vigilant (ouvert), pas dogmatique (fermé)."],
      ["Que regarder dans un reportage ?", "La musique, les mots, qui parle, à qui on donne la parole, l'équilibre."],
      ["La propagande ?", "Diffusion en masse d'une idéologie, par tous les moyens, pour influencer l'opinion."],
      ["Propagande ou apparat ?", "Convaincre pour prendre ou garder le pouvoir ; montrer sa splendeur parce qu'on l'a déjà."],
      ["Les limites du décryptage ?", "Il utilise parfois les méthodes qu'il dénonce. Il faut aussi décrypter les décryptages."],
      ["La LTI (Klemperer) ?", "La langue du IIIᵉ Reich : les mots agissent comme de petites doses d'arsenic."],
      ["La langue de bois ?", "Un discours « tenu par personne », coupé de la réalité."],
      ["Le totalitarisme (Arendt) ?", "Fascisme et communisme ; la désolation unit terreur, idéologie et masses."],
      ["Bernays ?", "Neveu de Freud, relations publiques, « flambeaux de la liberté »."],
      ["L'illusion de vérité ?", "Une info répétée semble plus vraie, même si elle est signalée comme douteuse."]
    ],
    modele: {
      titre: "Une définition qui distingue", q: "Question : définissez la propagande et distinguez-la de l'apparat.",
      etapes: [
        ["Définition", "La propagande est la diffusion en masse d'une idéologie, par tous les moyens, pour influencer l'opinion."],
        ["Différence", "Elle cherche à convaincre, pour devenir ou rester dictateur. L'apparat montre la splendeur d'un pouvoir déjà en place, comme celui d'un roi."],
        ["Nuance", "Toute persuasion n'est donc pas de la propagande."]
      ]
    },
    piege: "Le critique n'a pas toujours raison, et le grand média n'a pas toujours tort."
  },
  ecop: {
    jour: ["Date à vérifier", "l'examen n'est pas daté dans les documents du cours. Place cette journée la veille."],
    prio: "Savoir faire bouger les courbes d'offre et de demande.",
    blocs: [
      { min: 60, t: "Chapitres 0 à 2 : coût d'opportunité, grands courants, PIB", liens: [["Coût d'opportunité", "#pasapas-ecop-opportunite"], ["Les courants", "#pasapas-ecop-courants"], ["PIB", "#pasapas-ecop-pib"]] },
      { min: 90, t: "Chapitres 4 à 6 : échange, offre et demande, surplus. Dessine chaque graphique", liens: [["Avantage comparatif", "#pasapas-ecop-comparatif"], ["Offre et demande", "#pasapas-ecop-courbes"], ["Surplus", "#pasapas-ecop-surplus"]] },
      { min: 60, t: "Chapitres 3, 7 et 8 : inégalités, entreprises, chômage", liens: [["Gini", "#pasapas-ecop-gini"], ["Marchés", "#pasapas-ecop-monopole"], ["Chômage", "#pasapas-ecop-chomage"]] },
      { min: 45, t: "Chapitre 9 et lectures : monnaie, Ostrom, Donut", liens: [["Création de monnaie", "#pasapas-ecop-banque"], ["Ostrom", "#pasapas-ecop-communs"]] },
      { min: 45, t: "Les questions, puis les quiz ratés", liens: [["Examen blanc", "#epreuve-ecop"], ["Fiche dernière heure", "#flash-ecop"]] }
    ],
    questions: [
      ["Le coût d'opportunité ?", "La valeur de la meilleure option abandonnée."],
      ["Le PIB ?", "La valeur des biens et services finaux produits sur un territoire. Y = C + I + G + (X − M). Il ignore les inégalités et l'environnement."],
      ["Nominal ou réel ?", "Le PIB réel est corrigé de l'inflation."],
      ["Le coefficient de Gini ?", "De 0 (égalité) à 1 (inégalité maximale)."],
      ["L'avantage comparatif ?", "Avoir le coût d'opportunité le plus faible."],
      ["Glisser ou déplacer ?", "Le prix fait glisser sur la courbe. Tout le reste déplace la courbe."],
      ["Prix plafond, prix plancher ?", "S'ils sont contraignants : pénurie ; excédent."],
      ["Le surplus du consommateur ?", "Ce que j'étais prêt à payer, moins le prix payé."],
      ["Une externalité ?", "Un effet sur les autres que le prix ne compte pas. Négative : on produit trop."],
      ["Un chômeur ?", "Sans emploi, disponible et en recherche active. Types : frictionnel, structurel, cyclique."],
      ["Qui crée la monnaie ?", "Les banques, surtout, en accordant des crédits. La BCE vise une inflation proche de 2 %."],
      ["Ostrom ?", "Une communauté peut gérer un bien commun, contre la « tragédie » de Hardin."]
    ],
    modele: {
      titre: "Un graphique d'offre et de demande", q: "Question : le prix du blé augmente. Que se passe-t-il sur le marché du pain ?",
      etapes: [
        ["Quelle courbe ?", "Le blé est un coût de production : c'est la courbe d'**offre** qui bouge."],
        ["Dans quel sens ?", "Produire coûte plus cher : l'offre diminue et se déplace vers la **gauche**."],
        ["Nouvel équilibre ?", "Le prix du pain **monte** et la quantité vendue **baisse**."]
      ]
    },
    piege: "Pour un graphique, demande-toi toujours : quelle courbe, dans quel sens, quel nouvel équilibre ?"
  },
  nara: {
    jour: ["Date à vérifier", "l'examen n'est pas daté dans les documents du cours. Place cette journée la veille."],
    prio: "Le schéma protagoniste, objectif, obstacles, appliqué à un film que tu connais.",
    blocs: [
      { min: 75, t: "Chapitres 1 à 4 : idée, intrigue, dramaturgie, ironie dramatique", liens: [["L'idée", "#pasapas-nara-etincelle"], ["L'intrigue", "#pasapas-nara-maillon"], ["Le schéma", "#pasapas-nara-schema"], ["L'ironie", "#pasapas-nara-ironie"]] },
      { min: 75, t: "Chapitres 5 à 9 : crédibilité, originalité, personnages, descriptions, dialogues", liens: [["Crédibilité", "#pasapas-nara-credible"], ["Clichés", "#pasapas-nara-cliche"], ["Personnages", "#pasapas-nara-defauts"], ["Descriptions", "#pasapas-nara-omettre"], ["Dialogues", "#pasapas-nara-dialogue"]] },
      { min: 60, t: "Chapitres 10 à 13 : temps, roman historique, style, mise en page", liens: [["Le temps", "#pasapas-nara-ellipse"], ["Anachronisme", "#pasapas-nara-anachronisme"], ["Le style", "#pasapas-nara-vitre"], ["Mise en page", "#pasapas-nara-tiret"]] },
      { min: 30, t: "Formes littéraires : enjeu, identification, genres", liens: [["Enjeu et identification", "#pasapas-nara-enjeu"]] },
      { min: 60, t: "Appliquer chaque notion à un film ou à un roman connu, puis les quiz", liens: [["Examen blanc", "#epreuve-nara"], ["Fiche dernière heure", "#flash-nara"]] }
    ],
    questions: [
      ["L'intrigue ?", "Une chaîne logique d'événements. Si on peut ôter un passage sans gêner l'action, ce n'est pas de l'intrigue."],
      ["Le protagoniste ?", "Celui qui vit le plus de conflit, pas forcément le héros."],
      ["Les obstacles ?", "Externes, internes (plus forts) ou externes d'origine interne."],
      ["L'ironie dramatique ?", "Le lecteur sait ce qu'un personnage ignore. Installation, exploitation, résolution."],
      ["Rendre crédible ?", "Préparer en amont, donner des détails concrets, éviter les coïncidences."],
      ["Un bon personnage ?", "Contrasté, moteur, avec un objectif clair."],
      ["Bien décrire ?", "Quelques traits choisis : « l'art d'omettre »."],
      ["Un faux dialogue ?", "On dit à quelqu'un ce qu'il sait déjà, pour informer le lecteur."],
      ["L'ellipse ?", "On saute un moment pour accélérer le récit."],
      ["Le pire anachronisme ?", "Celui d'esprit : donner des pensées modernes à un personnage du passé."],
      ["Le bon style ?", "Clair, comme une vitre transparente (Orwell)."]
    ],
    modele: {
      titre: "Appliquer le schéma à une histoire", q: "Exemple inventé : une boulangère veut sauver sa boutique.",
      etapes: [
        ["Protagoniste", "La boulangère : c'est elle qui vit le plus de conflit."],
        ["Objectif", "Garder sa boutique ouverte."],
        ["Obstacle externe", "Un supermarché ouvre en face."],
        ["Obstacle interne", "Elle n'ose pas demander de l'aide."],
        ["Ironie dramatique", "Le lecteur sait que son propriétaire a déjà vendu l'immeuble. Elle l'ignore."]
      ]
    },
    piege: "Pour chaque notion, prépare un exemple du cours."
  }
};
