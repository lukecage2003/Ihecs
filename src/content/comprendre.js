// « Comprendre pas à pas » : pour chaque matière (hors programmation), les idées
// difficiles racontées étape par étape. Les faits viennent des résumés du cours ;
// les comparaisons de la vie courante (« idee ») sont ajoutées pour comprendre.
//
// Leçon : { id, ch: [chapitres concernés], titre, idee, etapes: [[question, réponse]],
//           retenir, essai: { q, choix: [[réponse, explication]], bonne } }

const HIST = [
  { id: "revolution", ch: ["c2"], titre: "Pourquoi la Révolution éclate en 1789",
    idee: "Imagine une marmite sur le feu, avec un couvercle bloqué. La colère monte depuis longtemps. Il suffit d'un problème de plus pour que tout saute.",
    etapes: [
      ["Comment la société est-elle organisée avant 1789 ?", "C'est l'**Ancien Régime** : une société d'**ordres** et un roi **absolu**. La place de chacun dépend de sa naissance."],
      ["Qui n'est pas content de sa place ?", "La **bourgeoisie**. Elle monte dans la société, mais l'organisation du pays ne suit pas. Des **idées nouvelles** contestent aussi le pouvoir absolu."],
      ["Qu'est-ce qui met le feu ?", "La **crise économique et financière** de 1788. Le roi doit convoquer les **États généraux**."],
      ["Que se passe-t-il en 1789 ?", "**17 juin** : Assemblée nationale. **14 juillet** : prise de la Bastille. **26 août** : Déclaration des droits de l'homme et du citoyen."],
      ["Et le roi, que devient-il ?", "D'abord, son pouvoir est limité : **monarchie constitutionnelle** (1791). Puis il le perd : **République** (1792). Il est exécuté en **1793**."]
    ],
    retenir: "Société bloquée + idées nouvelles + crise d'argent → États généraux → Révolution.",
    essai: { q: "Pourquoi le roi convoque-t-il les États généraux ?", bonne: 1, choix: [["Parce que la Bastille est tombée", "C'est l'inverse : la Bastille tombe le 14 juillet, après l'ouverture des États généraux."], ["À cause de la crise économique et financière", "La crise de 1788 oblige le roi à les convoquer. C'est le déclencheur."], ["Pour créer la République", "La République n'arrive qu'en 1792. Le roi n'en voulait pas."]] } },
  { id: "liberal", ch: ["c3"], titre: "Libéralisme ou démocratie : la différence",
    idee: "Imagine un club. Les **libéraux** disent : « chacun est libre, et les membres qui paient décident ». Les **démocrates** disent : « tous les membres décident ».",
    etapes: [
      ["Que veulent les libéraux du XIXe siècle ?", "La **liberté** de l'individu et un pouvoir **limité**. Ce courant est porté par la **bourgeoisie**."],
      ["Qui peut voter, pour eux ?", "Ceux qui paient assez d'impôts : c'est le suffrage **censitaire** (le **cens** est la somme à payer)."],
      ["Que veulent les démocrates ?", "L'**égalité** : le suffrage **universel**, et un État qui **corrige** les injustices."],
      ["Comment la Belgique passe-t-elle de l'un à l'autre ?", "Par étapes : Constitution de **1831** → **1893** vote plural (tous les hommes votent, certains ont plusieurs voix) → **1921** suffrage universel masculin → **1948** vote des femmes."]
    ],
    retenir: "Libéralisme = **liberté**. Démocratie = **égalité**. On peut être libéral sans être démocrate.",
    essai: { q: "Un pays garantit la liberté de la presse, mais seuls les riches votent. Il est…", bonne: 0, choix: [["libéral, mais pas démocratique", "La liberté est là, mais pas l'égalité devant le vote."], ["démocratique, mais pas libéral", "Si seuls les riches votent, il manque justement l'égalité, donc la démocratie."], ["les deux", "Il manque le suffrage universel pour être démocratique."]] } },
  { id: "engrenage", ch: ["c5"], titre: "Comment un attentat devient une guerre mondiale",
    idee: "Pense à une bagarre dans une cour : deux élèves se disputent, et chacun a promis à ses amis de les défendre. En quelques minutes, toute la cour se bat.",
    etapes: [
      ["Quel est le point de départ ?", "**28 juin 1914**, à **Sarajevo** : l'archiduc François-Ferdinand, héritier de l'Autriche-Hongrie, est assassiné par un Serbe de Bosnie."],
      ["Pourquoi l'Europe est-elle déjà tendue ?", "Nationalismes, rivalités, course aux armements et aux territoires. Et deux camps d'alliés : **Triplice** contre **Triple Entente**."],
      ["Qui attaque en premier ?", "L'Autriche envoie un ultimatum à la **Serbie** (23 juillet), puis lui déclare la guerre (**28 juillet**)."],
      ["Pourquoi les autres entrent-ils ?", "La **Russie** mobilise. L'Allemagne envahit la **Belgique** le **4 août**. Cela fait entrer l'**Angleterre** en guerre."],
      ["Était-ce automatique ?", "Non, et c'est important pour l'examen : il y a aussi un **choix politique** de l'Allemagne, qui pousse l'Autriche avant que la Russie ait fini de se réarmer."]
    ],
    retenir: "L'attentat est l'**étincelle**. Les vraies **causes** sont plus anciennes : nationalismes, rivalités, armes, territoires, alliances.",
    essai: { q: "« Quelles sont les causes de la guerre ? » Quelle réponse est la meilleure ?", bonne: 2, choix: [["L'attentat de Sarajevo", "C'est l'étincelle, pas la cause profonde. Sans tensions, un attentat ne suffit pas."], ["Les alliances", "C'est une cause, mais une seule. Il en manque plusieurs."], ["Des tensions anciennes (nationalismes, rivalités, armes, alliances), et Sarajevo comme étincelle", "Tu distingues les causes profondes et le déclencheur : c'est ce qu'on attend."]] } },
  { id: "krach", ch: ["c6"], titre: "De la crise de 1929 à Hitler",
    idee: "Pense à des dominos : la Bourse tombe, puis les banques, puis les usines, puis les emplois, et enfin la démocratie en Allemagne.",
    etapes: [
      ["Pourquoi l'économie américaine est-elle fragile ?", "On produit trop (**surproduction**). Et beaucoup d'achats se font à **crédit**, y compris les actions en Bourse (**spéculation**)."],
      ["Que se passe-t-il le 24 octobre 1929 ?", "C'est le **jeudi noir** : la panique s'empare de la Bourse, et le cours des actions s'effondre."],
      ["Pourquoi l'Europe est-elle touchée ?", "Elle dépend des **capitaux américains**, à cause des dettes de guerre et des réparations. La crise s'exporte, notamment en Allemagne."],
      ["Pourquoi est-ce si grave en Allemagne ?", "La **République de Weimar** était déjà fragile : défaite, réparations, hyperinflation en 1923. La crise réveille les nazis et les communistes."],
      ["Quelle est la suite ?", "**Hitler** devient chancelier en **1933**. Ailleurs, l'État intervient davantage : c'est le cas du **New Deal** aux États-Unis."]
    ],
    retenir: "La crise ne **crée** pas le nazisme : il existait déjà. Elle est le **détonateur** qui lui ouvre la porte.",
    essai: { q: "Pourquoi une crise américaine frappe-t-elle l'Allemagne ?", bonne: 1, choix: [["Parce que Hitler était déjà au pouvoir", "Non, il devient chancelier en 1933, quatre ans après le krach."], ["Parce que l'Europe dépendait de l'argent américain", "Dettes, réparations et capitaux américains relient les deux économies."], ["À cause du New Deal", "Le New Deal est une réponse à la crise, pas une cause."]] } },
  { id: "royale", ch: ["c7"], titre: "La Question royale, simplement",
    idee: "Imagine un capitaine et son équipage en pleine tempête. L'équipage dit : « on part continuer le combat ailleurs ». Le capitaine répond : « moi, je reste ». Après la tempête, faut-il lui rendre le bateau ?",
    etapes: [
      ["Quelle est la règle en Belgique ?", "Le roi n'a **pas de pouvoir personnel** : il doit être couvert par le gouvernement."],
      ["Que se passe-t-il le 25 mai 1940, à Wijnendaele ?", "Le gouvernement veut que le roi parte avec lui. **Léopold III veut rester.** Ils ne sont plus d'accord."],
      ["Et ensuite ?", "**28 mai** : capitulation, le roi est prisonnier. Le gouvernement se reforme à **Londres** et continue la guerre."],
      ["Après la guerre, que demande-t-on au pays ?", "Le roi peut-il revenir ? Consultation du **12 mars 1950** : **57,68 %** de oui. Mais la Flandre est pour, la Wallonie et Bruxelles sont contre."],
      ["Comment cela finit-il ?", "Le roi revient en juillet 1950. Des émeutes éclatent, avec **4 morts**. Il laisse la place à son fils **Baudouin** et abdique en **1951**."]
    ],
    retenir: "Le roi reste, le gouvernement part → le pays se divise → le oui gagne, mais le roi abdique quand même.",
    essai: { q: "57,68 % de oui : pourquoi le roi abdique-t-il quand même ?", bonne: 0, choix: [["Parce que le pays est coupé en deux et que des émeutes éclatent", "Le résultat global cache une coupure : la Wallonie et Bruxelles sont contre le retour."], ["Parce qu'il a perdu la consultation", "Non, le oui l'emporte avec 57,68 %."], ["Parce que Londres l'exige", "Le gouvernement était à Londres pendant la guerre. En 1950, tout se joue en Belgique."]] } },
  { id: "froide", ch: ["c8"], titre: "La guerre froide : pourquoi « froide » ?",
    idee: "Deux voisins se détestent, et chacun a une bombe capable de détruire toute la rue. Ils ne se battent jamais eux-mêmes, mais ils poussent les autres à se battre.",
    etapes: [
      ["Qui s'oppose ?", "Les **États-Unis** et l'**URSS**, avec leurs alliés : **OTAN** (1949) contre **Pacte de Varsovie** (1955)."],
      ["Pourquoi ne se battent-ils pas directement ?", "À cause de l'**arme nucléaire** : une guerre directe détruirait tout le monde. C'est l'**équilibre de la terreur**."],
      ["Alors, où se battent-ils ?", "Par **alliés interposés**, comme en **Corée** (1950-1953)."],
      ["La tension est-elle toujours la même ?", "Non, elle monte et descend. Elle monte avec le Mur de Berlin (**1961**) et Cuba (**1962**). Elle baisse avec la **détente** (Helsinki, **1975**)."],
      ["Comment finit-elle ?", "Chute du Mur (**9 novembre 1989**), réunification allemande (**1990**), fin de l'URSS (**25 décembre 1991**)."]
    ],
    retenir: "Froide = **pas d'affrontement direct** entre les deux grands. Mais il y a de vraies guerres ailleurs.",
    essai: { q: "La guerre de Corée fait partie de la guerre froide parce que…", bonne: 1, choix: [["les États-Unis et l'URSS s'y déclarent la guerre", "Jamais de guerre déclarée entre les deux : c'est la définition même de la guerre froide."], ["les deux blocs s'y affrontent à travers leurs alliés", "C'est une guerre par alliés interposés."], ["personne n'y meurt", "C'est une vraie guerre. « Froide » décrit seulement la relation entre les deux grands."]] } }
];

