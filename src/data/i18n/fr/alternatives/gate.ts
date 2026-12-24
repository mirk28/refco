import type { AlternativesText } from "../../../types";

export const gate: AlternativesText = {
  role: "Large choix d'altcoins",
  pick: "Gate liste plus de 5 500 actifs selon son propre décompte et propose un levier jusqu'à 200x sur le contrat perpétuel BTCUSDT",
  pitch:
    "Gate liste plus de 5 500 actifs numériques selon son propre décompte et propose un levier jusqu'à 200x sur le contrat perpétuel BTCUSDT, à 0,02 % maker / 0,05 % taker. Via notre lien, une partie de vos frais de trading vous est reversée pendant un an (10 % jusqu'au 31 décembre 2026, puis le taux affiché dans votre compte), et Gate publie une preuve de réserves depuis 2020.",
  chooseIf: [
    "vous tradez des altcoins et voulez réunir au même endroit une longue liste de tokens et de futures sur altcoins",
    "vous voulez récupérer une partie de vos frais de trading – pendant un an avec notre lien",
    "vous tenez à un long historique : Gate existe depuis 2013, publie une preuve de réserves depuis 2020 et affichait 114 % au dernier relevé",
  ],
  thinkTwiceIf: [
    "vous résidez dans un pays exclu du site mondial – la liste comprend les États-Unis, le Royaume-Uni, le Canada, l'Allemagne, la France, l'Espagne et les Pays-Bas, et les sites régionaux de Gate qui desservent certains d'entre eux proposent moins de produits",
    "vous risquez d'oublier le lien de parrainage – Gate ne documente aucun moyen d'ajouter un code plus tard",
    "vous tradez surtout de petits tokens avec effet de levier – ils présentent un fort risque de volatilité et de liquidité",
  ],
  intro:
    "Gate, connue sous le nom de Gate.io jusqu'en 2025, liste plus de 5 500 actifs numériques selon son propre décompte et fonctionne depuis 2013. Si l'on cherche une alternative à Gate, c'est surtout parce que le site mondial est fermé à une longue liste de pays, parce que les sites régionaux de Gate proposent moins de produits, ou parce qu'on préfère une plateforme plus simple, avec moins de marchés. Cette page compare à Gate les six alternatives les plus proches, avec les chiffres publiés sur les sites des plateformes elles-mêmes.",
  reasons: [
    {
      title: "Le site mondial exclut de nombreux pays",
      text: "Les conditions d'utilisation de Gate (mises à jour le 22 juillet 2026) citent 36 pays et territoires restreints, dont les États-Unis, le Royaume-Uni, le Canada, l'Allemagne, la France, l'Espagne, les Pays-Bas, l'Autriche, l'Inde, le Japon, Singapour, Hong Kong, la Corée du Sud et les Émirats arabes unis, et précisent que cette liste n'est pas exhaustive.",
    },
    {
      title: "Les sites régionaux proposent moins",
      text: "Les résidents de l'Espace économique européen (EEE), des États-Unis, du Royaume-Uni, d'Australie et de Dubaï dépendent de plateformes Gate distinctes. Lors de notre vérification, Gate EU proposait le spot, la conversion, l'OTC, le staking et une carte, et Gate UK le spot, la conversion et l'OTC.",
    },
    {
      title: "Les parrainages ne passent pas d'un site à l'autre",
      text: "Gate ne prend pas en charge les invitations d'un site à l'autre : un parrainage effectué sur le site mondial n'est pas repris sur un site régional de Gate. Dans l'EEE, la commission n'est versée que sur le trading spot.",
    },
    {
      title: "Impossible d'ajouter un code de parrainage plus tard",
      text: "Gate ne publie aucun moyen d'ajouter un code de parrainage à un compte existant, et son propre guide avertit que le parrainage risque de ne pas être enregistré si vous vous inscrivez sans le lien.",
    },
    {
      title: "Les petits tokens sont risqués",
      text: "Avec plus de 5 500 actifs, beaucoup de marchés sont étroits. Les petits tokens de Gate présentent un fort risque de volatilité et de liquidité, surtout quand on les trade avec effet de levier.",
    },
    {
      title: "Des délais courts pour les nouveaux comptes",
      text: "Les tâches pour débutants doivent être accomplies dans les 15 jours suivant l'inscription, et les nouveaux comptes futures sont limités à un effet de levier de 20x pendant leurs trois premiers jours.",
    },
  ],
  stayIf: [
    "vous tradez des tokens que les alternatives ne listent pas",
    "vous êtes encore dans votre première année – la remise sur les frais accordée par Super Commission court pendant un an",
    "vous payez vos frais spot en GT, ce qui fait passer le taux standard de 0,10 % à 0,09 %",
  ],
  faqs: [
    {
      q: "Gate.io est-elle la même plateforme que Gate ?",
      a: "Oui. Gate.io a adopté le domaine international gate.com en mai 2025 ; il s'agit de la même plateforme, fondée en 2013. Chercher des alternatives à Gate.io revient donc à chercher des alternatives à Gate.",
    },
    {
      q: "Gate est-elle disponible aux États-Unis ?",
      a: "Pas sur le site mondial : les conditions d'utilisation classent les États-Unis parmi les pays et territoires restreints et en excluent les personnes américaines. Les résidents des États-Unis dépendent de Gate US, Inc. (gate.com/en-us), qui détient des licences de transmetteur de fonds (money transmitter) délivrées par les États et n'opère pas dans l'État de New York, au Texas, dans l'État de Washington, en Caroline du Nord, en Louisiane, en Alaska ni aux îles Vierges des États-Unis.",
    },
    {
      q: "Gate a-t-elle une licence MiCA ?",
      a: "Oui, pour sa plateforme européenne. Gate Technology Ltd, à Malte, est agréée par la Malta Financial Services Authority comme prestataire de services sur crypto-actifs au titre de MiCA et sert les résidents de l'EEE via gate.com/en-eu. Elle est distincte du site mondial, et la commission de parrainage n'y est versée que sur le trading spot.",
    },
  ],
  reserves: "114 % sur 493 actifs (relevé du 22 décembre 2026)",
  fund: "Fonds SAFU de Gate, doté de 500 millions de dollars (au 8 août 2025)",
  featureNotes: {
    copyTrading: "Copy trading sur les futures, plus des onglets CFD et actions",
    tradingBots: "Bots grid spot et futures, DCA, grid sur marge, rééquilibrage et arbitrage",
    options: "Options sur 12 sous-jacents, dont BTC, ETH et SOL",
    demoTrading: "Trading démo avec des fonds virtuels sur testnet.gate.com",
    margin: "Marge isolée et marge croisée",
    p2p: "P2P Express pour USDT, USDC, BTC et DOGE",
    fiat: "Cartes, virement bancaire, Apple Pay, Google Pay, PIX et PromptPay",
    earn: "Simple Earn, staking, double investissement et investissement automatique",
    launchpad: "Launchpad, Launchpool et CandyDrop",
    web3Wallet: "Gate Wallet, portefeuille non custodial, en application et en extension Chrome",
    card: "Gate Card sur Visa ou Mastercard, uniquement dans les pays non restreints",
  },
  countryNotes: {
    us: "Gate US, hors New York, Texas et cinq autres juridictions",
    uk: "Gate UK, uniquement spot, conversion et OTC",
    de: "Gate EU",
    fr: "Gate EU",
    nl: "Gate EU",
    es: "Gate EU",
    it: "Gate EU",
    au: "Gate Australia",
    jp: "Gate Japan, société distincte dont le site ne présente aucun service de trading",
    ae: "Gate Dubai",
  },
  regional:
    "Gate dessert plusieurs régions via des plateformes distinctes : Gate EU (Gate Technology Ltd, Malte, agréée par la MFSA au titre de MiCA, avec passeport dans tout l'EEE), Gate US (Gate US, Inc., licences de transmetteur de fonds délivrées par les États ; hors État de New York, Texas, État de Washington, Caroline du Nord, Louisiane, Alaska et îles Vierges des États-Unis), Gate UK (spot, conversion et OTC), Gate Australia (enregistrée auprès de l'AUSTRAC) et Gate Dubai (Gate Technology FZE, agréée par la VARA). Gate Japan est une société distincte, dont le site ne présentait aucun service de trading lors de notre vérification. Les sites régionaux proposent moins de produits que le site mondial, et les parrainages ne passent pas d'un site à l'autre.",
  mica: "Gate Technology Ltd, Malte, agréée par la MFSA",
  sourceLabels: [
    "Gate : copy trading",
    "Gate : bots de trading",
    "Gate : options",
    "Gate : trading démo (testnet)",
    "Gate : trading sur marge",
    "Gate : P2P Express",
    "Gate : acheter des cryptos par carte ou virement bancaire",
    "Gate : Earn",
    "Gate : Launchpad",
    "Gate Wallet",
    "Gate : Gate Card",
    "Gate : fonds SAFU de protection des actifs des utilisateurs",
    "Gate EU",
    "Gate US : licences",
    "Gate UK",
    "Gate Australia",
    "Gate Dubai",
    "Gate Japan",
  ],
};
