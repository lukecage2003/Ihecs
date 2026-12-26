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
    essai: { q: "La guerre de Corée fait partie de la guerre froide parce que…", bonne: 1, choix: [["les États-Unis et l'URSS s'y déclarent la guerre", "Jamais de guerre déclarée entre les deux : c'est la définition même de la guerre froide."], ["les deux blocs s'y affrontent à travers leurs alliés", "C'est une guerre par alliés interposés."], ["personne n'y meurt", "C'est une vraie guerre. « Froide » décrit seulement la relation entre les deux grands."]] } },
  {
    id: "periodes", ch: ["c1"], titre: "Pourquoi l'époque contemporaine commence en 1789",
    idee: "Dans ta vie, tu dis « avant » et « après » un grand changement, comme un déménagement. Les historiens font pareil : ils **coupent** le temps aux moments où beaucoup de choses changent.",
    etapes: [
      ["Quelles sont les quatre grandes périodes ?", "**Antiquité** (jusqu'en 476), **Moyen Âge** (jusqu'en 1453 ou 1492), **Temps modernes** (jusqu'en 1789), **Époque contemporaine** (depuis 1789)."],
      ["Pourquoi couper en 1789 ?", "Parce que la **politique** change complètement. Les gens de l'époque le sentent eux-mêmes : ils parlent d'« ancien » régime."],
      ["Est-ce que tout change en 1789 ?", "Non. L'**économie** suit un autre rythme : la révolution industrielle commence vers **1750**. Et l'Angleterre n'est pas concernée de la même façon."],
      ["Alors cette coupure est-elle vraie ?", "Elle est **utile, mais artificielle**. Elle est aussi pensée depuis l'**Occident**."],
      ["Et l'histoire du temps présent ?", "C'est la période dont il reste des **témoins vivants**. On y utilise la **source orale**, qu'il faut critiquer comme les autres."]
    ],
    retenir: "**1789** = rupture **politique**, pas économique. Toute périodisation est **artificielle**.",
    essai: { q: "Pourquoi dit-on que la date de 1789 est discutable ?", bonne: 0, choix: [["Parce que l'économie et l'Angleterre ne changent pas à ce moment-là", "La rupture est politique, et surtout française."], ["Parce que la Révolution a eu lieu en 1830", "1830, c'est la révolution belge. La Révolution française commence bien en 1789."], ["Parce qu'il n'y a plus de témoins", "Les témoins servent à définir le temps présent, pas à juger 1789."]] }
  },
  {
    id: "vapeur", ch: ["c4"], titre: "De la machine à vapeur aux colonies",
    idee: "Imagine une boulangerie qui achète un four géant. Elle fait dix fois plus de pain. Très bien… mais il faut **trouver plus de clients**. L'Europe du 19e siècle vit la même chose.",
    etapes: [
      ["Que change la révolution industrielle ?", "On passe d'un travail **manuel et dispersé** à un travail **mécanisé et concentré** dans les usines. Cela commence en **Angleterre**, à partir de 1750."],
      ["Qui y gagne et qui y perd ?", "Le **patronat** possède les machines. La **classe ouvrière** n'a que son travail : jusqu'à 16 heures par jour, sans droits."],
      ["Pourquoi des millions d'Européens partent-ils ?", "La population **augmente**, mais les machines demandent **moins de bras**. Environ **60 millions** de personnes partent entre 1800 et 1924."],
      ["Et le lien avec les colonies ?", "Après la crise des années 1870, on cherche des **débouchés** : des endroits où vendre. S'ajoutent la **rivalité** entre pays et l'idée de « **civiliser** »."],
      ["Et la Belgique ?", "C'est le roi **Léopold II** qui veut une colonie. En **1885**, le Congo devient sa **propriété personnelle**. La violence y fait **partie du système**. La Belgique le reprend en **1908**."]
    ],
    retenir: "Machines → on produit plus → on cherche où **vendre** → colonies. Trois causes : **économique, politique, idéologique**.",
    essai: { q: "Entre 1885 et 1908, à qui appartient le Congo ?", bonne: 1, choix: [["À l'État belge", "Seulement à partir de 1908. Avant, le propriétaire est une personne."], ["Au roi Léopold II personnellement", "C'est l'État indépendant du Congo, sa propriété personnelle."], ["À l'Angleterre", "L'Angleterre a un immense empire, mais pas le Congo de Léopold II."]] }
  },
  {
    id: "schuman", ch: ["c9"], titre: "Pourquoi l'Europe commence par le charbon et l'acier",
    idee: "Deux voisins se sont souvent battus à coups de bâton. Pour ne plus recommencer, ils rangent tous leurs bâtons dans une **armoire commune**, avec une clé partagée. C'est l'idée de Schuman.",
    etapes: [
      ["Quel est le problème en 1950 ?", "La France et l'Allemagne se sont fait la guerre plusieurs fois. Il faut rendre une nouvelle guerre **impossible**."],
      ["Pourquoi choisir le charbon et l'acier ?", "Le charbon fait tourner l'économie. L'**acier sert à fabriquer des armes**. Les mettre en commun, c'est ne plus pouvoir préparer une guerre en secret."],
      ["Qui propose cela, et quand ?", "**Robert Schuman**, le **9 mai 1950**, avec une idée de **Jean Monnet**. Le but final est **politique** : la paix."],
      ["Qu'y a-t-il de révolutionnaire ?", "C'est **supranational** : les pays acceptent d'obéir à une autorité **au-dessus d'eux**. La CECA réunit **six pays**."],
      ["Comment grandit-elle ensuite ?", "**1957** : traités de Rome (marché commun). **1973** : neuf pays. **1992** : Maastricht, l'Union européenne. **2020** : le Royaume-Uni sort (Brexit)."]
    ],
    retenir: "But = la **paix**. Moyen = l'**économie**. Méthode = **supranationale**, petit pas par petit pas.",
    essai: { q: "Que veut dire « supranational » ?", bonne: 2, choix: [["Que les pays discutent, puis chacun fait ce qu'il veut", "Cela décrit plutôt la coopération entre gouvernements : l'intergouvernemental."], ["Que le pays le plus fort décide", "Aucun pays ne commande : c'est une autorité commune."], ["Que les pays obéissent à une autorité commune placée au-dessus d'eux", "Ils ont librement accepté de lui donner une partie de leur pouvoir."]] }
  },
  {
    id: "independances", ch: ["c10"], titre: "Pourquoi les colonies deviennent indépendantes après 1945",
    idee: "Un grand de la cour de récré fait peur à tout le monde. Un jour, il perd une bagarre devant tous. Le lendemain, on ne le craint **plus autant**. C'est ce qui arrive aux puissances coloniales.",
    etapes: [
      ["Que montre la Seconde Guerre mondiale aux colonies ?", "Que les pays européens peuvent être **battus**. Leur image d'**invincibilité** disparaît."],
      ["Que veulent les deux nouvelles superpuissances ?", "Les **États-Unis** et l'**URSS** sont peu favorables aux colonies. L'URSS y voit un moyen d'**affaiblir l'Occident**."],
      ["Qui ouvre la voie ?", "L'**Inde**, en **1947**, avec la **non-violence** de Gandhi. Mais le pays est coupé en deux : Inde et Pakistan."],
      ["Que se passe-t-il à Bandoeng en 1955 ?", "Des pays d'Asie et d'Afrique se réunissent et refusent d'« être agis » par les grandes puissances. On parle du « **tiers-monde** »."],
      ["Et au Congo ?", "Tout va très vite : émeutes en janvier **1959**, indépendance le **30 juin 1960**. Presque rien n'est préparé, donc la crise éclate dès juillet."]
    ],
    retenir: "La guerre **affaiblit** les Européens. L'**Inde (1947)** ouvre la voie. Le **Congo (1960)** : trop vite, sans préparation.",
    essai: { q: "Pourquoi l'indépendance du Congo tourne-t-elle vite à la crise ?", bonne: 1, choix: [["Parce que le pays sortait d'une longue guerre d'indépendance", "Cela correspond plutôt à l'Algérie ou au Vietnam. Au Congo, tout a été rapide."], ["Parce qu'elle a été décidée dans la précipitation, sans préparation", "Environ un an et demi entre les émeutes et l'indépendance."], ["Parce que Gandhi a été assassiné", "Gandhi concerne l'Inde, pas le Congo."]] }
  },
  {
    id: "glorieuses", ch: ["c11"], titre: "Les Trente Glorieuses, puis Mai 68 et 1973",
    idee: "Imagine une famille qui gagne un peu plus chaque année : un frigo, une télé, une voiture. Les enfants grandissent dans ce confort. Puis ils demandent : « **et à part acheter, on fait quoi ?** »",
    etapes: [
      ["Que se passe-t-il après 1945 ?", "Environ trente ans de **forte croissance** : presque tout le monde a du travail, on consomme, la classe moyenne grandit. Ce sont les **Trente Glorieuses**."],
      ["Pourquoi à ce moment-là ?", "Il faut **reconstruire**, le plan Marshall aide, il y a beaucoup de naissances (**baby-boom**) et on produit en masse (**fordisme**)."],
      ["Alors pourquoi la révolte de Mai 68 ?", "La jeunesse conteste l'**autorité** et la **société de consommation**. En France, les étudiants commencent, puis les ouvriers font grève."],
      ["Mai 68 a-t-il tout changé ?", "Pas à lui seul. C'est un **catalyseur** : il **accélère** des changements déjà en cours, surtout dans les mœurs."],
      ["Qu'est-ce qui met fin à la croissance ?", "La **crise pétrolière de 1973**. Après la guerre du Kippour, le baril passe de **3 à 10 dollars**. Tout ce qui utilise du pétrole coûte plus cher."]
    ],
    retenir: "**1945-1973** : croissance. **1968** : révolte contre les autorités. **1973** : choc pétrolier, fin de la fête.",
    essai: { q: "Que veut dire « Mai 68 est un catalyseur » ?", bonne: 0, choix: [["Il accélère des changements déjà commencés", "Comme un produit qui accélère une réaction chimique."], ["Il crée tous les changements à partir de rien", "Les mentalités évoluaient déjà avant. Mai 68 accélère."], ["Il arrête la croissance économique", "La croissance s'arrête avec le choc pétrolier de 1973."]] }
  },
  {
    id: "dates", ch: ["c12"], titre: "Retenir les 66 dates : fabrique des chaînes",
    idee: "Retenir 66 numéros au hasard, c'est très dur. Retenir une **histoire**, c'est facile. Relie les dates : chacune **entraîne** la suivante.",
    etapes: [
      ["La chaîne belge : comment naît le pays ?", "**1830** : on se bat (27 septembre), puis on déclare l'indépendance (4 octobre). **1831** : on écrit la Constitution (7 février), puis on accueille un roi (21 juillet). **1839** : les Pays-Bas acceptent."],
      ["La chaîne vers la guerre ?", "**1929** : la Bourse s'effondre. **1933** : Hitler arrive au pouvoir. **1936** : il remilitarise la Rhénanie. **1938** : Munich, on lui cède. **1939** : pacte avec l'URSS."],
      ["La chaîne de la Guerre froide ?", "**1946** : discours de Churchill à Fulton. **1949** : OTAN et deux Allemagnes. **1955** : pacte de Varsovie. **1961** : le Mur. **1989** : le Mur tombe. **1991** : l'URSS disparaît."],
      ["Comment apprendre une chaîne ?", "Dis-la à voix haute avec le mot « **donc** » ou « **alors** ». Si tu ne sais pas relier deux dates, c'est là qu'il faut retourner au cours."],
      ["Et les dates qui restent seules ?", "Accroche-les à une date sûre : « juste avant » ou « juste après ». Par exemple, la crise pétrolière (**1973**) vient un an après le rapport Meadows (**1972**)."]
    ],
    retenir: "Une date seule s'oublie. Une date **reliée** à une autre se retrouve.",
    essai: { q: "Remets dans l'ordre : Constitution belge, serment de Léopold, proclamation de l'indépendance.", bonne: 2, choix: [["Constitution, indépendance, serment", "Il faut un pays avant de lui écrire une Constitution."], ["Serment, indépendance, Constitution", "Le roi prête serment sur la Constitution : elle doit déjà exister."], ["Indépendance, Constitution, serment", "4 octobre 1830, 7 février 1831, 21 juillet 1831."]] }
  }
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
    essai: { q: "Tu retires 100 € au distributeur. La quantité de monnaie M1…", bonne: 2, choix: [["augmente de 100 €", "Tu as 100 € de billets en plus, mais 100 € de moins sur ton compte."], ["diminue de 100 €", "Le compte baisse, mais tu as les billets : ils comptent aussi dans M1."], ["ne change pas", "Billets et dépôts à vue sont tous les deux dans M1 : tu changes seulement de forme."]] } },
  {
    id: "courants", ch: ["c2"], titre: "Les grands courants : que doit faire l'État ?",
    idee: "Plusieurs médecins regardent le même malade. L'un dit « laissez-le se reposer », l'autre « donnez-lui un médicament ». Les économistes font pareil avec l'économie. Demande-toi toujours : **veulent-ils que l'État agisse ?**",
    etapes: [
      ["Mercantilistes (16e-18e s.) ?", "**Oui**, l'État agit. Le but : accumuler de l'**or et de l'argent**."],
      ["Physiocrates (18e s., Quesnay) ?", "**Non** : « laisser faire, laisser passer ». La richesse vient de la **terre**."],
      ["Classiques (Smith, Ricardo) ?", "**Le moins possible**. L'**offre et la demande** trouvent seules leur équilibre."],
      ["Marx ?", "La question change : le problème, c'est le conflit entre **capital et travail**. Le capitalisme finira par s'effondrer."],
      ["Keynes, après la crise de 1929 ?", "**Oui**, en période de crise : l'État dépense pour soutenir la **demande**."],
      ["Friedman (monétaristes) ?", "Il répond à Keynes : trop de monnaie crée surtout de l'**inflation**. Il faut **surveiller la monnaie**."]
    ],
    retenir: "Laisser faire : **physiocrates, classiques**. Agir : **mercantilistes, keynésiens**. Attention à la monnaie : **monétaristes**.",
    essai: { q: "Pendant une crise, un gouvernement lance de grands travaux pour créer de l'emploi. Quel courant ?", bonne: 2, choix: [["Les physiocrates", "Ils disent « laisser faire » : l'État n'intervient pas."], ["Les monétaristes", "Ils craignent que ces dépenses créent surtout de l'inflation."], ["Les keynésiens", "L'État soutient la demande, comme avec le New Deal."]] }
  },
  {
    id: "gini", ch: ["c4"], titre: "Mesurer les inégalités : Lorenz et Gini",
    idee: "Dix personnes partagent un gâteau de dix parts. Si chacune reçoit une part, c'est **égal**. Si une seule prend neuf parts, c'est très **inégal**. Le coefficient de Gini met une **note** à ce partage.",
    etapes: [
      ["Toute différence est-elle une inégalité ?", "Non. Être blond ou brun est une **différence**. Cela devient une **inégalité** si cela donne un **avantage**."],
      ["Toute inégalité est-elle injuste ?", "Non plus. Gagner plus parce qu'on travaille plus peut sembler juste. Cela se **discute**."],
      ["Comment lire la courbe de Lorenz ?", "La diagonale = partage **parfaitement égal**. Plus la courbe s'en **éloigne**, plus c'est **inégal**."],
      ["Et le coefficient de Gini ?", "Un seul nombre : **0** = égalité parfaite, **1** = inégalité extrême."],
      ["Qu'est-ce qui est le plus inégal ?", "La **richesse** (ce qu'on possède), puis le revenu **avant** impôts, puis le revenu **disponible**. Les impôts et les aides **réduisent** donc les écarts."]
    ],
    retenir: "Gini **0** = égal, **1** = inégal. Richesse plus inégale que revenu.",
    essai: { q: "Pays A : Gini 0,25. Pays B : Gini 0,60. Lequel est le plus égalitaire ?", bonne: 0, choix: [["Le pays A", "0,25 est plus proche de 0, donc de l'égalité."], ["Le pays B", "Plus le nombre est grand, plus c'est inégal. C'est l'inverse d'une note d'école."], ["On ne peut pas savoir", "Si : le coefficient sert justement à comparer."]] }
  },
  {
    id: "monopole", ch: ["c8"], titre: "Monopole, oligopole, concurrence : compte les vendeurs",
    idee: "Une seule boulangerie dans le village : elle choisit son prix. Vingt boulangeries avec le même pain : si l'une est trop chère, tu vas à côté. **Le nombre de vendeurs change tout.**",
    etapes: [
      ["Un seul vendeur ?", "**Monopole**. Il est **faiseur de prix**. Il existe grâce à des **barrières** : brevet, droit exclusif, coûts énormes."],
      ["Quelques vendeurs ?", "**Oligopole**. S'ils s'entendent sur les prix, c'est un **cartel**, et c'est **interdit**."],
      ["Beaucoup de vendeurs, produits identiques ?", "**Concurrence parfaite**. Chacun est **preneur de prix** : il suit le prix du marché."],
      ["Beaucoup de vendeurs, produits un peu différents ?", "**Concurrence monopolistique**. Exemple : les restaurants. *(Exemple ajouté pour comprendre.)*"],
      ["Pourquoi le monopole pose-t-il problème ?", "Pas seulement parce que c'est cher. Surtout parce qu'il **produit moins** : certaines personnes **n'ont pas accès** au produit."]
    ],
    retenir: "1 = **monopole**. Quelques-uns = **oligopole**. Beaucoup : produits pareils = **parfaite**, produits différents = **monopolistique**.",
    essai: { q: "Quatre opérateurs de téléphone se partagent presque tout le marché. C'est…", bonne: 1, choix: [["un monopole", "Il faudrait un seul vendeur."], ["un oligopole", "Quelques vendeurs seulement, avec des produits proches."], ["une concurrence parfaite", "Il faudrait de très nombreux vendeurs, sans pouvoir sur le prix."]] }
  },
  {
    id: "chomage", ch: ["c9"], titre: "Chômage : qui compte-t-on, et pourquoi ?",
    idee: "Sur 100 personnes en âge de travailler, 60 travaillent, 10 cherchent un emploi et 30 ne cherchent pas (études, retraite, maladie…). Avec ces trois nombres, on calcule **tout**.",
    etapes: [
      ["Qui est au chômage ?", "Seulement ceux qui **n'ont pas** d'emploi, qui sont **disponibles** et qui en **cherchent** un. Ici : **10** personnes."],
      ["Qu'est-ce que la population active ?", "Ceux qui travaillent **plus** ceux qui cherchent : 60 + 10 = **70**."],
      ["Comment calculer le taux de chômage ?", "Chômeurs ÷ **actifs** : 10 ÷ 70 = environ **14 %**. Attention : on ne divise **pas** par 100."],
      ["Et le taux d'emploi ?", "Ceux qui travaillent ÷ **tous** ceux en âge de travailler : 60 ÷ 100 = **60 %**."],
      ["Quels sont les trois types de chômage ?", "**Frictionnel** : je passe d'un emploi à l'autre. **Structurel** : mes compétences ne correspondent pas. **Cyclique** : l'économie va mal, on vend moins."]
    ],
    retenir: "Taux de chômage = chômeurs ÷ **actifs**. Celui qui ne cherche plus **sort** du calcul.",
    essai: { q: "Une personne sans emploi se décourage et arrête de chercher. Le taux de chômage…", bonne: 2, choix: [["augmente", "Elle n'est plus comptée au chômage, puisqu'elle ne cherche plus."], ["ne bouge pas", "Elle quitte le groupe des chômeurs : le calcul change."], ["diminue", "C'est le piège : le taux baisse, alors que personne n'a trouvé d'emploi."]] }
  },
  {
    id: "communs", ch: ["c11"], titre: "Ostrom contre la tragédie des communs",
    idee: "Une cuisine partagée en colocation : si chacun laisse sa vaisselle, elle devient vite inutilisable. Faut-il la fermer à clé ? Ou écrire des **règles ensemble** ? Ostrom choisit la deuxième idée.",
    etapes: [
      ["Que dit Hardin (1968) ?", "Un pâturage pour tous sera **détruit** : chaque éleveur ajoute une bête, car c'est son intérêt. C'est la **tragédie des communs**."],
      ["Quelles solutions voit-il ?", "Seulement deux : **privatiser**, ou laisser l'**État** réglementer."],
      ["Que répond Elinor Ostrom ?", "Il existe une **troisième voie** : les utilisateurs s'organisent **eux-mêmes**. Elle l'a observé sur le terrain."],
      ["À quelles conditions ça marche ?", "Des **limites** claires, des **règles** décidées ensemble, une **surveillance**, des **sanctions graduelles**, une façon de régler les conflits."],
      ["Et la deuxième lecture, le Donut ?", "Entre deux anneaux : un **plancher social** (personne ne manque de l'essentiel) et un **plafond écologique** (on ne détruit pas la planète). Il faut vivre **entre les deux**."]
    ],
    retenir: "**Hardin** : privé ou État. **Ostrom** : la communauté peut s'**autogouverner**, avec des règles.",
    essai: { q: "Des pêcheurs fixent entre eux des quotas et surveillent leur respect. Qui ont-ils suivi ?", bonne: 1, choix: [["Hardin", "Pour lui, il fallait privatiser ou passer par l'État."], ["Ostrom", "Règles communes et surveillance par les usagers : l'autogouvernance."], ["Raworth", "Elle a imaginé le Donut, avec le plancher social et le plafond écologique."]] }
  }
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
    essai: { q: "Écrire un roman qui sera lu dans cent ans, c'est plutôt…", bonne: 1, choix: [["le travail", "Le travail produit ce qui disparaît et qu'il faut refaire."], ["l'œuvre", "Un objet qui dure et entre dans le monde commun."], ["l'action", "L'action se passe entre les personnes, en public, sans produire d'objet."]] } },
  {
    id: "lumiere", ch: ["c7"], titre: "Élucider et libérer : allumer, puis sortir",
    idee: "Tu es dans une pièce sombre. D'abord tu **allumes** la lumière. Ensuite seulement tu vois la porte et tu peux **sortir**. Élucider, c'est allumer. Libérer, c'est sortir.",
    etapes: [
      ["D'où vient le mot « élucider » ?", "Du latin **lux**, la lumière. Élucider, c'est **rendre clair** ce qui était obscur."],
      ["Quelle différence avec « expliquer » ?", "Expliquer donne une cause. Élucider **change la façon de regarder**. Exemple : le travail n'est plus « du temps contre un salaire », mais « **mon temps limité** que je donne »."],
      ["Pourquoi faut-il ensuite se libérer ?", "Parce que certaines idées nous **enferment** : elles décident de ce qui est normal ou interdit. Libérer, c'est d'abord **dire non**."],
      ["De quoi se libère-t-on, selon les philosophes ?", "**Épictète** : de ce qui ne dépend pas de nous. **Nietzsche** : des valeurs qui diminuent la vie. **Bergson** : de la « croûte » des habitudes."],
      ["Et après avoir dit non ?", "On retrouve la possibilité de **créer**. Chez Nietzsche : le **chameau** porte, le **lion** dit non, l'**enfant** invente."]
    ],
    retenir: "Élucider = **voir autrement**. Libérer = **se dégager** de ce qu'on a vu. L'un mène à l'autre.",
    essai: { q: "Selon Épictète, que fait une personne libre après une mauvaise nouvelle qu'elle ne peut pas changer ?", bonne: 1, choix: [["Elle se bat pour changer l'événement", "Épictète demande d'abord : est-ce que cela dépend de moi ? Ici, non."], ["Elle travaille sur son jugement, qui dépend d'elle", "L'événement ne dépend pas de nous, mais notre façon de le juger, oui."], ["Elle cherche à devenir célèbre", "La célébrité ne dépend pas de nous, dit Épictète."]] }
  },
  {
    id: "miroir", ch: ["c8"], titre: "Se connaître, puis transmettre",
    idee: "Respirer, c'est **inspirer** puis **expirer**. En philosophie aussi : on prend en soi (on réfléchit, on se connaît), puis on **rend** aux autres (on transmet).",
    etapes: [
      ["Être moi, est-ce que ça veut dire me connaître ?", "**Non.** Je peux vivre selon ce que les autres attendent de moi sans m'en rendre compte."],
      ["Montaigne parle tout le temps de lui. Est-ce égoïste ?", "Non : en se décrivant **sincèrement**, il parle de **nous tous**. Le singulier mène à l'**universel**."],
      ["Quel est le danger, selon Rousseau et Pascal ?", "**Rousseau** : vivre dans le regard des autres, comme une araignée qui sent chaque fil bouger. **Pascal** : se croire le centre de tout. « Le moi est haïssable. »"],
      ["Peut-on finir de se connaître ?", "Non, dit **Nietzsche** : c'est une quête sans fin. Sa bonne question : « **Qu'as-tu vraiment aimé jusqu'à ce jour ?** »"],
      ["Pourquoi faut-il transmettre ?", "Parce qu'il n'y a **pas de philosophie privée**. Une pensée doit pouvoir être discutée. Exemple : l'**Encyclopédie** de Diderot et d'Alembert."]
    ],
    retenir: "Se connaître = une **quête**, jamais finie. Transmettre = **faire circuler** la pensée.",
    essai: { q: "Pourquoi les Essais de Montaigne nous parlent-ils encore ?", bonne: 2, choix: [["Parce qu'il a découvert toute la vérité", "Il se sait plein de contradictions. Il ne prétend pas posséder la vérité."], ["Parce que sa vie était extraordinaire", "Il se décrit en sa façon « simple, naturelle et ordinaire »."], ["Parce qu'en se décrivant sincèrement, il décrit l'être humain", "Le singulier peut mener à l'universel."]] }
  },
  {
    id: "prospecter", ch: ["c9"], titre: "Prospecter : imaginer n'est pas prédire",
    idee: "La météo dit : « demain, il **pleuvra** ». Une architecte dit : « ici, il **pourrait** y avoir un parc ». La première prédit. La seconde **propose**. La philosophie qui prospecte fait comme l'architecte.",
    etapes: [
      ["Quelle question pose celui qui prospecte ?", "« **Que pourrait-il y avoir d'autre ?** » Il ne dit pas ce qui va arriver."],
      ["À quoi sert une utopie comme celle de Thomas More ?", "À **critiquer le monde réel**. En montrant un autre monde, elle dit : « cela pourrait être autrement ». Le mot veut dire à la fois lieu de **nulle part** et lieu **heureux**."],
      ["Et la paix perpétuelle de Kant ?", "C'est un **idéal régulateur** : comme une étoile qui guide le marin. On ne l'atteint pas, mais elle indique la direction."],
      ["Le danger ?", "Un beau rêve transformé en règle obligatoire peut devenir un **cauchemar**. D'où la **responsabilité** de celui qui imagine."],
      ["Et le progrès, est-il toujours bon ?", "Il y a le **progrès utile** (technique, il s'accumule) et le **progrès subtil** (le sens de ma vie, fragile, à recommencer). Il faut **articuler les deux**."]
    ],
    retenir: "Prospecter = **inventer une préférence**. Pour l'IA : non pas « jusqu'où **pourra**-t-elle ? », mais « jusqu'où **voulons**-nous ? »",
    essai: { q: "Une nouvelle application te fait gagner une heure par jour. C'est…", bonne: 0, choix: [["un progrès utile", "C'est technique et efficace. Reste à savoir ce que tu feras de cette heure."], ["un progrès subtil", "Le progrès subtil concerne le sens que tu donnes à ta vie, pas le temps gagné."], ["une utopie", "Une utopie imagine un autre monde pour critiquer le nôtre."]] }
  },
  {
    id: "sens", ch: ["c10"], titre: "Le triangle du sens",
    idee: "En français, « sens » a trois significations : les cinq **sens**, le **sens** d'un mot, le **sens** de la marche. Le cours dit : une vie a du sens quand ces **trois** fonctionnent ensemble.",
    etapes: [
      ["Quels sont les trois côtés ?", "La **sensation** (ce que je sens), la **signification** (ce que je comprends), l'**orientation** (où je vais)."],
      ["Quand dit-on que « ça n'a pas de sens » ?", "Quand les trois **ne communiquent plus**. Exemple : je sens de l'hostilité, mais on me dit que « tout va très bien ». C'est l'**absurde**."],
      ["Comment relier ce que je sens et ce que je comprends ?", "Par la **passion-raison** : aimer quelque chose **et** savoir pourquoi."],
      ["Comment relier ce que je sens et où je vais ?", "Par la **qualité** : « Comment puis-je mieux faire ce que je suis en train de faire ? » Tolstoï avait tout, mais il ne savait plus où aller."],
      ["Comment relier ce que je comprends et où je vais ?", "Par l'**universel-singulier** : mon histoire à moi rejoint quelque chose qui concerne tout le monde, comme la liberté ou la dignité."]
    ],
    retenir: "Le sens n'est pas un trésor caché : c'est une **circulation** entre **sentir, comprendre et s'orienter**.",
    essai: { q: "Quelqu'un a tout pour être heureux, mais ne sait plus où aller. Qu'est-ce qui manque ?", bonne: 1, choix: [["La sensation", "Cette personne vit de bonnes choses et les ressent. C'est la suite qui bloque."], ["L'orientation", "C'est le cas de Tolstoï : on peut réussir et se sentir perdu."], ["Une réponse unique et cachée", "Le cours dit justement de se méfier de l'idée d'un sens unique et caché."]] }
  },
  {
    id: "bonheur", ch: ["c11"], titre: "Le bonheur : on l'attrape de côté",
    idee: "Essaie de t'endormir en pensant « il faut que je dorme » : ça ne marche pas. Le sommeil vient quand tu penses à autre chose. Pour **Russell**, le bonheur est pareil.",
    etapes: [
      ["Tout le monde veut être heureux. Alors pourquoi est-ce si difficile à définir ?", "Parce que le désir est **universel**, mais le contenu est **singulier**. **Kant** : il faudrait tout savoir (l'**omniscience**) pour être sûr de ce qui nous rendra heureux."],
      ["Bonheur et plaisir, est-ce la même chose ?", "Non. Le **plaisir** est intense et court. Le **bonheur dure**. Le plaisir peut y mener, ou en détourner."],
      ["Est-ce que ça dépend de moi ?", "En partie. Le bonheur est à la fois **œuvre** (ce que je fais) et **chance** (« bon-heur » = bonne fortune)."],
      ["D'où vient le malheur, selon Russell ?", "D'un **enfermement en soi** : égocentrisme, ennui, compétition, envie, culpabilité."],
      ["Et le bonheur ?", "D'une **ouverture** : enthousiasme, affection, travail, effort et résignation, intérêts impersonnels. On s'intéresse à **autre chose que soi**."]
    ],
    retenir: "Malheur = **enfermement**. Bonheur = **ouverture**. On le rencontre en s'intéressant à autre chose.",
    essai: { q: "Selon Russell, quel conseil aide le mieux ?", bonne: 2, choix: [["Vérifie chaque soir si tu es plus heureux que les autres", "C'est l'envie et la compétition : deux causes du malheur."], ["Pense surtout à ton propre bonheur", "Celui qui ne pense qu'à son bonheur risque de le manquer."], ["Passionne-toi pour quelque chose qui te dépasse", "Ce sont les intérêts impersonnels : ils font sortir de soi."]] }
  }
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
    essai: { q: "Un nouveau réseau social est meilleur, mais personne n'y va. Pourquoi ?", bonne: 0, choix: [["À cause de l'effet de réseau : tes contacts sont ailleurs", "Sans contacts, même un très bon réseau vaut peu pour toi."], ["À cause du DMA", "Le DMA vise au contraire à limiter le pouvoir des géants."], ["À cause de la neutralité du Net", "Elle concerne le traitement des paquets, pas le choix des utilisateurs."]] } },
  {
    id: "zones", ch: ["c3"], titre: "Tous producteurs : les quatre zones",
    idee: "Avant de croire un message, pose deux questions simples : parle-t-il de **lui** ou d'un **sujet** ? Et attend-il une **réponse** ? Ces deux questions suffisent pour classer presque tout ce qui se publie en ligne.",
    etapes: [
      ["Qu'est-ce qu'Internet a changé pour l'information ?", "Avant, une **rédaction** décidait de ce qui était publié. Aujourd'hui, **tout le monde peut publier**. C'est donc à toi de vérifier devant quoi tu te trouves."],
      ["Il parle de lui et attend une réponse ?", "**Correspondance**. Exemple : une photo de famille sur Facebook."],
      ["Il parle de lui, sans attendre de réponse ?", "**Témoignage**. Exemple : « voici ce que j'ai vu pendant la manifestation »."],
      ["Il parle d'un sujet et attend une réaction ?", "**Interpellation**. Exemple : une pétition, un sondage."],
      ["Il parle d'un sujet, pour tout le monde ?", "**Information**. Exemple : un article de presse, une critique."]
    ],
    retenir: "Deux axes : **je ou ça ?** et **réponse attendue ou non ?** Publier n'est pas la même chose qu'être journaliste.",
    essai: { q: "Quelqu'un publie une pétition pour sauver un parc. Quelle zone ?", bonne: 0, choix: [["Interpellation", "Un sujet (le parc) et une réaction attendue (signer)."], ["Témoignage", "Il raconterait ce qu'il a vécu, sans demander d'action."], ["Information", "Il y a bien un sujet, mais on attend une réaction : la signature."]] }
  },
  {
    id: "identite", ch: ["c4"], titre: "Ton identité numérique : ce que tu dis, ce que tu fais, ce qu'on compte",
    idee: "Imagine un carnet sur toi. Tu écris la **première page**. Les pages suivantes, c'est l'application qui les remplit : ce que tu as fait, puis des **chiffres**.",
    etapes: [
      ["Qu'est-ce que l'identité déclarative ?", "Ce que **j'écris moi-même** : mon nom, mes goûts, ma photo."],
      ["L'identité agissante ?", "Ce que **le système raconte de mes actions** : « x et y sont désormais amis »."],
      ["L'identité calculée ?", "Les **chiffres** produits par le système : nombre d'amis, de groupes."],
      ["Pourquoi cet ordre est-il important ?", "Parce que je **contrôle de moins en moins**. La tendance, c'est que l'agissant et le calculé prennent le dessus (**Fanny Georges**)."],
      ["Et l'extimité ?", "Montrer **exprès** un morceau de son intimité pour être reconnu par les autres (**Serge Tisseron**). Ce n'est pas de l'exhibition."]
    ],
    retenir: "**Déclarative** = je dis. **Agissante** = je fais. **Calculée** = on compte.",
    essai: { q: "« 312 amis » s'affiche sur ton profil. Quelle identité ?", bonne: 2, choix: [["Déclarative", "Tu n'as pas écrit ce nombre toi-même."], ["Agissante", "Ce serait le message « tu es maintenant ami·e avec… »."], ["Calculée", "C'est un chiffre produit par le système."]] }
  },
  {
    id: "gouvernance", ch: ["c5"], titre: "Qui fait la loi sur Internet ?",
    idee: "Dans un immeuble, il y a la **loi** du pays, le **règlement** du propriétaire, les **plombiers** qui font marcher les tuyaux, et les **voisins** qui s'arrangent entre eux. Internet est gouverné de la même façon : à plusieurs.",
    etapes: [
      ["Qui sont les quatre pouvoirs ?", "La **technique** (les tuyaux : ICANN, W3C), la **loi** (États, Europe), les **plateformes** (leur règlement) et les **internautes** (Wikipédia, modération)."],
      ["Le RGPD protège quoi ?", "Tes **données personnelles** : droit d'y accéder, de les corriger, de les effacer. Applicable depuis le **25 mai 2018**."],
      ["Le DSA s'occupe de quoi ?", "Des **contenus et des plateformes** : ce qui est illégal hors ligne doit l'être en ligne. Il est entièrement en vigueur depuis février 2024."],
      ["Et l'IA Act ?", "Des **systèmes d'intelligence artificielle**, classés **par risque** : inacceptable (interdit), haut risque, transparence, minimal."],
      ["Alors Internet est-il une zone de non-droit ?", "**Non.** Il y a beaucoup de règles. Le débat, c'est : **qui a le droit de les décider ?**"]
    ],
    retenir: "**RGPD** = données. **DSA** = contenus et plateformes. **IA Act** = intelligence artificielle, par niveaux de risque.",
    essai: { q: "Tu demandes à un site d'effacer les informations qu'il garde sur toi. Quel texte t'aide ?", bonne: 1, choix: [["Le DSA", "Il vise surtout les contenus illégaux et les obligations des plateformes."], ["Le RGPD", "Le droit à l'effacement des données personnelles en fait partie."], ["L'IA Act", "Il encadre les systèmes d'intelligence artificielle."]] }
  },
  {
    id: "meme", ch: ["c7"], titre: "Un mème n'est pas un buzz",
    idee: "Une photo que tout le monde **renvoie telle quelle**, c'est comme une photocopie. Une blague que chacun **raconte à sa façon**, c'est comme une recette de famille. La première est un buzz, la seconde un mème.",
    etapes: [
      ["D'où vient le mot « mème » ?", "De **Richard Dawkins** (1976). Il mélange l'idée d'**imitation** et le mot **gène** : une idée qui se transmet en étant imitée."],
      ["Qu'est-ce qui change dans un buzz ?", "Rien : le **même contenu** se propage très vite."],
      ["Et dans un mème ?", "Chacun le **modifie**. Exemple : les détournements du film *La Chute*. On l'imite **et** on le transforme."],
      ["Qu'est-ce que ça dit de la culture numérique ?", "Que le public est **actif** : il détourne, remixe, parodie. Le spectateur devient créateur."],
      ["Dans le même chapitre : télécharger illégalement, est-ce un vol ?", "Non, en droit c'est une **contrefaçon** : on ne prend pas l'objet, on en **fabrique une copie sans autorisation**."]
    ],
    retenir: "**Buzz** = on partage sans changer. **Mème** = on imite **et on modifie**.",
    essai: { q: "Des milliers de personnes refont la même scène avec leur propre texte. C'est…", bonne: 0, choix: [["un mème", "Chacun reprend le modèle et le transforme."], ["un buzz", "Dans un buzz, le contenu circule sans être modifié."], ["une contrefaçon", "Ce mot désigne une copie sans autorisation. La question porte sur la façon dont le contenu circule."]] }
  },
  {
    id: "fractures", ch: ["c8"], titre: "Les trois degrés de la fracture numérique",
    idee: "Pour voyager en voiture, il faut une **voiture**, savoir **conduire**, et pouvoir aller **là où c'est utile**. Avoir seulement les clés ne suffit pas. Avec le numérique, c'est pareil.",
    etapes: [
      ["1er degré : que manque-t-il ?", "L'**accès** : pas d'appareil, pas de connexion, ou un matériel trop vieux, ou partagé à plusieurs."],
      ["2e degré : que manque-t-il ?", "Les **compétences** : j'ai un ordinateur, mais je ne sais pas remplir le formulaire ni vérifier un site."],
      ["3e degré : que manque-t-il ?", "Les **bénéfices** : je n'arrive pas à en tirer quelque chose pour ma vie (emploi, droits, études, soins)."],
      ["Alors donner des ordinateurs, est-ce suffisant ?", "Non : c'est **indispensable mais incomplet**. Cela règle seulement le 1er degré."],
      ["Pourquoi dire « **les** fractures » plutôt que « **la** fracture » ?", "Parce qu'il n'y a pas deux camps fixes, les branchés et les exclus. Les situations sont **variées et changent**."]
    ],
    retenir: "1 = **accès**. 2 = **compétences**. 3 = **participation** à la société.",
    essai: { q: "Une personne a un smartphone récent, mais ne sait pas prendre rendez-vous en ligne à la commune. Quel degré ?", bonne: 1, choix: [["Le 1er degré", "Elle a l'appareil : le problème n'est pas l'accès."], ["Le 2e degré", "Il lui manque la compétence pour s'en servir."], ["Aucune fracture", "Avoir le matériel ne garantit pas de savoir l'utiliser."]] }
  },
  {
    id: "telegraphe", ch: ["c9"], titre: "Une invention ne décide pas toute seule",
    idee: "Les frères Lumière pensaient que le cinéma était un **jouet passager**. Ils avaient inventé la machine, mais pas ses usages. Ce sont les gens et l'époque qui ont décidé.",
    etapes: [
      ["Quelle est l'idée principale du cours ?", "**Une technique prend sens dans un contexte.** La société la choisit, la transforme, parfois la refuse."],
      ["Un exemple avec l'imprimerie ?", "**Vers 1450**, Gutenberg réussit aussi parce qu'il y a déjà du **papier**, des villes et des services postaux. Le livre passe de **mémoire** à **outil de communication**."],
      ["Et avec la presse de masse ?", "**1836** : Émile de Girardin divise par deux le prix de *La Presse* grâce à la **publicité**. Ce n'est pas une machine nouvelle, c'est une **idée économique**."],
      ["Que change la radio ?", "On passe de la **circulation** (un message va vers quelqu'un) à la **diffusion** (un message va vers **tout le monde** en même temps)."],
      ["La même technique donne-t-elle le même résultat partout ?", "Non. La radio américaine vit de la **publicité** ; la **BBC** la refuse et vise l'éducation. Même machine, choix différents."]
    ],
    retenir: "La technique **permet**, la société **décide**. Dates repères : 1450, 1631, 1836, 1895, 1920.",
    essai: { q: "Pourquoi la radio est-elle si différente aux États-Unis et au Royaume-Uni à ses débuts ?", bonne: 2, choix: [["Parce que les ondes sont différentes", "La technique est la même des deux côtés."], ["Parce que la radio est née plus tard à Londres", "L'écart est petit. Cherche plutôt qui paie et qui décide."], ["Parce que chaque pays a choisi une organisation différente", "Publicité d'un côté, service public sans publicité de l'autre."]] }
  },
  {
    id: "propagande", ch: ["c12"], titre: "Publicité, propagande, désinformation",
    idee: "Trois voix te parlent. L'une veut ton **argent**. L'autre veut ton **adhésion**. La troisième te **trompe** sur les faits. Les méthodes se ressemblent, pas le but.",
    etapes: [
      ["Qu'ont en commun publicité et propagande ?", "Elles parlent **à sens unique**, de façon **continue**, dans **tous les médias**, et contrôlent toute la chaîne."],
      ["Alors quelle est la différence ?", "Le terrain : **commercial** pour la publicité, **politique** pour la propagande."],
      ["Et la désinformation ?", "Elle fait passer une info **travestie** pour une info sûre. La propagande, elle, peut utiliser des faits **exacts mais partiels**."],
      ["Le public se laisse-t-il faire ?", "**Tchakhotine** pense que oui : la répétition crée un réflexe. **Lazarsfeld** répond que non : le public **choisit** et suit surtout ses **groupes**."],
      ["Comment la propagande agit-elle ?", "Cinq procédés : **simplifier**, **grossir**, **répéter** (orchestration), s'appuyer sur ce que les gens **pensent déjà** (transfusion), faire croire que **tout le monde est d'accord** (contagion)."]
    ],
    retenir: "**Publicité** = acheter. **Propagande** = adhérer. **Désinformation** = tromper sur les faits.",
    essai: { q: "Un régime diffuse de vrais chiffres, mais cache ceux qui le gênent. C'est surtout…", bonne: 0, choix: [["de la propagande", "Les faits sont exacts, mais partiels, et le but est politique."], ["de la publicité", "Il n'y a rien à vendre : le terrain est politique."], ["de la désinformation", "Il faudrait des informations travesties. Ici, les chiffres sont vrais, mais incomplets."]] }
  },
  {
    id: "medium", ch: ["c13"], titre: "« Le message, c'est le médium »",
    idee: "Un train arrive dans un village. Peu importe qu'il transporte du blé ou des chaises : l'arrivée du **train lui-même** change le village. McLuhan dit la même chose des médias.",
    etapes: [
      ["Que veut dire McLuhan ?", "Que le **média lui-même** nous transforme, plus que ce qu'il raconte. Il change notre **rythme** et nos habitudes."],
      ["Un exemple d'aujourd'hui ?", "Le téléphone change nos soirées, **quoi qu'on y regarde**. *(Exemple ajouté pour comprendre.)*"],
      ["Média chaud, média froid ?", "**Chaud** (radio, cinéma) : tout est donné, je complète peu. **Froid** (téléphone, télévision) : l'image ou le son est pauvre, je dois **compléter**, donc je participe."],
      ["Autre idée du chapitre : le gatekeeper ?", "C'est le **portier** : le journaliste laisse passer certaines nouvelles et en écarte d'autres."],
      ["Et l'opinion publique ?", "**Champagne** : elle n'existe pas toute faite. Le sondage la **fabrique** en partie, car quelqu'un choisit les **questions**."]
    ],
    retenir: "Regarde **ce que le média change dans nos vies**, pas seulement ce qu'il dit.",
    essai: { q: "Quelle phrase illustre le mieux McLuhan ?", bonne: 1, choix: [["Cette émission a un message très fort", "On parle du contenu. McLuhan regarde le média lui-même."], ["La télévision a changé la façon de vivre en famille", "Peu importe le programme : c'est le média qui change la vie."], ["Ce journal a choisi un bon titre", "C'est encore le contenu, pas l'effet du média."]] }
  },
  {
    id: "panoptique", ch: ["c14"], titre: "Le numérique : surveiller ou se défendre ?",
    idee: "Une caméra peut filmer les citoyens. Mais un citoyen peut aussi **filmer** la police. Le même outil sert dans les **deux sens**.",
    etapes: [
      ["Comment le numérique renforce-t-il le pouvoir ?", "Par la **surveillance** (PRISM, révélé par Snowden en 2013), les **coupures** d'Internet, le **filtrage** (Chine)."],
      ["Pourquoi se savoir surveillé change-t-il les choses ?", "Parce qu'on **se censure soi-même**. C'est l'idée du **panoptique** (Bentham, Foucault) : il suffit de croire qu'on est vu."],
      ["Comment sert-il de contre-pouvoir ?", "On regarde à son tour ceux qui surveillent : c'est la **sousveillance**. Exemples : Wikileaks, Copwatch."],
      ["Les réseaux ont-ils causé les Printemps arabes ?", "On ne peut pas dire ça. Ils les ont **soutenus**, mais il y avait des causes **sociales**. En Libye, seulement 5 % des gens étaient en ligne."],
      ["L'accès à Internet est-il un droit ?", "Selon le rapport **La Rue** (ONU, 2011), il est essentiel à la **liberté d'expression**. Le couper doit donc rester exceptionnel."]
    ],
    retenir: "**Surveillance** = le pouvoir regarde. **Sousveillance** = on regarde le pouvoir. Soutenir un mouvement n'est pas le **causer**.",
    essai: { q: "Des passants filment une arrestation violente et la publient. C'est…", bonne: 2, choix: [["de la surveillance", "Ici, ce n'est pas le pouvoir qui regarde les citoyens."], ["de la censure", "La vidéo est publiée, rien n'est bloqué."], ["de la sousveillance", "Les citoyens regardent le pouvoir : c'est le principe de Copwatch."]] }
  },
  {
    id: "eduquer", ch: ["c15"], titre: "Par le numérique, au numérique, aux médias",
    idee: "Pense à un livre. Je peux apprendre l'histoire **avec** un livre. Je peux apprendre à **lire**. Je peux me demander **qui a écrit ce livre et pourquoi**. Trois choses différentes, avec le même objet.",
    etapes: [
      ["Éducation **par** le numérique ?", "Le numérique est un **moyen**. Exemple : apprendre les maths sur une tablette."],
      ["Éducation **au** numérique ?", "Le numérique est ce qu'on **apprend**. Exemple : coder, choisir un bon mot de passe."],
      ["Éducation **aux médias** ?", "On l'**analyse avec un regard critique** : qui parle, dans quel but, avec quel effet ?"],
      ["Quelles sont les trois postures pour éduquer ?", "**Protectrice** : j'interdis. **Sélective** : je choisis les « bons » médias. **Autonomisante** : j'apprends à la personne à se débrouiller."],
      ["Risque ou danger : pourquoi le cours insiste-t-il ?", "Un **danger** fait peur. Un **risque** se mesure et s'apprend. Le cours préfère raisonner en **risque**."]
    ],
    retenir: "**Par** = moyen. **Au** = objet à apprendre. **Aux médias** = regard critique.",
    essai: { q: "En classe, on cherche qui a payé une vidéo et ce qu'elle veut faire croire. C'est…", bonne: 1, choix: [["une éducation par le numérique", "La vidéo ne sert pas à apprendre une autre matière : on l'étudie elle-même."], ["une éducation aux médias", "On analyse le message et son but : c'est le regard critique."], ["une posture protectrice", "Rien n'est interdit : on apprend à analyser."]] }
  },
  {
    id: "confident", ch: ["c16"], titre: "Deux lectures : l'algorithme et l'IA confidente",
    idee: "Les deux articles posent la même question sous deux angles : **qui décide** derrière l'écran, et **qui m'écoute** derrière l'écran ?",
    etapes: [
      ["Ertzscheid : pourquoi montrer le code de Twitter ne suffit-il pas ?", "Parce que l'algorithme **change sans cesse**, et que le vrai problème est plus large : **qui possède** la plateforme et **comment** elle est construite."],
      ["Quelle phrase résume cette idée ?", "Celle de **Casilli** : « Il n'y a pas d'algorithme, il n'y a que la **décision de quelqu'un d'autre**. »"],
      ["Lachance : que cherchent les ados sur les réseaux ?", "La **reconnaissance** : un like, une réponse, un regard."],
      ["Pourquoi se confier à une IA ?", "Parce qu'elle est **toujours disponible** et qu'il n'y a **aucun risque** pour la relation : elle ne se moque pas, elle ne rejette pas."],
      ["Quel problème cela pose-t-il ?", "On passe de l'attente courte à l'**attente abolie**. Et cela interroge les **adultes** : sont-ils vraiment disponibles ?"]
    ],
    retenir: "**Ertzscheid** : regarder qui décide, pas seulement le code. **Lachance** : l'IA rassure, mais interroge la présence humaine.",
    essai: { q: "Selon Ertzscheid, publier le code d'un algorithme est…", bonne: 0, choix: [["utile, mais insuffisant", "Cela sert à vérifier, mais ne règle pas la question du pouvoir."], ["inutile et dangereux", "Il reconnaît une utilité : vérifier ce qu'on sait déjà."], ["la solution au problème", "Le titre de l'article dit l'inverse : cela « ne suffit plus »."]] }
  }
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
    essai: { q: "Un mot négatif devient peu à peu un compliment dans la langue officielle. C'est un procédé…", bonne: 0, choix: [["de la LTI", "Comme « fanatique », devenu positif sous le nazisme."], ["de la langue de bois", "La langue de bois est surtout vide. Ici, le mot change de sens."]] } },
  {
    id: "commande", ch: ["c6"], titre: "Film engagé ou film de propagande ?",
    idee: "Une amie te recommande un restaurant : c'est son **avis**. Si le patron l'a **payée** pour le dire, ce n'est plus la même chose. Pour un film aussi, demande : **qui l'a commandé ?**",
    etapes: [
      ["Un film défend une vision du monde. Est-ce de la propagande ?", "Pas forcément. **Tout récit** montre une vision du monde."],
      ["Alors quel est le critère du cours ?", "Le film de propagande est une **commande de l'État**. Exemple : *Octobre* d'**Eisenstein**, pour les 10 ans de la révolution."],
      ["Les démocraties en font-elles aussi ?", "Oui. En 1942, **Disney** fait payer les impôts avec Donald. **Capra** tourne *Why We Fight* pour l'armée américaine."],
      ["Existe-t-il des cas moins nets ?", "Oui : les **commandes détournées**. Le Pentagone prête du matériel à Hollywood et obtient un **droit de regard sur le scénario**."],
      ["Et Bernays, dans tout ça ?", "Il applique ces méthodes au **commerce**. Pour vendre des cigarettes aux femmes, il ne parle pas de tabac, mais de **liberté** (« flambeaux pour la liberté »)."]
    ],
    retenir: "Persuader n'est pas toujours de la propagande. Question clé : **qui commande, et dans quel but ?**",
    essai: { q: "Une réalisatrice indépendante tourne un film contre la guerre, avec son argent. Selon le cours…", bonne: 0, choix: [["elle cherche à persuader, sans faire de propagande", "Aucun État n'a commandé le film."], ["c'est de la propagande, car le film a un message", "Tout récit a une vision du monde. Il manque la commande de l'État."], ["c'est une commande détournée", "Il faudrait un soutien de l'État en échange d'un droit de regard."]] }
  }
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
    essai: { q: "Laquelle de ces répliques est un faux dialogue ?", bonne: 0, choix: [["« Tu es médecin depuis vingt ans, Paul, et tu travailles à Liège. »", "Paul le sait très bien. L'auteur parle au lecteur."], ["« Tu rentres encore à cette heure-ci ? »", "Elle dit quelque chose de la relation, sans rien expliquer."]] } },
  {
    id: "etincelle", ch: ["c1"], titre: "D'où vient une histoire ?",
    idee: "Pour faire du feu, il faut souvent **deux** pierres qui se frottent. Pour une histoire aussi : une idée seule reste froide, **deux idées** qui se rencontrent font une étincelle.",
    etapes: [
      ["L'histoire part-elle d'un thème ?", "Presque jamais, dit **Stephen King** : on part d'une **histoire**, et le thème apparaît ensuite."],
      ["Quelles formes prend l'idée de départ ?", "Une **image** floue, une **vision précise** (Harry dans le train), un **sujet** à traiter (Zola) ou une **forme** (quatre vies pour une personne chez Auster)."],
      ["Un exemple de deux idées qui se fécondent ?", "*Carrie* : la **télékinésie** + des écolières **cruelles**."],
      ["Comment savoir si l'idée est bonne ?", "Lavachery la **porte en lui** quelques semaines, avec peu de notes. Si l'envie reste, il fait des recherches, un synopsis, puis il écrit."],
      ["Faut-il attendre l'inspiration ?", "La vérité est **entre les deux** : l'inspiration lance, mais l'auteur garde le **contrôle**. Écrire est un **métier**."]
    ],
    retenir: "L'**histoire** d'abord, le **thème** ensuite. Deux idées valent mieux qu'une.",
    essai: { q: "Quel est l'ordre le plus fréquent selon le cours ?", bonne: 1, choix: [["Le thème, puis l'histoire", "Cela existe (Orwell, Hugo), mais ce n'est pas la voie la plus fréquente."], ["L'histoire, puis le thème compris après coup", "L'auteur découvre souvent son thème plus tard."], ["Le titre, puis les personnages", "Le cours ne parle pas de cela comme point de départ."]] }
  },
  {
    id: "maillon", ch: ["c2"], titre: "L'intrigue : le test du maillon",
    idee: "Une chaîne de vélo : enlève un **maillon** et le vélo n'avance plus. Enlève l'autocollant sur le cadre : rien ne change. L'intrigue, ce sont les maillons.",
    etapes: [
      ["Comment savoir si une scène fait partie de l'intrigue ?", "**Enlève-la.** Si l'histoire ne peut plus avancer, elle en fait partie. Sinon, non."],
      ["Un exemple dans *Les Trois Mousquetaires* ?", "Les **ferrets** de la reine : sans eux, pas de voyage à Londres. C'est de l'intrigue. Le valet qui **vole du vin** : non."],
      ["Une scène hors intrigue est-elle inutile ?", "Non. Elle peut faire **rire** ou nous faire **aimer** un personnage."],
      ["Qu'est-ce qu'un synopsis ?", "Le **résumé** de l'histoire, personnages compris, **jusqu'à la fin**. Ce n'est pas une quatrième de couverture, qui cache la fin."],
      ["Faut-il tout préparer avant d'écrire ?", "Trois écoles : les **improvisateurs**, les **préparateurs** (Flaubert, Follett) et ceux du **milieu** (Stendhal, Lavachery)."]
    ],
    retenir: "Si on l'**enlève** et que tout s'arrête → intrigue. Synopsis = résumé **avec la fin**.",
    essai: { q: "Un détective boit un café et plaisante. On supprime la scène, l'enquête continue. Cette scène…", bonne: 2, choix: [["fait partie de l'intrigue", "L'enquête continue sans elle : ce n'est pas un maillon."], ["est forcément ratée", "Elle peut servir à rendre le personnage attachant."], ["ne fait pas partie de l'intrigue, mais peut être utile", "Hors intrigue ne veut pas dire sans intérêt."]] }
  },
  {
    id: "cliche", ch: ["c6"], titre: "Éviter le cliché : montrer moins",
    idee: "Un ami te dit « j'ai une surprise » et cache ses mains dans son dos. Tu **imagines** déjà plein de choses. Cacher donne parfois **plus** que montrer.",
    etapes: [
      ["Qu'est-ce qu'un cliché ?", "La solution que **tout le monde attend** : la porte magique, le héros sauvé par une rivière."],
      ["Comment Spielberg annonce-t-il une mort dans *Il faut sauver le soldat Ryan* ?", "La mère est filmée **de dos**, **sans un mot**. On ne voit pas son visage, et c'est plus fort."],
      ["Pourquoi est-ce que ça marche ?", "Parce que le spectateur **complète** lui-même. Priver d'images **attise l'imagination**."],
      ["Peut-on garder un lieu très connu ?", "Oui, en le **changeant**. Le Faucon Millenium est un vaisseau spatial… **sale et en panne**."],
      ["Faut-il être original à tout prix ?", "Non, sinon on tombe dans le **maniérisme**. L'originalité sert surtout à rester **crédible**."]
    ],
    retenir: "Demande-toi : « **qu'est-ce que tout le monde ferait ?** » Puis cherche un autre angle.",
    essai: { q: "Tu dois raconter une rupture. Quelle idée suit le mieux le cours ?", bonne: 0, choix: [["On voit seulement deux tasses, dont une reste pleine", "On suggère, et le lecteur complète."], ["Ils pleurent sous la pluie en criant", "C'est exactement ce que tout le monde attend."], ["Ils parlent à l'envers, pour surprendre", "Surprendre sans raison, c'est du maniérisme."]] }
  },
  {
    id: "defauts", ch: ["c7"], titre: "Un bon personnage a des défauts",
    idee: "Pense à la personne que tu préfères. Elle a sûrement un défaut qui te fait **sourire** ou qui t'énerve. Sans lui, ce ne serait plus vraiment elle. Un personnage, c'est pareil.",
    etapes: [
      ["Pourquoi relit-on un roman ?", "Surtout parce qu'on est **attaché aux personnages**, plus que pour l'intrigue ou le style."],
      ["Pourquoi un héros parfait touche-t-il moins ?", "Parce qu'il n'est **pas crédible**. D'Artagnan est ambitieux, Athos boit, Nemo a des remords : ils sont **contrastés**."],
      ["Que doit faire le héros dans l'histoire ?", "Avoir un **objectif clair** et **faire avancer** l'action. Un héros qui subit tout attire rarement."],
      ["Et le méchant ?", "Il crée du **conflit**. Il est plus intéressant avec des **facettes** : Richelieu admire le courage de ses ennemis."],
      ["À quoi sert une fiche de personnage ?", "À **fixer** l'essentiel, à **vérifier** vite, à **noter** les détails inventés en route. On évite ainsi les contradictions."]
    ],
    retenir: "Bon personnage = **contrasté** + **objectif clair** + rôle **moteur**.",
    essai: { q: "Ton héroïne est gentille, belle et forte, mais elle ennuie. Que changer d'abord ?", bonne: 1, choix: [["Lui ajouter une qualité", "Elle en a déjà trop : elle est d'un seul bloc."], ["Lui donner un défaut et quelque chose à obtenir", "Un contraste et un objectif la rendent vivante."], ["La décrire plus longuement", "Le problème n'est pas son apparence, c'est son caractère."]] }
  },
  {
    id: "omettre", ch: ["c8"], titre: "Décrire : choisir trois détails",
    idee: "Quand tu racontes une fête à quelqu'un, tu ne décris pas chaque chaise. Tu dis : « il y avait une odeur de brûlé et tout le monde riait ». **Deux détails** suffisent pour y être.",
    etapes: [
      ["Pourquoi les lecteurs d'aujourd'hui supportent-ils moins les longues descriptions ?", "Ils ont l'habitude des récits **rapides**, une attention plus courte, et ils ont déjà **vu** beaucoup d'images."],
      ["Quand décrire le héros ?", "**Tôt.** Sinon le lecteur s'est déjà fait une image, et ta description la **contredit**."],
      ["Par quels yeux regarder ?", "Par ceux d'un **personnage**. Un médecin remarque les maladies : la description parle alors de **deux** personnes."],
      ["N'utilise-t-on que la vue ?", "Non : aussi les **bruits**, les **odeurs**, le **toucher**, le **goût**. Simenon est un maître pour cela."],
      ["Quelle est la règle de Stevenson ?", "« Il n'y a qu'un seul art : l'**art d'omettre** ! » Bien écrire, c'est savoir **enlever**."]
    ],
    retenir: "Peu de traits, **bien choisis**, vus par **quelqu'un**, avec **plusieurs sens**.",
    essai: { q: "Quelle description suit le mieux le cours ?", bonne: 2, choix: [["La cuisine mesurait douze mètres carrés et comptait six meubles", "C'est un inventaire froid : personne ne regarde."], ["La cuisine était magnifique et extraordinaire", "Ces mots affirment, mais ne montrent rien."], ["Ça sentait la soupe froide, et le robinet gouttait", "Deux détails, deux sens, et on y est."]] }
  },
  {
    id: "ellipse", ch: ["c10"], titre: "Le temps : accélérer et ralentir",
    idee: "Quand tu racontes tes vacances, tu passes **dix minutes** sur la chute à vélo et **zéro** sur les trois jours de pluie. Tu fais déjà ce que fait une romancière.",
    etapes: [
      ["Un geste d'une seconde peut-il prendre un paragraphe ?", "Oui. Le temps du récit **se dilate** quand le moment est important, et **se contracte** quand il ne l'est pas."],
      ["Qu'est-ce que l'ellipse ?", "On **saute** une période, sans la raconter : « Six mois plus tard… »"],
      ["Et le survol ?", "On **résume** une longue période en quelques lignes. On ne saute pas : on passe **vite** au-dessus."],
      ["Pourquoi ne pas mettre de l'action tout le temps ?", "Parce qu'une tension constante **fatigue**. Il faut des **intervalles sereins** : un repas, une conversation."],
      ["Comment montrer que le temps passe sans donner la date ?", "Avec des **signes** : la nature change, un personnage perd ses cheveux, le village reçoit l'eau courante."]
    ],
    retenir: "**Ellipse** = je saute. **Survol** = je résume. Deux outils avant d'écrire : la **carte** et la **chronologie**.",
    essai: { q: "« Les dix années suivantes, elle vécut de petits métiers et changea trois fois de ville. » C'est…", bonne: 1, choix: [["une ellipse", "On ne saute pas ces dix ans : on dit ce qui s'y passe."], ["un survol", "Dix ans racontés en une phrase."], ["un intervalle serein", "C'est un moment calme entre deux scènes d'action."]] }
  },
  {
    id: "anachronisme", ch: ["c11"], titre: "Anachronisme : l'objet ou l'esprit ?",
    idee: "Un chevalier qui regarde sa **montre** : tu ris tout de suite. Un chevalier qui parle d'« épanouissement personnel » : tu ne remarques peut-être rien. Pourtant, c'est **plus grave**.",
    etapes: [
      ["Qu'est-ce qu'un anachronisme de fait ?", "Un **objet ou un événement** qui n'existait pas encore : du **tabac** au Moyen Âge."],
      ["Et un anachronisme d'esprit ?", "Un personnage du passé qui **pense comme aujourd'hui**. Pour Mme de Staël, c'est plus grave que de se tromper de date."],
      ["Le romancier peut-il changer l'Histoire ?", "Il y a des **degrés**. Remplir un **vide** : c'est son droit. **Déplacer** un événement : peu grave, surtout s'il le dit. **Salir** une vraie personne : plus gênant (Salieri dans *Amadeus*)."],
      ["Comment faire parler les personnages ?", "Ni vieux français, ni langage d'aujourd'hui : un vocabulaire **neutre**, avec **quelques** mots anciens."],
      ["Comment expliquer un objet ancien au lecteur ?", "Avec un **personnage ignorant**, à qui on l'explique. On apprend en même temps que lui."]
    ],
    retenir: "**De fait** = un objet. **D'esprit** = une façon de penser, plus grave.",
    essai: { q: "En l'an 900, un Viking réclame l'égalité des chances pour tous. C'est…", bonne: 0, choix: [["un anachronisme d'esprit", "L'idée est d'aujourd'hui, pas l'objet."], ["un anachronisme de fait", "Aucun objet ni événement n'est déplacé : c'est sa pensée qui est moderne."], ["un vide de l'Histoire bien rempli", "Remplir un vide demande de rester crédible pour l'époque."]] }
  },
  {
    id: "vitre", ch: ["c12"], titre: "Le style : une vitre propre",
    idee: "Quand une vitre est **propre**, tu regardes le jardin. Quand elle est couverte d'autocollants, tu regardes la **vitre**. Le style, c'est la vitre. L'histoire, c'est le jardin.",
    etapes: [
      ["Quelle est la première qualité du style ?", "La **clarté** (Aristote). On peut être **profond et simple** à la fois, comme Kafka."],
      ["Qu'est-ce que le maniérisme ?", "Écrire pour se faire **remarquer** : mots rares, métaphores partout. Le lecteur voit l'auteur, **plus l'histoire**."],
      ["Un beau style est-il interdit ?", "Non. Chez **Yourcenar**, c'est une vitre **teintée** : belle, mais on voit toujours à travers."],
      ["Que supprimer à la relecture ?", "Les **superlatifs** (*extraordinaire*), les adverbes en **-ment**, les points d'exclamation, les phrases avec plusieurs « **qui** » et « **que** »."],
      ["Un exemple ?", "« Jeanne avait les yeux luisants comme de la braise » → « Les yeux de Jeanne **luisaient comme des braises** ». Moins de mots, plus de force."]
    ],
    retenir: "**Orwell** : « La bonne prose est comme une **vitre transparente**. »",
    essai: { q: "Quelle phrase suit le mieux ces conseils ?", bonne: 2, choix: [["Il était extraordinairement et incroyablement triste !", "Des superlatifs, des adverbes en -ment et un point d'exclamation."], ["Il fut envahi par une tristesse qui était celle que l'on ressent quand on perd ce que l'on aime", "Voix passive et trop de « qui » et de « que »."], ["Il laissa son assiette pleine", "C'est court et clair, et on ressent la tristesse sans la nommer."]] }
  },
  {
    id: "tiret", ch: ["c13"], titre: "Présenter un dialogue sans faute",
    idee: "La mise en page, c'est le **code de la route** du texte. Personne ne l'admire, mais si tu ne la respectes pas, le lecteur **freine**.",
    etapes: [
      ["Comment commence une réplique ?", "À la ligne, avec un **alinéa** (petit retrait), puis un **tiret long** : —"],
      ["Et une pensée ?", "Entre **guillemets** « ». Tiret pour ce qu'on **dit**, guillemets pour ce qu'on **pense**."],
      ["« Attention ! dit-il. » Faut-il une virgule après le point d'exclamation ?", "**Non.** Après « ! » ou « ? », **jamais** de virgule avant *dit-il*."],
      ["Laisse-t-on un espace vide entre les paragraphes ?", "**Non**, le même espace qu'entre les lignes. Une ligne vide indique un **saut dans le temps**."],
      ["Quoi d'autre pour un éditeur ?", "Texte **justifié**, pages **numérotées**, police classique, corps 13 ou 14. On se distingue par le **texte**, pas par la présentation."]
    ],
    retenir: "Dialogue = alinéa + **tiret long**. Pensée = **guillemets**. Pas de virgule après **!** ou **?**.",
    essai: { q: "Quelle réplique est bien présentée ?", bonne: 1, choix: [["- Tu viens ?, demanda-t-elle.", "Le tiret est trop court, et il ne faut pas de virgule après « ? »."], ["— Tu viens ? demanda-t-elle.", "Tiret long, et pas de virgule après le point d'interrogation."], ["« Tu viens ? », demanda-t-elle.", "Dans la méthode du cours, les guillemets servent aux pensées. Et il y a une virgule en trop."]] }
  },
  {
    id: "enjeu", ch: ["c14"], titre: "Enjeu et identification : les deux moteurs",
    idee: "Tu regardes un match entre deux équipes inconnues, sans rien à gagner : tu t'ennuies. Maintenant, ta meilleure amie joue, et c'est la **finale**. Tout change. Il y a quelqu'un à **aimer** et quelque chose à **perdre**.",
    etapes: [
      ["Qu'est-ce que l'enjeu ?", "Ce qui peut être **gagné ou perdu**. Exemple : comment Scarlett va-t-elle s'en sortir ? **Sans enjeu, pas d'histoire.**"],
      ["Qu'est-ce que l'identification ?", "Je me mets **à la place** du personnage : je ressens ce qu'il ressent. **Sans identification, pas d'intérêt.**"],
      ["Quelles trois questions doit-on pouvoir se poser ?", "**Qui** est qui ? Quel est le **problème** ? Comment le **résoudre** ?"],
      ["Comment distinguer mythe, légende et conte ?", "**Mythe** : histoire sacrée qui explique le **monde**. **Légende** : mélange de **vrai** et de merveilleux. **Conte** : monde enchanté, qui finit presque toujours **bien**."],
      ["Et l'apologue ?", "Un récit **court** qui cache une **leçon de morale** : la fable, la parabole."]
    ],
    retenir: "Ce qui compte n'est pas **ce qu'on raconte**, mais **comment** : un **enjeu** et une **identification**.",
    essai: { q: "Un récit sacré explique d'où viennent les saisons, avec des dieux. C'est…", bonne: 0, choix: [["un mythe", "Il explique le monde, avec des personnages surhumains."], ["une légende", "Une légende est vraisemblable et part souvent d'un fond réel."], ["un conte", "Le conte se passe dans un monde enchanté, mais il n'a plus de caractère sacré."]] }
  }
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
    essai: { q: "Quelle phrase respecte les consignes ?", bonne: 1, choix: [["« Dans la première case, on voit un chat. »", "C'est décrire l'image. Il faut raconter l'histoire."], ["« Intrigué par le bruit, le chat s'approche de la boîte. »", "On raconte, au présent, avec un lien logique."], ["« Il cria : “Au secours !” »", "Il y a un dialogue et du passé simple : les deux sont à éviter."]] } },
  {
    id: "accents", ch: ["c4"], titre: "Accent ou pas accent sur le e ?",
    idee: "Coupe le mot en morceaux, comme quand tu tapes dans tes mains. Regarde où se trouve le **e** : à la **fin** du morceau, ou **coincé** devant une consonne ?",
    etapes: [
      ["Le e termine le morceau : é-tu-dier. Accent ?", "**Oui.** Le e est au bout de sa syllabe : il peut porter un accent."],
      ["Le e est suivi d'une consonne dans le morceau : es-poir. Accent ?", "**Non.** Le s ferme la syllabe et fait déjà le travail."],
      ["Et devant une consonne double : ter-re ?", "**Non plus.** On coupe entre les deux r : le premier ferme la syllabe."],
      ["Aigu ou grave ?", "Écoute le son : fermé comme dans *été* → **aigu**. Ouvert comme dans *crème* → **grave**."],
      ["Un repère pour le grave ?", "En fin de mot, juste avant une syllabe avec un **e muet** : col-**lè**-ge, fi-**dè**-le, **mè**-che."]
    ],
    retenir: "Pas d'accent si une **consonne ferme** la syllabe. Accent **grave** juste avant un **e muet** final.",
    essai: { q: "Pourquoi n'y a-t-il pas d'accent dans « veste » ?", bonne: 1, choix: [["Parce que le mot est court", "La longueur ne compte pas : « mèche » est court et a un accent."], ["Parce que le s ferme la syllabe : ves-te", "Le e n'est pas au bout de sa syllabe, donc pas d'accent."], ["Parce que le e est muet", "Le premier e s'entend bien. Coupe le mot en syllabes."]] }
  },
  {
    id: "adverbes", ch: ["c5"], titre: "Les adverbes : -amment ou -emment ?",
    idee: "*Constamment* et *récemment* se terminent par le **même son**. L'oreille ne t'aide pas. La réponse se cache dans l'**adjectif** d'où vient l'adverbe.",
    etapes: [
      ["Première question à se poser ?", "**De quel adjectif** vient l'adverbe ? *Constamment* vient de *constant*. *Récemment* vient de *récent*."],
      ["L'adjectif finit par -ant ?", "On garde le **a** : const**a**nt → const**amm**ent. Bruy**a**nt → bruy**amm**ent."],
      ["L'adjectif finit par -ent ?", "On garde le **e** : réc**e**nt → réc**emm**ent. Pati**e**nt → pati**emm**ent."],
      ["Et si l'adjectif ne finit ni par -ant ni par -ent ?", "Un seul **m** : *poli* → *poliment*, *vrai* → *vraiment*, *absolu* → *absolument*."],
      ["Des exceptions à retenir ?", "*Bref* → **brièvement**. *Traître* → **traîtreusement**. *Gentil* → **gentiment**."]
    ],
    retenir: "-**a**nt → -**amm**ent. -**e**nt → -**emm**ent. Sinon, un seul **m**.",
    essai: { q: "Comment écrit-on l'adverbe de « évident » ?", bonne: 0, choix: [["évidemment", "Évident finit par -ent : on garde le e, avec deux m."], ["évidamment", "On entend « a », mais l'adjectif est évident, avec un e."], ["évidement", "Il manque un m : les adjectifs en -ent donnent -emment."]] }
  },
  {
    id: "couleurs", ch: ["c6"], titre: "Accorder les couleurs en trois questions",
    idee: "*Des robes vertes*, mais *des robes orange*. Pourquoi ? Parce qu'une **orange** est d'abord un fruit. On veut dire : des robes **de la couleur de** l'orange.",
    etapes: [
      ["Question 1 : la couleur a-t-elle plusieurs mots ?", "Oui → **invariable**. *Des chemises vert clair, des vestes bleu marine.*"],
      ["Question 2 : le mot est-il aussi une chose (fruit, plante, pierre…) ?", "Oui → **invariable**. *Des yeux marron, des sacs orange, des murs turquoise.*"],
      ["Y a-t-il des exceptions à la question 2 ?", "Cinq : **rose, mauve, pourpre, écarlate, fauve**. Elles s'accordent : *des robes roses*."],
      ["Question 3 : c'est une couleur simple ?", "Alors elle **s'accorde** normalement : *des robes vertes, des pulls noirs*."],
      ["Un exemple piège ?", "*Des jupes vertes*, mais *des jupes vert foncé*. Dès qu'on ajoute un mot, plus rien ne bouge."]
    ],
    retenir: "**Deux mots** ou **nom de chose** → invariable. Sinon → accord. Exceptions : rose, mauve, pourpre, écarlate, fauve.",
    essai: { q: "« Des robes jaune… » Quelle forme est correcte ?", bonne: 2, choix: [["des robes jaunes foncées", "Deux mots pour la couleur : rien ne s'accorde."], ["des robes jaunes foncé", "Aucun des deux mots ne change quand la couleur est composée."], ["des robes jaune foncé", "Couleur en deux mots : invariable."]] }
  },
  {
    id: "fatigant", ch: ["c10"], titre: "Fatigant ou fatiguant ?",
    idee: "Le même mot peut être une **action** ou une **qualité**. Si c'est une action, il ne bouge jamais. Si c'est une qualité, il se comporte comme un adjectif : il **s'accorde**.",
    etapes: [
      ["« Un travail fatigant » : action ou qualité ?", "**Qualité** : comment est ce travail ? C'est un **adjectif verbal**. Il s'accorde : *des journées fatigantes*."],
      ["« Fatiguant tout le monde, il continue » : action ou qualité ?", "**Action** : que fait-il ? C'est un **participe présent**. Il est **invariable**."],
      ["Comment faire le test ?", "Mets le nom au **féminin**. Si tu peux dire « fatigante », c'est l'adjectif. Si tu peux dire « **en train de** fatiguer », c'est le participe."],
      ["Pourquoi l'orthographe change-t-elle ?", "Le participe garde la forme du **verbe** : fati**gu**ant, provo**qu**ant, néglig**ea**nt. L'adjectif est plus court : fati**g**ant, provo**c**ant, néglig**e**nt."],
      ["Est-ce que ça change toujours ?", "Non. Beaucoup de mots gardent la même forme, comme *contraignant*. Mais l'accord, lui, dépend toujours du test."]
    ],
    retenir: "**Action** = participe présent, invariable, garde les lettres du verbe. **Qualité** = adjectif, s'accorde.",
    essai: { q: "« Des propos … ont choqué la salle. »", bonne: 1, choix: [["provoquants", "Ici, on dit comment sont les propos : c'est l'adjectif, qui s'écrit avec un c."], ["provocants", "C'est une qualité : adjectif verbal, avec un c et un accord."], ["provoquant", "Ce serait l'action, comme dans « provoquant des rires, il continue »."]] }
  },
  {
    id: "rectifiee", ch: ["c11"], titre: "Nouvelle orthographe : quand enlever le chapeau ?",
    idee: "Depuis 1990, on peut enlever l'accent circonflexe sur **i** et **u**. Mais imagine deux jumeaux que seul un **chapeau** distingue : si tu l'enlèves, tu ne sais plus qui est qui. Alors on le garde.",
    etapes: [
      ["Est-on obligé d'appliquer la nouvelle orthographe ?", "Non. Elle est **recommandée**. **Les deux orthographes sont acceptées.**"],
      ["Sur quelles lettres le chapeau peut-il partir ?", "Seulement **i** et **u** : *coût* → *cout*, *paraître* → *paraitre*."],
      ["Et sur a, e, o ?", "On le **garde toujours** : *âcre, prêt, nôtre*."],
      ["Quand le garde-t-on quand même sur i et u ?", "Quand il évite une confusion : **dû, mûr, sûr**, *jeûne*, et les formes de *croître*. Et aussi dans les verbes au passé simple (*nous fîmes*) et au subjonctif (*qu'il fût*)."],
      ["Quels autres changements retenir en premier ?", "Les nombres avec des **traits d'union partout** (*vingt-et-un*), et **laissé + infinitif invariable** (*je les ai laissé partir*)."]
    ],
    retenir: "Le chapeau peut partir sur **i** et **u**, sauf **dû, mûr, sûr, jeûne, croître** et les terminaisons de verbes.",
    essai: { q: "Quel mot garde son accent circonflexe en nouvelle orthographe ?", bonne: 0, choix: [["prêt", "L'accent est sur le e : on le garde toujours."], ["coût", "Accent sur le u, sans risque de confusion : on peut écrire « cout »."], ["entraîner", "Accent sur le i, sans risque de confusion : on peut écrire « entrainer »."]] }
  }
];