const ECOP = [
  { id: "opportunite", ch: ["c1"], titre: "Le coût d'opportunité : ce à quoi tu renonces",
    idee: "Tu as une soirée libre. Tu peux travailler et gagner 60 €, ou aller à un concert gratuit. Le concert est-il vraiment gratuit ?",
    etapes: [
      ["Combien paies-tu à l'entrée du concert ?", "0 €. Aucun argent ne sort de ta poche."],
      ["À quoi renonces-tu en y allant ?", "Aux **60 €** que tu aurais gagnés en travaillant."],
      ["Combien te coûte donc le concert ?", "**60 €.** C'est le **coût d'opportunité** : la valeur de la meilleure alternative abandonnée."],
      ["Et si tu avais deux autres choix : gagner 60 € ou gagner 40 € ?", "Le coût reste **60 €**. On compte seulement la **meilleure** alternative, pas la somme : tu n'aurais pas pu faire les deux."]
    ],
    retenir: "Pose-toi la question : « **si je ne faisais pas ça, que ferais-je de mieux ?** »",
    essai: { q: "Tu hésites entre étudier, un job à 50 € et un job à 30 €. Tu étudies. Quel est le coût d'opportunité ?", bonne: 1, choix: [["80 €", "Tu n'aurais pas pu faire les deux jobs à la fois. On prend seulement le meilleur."], ["50 €", "C'est la meilleure alternative abandonnée."], ["0 €", "Étudier ne te fait rien payer, mais tu renonces à 50 €."]] } },
  { id: "pib", ch: ["c3"], titre: "PIB nominal ou réel : a-t-on vraiment produit plus ?",
    idee: "Si ton boulanger vend le même nombre de pains, mais deux fois plus cher, il encaisse plus d'argent. Pourtant, il n'y a pas un pain de plus.",
    etapes: [
      ["Un pays produit 10 guitares à 200 €. Que vaut sa production ?", "10 × 200 = **2 000 €**."],
      ["L'année suivante : 10 guitares à 300 €. Et maintenant ?", "10 × 300 = **3 000 €**. C'est le PIB **nominal**, calculé avec les prix du moment. Il monte."],
      ["Y a-t-il plus de guitares ?", "**Non**, toujours 10. Seuls les prix ont monté."],
      ["Comment voir la vraie production ?", "On garde les **anciens prix** : 10 × 200 = 2 000 €. C'est le PIB **réel**. Il n'a **pas bougé**."],
      ["Et avec 15 guitares à 200 € ?", "15 × 200 = **3 000 €**. Cette fois, on a produit plus : le nominal **et** le réel montent."]
    ],
    retenir: "Nominal = quantités **et** prix. Réel = **quantités seulement** (on enlève l'inflation).",
    essai: { q: "Le PIB nominal monte, mais le PIB réel ne bouge pas. Que s'est-il passé ?", bonne: 0, choix: [["Seuls les prix ont monté", "La quantité produite est la même : la hausse vient de l'inflation."], ["On a produit plus", "Dans ce cas, le PIB réel aurait monté aussi."], ["On a produit moins", "Le réel aurait baissé. Ici, il ne bouge pas."]] } },
  { id: "comparatif", ch: ["c5"], titre: "L'avantage comparatif, calculé pas à pas",
    idee: "Même si tu cuisines **et** ranges mieux que ton colocataire, vous gagnez à vous partager les tâches : chacun fait celle qui lui **coûte le moins**.",
    etapes: [
      ["Dans le cours, à quoi renonce le cultivateur pour 1 kg de viande ?", "À **4 kg** de pommes de terre. C'est son coût d'opportunité."],
      ["Et l'éleveur, pour 1 kg de viande ?", "À **2 kg** de pommes de terre."],
      ["Qui doit donc faire la viande ?", "L'**éleveur** : il renonce à moins (2 kg au lieu de 4). Il a l'**avantage comparatif** dans la viande."],
      ["Et pour 1 kg de pommes de terre ?", "On retourne le calcul. Cultivateur : 1 ÷ 4 = **0,25 kg** de viande. Éleveur : 1 ÷ 2 = **0,5 kg**. Le cultivateur renonce à moins : il fait les **pommes de terre**."],
      ["Peut-on gagner dans les deux biens ?", "Pas pour l'avantage **comparatif** : si ton coût est le plus bas pour l'un, il est le plus haut pour l'autre. L'avantage **absolu**, lui, peut exister dans les deux."]
    ],
    retenir: "Absolu : qui produit **le plus** ? Comparatif : qui **renonce au moins** ?",
    essai: { q: "Pour 1 table, Ana renonce à 3 chaises et Ben à 5 chaises. Qui fait les tables ?", bonne: 0, choix: [["Ana", "Elle renonce à 3 chaises, c'est moins que 5."], ["Ben", "Il renonce à 5 chaises par table : c'est plus cher. Il a l'avantage comparatif dans les chaises."], ["On ne peut pas savoir", "Si : il suffit de comparer à quoi chacun renonce."]] } },
  { id: "courbes", ch: ["c6"], titre: "Offre et demande : glisser ou déplacer ?",
    idee: "Le prix des glaces baisse : tu en achètes plus. Il fait 35 °C : tu en achètes plus aussi, **même au même prix**. Ce n'est pas la même chose.",
    etapes: [
      ["Le prix des glaces baisse. Que fait la courbe de demande ?", "Elle **ne bouge pas**. On **glisse** le long de la courbe : la quantité demandée monte."],
      ["Il fait très chaud. Que fait la courbe de demande ?", "Elle se **déplace** vers la droite : à chaque prix, les gens en veulent plus."],
      ["Comment analyser un événement ?", "Trois questions, toujours dans cet ordre : 1. **Quelle courbe** ? 2. **Quel sens** ? 3. **Quel nouvel équilibre** ?"],
      ["Exemple : le lait, utilisé pour les glaces, devient plus cher. Quelle courbe ?", "L'**offre**, car c'est un coût pour les **vendeurs**. La demande ne bouge pas."],
      ["Dans quel sens, et avec quel résultat ?", "L'offre diminue (vers la gauche). Résultat : le prix **monte** et la quantité **baisse**."]
    ],
    retenir: "Le **prix du bien** change : je glisse. **Autre chose** change : la courbe se déplace.",
    essai: { q: "Le revenu des gens augmente et ils achètent plus de restaurants. Que se passe-t-il ?", bonne: 1, choix: [["On glisse sur la courbe de demande", "On ne glisse que si le prix du restaurant change. Ici, c'est le revenu."], ["La demande se déplace vers la droite", "Le revenu est un déterminant autre que le prix : toute la courbe bouge."], ["L'offre se déplace", "Le revenu concerne les acheteurs, donc la demande."]] } },
  { id: "surplus", ch: ["c7"], titre: "Le surplus : la bonne affaire, en euros",
    idee: "Tu étais prêt·e à payer 100 € pour un album. Il coûte 80 €. Tu ressors avec l'album et l'impression d'avoir gagné 20 € : c'est ton **surplus**.",
    etapes: [
      ["Quatre fans veulent un album. Ils paieraient au maximum 100, 80, 70 et 50 $. Prix : 70 $. Qui achète ?", "Ceux qui sont prêts à payer **au moins 70** : 100, 80 et 70. Donc **3 acheteurs**."],
      ["Que gagne chacun ?", "100 − 70 = **30**. 80 − 70 = **10**. 70 − 70 = **0**."],
      ["Quel est le surplus des consommateurs ?", "30 + 10 + 0 = **40 $**."],
      ["Si le prix monte à 80 $ ?", "Il reste 2 acheteurs : 20 + 0 = **20 $**. Un prix plus haut **réduit** le surplus."],
      ["Et du côté du vendeur ?", "Même idée, à l'envers : **prix reçu − coût**. Les deux ensemble forment le **surplus total**."]
    ],
    retenir: "Consommateur : **ce que j'étais prêt à payer − ce que je paie**. Producteur : **ce que je reçois − ce que ça me coûte**.",
    essai: { q: "Mêmes fans (100, 80, 70, 50). Le prix est de 60 $. Quel est le surplus des consommateurs ?", bonne: 2, choix: [["40 $", "C'est le surplus quand le prix est de 70 $. Refais les soustractions avec 60."], ["60 $", "60 est le prix. Il faut calculer ce que gagne chaque acheteur."], ["70 $", "40 + 20 + 10 = 70. Le quatrième (50) n'achète pas."]] } },
  { id: "banque", ch: ["c10"], titre: "Comment une banque crée de la monnaie",
    idee: "On croit souvent que la banque prête l'argent des autres clients, comme si elle le sortait d'un coffre. En réalité, elle écrit un nombre sur un compte.",
    etapes: [
      ["Tu empruntes 10 000 €. Que fait la banque ?", "Elle **crédite ton compte** : elle y inscrit 10 000 €."],
      ["Le compte d'un autre client a-t-il baissé ?", "**Non.** Tous les autres comptes sont restés les mêmes."],
      ["Y a-t-il donc plus de monnaie qu'avant ?", "**Oui** : 10 000 € de plus. Ton dépôt fait partie de **M1**, qui augmente."],
      ["La banque peut-elle prêter sans limite ?", "Non. Elle doit garder des **réserves obligatoires** à la banque centrale."],
      ["Comment la BCE agit-elle là-dessus ?", "Par les **taux**. Taux plus bas : emprunter coûte moins cher, l'économie est stimulée. Taux plus hauts : on emprunte moins, ce qui freine l'**inflation**."]
    ],
    retenir: "Un **crédit** accordé = de la monnaie **créée**. Taux ↓ contre la récession, taux ↑ contre l'inflation.",
    essai: { q: "Tu retires 100 € au distributeur. La quantité de monnaie M1…", bonne: 2, choix: [["augmente de 100 €", "Tu as 100 € de billets en plus, mais 100 € de moins sur ton compte."], ["diminue de 100 €", "Le compte baisse, mais tu as les billets : ils comptent aussi dans M1."], ["ne change pas", "Billets et dépôts à vue sont tous les deux dans M1 : tu changes seulement de forme."]] } }
];

