// Influenceurs — Fake News, influenceurs et esprit critique
// Source : diapositives de la formation "formation-fake-news-influenceurs"
// 20 questions

var QUESTIONS_INFLUENCEURS = [

  // ── Qui sont les influenceurs ────────────────────────────────
  {
    cat: "💅 Qui sont les influenceurs",
    q: "Un influenceur, c'est :",
    options: [
      "Une personne payée par une marque pour faire la promotion de ses produits en ligne",
      "Une personne qui influence l'opinion ou les achats de son audience sur les réseaux",
      "Un compte qui dépasse un certain seuil d'abonnés, souvent fixé à 100 000",
      "Une célébrité de la télé ou du sport qui poste régulièrement sur ses réseaux"
    ],
    answer: 1,
    expl: "La définition ne dit rien du nombre d'abonnés, ni de l'argent, ni de la sincérité. Elle décrit une position : quelqu'un parle, beaucoup écoutent, et ce qui est dit a des effets."
  },
  {
    cat: "💅 Qui sont les influenceurs",
    q: "Est-ce que c'est bien, un influenceur ?",
    options: [
      "Oui : ils rendent l'information accessible à des jeunes que les médias traditionnels n'atteignent plus",
      "Non : la plupart vivent de publicités déguisées et trompent leur public",
      "Ça dépend : le ZEvent a levé plus de 10 M€ pour des associations, un influenceur trading a pris 150 000 € d'amende",
      "Ni bien ni mal : ce sont des divertisseurs, et on ne juge pas un divertissement sur sa morale ou sur ses effets"
    ],
    answer: 2,
    expl: "Les deux exemples sont vrais et coexistent. Le ZEvent 2024 a dépassé 10 millions d'euros de dons ; la DGCCRF a sanctionné un influenceur trading pour pratique commerciale trompeuse. C'est un métier, pas une morale."
  },
  {
    cat: "💅 Qui sont les influenceurs",
    q: "Pourquoi aime-t-on les influenceurs ?",
    options: [
      "Parce qu'ils sont mieux informés que les médias, qui dépendent de leurs actionnaires",
      "Parce qu'ils procurent des émotions, une impression de proximité, et font rêver",
      "Parce que leurs contenus sont gratuits, courts et disponibles à toute heure",
      "Parce qu'ils osent dire tout haut ce que les journalistes n'osent pas dire"
    ],
    answer: 1,
    expl: "Trois ressorts, et aucun n'a à voir avec la qualité de l'information : l'émotion, la proximité, le rêve. C'est ce qui rend la vigilance difficile."
  },

  // ── Pourquoi on les croit ────────────────────────────────────
  {
    cat: "🤝 Pourquoi on les croit",
    q: "Une relation parasociale, c'est :",
    options: [
      "Une amitié qui naît en ligne entre deux inconnus, sans qu'ils se soient jamais rencontrés",
      "Un lien à sens unique : vous connaissez la vie d'une personne qui ne sait rien de vous",
      "Le partenariat entre un influenceur et une marque, encadré par un contrat de collaboration",
      "Une communauté d'abonnés qui finissent par se connaître et se parler entre eux"
    ],
    answer: 1,
    expl: "Le cerveau traite ces signaux quotidiens comme ceux d'une amitié, parce qu'il n'a jamais eu à distinguer une présence réelle d'une présence diffusée. D'où la confiance accordée sur des sujets où la personne ne sait rien de plus que vous."
  },
  {
    cat: "🤝 Pourquoi on les croit",
    q: "L'expérience d'Asch (1951) montre que :",
    options: [
      "Notre mémoire d'un événement se déforme quand on nous interroge sous la pression ou le stress",
      "Beaucoup de gens donnent une réponse fausse à une question simple, parce que le groupe l'a donnée",
      "On obéit à une figure d'autorité, même quand elle ordonne d'agir contre sa propre conscience",
      "Les enfants reproduisent les comportements violents des adultes qu'ils ont observés auparavant"
    ],
    answer: 1,
    expl: "La question était simple et la bonne réponse évidente. C'est la pression du groupe, pas la difficulté, qui produit l'erreur. Nous sommes tous influençables, et le savoir est le premier pas."
  },
  {
    cat: "🤝 Pourquoi on les croit",
    q: "Le storytelling est efficace parce que :",
    options: [
      "Un récit personnel capte l'attention bien mieux qu'un chiffre ou une preuve",
      "Une histoire vécue est plus facile à vérifier qu'une statistique abstraite",
      "Il est encadré par la loi sur l'influence commerciale, donc plus digne de confiance que la publicité",
      "Il s'appuie toujours sur des faits réels, simplement mis en scène pour être plus vivants"
    ],
    answer: 0,
    expl: "« De rien à tout » se retient et se transmet, là où une donnée exacte s'oublie. La question utile n'est pas « est-ce que cette histoire est belle ? » mais « qu'est-ce qu'elle prouve ? »."
  },

  // ── Nos biais ────────────────────────────────────────────────
  {
    cat: "🧠 Nos biais",
    q: "Un champion de sport vante un produit qui n'a rien à voir avec sa discipline, et ça marche. Quel mécanisme ?",
    options: [
      "Le biais de confirmation",
      "Le biais de popularité, ou effet de halo",
      "Le biais d'autorité : c'est un champion reconnu",
      "Le biais émotionnel"
    ],
    answer: 1,
    expl: "Une personne aimée nous influence sur tout le reste. Ce n'est pas sa compétence qui convainc, c'est la sympathie qu'elle inspire."
  },
  {
    cat: "🧠 Nos biais",
    q: "Le biais de confirmation, appliqué aux influenceurs :",
    options: [
      "Si vous aimez un influenceur, vous aurez du mal à douter de ce qu'il vous vend",
      "Vous ne suivez que des influenceurs qui ont votre âge, vos goûts et vos centres d'intérêt",
      "Vous changez d'avis dès qu'un influenceur présente des chiffres qui contredisent le vôtre",
      "Vous croyez davantage les influenceurs qui ont le plus d'abonnés, quel que soit le sujet"
    ],
    answer: 0,
    expl: "Le cerveau privilégie ce qui confirme ce qu'il pense déjà, y compris son affection pour quelqu'un. Douter d'un influenceur qu'on apprécie, c'est douter de son propre jugement."
  },
  {
    cat: "🧠 Nos biais",
    q: "Le biais de l'engagement explique que :",
    options: [
      "Plus on reste abonné longtemps, plus l'algorithme nous montre de contenus de ce compte",
      "Une fois qu'on s'est engagé dans une croyance, il est très compliqué de revenir en arrière",
      "Les contenus qui suscitent beaucoup de réactions sont davantage diffusés par les plateformes",
      "On accorde plus de valeur à ce qu'on a payé cher qu'à ce qu'on a eu gratuitement"
    ],
    answer: 1,
    expl: "Avoir défendu quelqu'un publiquement, acheté ce qu'il recommandait, convaincu un ami : chaque geste rend le retour en arrière plus coûteux. C'est pourquoi une communauté défend parfois son influenceur plus fort après une révélation gênante."
  },
  {
    cat: "🧠 Nos biais",
    q: "Une femme se fait escroquer des centaines de milliers d'euros par un faux Brad Pitt généré par IA. Comment l'expliquer ?",
    options: [
      "Par un manque de culture numérique : elle ignorait qu'une vidéo peut être générée par IA",
      "Par une naïveté particulière, qu'on ne retrouve pas chez la plupart des gens",
      "Personne n'est à l'abri : ces arnaques visent des ressorts que tout le monde a",
      "Par l'isolement social de la victime, qui la laissait seule face aux escrocs"
    ],
    answer: 2,
    expl: "Et c'est le point le plus contre-intuitif : celui qui est persuadé qu'il ne peut pas se faire avoir est une cible privilégiée, précisément parce qu'il ne fait pas attention."
  },
  {
    cat: "🧠 Nos biais",
    q: "Une raquette et une balle coûtent 12 € au total. La raquette coûte 10 € de plus que la balle. Combien coûte la balle ?",
    options: ["2 €", "1 €", "1,50 €", "11 €"],
    answer: 1,
    expl: "La réponse instinctive est 2 €, et elle est fausse : la raquette coûterait 12 € et le total 14 €. Avec 1 €, la raquette vaut 11 €, soit bien 10 € de plus, et le compte tombe juste. Le cerveau répond vite sans vérifier : exactement ce qu'il fait avec une Fake News."
  },
  {
    cat: "🧠 Nos biais",
    q: "Le système intuitif, par rapport au système analytique :",
    options: [
      "Est plus lent que l'analytique, mais nettement plus fiable sur les questions simples",
      "Fonctionne vite, consomme peu d'énergie, et peut faire des erreurs",
      "Ne s'active que dans les situations de stress ou de danger immédiat",
      "Est celui qu'on mobilise pour les décisions importantes, l'analytique pour le reste"
    ],
    answer: 1,
    expl: "L'analytique est lent, coûteux en énergie, et rationnel. Sur les réseaux, on fonctionne presque uniquement en intuitif : c'est là que les erreurs se logent."
  },

  // ── Quand ça dérape ──────────────────────────────────────────
  {
    cat: "💰 Quand ça dérape",
    q: "Un système pyramidal fonctionne parce que :",
    options: [
      "Le produit vendu a une vraie valeur, mais son prix est fortement gonflé par les intermédiaires",
      "Les premiers entrants sont payés par l'argent des suivants, pas par une vraie activité",
      "Les gains viennent de placements financiers risqués, qui rapportent beaucoup quand ils marchent",
      "Les participants recrutent uniquement des professionnels qualifiés"
    ],
    answer: 1,
    expl: "Il n'y a pas d'activité réelle derrière. Le système tient tant que de nouveaux entrants arrivent, et s'effondre dès que le flux s'arrête. Les derniers perdent tout."
  },
  {
    cat: "💰 Quand ça dérape",
    q: "« Traite plus de 15 problèmes de peau », « Avant / Après 5 minutes ». Quel réflexe ?",
    options: [
      "Vérifier que le compte a beaucoup d'abonnés et un badge certifié",
      "Lire les avis en commentaire pour voir si d'autres ont eu des résultats",
      "Se dire que ce qui paraît trop beau pour être vrai l'est généralement",
      "Demander à un autre influenceur du même domaine s'il recommande le produit"
    ],
    answer: 2,
    expl: "L'adage vaut pour la publicité comme pour l'information. Une promesse simple à un problème complexe est presque toujours une arnaque."
  },
  {
    cat: "💰 Quand ça dérape",
    q: "Pourquoi la frontière entre conseil sincère et publicité est-elle floue ?",
    options: [
      "Parce que la loi n'impose aucune mention quand le produit a été offert gratuitement",
      "Parce que codes promo et liens d'affiliation se glissent dans le contenu ordinaire",
      "Parce que les contrats interdisent souvent aux influenceurs de dire qu'ils sont payés",
      "Parce que beaucoup d'influenceurs ignorent qu'ils sont rémunérés par les marques"
    ],
    answer: 1,
    expl: "La mention légale existe souvent, mais elle est brève et arrive après que la confiance est établie. Le cerveau a déjà classé le message du côté du conseil d'ami."
  },
  {
    cat: "💰 Quand ça dérape",
    q: "Dans un groupe très soudé autour d'un influenceur :",
    options: [
      "Critiquer devient difficile, et le groupe peut se radicaliser sans le voir",
      "Les membres se surveillent mutuellement, ce qui limite les dérives de l'influenceur",
      "L'information y circule mieux qu'ailleurs, car chacun partage ce qu'il trouve",
      "Les désaccords s'expriment plus facilement, puisque les membres se connaissent bien"
    ],
    answer: 0,
    expl: "C'est la pensée de groupe. Plus le groupe est soudé, plus le coût social d'un désaccord est élevé, et moins l'esprit critique s'exprime."
  },
  {
    cat: "💰 Quand ça dérape",
    q: "Pourquoi les clashs et les désaccords publics deviennent-ils viraux ?",
    options: [
      "Parce qu'ils sont plus courts à regarder qu'une vidéo d'explication classique",
      "Parce qu'ils font réagir, et l'algorithme diffuse ce qui fait réagir",
      "Parce que les plateformes sont payées par les créateurs pour les mettre en avant",
      "Parce que le public les réclame explicitement dans les commentaires et les sondages"
    ],
    answer: 1,
    expl: "L'algorithme ne juge pas le contenu, il mesure la réaction. Les sujets qui divisent en produisent le plus, d'où la polarisation."
  },

  // ── Faire attention ──────────────────────────────────────────
  {
    cat: "🔍 Faire attention",
    q: "Un intérêt « réputationnel », c'est :",
    options: [
      "Un partenariat rémunéré avec une marque, que l'influenceur n'a pas déclaré",
      "Tenir son personnage, ne pas se déjuger, rester celui que sa communauté attend",
      "Le fait de défendre une cause à laquelle on croit sincèrement, quoi qu'il en coûte",
      "Chercher à gagner des abonnés en publiant ce qui marche le mieux"
    ],
    answer: 1,
    expl: "Souvent plus fort que l'intérêt financier, et beaucoup plus discret : il ne laisse aucune trace comptable, et rien à déclarer."
  },
  {
    cat: "🔍 Faire attention",
    q: "Une photo heureuse publiée par un créateur montre :",
    options: [
      "Un instant choisi, jamais tout ce qui l'entoure",
      "Une mise en scène, entièrement fausse du début à la fin",
      "Sa vie réelle, simplement embellie par les filtres",
      "Ce que la marque partenaire a validé avant publication"
    ],
    answer: 0,
    expl: "Rien n'est truqué, et pourtant l'image ment par ce qu'elle ne montre pas. C'est exactement l'effet de cadrage, appliqué à une vie entière."
  },
  {
    cat: "🔍 Faire attention",
    q: "Deux patrouilles aériennes, deux drapeaux différents, et pourtant la même image possible. Que montre cet exemple ?",
    options: [
      "Que les images de ce genre sont presque toujours retouchées avant publication",
      "Que le point de vue change la lecture d'une image, sans rien truquer",
      "Que les couleurs affichées à l'écran ne sont pas fiables d'un appareil à l'autre",
      "Que de loin, les drapeaux de beaucoup de pays se ressemblent"
    ],
    answer: 1,
    expl: "Aucune retouche, aucun mensonge : seulement un choix de point de vue. La question devant une image n'est pas seulement « est-elle authentique ? » mais « que ne me montre-t-on pas ? »."
  }
];