// Son et image : le reste du cours de Code est dans src/domain/pasapas.js.
const CODE = [
  {
    id: "evenement", ch: ["c9"], titre: "Le son : un événement, pas une chose",
    idee: "Une porte immobile ne fait aucun bruit. Elle grince seulement quand elle **bouge**. Ce que tu entends, ce n'est donc pas la porte : c'est ce qui lui **arrive**.",
    etapes: [
      ["Que nous apprend un son ?", "Qu'il **se passe** quelque chose. Le son renseigne sur un **événement**, pas sur un objet. On dit d'ailleurs « la voiture **vrombit** » : c'est un verbe."],
      ["Peut-on entendre un son sans voir d'où il vient ?", "Oui. C'est l'écoute **acousmatique**. Les disciples de Pythagore écoutaient leur maître caché derrière un **voile**. La radio fonctionne de la même façon."],
      ["Est-ce un manque, de ne rien voir ?", "Pas forcément : tu fabriques tes propres **images mentales**. Orson Welles : « À la radio l'écran est plus grand qu'au cinéma »."],
      ["Alors pourquoi parle-t-on de « caverne sonore » ?", "Parce qu'avec le son seul, il est difficile d'**identifier** les choses et de les mettre en ordre."],
      ["Comment sort-on de cette caverne ?", "De deux façons : **chercher la cause** du son (sortie cognitive), ou l'écouter **pour lui-même**, comme la musique (sortie esthétique)."]
    ],
    retenir: "Son = **événement**. Acousmatique = entendre **sans voir la source**.",
    essai: { q: "Tu écoutes un podcast. Pourquoi est-ce une écoute acousmatique ?", bonne: 1, choix: [["Parce que le son est de mauvaise qualité", "La qualité ne compte pas. Demande-toi plutôt ce que tu vois."], ["Parce que tu entends la voix sans voir qui parle", "La source est cachée, comme derrière le voile de Pythagore."], ["Parce que c'est de la musique", "Un podcast peut n'avoir que de la parole. L'important est que la source soit invisible."]] }
  },
  {
    id: "hauteur", ch: ["c10"], titre: "Hauteur, intensité, timbre : ne plus confondre",
    idee: "Pense à une chanson sur ton téléphone. Le bouton du volume change une seule chose : la **force**. La note reste la même, et la voix aussi. Un son a donc **plusieurs réglages** séparés.",
    etapes: [
      ["Grave ou aigu : quel réglage ?", "La **hauteur**. Elle dépend de la **fréquence**, en **hertz (Hz)** : le nombre de vibrations par seconde. Peu de vibrations = grave. Beaucoup = aigu."],
      ["Faible ou fort : quel réglage ?", "L'**intensité**. Elle dépend de l'**amplitude**, c'est-à-dire de la taille de la vibration. On la mesure en **décibels (dB)**."],
      ["Flûte et clarinette jouent le même do, aussi fort. Pourquoi les distingue-t-on ?", "Grâce au **timbre**, la « couleur » du son. Il vient des **harmoniques**, les petits sons qui accompagnent le son principal."],
      ["Et le quatrième réglage ?", "La **durée**, en secondes. C'est la base du **rythme**."],
      ["Quelles limites retenir ?", "L'oreille humaine entend de **20 Hz à 20 000 Hz** (20 kHz). La douleur commence à **130 dB**."]
    ],
    retenir: "**Hz** = grave ou aigu. **dB** = faible ou fort. **Harmoniques** = timbre.",
    essai: { q: "Tu montes le volume d'une chanson. Qu'est-ce qui change ?", bonne: 2, choix: [["La fréquence, en Hz", "Si la fréquence changeait, la chanson deviendrait plus aiguë ou plus grave."], ["Le timbre", "Tu reconnais toujours la même voix : le timbre n'a pas bougé."], ["L'intensité, en dB", "Le son est plus fort, mais les notes et les voix restent les mêmes."]] }
  },
  {
    id: "sonification", ch: ["c11"], titre: "Sonorisation ou sonification ?",
    idee: "Un magasin passe de la musique : il **ajoute** un son. Un fabricant travaille le « clac » d'une portière pour qu'elle paraisse solide : il **conçoit** le son de l'objet. Ce sont deux métiers différents.",
    etapes: [
      ["Qu'est-ce que la sonorisation ?", "**Ajouter** une bande-son à un lieu ou à une image. Le lieu existait déjà sans elle."],
      ["Qu'est-ce que la sonification ?", "**Concevoir le son de l'objet lui-même** pour lui donner un sens : la portière qui évoque la solidité, le bouchon de champagne."],
      ["Et le design sonore ?", "C'est penser au son **pendant la conception** : d'un produit, d'une interface, d'un lieu, d'un film."],
      ["Et le sonal ?", "C'est le **logo sonore** : quelques secondes qui signent une marque. L'**identité sonore** est plus large : tout ce qui fait qu'on reconnaît la marque à l'oreille."],
      ["Quelle question critique le cours pose-t-il ?", "**Qui décide** de ce que nous entendons, et dans quel but ? Muzak diffusait déjà de la musique pour stimuler la productivité."]
    ],
    retenir: "Sonori**sation** = j'**ajoute** un son. Sonifi**cation** = je **fabrique le son de l'objet**.",
    essai: { q: "Une marque travaille le bruit de fermeture d'un flacon pour qu'il paraisse luxueux. C'est…", bonne: 0, choix: [["une sonification", "Le son fait partie de l'objet, et on l'a conçu pour donner du sens."], ["une sonorisation", "Il faudrait ajouter une bande-son autour du flacon. Ici, on travaille le son du flacon lui-même."], ["un sonal", "Un sonal est une courte signature de marque, pas le bruit d'un objet."]] }
  },
  {
    id: "iconicite", ch: ["c12"], titre: "Iconicité et schématisation : la balançoire",
    idee: "Imagine une balançoire. D'un côté, la **ressemblance**. De l'autre, la **simplification**. Quand l'une monte, l'autre descend.",
    etapes: [
      ["D'abord, le mot « référent » : c'est quoi ?", "La **chose réelle** dont le signe parle. Pour une photo de chat, c'est le vrai chat."],
      ["Et les deux autres mots du triangle ?", "**Signifiant** : ce que je **perçois** (les formes, les couleurs). **Signifié** : l'**idée** qui me vient en tête."],
      ["Qu'est-ce que l'iconicité ?", "Le **degré de ressemblance** entre l'image et son référent. Une photo : élevée. Un pictogramme : faible. Une image abstraite, sans référent : nulle."],
      ["Que se passe-t-il quand je simplifie le dessin ?", "La **schématisation augmente**, donc l'**iconicité diminue**. Les deux sont **inversement proportionnelles**."],
      ["Alors pourquoi simplifier ?", "Parce que le signe devient plus **lisible** et plus **prégnant** (il se voit et se retient mieux). Il devient aussi plus **générique** : « un chien », et non ce chien-là."]
    ],
    retenir: "Plus c'est **simplifié**, moins ça **ressemble**, mais plus ça se lit vite.",
    essai: { q: "Quelle phrase sur la schématisation est fausse ?", bonne: 1, choix: [["Elle rend le signe plus lisible", "C'est vrai : on enlève les détails. On cherche la phrase fausse."], ["Elle augmente l'iconicité", "C'est bien la phrase fausse : simplifier diminue la ressemblance. C'est un piège de la simulation d'examen."], ["Elle rend le signe plus générique", "C'est vrai : on montre « un chien » en général. On cherche la phrase fausse."]] }
  },
  {
    id: "gestalt", ch: ["c13"], titre: "La Gestalt : comment l'œil fait des groupes",
    idee: "Quand tu regardes les étoiles, tu relies des points et tu vois une casserole. Personne n'a tracé les lignes : c'est ton **regard** qui regroupe. La Gestalt décrit ces regroupements.",
    etapes: [
      ["De quoi parle la Gestalt, et de quoi ne parle-t-elle pas ?", "Elle dit **comment on perçoit** une image. Elle ne dit **pas ce que l'image veut dire**, ni si elle est belle."],
      ["Des éléments sont proches. Que fait l'œil ?", "Il les met ensemble : loi de **proximité**. S'ils ont la même couleur ou la même forme, c'est la loi de **similarité**."],
      ["Un cercle est dessiné avec un trou. Que vois-tu ?", "Un cercle quand même : tu le **fermes** dans ta tête. C'est la loi de **continuité et fermeture** (le panda du WWF)."],
      ["Quelle est la loi dominante ?", "La **prégnance** : une figure se repère facilement si sa structure est **simple et stable**."],
      ["Et la distinction fond-forme ?", "Il faut pouvoir **détacher le sujet de son fond**. Dans le vase de Rubin, on hésite entre un vase et deux visages."]
    ],
    retenir: "Gestalt = lois de la **perception**. « Simple et stable » = **prégnance**.",
    essai: { q: "Sur une affiche, dix points rouges éparpillés parmi des points gris semblent former un groupe. Quelle loi ?", bonne: 2, choix: [["La proximité", "Ils sont éparpillés, donc pas proches. Cherche ce qu'ils ont en commun."], ["La prégnance", "Elle concerne une figure simple et stable. Ici, c'est la couleur qui relie les points."], ["La similarité", "Même couleur : l'œil les met ensemble, même s'ils sont éloignés."]] }
  },
  {
    id: "connotation", ch: ["c14"], titre: "Dénotation et connotation",
    idee: "Quelqu'un t'offre une rose rouge. Ce que tu **vois** : une fleur. Ce que tu **comprends** : de l'amour. La même image parle donc deux fois.",
    etapes: [
      ["Qu'est-ce que la dénotation ?", "La **description** de ce qu'on voit, au premier degré : « une fleur rouge avec une tige »."],
      ["Qu'est-ce que la connotation ?", "Les sens **ajoutés**, au second degré : l'amour, la passion. Les verbes utiles : **évoque, suggère, symbolise**."],
      ["Comment vérifier que je suis bien dans la dénotation ?", "Demande-toi : « un enfant qui ne connaît pas ce code pourrait-il le dire ? » Si oui, tu **décris**."],
      ["Le texte change-t-il l'image ?", "Oui. S'il dit la même chose : **redondance**. S'il ajoute quelque chose : **complémentarité**, le cas le plus courant. S'il dit le contraire : **discordance**."],
      ["Et la connotation est-elle la même pour tout le monde ?", "Non, elle n'est **jamais fixée** : elle dépend du contexte, du support et du lecteur."]
    ],
    retenir: "Dénotation = ce que je **vois**. Connotation = ce que ça **évoque**.",
    essai: { q: "« Le flacon doré suggère le luxe. » C'est…", bonne: 1, choix: [["une dénotation", "« Le flacon est doré » serait une dénotation. Ici, on ajoute un sens : le luxe."], ["une connotation", "Le verbe « suggère » le montre : on est au second degré."], ["une redondance", "La redondance parle du lien entre un texte et une image."]] }
  },
  {
    id: "figures", ch: ["c15"], titre: "Reconnaître une figure de rhétorique",
    idee: "Inutile de réciter la liste. Pose-toi toujours la même question : **qu'a-t-on fait à l'image ?** On a rapproché, remplacé, exagéré ou contredit ?",
    etapes: [
      ["On a rapproché deux univers différents ?", "**Métaphore** : la saveur d'un café comparée à un parfum. Si c'est seulement la **forme** qui se ressemble : **analogie formelle**."],
      ["On a remplacé une chose par une autre qui lui est liée ?", "**Métonymie** : on montre l'effet pour la cause, ou l'objet pour la personne (des chaussures pour une femme)."],
      ["On ne montre qu'un morceau pour le tout ?", "**Synecdoque** : quatre roues pour toute la voiture. C'est une sorte de métonymie."],
      ["On a exagéré, ou au contraire on en dit très peu ?", "Exagéré : **hyperbole**. Dire moins pour suggérer plus : **litote**."],
      ["Deux choses se contredisent ?", "L'image paraît illogique : **paradoxe**. Deux réalités contraires sont liées : **oxymore** (« c'est grand d'être petit »)."]
    ],
    retenir: "Rapprocher = **métaphore**. Remplacer = **métonymie**. Exagérer = **hyperbole**. Contredire = **paradoxe** ou **oxymore**. Une image en utilise souvent **plusieurs à la fois**.",
    essai: { q: "Une affiche montre seulement une barbe blanche pour parler du Père Noël. Quelle figure ?", bonne: 0, choix: [["Une métonymie", "La barbe lui appartient et le remplace : métonymie de possession, comme dans le cours."], ["Une hyperbole", "Rien n'est exagéré. On a remplacé le personnage par quelque chose qui est à lui."], ["Un oxymore", "Il faudrait deux réalités contraires. Ici, il n'y en a qu'une."]] }
  },
  {
    id: "croix", ch: ["c16"], titre: "La croix d'analyse : dans quel ordre écrire",
    idee: "Un médecin ne donne pas tout de suite le nom de la maladie. Il note qui est le patient, il **observe**, il examine, puis il **conclut**. Pour une image, c'est pareil : le sens vient **après** l'observation.",
    etapes: [
      ["1. Information : j'écris quoi ?", "Qui, quand, pour qui, pourquoi : auteur ou annonceur, support, format, période, objectif."],
      ["2. Description : j'écris quoi ?", "Ce que **je vois**, sans l'expliquer : cadrage, composition, objets, textes, iconicité. C'est la **dénotation**."],
      ["3. Perception : j'écris quoi ?", "**Par où entre l'œil** et quel chemin il suit. J'utilise les **lois de la Gestalt** et la hiérarchie."],
      ["4. Signification : j'écris quoi ?", "Ce que l'image **veut dire** : figures de rhétorique, symboles, lien entre texte et image. C'est la **connotation**, et la partie qui rapporte le plus de points."],
      ["5. Conclusion : j'écris quoi ?", "Est-ce que l'image **atteint son but** ? Forces, faiblesses, efficacité."]
    ],
    retenir: "Je **situe**, je **décris**, je **perçois**, j'**interprète**, je **conclus**. Et je me demande toujours « **pourquoi ?** ».",
    essai: { q: "« Le regard entre par le bocal, puis suit le cordon vers la droite. » Dans quelle partie ?", bonne: 1, choix: [["Description", "La description dit ce qui est présent. Ici, on suit le trajet de l'œil."], ["Perception", "Porte d'entrée et trajet du regard : c'est la partie 3."], ["Signification", "On ne dit pas encore ce que l'image veut dire."]] }
  },
  {
    id: "epreuve", ch: ["c17"], titre: "Écrire l'analyse d'image à l'examen",
    idee: "L'analyse vaut **16 points** et se construit comme une recette. Avec le corrigé Nescafé du cours, regarde comment **une seule idée** se développe du début à la fin.",
    etapes: [
      ["Qu'est-ce que je vois ?", "Un flacon de café relié à une **poire de vaporisateur** dorée. C'est la description (**3 points**)."],
      ["Par où passe mon regard ?", "J'entre par le flacon, puis le cordon me guide vers la poire. L'or relie les deux : **similitude**. C'est la perception (**3 points**)."],
      ["À quoi ça me fait penser ?", "À un flacon de **parfum**. Donc le café est comparé à un parfum : c'est une **métaphore**. On entre dans la signification (**10 points**)."],
      ["Comment gagner plus de points sur cette idée ?", "En disant **pourquoi** : le parfum est un **symbole** du luxe, l'or évoque la préciosité. La marque dit donc : « ce café est précieux et plein d'arômes »."],
      ["Comment organiser mon temps ?", "Environ **40 minutes**, un A4 et demi, en **soulignant les mots-clés**. Le plus de temps va à la signification."]
    ],
    retenir: "Une bonne phrase = **ce que je vois** + **le nom de la figure** + **pourquoi c'est là**.",
    essai: { q: "Quelle phrase rapporterait le plus dans la partie « signification » ?", bonne: 2, choix: [["Le flacon est doré et placé à gauche.", "C'est de la description : on ne dit pas encore le sens."], ["Il y a une métaphore.", "La figure est nommée, mais sans preuve ni explication."], ["Le flacon ressemble à un parfum : cette métaphore donne au café une image de luxe.", "On trouve ce que je vois, la figure et son effet."]] }
  }
];

export const COMPRENDRE = { code: CODE, hist: HIST, ecop: ECOP, filo: FILO, medi: MEDI, crit: CRIT, nara: NARA, ecri: ECRI };