const FILO = [
  { id: "caverne", ch: ["c1"], titre: "La caverne de Platon, traduite",
    idee: "Imagine une personne qui n'aurait jamais vu le monde que sur un écran. Pour elle, les images **sont** le monde. Elle ne sait même pas qu'il lui manque quelque chose.",
    etapes: [
      ["Que voient les prisonniers de la caverne ?", "Des **ombres** sur un mur. Ils n'ont jamais rien vu d'autre."],
      ["Que croient-ils ?", "Que ces ombres sont la **réalité**. Ils se trompent sans le savoir."],
      ["Qui sont ces prisonniers ?", "**Nous**, le commun des mortels. Les ombres, c'est le monde **sensible** : ce que nos sens nous montrent."],
      ["Que représente la sortie de la caverne ?", "La **philosophie** : l'âme monte vers le monde **intelligible**, celui des idées, que l'on atteint par la pensée."],
      ["Et le soleil, dehors ?", "L'idée du **Bien**, la plus haute de toutes."]
    ],
    retenir: "Ombres = ce que je **vois**. Dehors = ce que je **comprends**. Soleil = le **Bien**.",
    essai: { q: "Dans l'allégorie, que représentent les ombres ?", bonne: 0, choix: [["Le monde que nous montrent nos sens", "Pour Platon, le monde sensible n'est qu'apparence."], ["Les idées", "C'est l'inverse : les idées sont à l'extérieur de la caverne."], ["Le Bien", "Le Bien, c'est le soleil."]] } },
  { id: "doute", ch: ["c2"], titre: "Descartes : douter de tout pour trouver du solide",
    idee: "Tu as un panier de pommes et tu crains que certaines soient pourries. Le plus sûr : tout vider, puis ne remettre que celles qui sont bonnes. Descartes fait cela avec ses idées.",
    etapes: [
      ["Que cherche Descartes ?", "Un point **certain**, dont on ne peut absolument pas douter. Il l'appelle un **point d'Archimède**."],
      ["Peut-il faire confiance à ses sens ?", "Non : les **illusions d'optique** montrent que les sens peuvent tromper."],
      ["Que fait-il alors ?", "Il doute de **tout** : son doute est **systématique et universel**."],
      ["De quoi ne peut-il pas douter ?", "Du fait qu'il **doute**. Douter, c'est penser. Et pour penser, il faut exister."],
      ["Quelle est sa première certitude ?", "« **Je pense donc je suis** » : le *cogito*."]
    ],
    retenir: "Je doute → donc je pense → donc j'existe. Le doute est un **outil**, pas un but.",
    essai: { q: "Pourquoi le doute ne détruit-il pas le « je pense » ?", bonne: 1, choix: [["Parce que Descartes décide d'y croire", "Ce n'est pas une croyance : c'est une chose impossible à nier."], ["Parce que douter, c'est déjà penser", "Plus je doute, plus je prouve que je pense."], ["Parce que ses sens le lui disent", "Les sens sont justement mis en doute."]] } },
  { id: "imperatif", ch: ["c3"], titre: "Kant : le test pour savoir si une action est morale",
    idee: "Avant de tricher, demande-toi : « et si **tout le monde** faisait pareil ? ». C'est, en gros, le test de Kant.",
    etapes: [
      ["« Si tu veux jouer du piano, fais tes gammes. » Est-ce un ordre pour tout le monde ?", "Non, seulement pour celui qui **veut** jouer. Il y a un « si » : c'est un impératif **hypothétique**."],
      ["Et un ordre sans aucun « si » ?", "C'est l'impératif **catégorique** : il vaut toujours, pour tout le monde, quel que soit ton but."],
      ["Comment savoir si mon action le respecte ?", "Prends ta règle (ta **maxime**) et demande-toi : puis-je vouloir qu'elle devienne une **loi universelle** ?"],
      ["Exemple : « je fais une fausse promesse quand ça m'arrange ». On teste ?", "Si tout le monde le faisait, plus personne ne croirait aux promesses. La règle se détruit elle-même : ce n'est **pas moral**."],
      ["Quelle critique peut-on faire ?", "Péguy : « Le kantisme a les mains pures, mais il n'a pas de mains. » C'est **pur**, mais difficile à **appliquer**."]
    ],
    retenir: "Avec un « si » : **hypothétique**. Sans « si » : **catégorique**. Le test : « et si tout le monde le faisait ? »",
    essai: { q: "« Sois honnête, tu auras plus de clients. » Quel type d'impératif ?", bonne: 0, choix: [["Hypothétique", "L'honnêteté sert ici de moyen pour avoir des clients. Le « si » est caché : si tu veux des clients…"], ["Catégorique", "Le catégorique dirait seulement : « sois honnête », sans rien promettre en échange."]] } },
  { id: "phenomene", ch: ["c3", "c4"], titre: "Phénomène et noumène, puis la suite avec Schopenhauer",
    idee: "Imagine que tu portes depuis toujours des lunettes bleues impossibles à retirer. Tu vois un monde bleu. Est-il bleu en vrai ? Tu ne peux pas le savoir.",
    etapes: [
      ["Le monde tel que je le vois avec mes lunettes, c'est quoi pour Kant ?", "Le **phénomène** : la chose telle qu'elle **nous apparaît**. C'est tout ce que nous pouvons connaître."],
      ["Et le monde tel qu'il est vraiment, sans lunettes ?", "Le **noumène**, ou chose en soi. Il existe, mais il est **inconnaissable**."],
      ["Schopenhauer est-il d'accord ?", "Pas sur la fin : pour lui, la chose en soi **peut** être connue. C'est la **volonté**, un vouloir-vivre aveugle."],
      ["Et Nietzsche ?", "Il va plus loin avec la **volonté de puissance** : une force qui crée et qui détruit."],
      ["Quelle différence d'humeur entre les deux ?", "Schopenhauer est **pessimiste** : il cherche à se détacher (art, pitié). Nietzsche veut **affirmer** la vie et créer."]
    ],
    retenir: "Kant : chose en soi **inconnaissable** → Schopenhauer : c'est la **volonté** → Nietzsche : la **volonté de puissance**.",
    essai: { q: "Sur quoi Schopenhauer corrige-t-il Kant ?", bonne: 2, choix: [["Il dit que le noumène n'existe pas", "Il pense qu'il existe, et il lui donne même un nom."], ["Il dit que les sens ne se trompent jamais", "Ce n'est pas le sujet du désaccord."], ["Il dit que la chose en soi peut être connue : c'est la volonté", "Kant la disait inconnaissable."]] } },
  { id: "duree", ch: ["c5"], titre: "Bergson : le temps de l'horloge et le temps vécu",
    idee: "Une heure d'ennui et une heure entre amis : l'horloge dit la même chose, mais toi, tu ne vis pas la même chose.",
    etapes: [
      ["Comment l'horloge mesure-t-elle le temps ?", "Elle le découpe en morceaux égaux, comme les centimètres d'une règle. Bergson dit qu'on **spatialise** le temps."],
      ["Et comment vivons-nous le temps ?", "Comme une continuité : c'est la **durée**. Rien n'est vraiment séparé."],
      ["À quoi ressemble la durée ?", "À une **mélodie**. Si tu écoutes chaque note séparément, il n'y a plus de musique."],
      ["Avec quoi comprend-on le temps de l'horloge ?", "Avec l'**intelligence**, faite pour la matière, l'action et la science."],
      ["Et la durée ?", "Avec l'**intuition** : « la vision directe de l'esprit par l'esprit »."]
    ],
    retenir: "Intelligence → temps **découpé** (quantité). Intuition → **durée** (qualité, continuité).",
    essai: { q: "Pourquoi Bergson compare-t-il la durée à une mélodie ?", bonne: 0, choix: [["Parce que ses moments forment un tout qu'on ne peut pas découper", "Séparées, les notes ne font plus une mélodie."], ["Parce que la musique se mesure en secondes", "Ce serait justement le temps de l'horloge."], ["Parce que l'art est plus important que la science", "Ce n'est pas le sens de la comparaison : elle parle de continuité."]] } },
  { id: "arendt", ch: ["c6"], titre: "Arendt : travail, œuvre, action",
    idee: "Préparer le repas, construire une table, prendre la parole dans une réunion : trois activités, trois sens très différents.",
    etapes: [
      ["Tu prépares un repas. Qu'en reste-t-il demain ?", "Rien, il faut recommencer. C'est le **travail** : il produit ce qui **ne dure pas**."],
      ["Tu fabriques une table. Qu'en reste-t-il ?", "La table, pour longtemps, et d'autres l'utiliseront. C'est l'**œuvre** : elle crée un **monde commun**."],
      ["Tu prends la parole devant les autres. Que produis-tu ?", "Aucun objet. Mais tu montres **qui tu es** et tu commences quelque chose. C'est l'**action**, qui est publique et politique."],
      ["Et la « banalité du mal », alors ?", "C'est une autre idée d'Arendt, à propos d'**Eichmann** : un fonctionnaire zélé qui a **cessé de penser**."],
      ["Veut-elle l'excuser ?", "**Non.** Pour elle, il est **coupable**, mais pas monstrueux. « Banal » décrit l'homme, pas le crime."]
    ],
    retenir: "Travail : ça **disparaît**. Œuvre : ça **dure**. Action : ça **révèle qui je suis**.",
    essai: { q: "Écrire un roman qui sera lu dans cent ans, c'est plutôt…", bonne: 1, choix: [["le travail", "Le travail produit ce qui disparaît et qu'il faut refaire."], ["l'œuvre", "Un objet qui dure et entre dans le monde commun."], ["l'action", "L'action se passe entre les personnes, en public, sans produire d'objet."]] } }
];

const MEDI = [
  { id: "internet", ch: ["c1"], titre: "Internet n'est pas le Web",
    idee: "Internet, ce sont les **routes**. Le Web, c'est **un des services** qui roulent dessus, comme le bus. L'e-mail en est un autre.",
    etapes: [
      ["Qu'est-ce qu'Internet ?", "Un **réseau de réseaux** : des machines reliées dans le monde entier. Il vient d'ARPANET (**1969**)."],
      ["Comment un message trouve-t-il la bonne machine ?", "Grâce à l'adresse **IP**, comme l'adresse d'une maison."],
      ["Et si le message est trop gros ?", "**TCP** le découpe en **paquets** numérotés, puis vérifie que tout est bien arrivé."],
      ["Et le Web, dans tout cela ?", "Un service créé par **Berners-Lee** au CERN (**1991**) : des pages reliées par des liens. Web = **URL + http + html**."],
      ["Que veut dire « neutralité du Net » ?", "Tous les paquets sont traités **de la même façon** : aucun n'est ralenti ou favorisé. C'est garanti en Europe depuis 2015."]
    ],
    retenir: "Internet = l'**infrastructure**. Web = **un service** qui l'utilise.",
    essai: { q: "Un fournisseur ralentit une plateforme vidéo concurrente. Quel principe est violé ?", bonne: 1, choix: [["Le RGPD", "Le RGPD protège les données personnelles, pas la vitesse des paquets."], ["La neutralité du Net", "Certains paquets sont discriminés."], ["Le protocole TCP", "TCP découpe et vérifie les paquets. C'est une technique, pas un principe d'égalité."]] } },
  { id: "bulle", ch: ["c2"], titre: "Comment naît une bulle de filtres",
    idee: "Imagine un libraire qui ne te montre plus que des livres semblables à ceux que tu as déjà achetés. C'est pratique, mais tu ne découvres plus rien.",
    etapes: [
      ["Avec qui sommes-nous amis, en général ?", "Avec des gens qui nous ressemblent : c'est l'**homophilie**."],
      ["Que nous montre l'algorithme de Facebook ?", "Surtout les publications des **liens forts**, ceux avec qui nous échangeons beaucoup."],
      ["Quel est le résultat ?", "Nous voyons surtout des idées proches des nôtres : c'est la **bulle de filtres**."],
      ["D'où viennent alors les nouveautés ?", "Des **liens faibles** (Granovetter) : de simples connaissances, qui vivent dans d'autres milieux que nous."],
      ["Pourquoi dit-on que les liens faibles sont « forts » ?", "Parce qu'ils font **pont** entre des groupes. Tes amis proches savent souvent les mêmes choses que toi."]
    ],
    retenir: "Homophilie + algorithme → bulle. **Liens faibles** → nouveauté.",
    essai: { q: "Tu cherches un stage dans un milieu inconnu. Qui a le plus de chances de t'aider, selon Granovetter ?", bonne: 0, choix: [["Une connaissance que tu vois rarement", "Elle fréquente d'autres milieux et a donc d'autres informations."], ["Ta meilleure amie ou ton meilleur ami", "C'est un lien fort : vous connaissez souvent les mêmes personnes."]] } },
  { id: "effets", ch: ["c11"], titre: "Trois théories sur l'influence des médias",
    idee: "Même question, trois réponses : **par qui** passe l'influence ? **sur quoi** porte-t-elle ? et **pourquoi** certains se taisent-ils ?",
    etapes: [
      ["Les médias touchent-ils tout le monde directement ?", "Pas selon le **two-step flow** (Katz et Lazarsfeld, 1955). Ils touchent d'abord des **leaders d'opinion**, qui en parlent ensuite à leur famille et à leurs collègues."],
      ["Un exemple ?", "Une collègue suit toute l'actualité politique et te la résume à midi : elle joue le rôle de leader d'opinion."],
      ["Les médias nous disent-ils quoi penser ?", "Pas selon l'**agenda setting** (McCombs et Shaw, 1972). Ils nous disent **à quoi** penser : ils choisissent les sujets dont on parle."],
      ["Pourquoi certaines opinions semblent-elles disparaître ?", "C'est la **spirale du silence** (Noelle-Neumann, 1974). Si je crois être minoritaire, je me tais, par **peur de l'isolement**."],
      ["Pourquoi une « spirale » ?", "Parce que cela s'aggrave : je me tais → mon opinion semble encore plus rare → d'autres se taisent aussi."]
    ],
    retenir: "Two-step = **par qui**. Agenda = **sur quoi**. Spirale = **pourquoi on se tait**.",
    essai: { q: "Tous les journaux parlent d'insécurité, et les gens citent l'insécurité comme premier problème. Quelle théorie ?", bonne: 1, choix: [["La spirale du silence", "Ici, personne ne se tait par peur d'être isolé."], ["L'agenda setting", "Les médias ont fixé le sujet auquel les gens pensent."], ["Le two-step flow", "Il faudrait des leaders d'opinion qui relaient l'information."]] } },
  { id: "ecoles", ch: ["c10"], titre: "Fonctionnalisme contre École de Francfort",
    idee: "Devant la même émission populaire, l'un dit : « elle rassemble les gens ». L'autre répond : « elle les endort ».",
    etapes: [
      ["Quelle question pose le fonctionnalisme ?", "**À quoi servent** les médias dans la société ?"],
      ["Quelle est sa réponse ?", "Ils aident la société à tenir ensemble : **cohésion**, normes, contrôle social (Durkheim, Lasswell)."],
      ["Que lui reproche-t-on ?", "D'oublier les **conflits** et les **inégalités**."],
      ["Que dit l'École de Francfort ?", "Les médias sont une **industrie culturelle** : ils fabriquent la culture en série et poussent au **conformisme** (Adorno, Horkheimer)."],
      ["Et que lui reproche-t-on, à elle ?", "De croire le public **passif**, alors que les gens **interprètent** ce qu'ils voient. Et de manquer d'études de terrain."]
    ],
    retenir: "Fonctionnalisme : les médias **rassemblent**. Francfort : les médias **conditionnent**. Chacun a sa critique.",
    essai: { q: "« Les séries sont toutes pareilles et nous apprennent à obéir. » Qui pourrait le dire ?", bonne: 1, choix: [["Un fonctionnaliste", "Il parlerait plutôt de cohésion et d'utilité pour la société."], ["Un penseur de l'École de Francfort", "Production en série et conformisme : c'est l'industrie culturelle."]] } },
  { id: "gagnant", ch: ["c6"], titre: "Pourquoi les géants du Web gagnent tout",
    idee: "Tu choisis une messagerie. Prends-tu la meilleure, ou celle que **tous tes amis** utilisent déjà ?",
    etapes: [
      ["Pourquoi choisis-tu celle de tes amis ?", "Parce qu'un réseau vaut plus quand il y a plus de monde dessus : c'est l'**effet de réseau**."],
      ["Que se passe-t-il ensuite ?", "Plus il y a de monde, plus de gens arrivent. Le plus grand grandit **encore**."],
      ["Et du côté des coûts ?", "Ajouter un utilisateur ne coûte presque rien : ce sont les **rendements croissants**."],
      ["Où cela mène-t-il ?", "À *winner takes all* : **le gagnant rafle tout**. Les GAFAM deviennent des **gatekeepers**, des gardiens du passage."],
      ["Que peut-on faire ?", "Deux voies : **démanteler** (débat américain, loi Sherman) ou **réguler** (choix européen, avec le **DMA**)."]
    ],
    retenir: "Effet de réseau + coûts qui baissent → un seul gagnant.",
    essai: { q: "Un nouveau réseau social est meilleur, mais personne n'y va. Pourquoi ?", bonne: 0, choix: [["À cause de l'effet de réseau : tes contacts sont ailleurs", "Sans contacts, même un très bon réseau vaut peu pour toi."], ["À cause du DMA", "Le DMA vise au contraire à limiter le pouvoir des géants."], ["À cause de la neutralité du Net", "Elle concerne le traitement des paquets, pas le choix des utilisateurs."]] } }
];

const CRIT = [
  { id: "critiquer", ch: ["c1", "c2"], titre: "Critiquer, ce n'est pas rejeter",
    idee: "Au marché, tu regardes le melon, tu le soupèses, tu le sens. Tu ne refuses pas tous les melons, et tu ne prends pas le premier venu.",
    etapes: [
      ["Est-ce critiquer que de dire « les médias mentent tous » ?", "Non : c'est du **dogmatisme**, une attitude **fermée**. La réponse est décidée d'avance."],
      ["Alors, qu'est-ce que critiquer ?", "Être **vigilant** : une attitude **ouverte**. J'examine d'abord, je juge ensuite."],
      ["Qu'est-ce que j'examine, exactement ?", "La **source** : le média **et** ce sur quoi il se base."],
      ["Et devant un reportage ?", "Cinq points : la **musique**, le **choix des mots**, **qui parle**, **à qui** on donne la parole, et l'**équilibre** des points de vue."],
      ["Celui qui critique a-t-il toujours raison ?", "Non. Le critique n'a pas raison par principe, et le grand média n'a pas tort par principe. Il faut aussi examiner la critique."]
    ],
    retenir: "Vigilance = **j'examine**. Dogmatisme = **j'ai déjà décidé**.",
    essai: { q: "« Je ne crois jamais ce que dit la télé. » C'est…", bonne: 1, choix: [["de l'esprit critique", "L'esprit critique examine au cas par cas. Ici, la réponse est décidée d'avance."], ["du dogmatisme", "« Jamais » : l'attitude est fermée, comme chez celui qui croit tout."]] } },
  { id: "propagande", ch: ["c4"], titre: "Propagande, persuasion, apparat : ne plus confondre",
    idee: "Une amie qui te conseille un film, un État qui affiche partout le visage de son chef, un roi qui défile en carrosse : trois choses différentes.",
    etapes: [
      ["Ton amie veut te convaincre. Est-ce de la propagande ?", "Non, c'est de la **persuasion**. Toute persuasion n'est pas de la propagande."],
      ["Que faut-il de plus ?", "Diffuser **en masse** une **idéologie**, par **tous les moyens**, pour influencer l'opinion."],
      ["Comment la reconnaître ?", "Culte du chef, **« eux » contre « nous »**, ennemi diabolisé, symboles, mots adoucis (euphémismes)."],
      ["Et le roi dans son carrosse ?", "C'est de l'**apparat** : il montre sa splendeur parce qu'il **est** roi."],
      ["Quelle est la différence avec le dictateur ?", "Le dictateur doit **convaincre**, pour devenir ou rester dictateur : c'est de la **propagande**."]
    ],
    retenir: "Propagande = **convaincre** les masses. Apparat = **montrer** sa grandeur.",
    essai: { q: "Un message envoyé à toute la population pour rappeler l'heure d'été, est-ce de la propagande ?", bonne: 1, choix: [["Oui, car il touche tout le monde", "Tout message de masse n'est pas de la propagande : il faut aussi une idéologie à imposer."], ["Non, car il n'impose aucune idéologie", "La diffusion en masse ne suffit pas."]] } },
  { id: "verite", ch: ["c7"], titre: "Pourquoi une fausse info répétée semble vraie",
    idee: "Tu entends une chanson pour la dixième fois : elle te paraît familière. Le cerveau fait pareil avec les informations, et il confond **familier** et **vrai**.",
    etapes: [
      ["Que se passe-t-il quand j'entends une info plusieurs fois ?", "Elle revient plus **facilement** en mémoire."],
      ["Que conclut mon cerveau ?", "« C'est facile à retrouver, donc c'est crédible. » C'est l'**effet d'illusion de vérité**."],
      ["Cela marche-t-il avec n'importe quoi ?", "Non. « La Terre est un carré parfait » reste peu crédible. Cela marche surtout avec ce qu'on **connaît mal**."],
      ["Une étiquette « info douteuse » suffit-elle ?", "Non : elle crée de la méfiance sur le moment, mais l'effet persiste **malgré** elle."],
      ["Qui résiste le mieux ?", "Ceux qui prennent le temps de **raisonner**, quelles que soient leurs opinions."]
    ],
    retenir: "Répété → familier → semble vrai. Le remède : s'arrêter et **réfléchir**.",
    essai: { q: "Répéter une fausse info pour la démentir peut poser problème, car…", bonne: 0, choix: [["la répétition la rend plus familière, donc plus crédible", "C'est une conséquence logique de l'effet d'illusion de vérité."], ["c'est interdit par l'Union européenne", "Ce n'est pas ce que dit le cours. L'UE vise par exemple le retrait des contenus terroristes."]] } },
  { id: "langue", ch: ["c3", "c5"], titre: "Quand les mots pensent à notre place",
    idee: "Klemperer compare certains mots à de **minuscules doses d'arsenic** : on les avale sans rien sentir, et l'effet arrive plus tard.",
    etapes: [
      ["Qu'est-ce que la LTI ?", "La **langue du IIIe Reich**, étudiée par **Klemperer**."],
      ["Comment change-t-elle les esprits ?", "Pas par de grands discours seulement : surtout par des mots **répétés chaque jour**. Par exemple, « fanatique » devient un compliment."],
      ["Quels sont ses autres procédés ?", "Abréviations, ton déclamatoire, mots nouveaux, superlatifs."],
      ["Et la langue de bois, est-ce pareil ?", "Non. C'est un discours « tenu par **personne** » : il n'y a derrière ni réalité, ni relation, ni quelqu'un qui parle vraiment."],
      ["Si je démonte un discours, ai-je prouvé qu'il est faux ?", "**Non.** Déconstruire un discours ne le disqualifie pas. Il faut aussi **décrypter les décryptages**."]
    ],
    retenir: "LTI : les mots **empoisonnent** peu à peu. Langue de bois : les mots sont **vides**.",
    essai: { q: "Un mot négatif devient peu à peu un compliment dans la langue officielle. C'est un procédé…", bonne: 0, choix: [["de la LTI", "Comme « fanatique », devenu positif sous le nazisme."], ["de la langue de bois", "La langue de bois est surtout vide. Ici, le mot change de sens."]] } }
];

const NARA = [
  { id: "schema", ch: ["c3"], titre: "Protagoniste, objectif, obstacles",
    idee: "« Léa mange une pomme. » Pas d'histoire. « Léa **veut** la dernière pomme, mais son frère la **cache**. » Il y a une histoire.",
    etapes: [
      ["De quoi a-t-on besoin d'abord ?", "D'un personnage qui vit le plus de **conflit** : le **protagoniste**."],
      ["Est-ce toujours le héros ?", "**Non.** Dans *Amadeus*, c'est **Salieri**, pas Mozart. C'est lui qui souffre le plus."],
      ["Que lui faut-il ?", "Un **objectif** : quelque chose qu'il veut vraiment."],
      ["Et ensuite ?", "Des **obstacles**. **Externes** : un ennemi, une tempête. **Internes** : la peur, la jalousie. Les internes sont les plus forts."],
      ["Pourquoi cela nous accroche-t-il ?", "Le conflit crée de l'anxiété et de la frustration, et nous nous **identifions** au personnage."]
    ],
    retenir: "**Qui** veut **quoi**, et **qu'est-ce qui l'en empêche** ?",
    essai: { q: "Une nageuse veut gagner, mais elle a une peur panique de l'eau profonde. Quel type d'obstacle ?", bonne: 1, choix: [["Externe", "Externe, ce serait une rivale ou une blessure causée par quelqu'un."], ["Interne", "La peur est en elle. C'est le type d'obstacle le plus fort."]] } },
  { id: "ironie", ch: ["c4"], titre: "L'ironie dramatique : en savoir plus que le personnage",
    idee: "Au cinéma, tu as envie de crier : « n'ouvre pas la porte ! ». Tu sais ce qu'il y a derrière. Le personnage, non.",
    etapes: [
      ["Qu'est-ce que l'ironie dramatique ?", "Le lecteur connaît une information qu'**au moins un personnage ignore**."],
      ["Un exemple ?", "*Roméo et Juliette* : Roméo croit Juliette morte. **Nous savons** qu'elle vit."],
      ["Comment la met-on en place ?", "En trois temps. D'abord l'**installation** : on donne l'information au lecteur."],
      ["Et ensuite ?", "L'**exploitation** : on joue avec cette avance. Puis la **résolution** : le personnage découvre la vérité, ou il est trop tard."],
      ["Est-ce la même chose que la surprise ?", "Non. Dans la surprise, le lecteur ne sait **rien**. Ici, il sait, et il **attend**."]
    ],
    retenir: "**Je sais, il ne sait pas.** Installation → exploitation → résolution.",
    essai: { q: "Le lecteur découvre l'assassin en même temps que l'enquêtrice. Est-ce de l'ironie dramatique ?", bonne: 1, choix: [["Oui", "Il faudrait que le lecteur le sache avant elle."], ["Non", "Ils ont la même information au même moment : pas d'avance pour le lecteur."]] } },
  { id: "credible", ch: ["c5"], titre: "Rendre une histoire crédible",
    idee: "Le héros est attaché, et il trouve « par hasard » un couteau dans sa poche. Tu n'y crois pas. Mais si on a vu ce couteau trois chapitres plus tôt ?",
    etapes: [
      ["Pourquoi le couteau par hasard gêne-t-il ?", "C'est une **coïncidence** trop commode. L'intelligence du lecteur s'alerte."],
      ["Comment appelle-t-on une aide qui tombe du ciel ?", "Un **deus ex machina**. À éviter."],
      ["Quelle est la solution ?", "La **préparation** : placer l'élément **en amont**, l'air de rien."],
      ["Quoi d'autre rend crédible ?", "Des **détails matériels**, et des obstacles qui rendent la chance moins facile, comme dans *Robinson*."],
      ["L'invraisemblable est-il interdit ?", "Non : il passe tant qu'il n'**alerte** pas le lecteur."]
    ],
    retenir: "Ce qui sauve le héros doit être **préparé** avant.",
    essai: { q: "Au début, on voit que l'héroïne parle chinois. À la fin, cela la sauve. C'est…", bonne: 0, choix: [["une préparation", "L'élément est placé en amont, donc la fin paraît logique."], ["un deus ex machina", "Ce serait le cas si on l'apprenait seulement à la dernière page."]] } },
  { id: "dialogue", ch: ["c9"], titre: "Repérer un faux dialogue",
    idee: "« Comme tu le sais, mon frère, notre père est mort il y a dix ans. » Qui parle comme cela à son frère ?",
    etapes: [
      ["Pourquoi cette phrase sonne-t-elle faux ?", "Le frère **le sait déjà**. La phrase s'adresse au lecteur : c'est un **faux dialogue**."],
      ["Comment donner l'information autrement ?", "Par exemple avec un personnage qui **ne sait pas** et pose la question."],
      ["Un dialogue doit-il imiter la vraie conversation ?", "Non, pas mot pour mot. On coupe tout ce qui est en trop."],
      ["Quel est l'effet d'un dialogue sur le rythme ?", "C'est du **temps réel** : il **ralentit** le récit et donne de l'importance à celui qui parle."],
      ["Comment vérifier un dialogue ?", "Demande-toi : a-t-il une **fonction** ou un **attrait** ? Sinon, coupe."]
    ],
    retenir: "Personne ne dit à quelqu'un ce qu'il **sait déjà**.",
    essai: { q: "Laquelle de ces répliques est un faux dialogue ?", bonne: 0, choix: [["« Tu es médecin depuis vingt ans, Paul, et tu travailles à Liège. »", "Paul le sait très bien. L'auteur parle au lecteur."], ["« Tu rentres encore à cette heure-ci ? »", "Elle dit quelque chose de la relation, sans rien expliquer."]] } }
];

const ECRI = [
  { id: "avoir", ch: ["c9", "c3"], titre: "Participe passé avec « avoir », en 3 questions",
    idee: "Pas besoin de réciter la règle. Pose toujours les trois mêmes questions, et la réponse tombe toute seule.",
    etapes: [
      ["Phrase : « Les pommes, il les a mangé… » Question 1 : quel auxiliaire ?", "**Avoir** (« a »). Je cherche donc le COD. (Avec **être**, j'accorde avec le sujet : *elle est partie*.)"],
      ["Question 2 : il a mangé **quoi** ?", "« **les** », c'est-à-dire **les pommes**. C'est le COD."],
      ["Question 3 : ce COD est-il **avant** ou **après** le verbe ?", "**Avant.** J'accorde donc avec lui : féminin pluriel."],
      ["Résultat ?", "« Les pommes, il les a mang**ées**. »"],
      ["Et « il a mangé les pommes » ?", "Il a mangé quoi ? Les pommes, placées **après**. Je n'accorde **pas** : *mangé*."]
    ],
    retenir: "Avoir + COD **avant** → j'accorde. COD **après**, ou pas de COD → je n'accorde pas.",
    essai: { q: "« La lettre que j'ai … »", bonne: 1, choix: [["écrit", "J'ai écrit quoi ? « que », donc la lettre. C'est placé avant : on accorde."], ["écrite", "COD « que » = la lettre, placé avant : féminin singulier."], ["écrites", "La lettre est au singulier."]] } },
  { id: "pronominal", ch: ["c9", "c3"], titre: "« Elle s'est lavé » ou « lavée » ?",
    idee: "Dans « elle s'est lavée », elle lave **elle-même**. Dans « elle s'est lavé les mains », elle lave **les mains**. Tout est là.",
    etapes: [
      ["Phrase : « Elle s'est lavé… » Elle a lavé **qui** ?", "**Elle-même** : « se » est le COD, et il est **avant**. J'accorde : *elle s'est lav**ée***."],
      ["Phrase : « Elle s'est lavé… les mains. » Elle a lavé **quoi** ?", "**Les mains**, placées **après**. Pas d'accord : *elle s'est lav**é** les mains*."],
      ["« Ils se sont succédé… » On succède **à** qui ?", "**À** quelqu'un : ce n'est pas un COD. Jamais d'accord : *ils se sont succéd**é***."],
      ["Quels verbes font pareil ?", "Se nuire, se parler, se plaire. Et retiens aussi : *ils se sont **rendu** compte*, toujours invariable."],
      ["Et s'enfuir, s'évanouir ?", "Ils n'existent qu'avec « se ». On accorde avec le **sujet** : *elles se sont enfu**ies***."]
    ],
    retenir: "Remplace « être » par « avoir » : elle a lavé **quoi** ? Avant → accord. Après → pas d'accord.",
    essai: { q: "« Elles se sont … pendant des heures. »", bonne: 0, choix: [["parlé", "On parle à quelqu'un : pas de COD, donc jamais d'accord."], ["parlées", "Parler à : « se » n'est pas un COD. On n'accorde pas."]] } },
  { id: "homonymes", ch: ["c7"], titre: "Les petits tests qui règlent les homonymes",
    idee: "Pour les mots qui se prononcent pareil, n'essaie pas de sentir. **Remplace** le mot par un autre et regarde si la phrase tient.",
    etapes: [
      ["a ou à : « Il … faim » ?", "Remplace par **avait** : « il avait faim » marche. Donc **a**."],
      ["ou, où : « Thé … café » ?", "Remplace par **ou bien** : « thé ou bien café » marche. Donc **ou**, sans accent."],
      ["quoique, quoi que : « … il pleuve, je sors » ?", "Remplace par **bien que** : « bien qu'il pleuve » marche. Donc **quoiqu'il** pleuve, en un mot."],
      ["« … il dise, je sors » ?", "« Bien qu'il dise » ne tient pas. Le sens est « quelle que soit la chose qu'il dise » : **quoi qu'il** dise, en deux mots."],
      ["quel que soit : comment l'accorder ?", "Avec le **sujet** du verbe être : « **quelles que** soient vos raisons », car raisons est féminin pluriel."]
    ],
    retenir: "Un doute ? **Remplace.** a → avait. ou → ou bien. quoique → bien que.",
    essai: { q: "« … arrive, je serai là. »", bonne: 1, choix: [["Quoiqu'il", "Teste : « bien qu'il arrive, je serai là » change le sens."], ["Quoi qu'il", "= quelle que soit la chose qui arrive. Deux mots."]] } },
  { id: "rai", ch: ["c8"], titre: "-rai ou -rais ? Le test avec « nous »",
    idee: "« Je viendrai » et « je viendrais » se ressemblent à l'oreille. Avec « nous », on entend tout de suite la différence.",
    etapes: [
      ["« Demain, je viendr… » : que donne « nous » ?", "« Demain, nous viend**rons** ». C'est le **futur**."],
      ["J'écris donc ?", "« Demain, je viend**rai** », sans s."],
      ["« Si je pouvais, je viendr… » : et avec « nous » ?", "« Si nous pouvions, nous viend**rions** ». C'est le **conditionnel**."],
      ["J'écris donc ?", "« Si je pouvais, je viend**rais** », avec un s."],
      ["Peut-on écrire « si j'aurais » ?", "**Jamais.** Après « si » : *si j'**avais** su, je serais venu·e*. Les « si » n'aiment pas les « -rais »."]
    ],
    retenir: "nous **-rons** → je **-rai**. nous **-rions** → je **-rais**.",
    essai: { q: "Complète : « J'aimer… bien un café, s'il vous plaît. »", bonne: 1, choix: [["J'aimerai", "Avec nous : « nous aimerions bien un café ». On entend -rions : c'est le conditionnel."], ["J'aimerais", "Nous aimerions → j'aimerais. C'est une demande polie."]] } },
  { id: "bd", ch: ["c2"], titre: "Le récit de BD : une phrase par étape",
    idee: "Raconte la planche comme au téléphone, à quelqu'un qui **ne voit pas** les images. Et tu n'as droit qu'à **six phrases**.",
    etapes: [
      ["Phrase 1 : la situation initiale", "Qui, où, que se passe-t-il ? « Un matin, Tom prépare son petit déjeuner dans sa cuisine. »"],
      ["Phrase 2 : l'élément perturbateur", "Qu'est-ce qui dérange tout ? « Soudain, le lait se renverse sur son devoir. »"],
      ["Phrases 3 et 4 : réaction, puis développement", "« Paniqué, il essaie **donc** de le sécher avec un sèche-cheveux. **Mais** les feuilles s'envolent par la fenêtre. »"],
      ["Phrase 5 : le coup de théâtre", "« Il descend dans la rue et découvre **alors** que son professeur a ramassé les pages. »"],
      ["Phrase 6 : la situation finale", "« **Finalement**, celui-ci lui rend son devoir en souriant et lui accorde un jour de plus. »"],
      ["Que vérifier à la fin ?", "Exactement **6 phrases**, au **présent**, pas de dialogue, des mots de liaison, et des reprises variées (Tom → il → celui-ci)."]
    ],
    retenir: "Début → problème → réaction → suite → surprise → fin. **Une phrase chacun.**",
    essai: { q: "Quelle phrase respecte les consignes ?", bonne: 1, choix: [["« Dans la première case, on voit un chat. »", "C'est décrire l'image. Il faut raconter l'histoire."], ["« Intrigué par le bruit, le chat s'approche de la boîte. »", "On raconte, au présent, avec un lien logique."], ["« Il cria : “Au secours !” »", "Il y a un dialogue et du passé simple : les deux sont à éviter."]] } }
];

export const COMPRENDRE = { hist: HIST, ecop: ECOP, filo: FILO, medi: MEDI, crit: CRIT, nara: NARA, ecri: ECRI };
