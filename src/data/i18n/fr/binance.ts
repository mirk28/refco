import type { ExchangeText } from "../../types";

export const binance: ExchangeText = {
  referral: {
    codeName: "Referral ID",
    whereShort: "Champ “Referral ID (Optional)” à la dernière étape de l'inscription",
    apply:
      "Saisissez-le dans le champ “Referral ID (Optional)” à la dernière étape de l'inscription, ou ouvrez le lien d'inscription de cette page, qui le renseigne à votre place.",
    whereToEnter:
      "Sur le site comme dans l'application, Binance demande le code de parrainage à la dernière étape de l'inscription, une fois que vous avez confirmé votre adresse e-mail ou votre numéro de téléphone et défini un mot de passe. Si vous arrivez par un lien de parrainage, Binance renseigne le code à votre place et affiche à côté une coche verte avec “Linked”. Sinon, saisissez NAKAMOTOS dans le champ “Referral ID (Optional)”. Cette étape est facultative : vous pouvez la passer.",
    afterSignupShort: "Oui – dans les 30 jours, avant tout dépôt ou trade",
    afterSignup:
      "Oui, sous conditions. Avec la liaison standard de Binance, vous liez un code de parrainage manquant sur sa page dédiée (binance.com/en/activity/referral/bind-ref) si votre compte a moins de 30 jours, n'a enregistré ni dépôt ni activité de trading, n'est encore rattaché à aucun parrain et est un compte principal, si votre vérification d'identité n'a pas servi pour un autre compte au cours des 180 derniers jours et si le compte n'est pas signalé pour du wash trading. Selon Binance, un parrainage lié ne peut ensuite être ni modifié ni supprimé. Pour certains comptes existants sans parrain, Binance décrit une demande distincte, l'Affiliate Rebind (rattachement ultérieur à un affilié) : c'est l'affilié qui la lance, Binance fixe ses propres conditions – entre autres moins de 5 000 USD de volume de trading sur les 90 derniers jours et 150 000 USD de volume dans les 30 jours suivant la demande – et ne garantit pas son acceptation. Trader de tels volumes coûte des frais et comporte un risque réel de perte : ce n'est donc jamais une raison de trader davantage.",
    inviteeReward:
      "NAKAMOTOS vous rend jusqu'à 20 % de vos frais de trading : le 17 décembre 2026, la page d'inscription de Binance pour ce code affichait “Son of Nakamoto (Code: NAKAMOTOS)” avec “Up to 20% trade rebates”. Binance additionne la remise toutes les heures et la verse sur votre compte Spot dans les six heures environ qui suivent chaque trade ayant donné lieu à des frais. En plus, NAKAMOTOS est un code affilié qui donne accès à l'Affiliate-Boosted Welcome Bonus de Binance : des tâches d'une valeur maximale de 100 USD dès l'inscription puis, une fois votre identité vérifiée dans les 30 jours, sept paliers de dépôt et de trading qui rapportent jusqu'à 19 700 USD de plus – soit jusqu'à 19 800 USD de bons au total.",
    guide: [
      "Binance fonctionne avec deux modes de parrainage, et un nouvel utilisateur ne peut relever que de l'un d'eux. Un lien à partage de frais comme binance.com/join?ref=NAKAMOTOS, celui de cette page, relève du côté Pro : le parrain touche une commission sur vos frais de trading et vous en reverse une partie sous forme de remise. L'autre mode, Referral Lite, repose sur des bons de remise sur les frais de trading pour de petits premiers achats et premiers trades ; Binance n'émet pas ces bons avec un code à partage de frais comme NAKAMOTOS.",
      "Un seul parrainage couvre le spot, la marge et les futures. Si vous ouvrez plus tard un compte Futures, Binance affiche un second champ facultatif, “Futures Referral ID”. Il n'accepte que le code du parrain qui a invité votre compte principal : avec NAKAMOTOS, saisissez de nouveau NAKAMOTOS ou laissez le champ vide.",
      "Votre pays de résidence a son importance. Depuis le 1er juillet 2026, les utilisateurs inscrits dans un pays de l'Espace économique européen (EEE) ne peuvent plus participer au programme de parrainage de Binance, à quelque titre que ce soit. Les Referral Program Additional Notes de Binance (ses notes complémentaires sur le programme) excluent aussi les résidents de Singapour, les utilisateurs de Binance FZE (son entité de Dubaï) et de Binance Israel, les personnes résidant au Japon en tant que filleuls, les utilisateurs basés en Turquie et les filleuls résidant à Hong Kong ; Binance a en outre supprimé les commissions de parrainage pour les utilisateurs basés au Royaume-Uni. Vous pouvez toujours ouvrir un compte depuis les pays que Binance dessert, mais le parrainage n'a alors aucun effet.",
    ],
  },
  signup: {
    methods: ["une adresse e-mail", "un numéro de téléphone", "Google", "Apple", "Telegram"],
    steps: [
      {
        title: "Ouvrez la page d'inscription de Binance",
        text: "Utilisez le bouton d'inscription de cette page. Il ouvre la page d'inscription de Binance avec le parrainage déjà rattaché : Binance affiche “Son of Nakamoto (Code: NAKAMOTOS)” à côté du formulaire.",
      },
      {
        title: "Saisissez votre adresse e-mail ou votre numéro de téléphone",
        text: "Ou continuez avec Google, Apple ou Telegram. Acceptez les conditions d'utilisation et l'avis de confidentialité pour poursuivre.",
      },
      {
        title: "Confirmez le code à 6 chiffres",
        text: "Binance envoie un code de vérification à 6 chiffres sur votre adresse e-mail ou votre téléphone. Il reste valable 30 minutes.",
      },
      {
        title: "Définissez un mot de passe",
        text: "Au moins 8 caractères, dont une majuscule et un chiffre.",
      },
      {
        title: "Contrôlez le code de parrainage",
        text: "À la dernière étape, le champ Referral ID devrait déjà être rempli, avec une coche verte et “Linked”. Si le champ est vide, saisissez NAKAMOTOS, ou passez l'étape si vous ne souhaitez pas de parrainage.",
      },
      {
        title: "Vérifiez votre identité",
        text: "Binance vous dirige ensuite vers la vérification d'identité. Tout nouvel utilisateur doit la terminer avant de déposer ou de trader.",
      },
    ],
    kycShort: "Obligatoire pour tous les produits",
    kyc: "Oui. Binance exige de chaque nouvel utilisateur une vérification d'identité terminée (statut “Verified”) avant d'utiliser le moindre produit, y compris les dépôts de cryptos et les trades. Vous choisissez un document, vous le téléversez et vous passez une vérification faciale ; selon Binance, l'examen est généralement bouclé sous 48 heures. Les comptes plus anciens qui n'ont jamais été vérifiés sont limités aux retraits.",
    documents:
      "La plupart des utilisateurs peuvent faire vérifier leur identité avec un passeport, une carte nationale d'identité ou un permis de conduire, puis passent une vérification faciale.",
    minAge: "18 ans, ou l'âge de la majorité dans votre pays s'il est plus élevé (conditions d'utilisation de Binance)",
  },
  welcomeTasks: [
    { task: "Après l'inscription : tâches pour débutants", reward: "Jusqu'à 100 USD" },
    { task: "Après la vérification d'identité, palier 1 : dépôt net de 100 USD et 3 000 USD de volume de trading spot en 7 jours", reward: "Jusqu'à 100 USD" },
    { task: "Palier 2 : dépôt net de 200 USD et 10 000 USD de volume de trading spot en 7 jours", reward: "Jusqu'à 200 USD" },
    { task: "Palier 3 : dépôt net de 500 USD et 30 000 USD de volume de trading spot en 7 jours", reward: "Jusqu'à 400 USD" },
    { task: "Palier 4 : dépôt net de 2 000 USD et 500 000 USD de volume de trading spot ou futures en 14 jours", reward: "Jusqu'à 1 000 USD" },
    { task: "Palier 5 : dépôt net de 5 000 USD et 5 000 000 USD de volume de trading spot ou futures en 14 jours", reward: "Jusqu'à 3 000 USD" },
    { task: "Palier 6 : dépôt net de 10 000 USD et 20 000 000 USD de volume de trading spot ou futures en 30 jours", reward: "Jusqu'à 5 000 USD" },
    { task: "Palier 7 : dépôt net de 20 000 USD et 50 000 000 USD de volume de trading spot ou futures en 30 jours", reward: "Jusqu'à 10 000 USD" },
  ],
  tokenDiscount:
    "En payant les frais en BNB, vous obtenez 25 % de réduction sur les frais spot (0,075 % au lieu de 0,10 %) et 10 % sur les frais des futures USDⓈ-M (0,018 % maker / 0,045 % taker au lieu de 0,02 % / 0,05 %).",
  extraFeeMarkets: ["Futures COIN-M"],
  sourceLabels: [
    "Binance : s'inscrire sur le site (étape du code de parrainage)",
    "Binance : s'inscrire dans l'application",
    "Binance : lier un code de parrainage après l'inscription",
    "Binance : fonction Affiliates Rebind (demande distincte pour les comptes existants)",
    "Binance : les modes Referral Pro et Referral Lite",
    "Binance : Referral Program Additional Notes (restrictions régionales)",
    "Binance : récompenses de bienvenue des nouveaux utilisateurs (bons de remise sur les frais)",
    "Binance : Affiliate-Boosted Welcome Bonus (tâches et paliers)",
    "Binance : barème des frais de trading spot",
    "Binance : barème des frais des futures USDⓈ-M",
    "Binance : barème des frais des futures COIN-M",
    "Binance : levier et marge des futures USDⓈ-M",
    "Binance : limites de levier des nouveaux comptes futures",
    "Binance : vérification d'identité",
    "Binance : conditions d'utilisation",
    "Binance : liste des pays interdits",
    "Binance : licences et enregistrements",
    "Binance : preuve de réserves",
    "Binance : fonds SAFU",
    "Binance : à propos",
  ],
  feeDiscount: "",
  referralCovers: ["Spot", "Marge", "Futures"],
  bonusHeadline: "Jusqu'à 20 % de remise sur les frais et bonus de bienvenue jusqu'à 19 800 USD",
  titleOffer: "jusqu'à 20 % et 19 800 $",
  codePage: {
    top: ["Aussi sur binance.com : la page du ", "code de parrainage Binance", " NAKAMOTOS."],
    inText: ["La remise et le bonus de bienvenue sont aussi résumés sur la ", "page NAKAMOTOS de binance.com", ", avec un bouton d'inscription qui remplit déjà le code."],
  },
  benefits: [
    "Jusqu'à 20 % de vos frais de trading remboursés, comme l'indique la page d'inscription de Binance pour ce code",
    "Bonus de bienvenue affilié : des tâches d'une valeur maximale de 100 USD après l'inscription, puis jusqu'à 19 700 USD de plus en sept paliers après la vérification d'identité dans les 30 jours",
    "Un seul parrainage pour le spot, la marge et les futures : pas besoin d'un second code",
    "25 % de réduction sur les frais spot et 10 % sur les frais des futures USDⓈ-M si vous payez les frais en BNB",
    "La liaison standard de Binance permet encore de lier le code jusqu'à 30 jours après l'inscription, tant que vous n'avez ni déposé ni tradé",
  ],
  benefitNote:
    "Le bonus de bienvenue est l'Affiliate-Boosted Welcome Bonus de Binance. Il ne s'applique qu'aux inscriptions passées par le lien d'un affilié agréé, comme NAKAMOTOS (vérifié le 19 décembre 2026 ; le 17 décembre 2026, la page d'inscription de NAKAMOTOS affichait “Up to $19,800 new user bonus”). Binance verse les récompenses sous forme de bons dans le Rewards Hub. Les tâches d'une valeur maximale de 19 700 USD sont attribuées dans les 2 heures qui suivent la vérification d'identité, et seulement si vous la terminez dans les 30 jours suivant l'inscription. Chaque palier exige un dépôt net et un volume de trading sur 7 à 30 jours : 100 USD et 3 000 USD pour le premier, 20 000 USD et 50 000 000 USD pour le dernier, qu'il faut atteindre pour obtenir le montant total. Binance réserve ces tâches aux 1 000 premiers nouveaux utilisateurs par affilié sur chaque période glissante de 30 jours, peut afficher des tâches différentes selon l'utilisateur et la région, et peut modifier le programme sans préavis. Là où le programme de parrainage ne s'applique pas, par exemple dans l'EEE, le bonus ne s'applique pas non plus.",
  headquarters: "Exploitation via des entités agréées par l'ADGM à Abou Dhabi",
  regulation:
    "Sous la supervision de la FSRA de l'ADGM (Abou Dhabi) ; autres licences et enregistrements, notamment à Dubaï (VARA), à Bahreïn, au Kazakhstan, en Australie et au Japon",
  users: "Plus de 320 millions d'utilisateurs inscrits (selon Binance)",
  assets: "600+ cryptomonnaies",
  maxLeverage: "Jusqu'à 150x (contrats perpétuels BTCUSDT et ETHUSDT)",
  feeNote: "Plus le niveau VIP est élevé, plus les taux baissent.",
  products: ["Spot", "Marge", "Futures USDⓈ-M et COIN-M", "Options", "Copy trading", "Bots de trading", "Earn et Launchpool"],
  tagline: "Le plus grand marché de produits dérivés par l'open interest",
  quickAnswer:
    "Le code de parrainage Binance est NAKAMOTOS. Il vous rend jusqu'à 20 % de vos frais de trading et débloque le bonus de bienvenue de Binance, jusqu'à 19 800 USD en bons : jusqu'à 100 USD après l'inscription, le reste via des tâches de dépôt et de trading après la vérification d'identité. Saisissez-le dans le champ “Referral ID (Optional)” à la dernière étape de l'inscription ; le bouton de cette page le renseigne à votre place. Vous l'avez oublié ? La liaison standard de Binance permet de le lier dans les 30 jours, avant tout dépôt ou trade. Les résidents de l'EEE sont exclus depuis le 1er juillet 2026. Code vérifié le 17 décembre 2026. NAKAMOTOS est notre code : Binance nous verse une commission, sans aucun coût supplémentaire pour vous.",
  about: [
    "Binance a vu le jour en juillet 2017 et, selon ses propres dires, est devenue en 180 jours la plus grande plateforme crypto au monde. Elle revendique aujourd'hui plus de 320 millions d'utilisateurs inscrits dans plus de 180 pays et liste plus de 600 cryptomonnaies. Sur les produits dérivés, elle est la plus grande des sept plateformes comparées ici : à la date de nos données de marché, son open interest (intérêt ouvert) dépassait celui des trois plateformes suivantes du classement des dérivés de CoinMarketCap réunies. L'open interest indique la taille d'un marché, pas le coût du trading : nous n'avons mesuré ni les spreads ni le slippage.",
    "Un seul identifiant donne accès au trading spot et sur marge, aux futures (contrats à terme) à marge en USDⓈ et à marge en crypto, aux options, aux bots de trading et au copy trading, ainsi qu'à Earn et Launchpool. Sur les futures USDⓈ-M, l'effet de levier monte jusqu'à 150x sur les contrats perpétuels BTCUSDT et ETHUSDT, pour des positions allant jusqu'à 300 000 USDT ; les contrats à marge en crypto vont jusqu'à 125x. Les nouveaux comptes futures ne peuvent pas dépasser 20x pendant leurs 30 premiers jours.",
    "Binance.com est régulée par la Financial Services Regulatory Authority de l'Abu Dhabi Global Market (ADGM), via trois entités agréées. Binance fait aussi état de licences et d'enregistrements à Dubaï (VARA), à Bahreïn, au Kazakhstan, en Australie (AUSTRAC), en Inde, en Indonésie, au Japon, en Nouvelle-Zélande, en Thaïlande, au Mexique, au Salvador, en Argentine, au Brésil et en Afrique du Sud. Binance publie une preuve de réserves et permet aux utilisateurs connectés de vérifier que leur propre solde est inclus, et son fonds d'urgence SAFU détenait environ 1 milliard de dollars en février 2026.",
  ],
  highlights: [
    { title: "Le plus grand marché de dérivés", text: "N° 1 par l'open interest au classement des dérivés de CoinMarketCap." },
    { title: "Frais bas sur les futures", text: "0,02 % maker / 0,05 % taker au niveau standard, 10 % de moins avec le BNB." },
    { title: "Tout dans une seule application", text: "Futures, options, bots, copy trading et Earn sur un seul compte." },
  ],
  pros: [
    "Le plus gros open interest du classement des dérivés de CoinMarketCap",
    "Frais standard compétitifs, avec une réduction supplémentaire en BNB",
    "Une preuve de réserves publiée et le fonds SAFU d'environ 1 milliard de dollars",
    "Possibilité de lier un code de parrainage manquant dans les 30 jours par la liaison standard, avant tout dépôt ou trade",
  ],
  cons: [
    "Indisponible aux États-Unis, au Canada et aux Pays-Bas",
    "Vérification d'identité obligatoire avant tout dépôt ou trade",
    "Levier limité à 20x pour les nouveaux comptes futures pendant les 30 premiers jours",
    "Résidents de l'EEE exclus du programme de parrainage depuis juillet 2026",
  ],
  bestFor: [
    "Traders de futures actifs qui veulent le plus grand marché de produits dérivés",
    "Traders qui veulent une seule plateforme pour tout",
    "Utilisateurs à fort volume qui profitent des niveaux VIP",
  ],
  firstTrade: {
    heading: "Dépôt fait, mais toujours pas de remise ? Passez votre premier trade",
    intro:
      "La remise NAKAMOTOS correspond à une partie des frais de trading que vous payez. Un dépôt seul ne vous coûte pas de frais : rien ne vous revient donc avant votre premier trade – et beaucoup de nouveaux utilisateurs s'arrêtent juste après leur dépôt.",
    steps: [
      { title: "Ouvrez le trading Spot", text: "Dans l'application, touchez Trade ; sur le site, ouvrez Trade → Spot, puis choisissez une paire comme BTC/USDT." },
      { title: "Passez un petit ordre", text: "Achetez un petit montant avec un ordre au marché ou un ordre à cours limité – en tant qu'utilisateur classique, vous payez dans les deux cas les mêmes frais spot de 0,10 %. Le formulaire d'ordre indique le montant minimum que Binance accepte pour la paire." },
      { title: "Payez les frais en BNB", text: "Avec du BNB dans votre portefeuille Spot et le paiement des frais en BNB activé, les frais spot baissent de 25 % – la remise NAKAMOTOS s'y ajoute." },
      { title: "Retrouvez la remise", text: "Binance additionne la remise toutes les heures et la verse sur votre compte Spot dans les six heures environ qui suivent chaque trade ayant donné lieu à des frais ; votre historique de trades indique les frais payés pour chaque trade." },
      { title: "Consultez les tâches de bienvenue", text: "Ouvrez le Rewards Hub dans l'application : les tâches de bienvenue doivent être accomplies dans un nombre de jours défini, regardez-les donc dès votre premier dépôt." },
    ],
    note: "Ne tradez que de l'argent que vous pouvez vous permettre de perdre. La remise réduit vos frais ; elle ne vous protège pas des pertes liées aux variations de prix.",
  },
  signupTip:
    "Terminez la vérification d'identité tout de suite : Binance ne laisse pas les nouveaux comptes déposer ni trader sans elle, et n'attribue les paliers de bienvenue, qui rapportent jusqu'à 19 700 USD, que si vous êtes vérifié dans les 30 jours suivant l'inscription.",
  safety:
    "Binance publie une preuve de réserves et permet aux utilisateurs connectés de vérifier que leur propre solde est inclus. Activez la double authentification dès l'inscription – Binance recommande au moins une méthode 2FA. Le fonds SAFU doit protéger les utilisateurs dans les cas extrêmes. Aucune plateforme centralisée n'est sans risque : n'y laissez que les fonds avec lesquels vous tradez activement.",
  restricted:
    "La liste des pays interdits de Binance (mise à jour le 5 janvier 2026) cite les États-Unis, le Canada, les Pays-Bas, Cuba, la Corée du Nord, l'Iran, la Crimée et les républiques dites populaires de Donetsk et de Louhansk.",
  faqs: [
    {
      topic: "referral",
      q: "Le code de parrainage Binance NAKAMOTOS fonctionne-t-il ?",
      a: "Oui. Le 17 décembre 2026, le lien binance.com/join?ref=NAKAMOTOS ouvrait la page d'inscription de Binance elle-même, qui affichait “Son of Nakamoto (Code: NAKAMOTOS)” à côté du formulaire d'inscription, avec les mentions “Up to 20% trade rebates” et “Up to $19,800 new user bonus”.",
    },
    {
      topic: "referral",
      q: "Quelle est la différence entre Binance Referral Pro et Referral Lite ?",
      a: "Ce sont deux modes distincts, et un nouvel utilisateur ne peut relever que de l'un d'eux. Avec Referral Pro, le parrain touche une commission sur vos frais de trading et peut vous en reverser une partie sous forme de remise. Avec Referral Lite, parrain et filleul reçoivent des bons de remise sur les frais de trading pour l'accomplissement de petites tâches liées au premier achat et au premier trade. NAKAMOTOS partage les frais avec vous : il relève donc du côté Pro, et les bons Lite ne s'appliquent pas.",
    },
    {
      topic: "referral",
      q: "Existe-t-il un code de parrainage distinct pour Binance Futures ?",
      a: "Binance affiche un champ facultatif “Futures Referral ID” à l'ouverture d'un compte Futures. Il n'accepte que le code du parrain dont vous avez utilisé le code ou le lien pour vous inscrire – avec NAKAMOTOS, c'est donc de nouveau NAKAMOTOS –, si bien qu'un seul parrainage couvre le spot, la marge et les futures.",
    },
    {
      topic: "referral",
      q: "Peut-on modifier son code parrain Binance après coup ?",
      a: "Non. Binance indique qu'une fois la relation de parrainage établie, elle ne peut être ni modifiée ni supprimée. Seul un compte sans aucun parrainage peut en lier un : par la liaison standard, dans les 30 jours suivant l'inscription et avant son premier dépôt ou trade, ou, pour certains comptes existants, par la demande distincte Affiliate Rebind, soumise à ses propres conditions et sans garantie d'acceptation.",
    },
    {
      topic: "referral",
      q: "Le code de parrainage Binance fonctionne-t-il dans l'UE ?",
      a: "Plus maintenant. Selon les Referral Program Additional Notes de Binance, les utilisateurs inscrits dans un pays de l'Espace économique européen (EEE) n'ont plus le droit de participer au Binance Referral Program depuis le 1er juillet 2026. Ces mêmes notes excluent aussi les utilisateurs de Singapour, de Binance FZE (Dubaï) et de Binance Israel, les résidents du Japon en tant que filleuls, les utilisateurs basés en Turquie et les filleuls résidant à Hong Kong, et ne prévoient aucune commission de parrainage pour les utilisateurs basés au Royaume-Uni.",
    },
    {
      topic: "signup",
      q: "Peut-on s'inscrire sur Binance avec Google, Apple ou Telegram ?",
      a: "Oui. En plus de l'adresse e-mail ou du numéro de téléphone, la page d'inscription de Binance propose “Continue with Google”, “Continue with Apple” et “Continue with Telegram”.",
    },
    {
      topic: "signup",
      q: "Quelles sont les exigences pour le mot de passe Binance ?",
      a: "Un mot de passe Binance doit comporter au moins 8 caractères, dont une majuscule et un chiffre.",
    },
    {
      topic: "signup",
      q: "Combien de temps le code de vérification Binance est-il valable ?",
      a: "Le code à 6 chiffres que Binance envoie sur votre adresse e-mail ou votre téléphone lors de l'inscription reste valable 30 minutes.",
    },
    {
      topic: "signup",
      q: "Combien de temps prend la vérification d'identité (KYC) sur Binance ?",
      a: "Selon Binance, l'examen est généralement bouclé sous 48 heures, une fois votre document envoyé et la vérification faciale réussie.",
    },
    {
      topic: "signup",
      q: "Peut-on utiliser Binance sans KYC ?",
      a: "Non. Tous les nouveaux utilisateurs doivent être vérifiés avant de pouvoir utiliser les produits Binance, y compris les dépôts de cryptos et les trades. Les anciens comptes non vérifiés peuvent seulement effectuer des retraits.",
    },
    {
      topic: "bonus",
      q: "Quel est le bonus de bienvenue Binance pour les nouveaux utilisateurs ?",
      a: "Avec un code affilié comme NAKAMOTOS, il s'agit de l'Affiliate-Boosted Welcome Bonus de Binance, qui peut atteindre 19 800 USD en bons. Des tâches d'une valeur maximale de 100 USD apparaissent après l'inscription. Dans les 2 heures qui suivent la vérification d'identité, Binance ajoute sept paliers d'une valeur maximale de 19 700 USD ; chacun demande un dépôt net et un volume de trading sur 7 à 30 jours, de 100 USD et 3 000 USD pour le premier palier à 20 000 USD et 50 000 000 USD pour le dernier. Faites vérifier votre identité dans les 30 jours suivant l'inscription, sinon la seconde partie n'est pas attribuée.",
    },
    {
      topic: "bonus",
      q: "Peut-on retirer le bonus de bienvenue Binance ?",
      a: "Pas en espèces. Binance verse les récompenses sous forme de bons dans le Rewards Hub, pas sous forme de solde en argent. Le Rewards Hub indique à quoi sert chaque bon et quand il expire.",
    },
    {
      topic: "bonus",
      q: "Quels pays sont exclus des bons de bienvenue Binance ?",
      a: "Le bonus suppose un parrainage valide : il ne s'applique donc pas là où le programme de parrainage de Binance est fermé, comme dans l'EEE depuis le 1er juillet 2026. Pour les bons de bienvenue, les conditions de Binance excluent en outre notamment le Royaume-Uni, les États-Unis, le Canada, les Pays-Bas, la Croatie, la Norvège, l'Islande, le Liechtenstein, la Serbie, l'Albanie, la Russie, le Japon, Singapour et Hong Kong. La liste complète figure dans l'article d'aide de Binance consacré aux récompenses de bienvenue.",
    },
    {
      topic: "fees",
      q: "Quelle est la réduction BNB sur les frais Binance ?",
      a: "En payant les frais en BNB, vous obtenez 25 % de réduction sur les frais spot (0,075 % au lieu de 0,10 % pour les utilisateurs classiques) et 10 % sur les frais des futures USDⓈ-M, soit 0,018 % maker et 0,045 % taker.",
    },
    {
      topic: "fees",
      q: "Quel est le levier maximal sur Binance ?",
      a: "Jusqu'à 150x sur les contrats perpétuels USDⓈ-M BTCUSDT et ETHUSDT pour des positions allant jusqu'à 300 000 USDT, et jusqu'à 125x sur le contrat perpétuel BTCUSD à marge en crypto. Les comptes futures de moins de 30 jours ne peuvent pas dépasser 20x. Un effet de levier élevé augmente fortement le risque de liquidation.",
    },
    {
      topic: "fees",
      q: "Quels sont les frais des futures COIN-M sur Binance ?",
      a: "Les utilisateurs classiques paient 0,02 % maker et 0,05 % taker sur les futures COIN-M, soit les mêmes taux que sur les contrats USDⓈ-M à marge en USDT.",
    },
    {
      topic: "safety",
      q: "Binance est-elle disponible aux États-Unis ?",
      a: "Non. Binance place les États-Unis sur sa liste des pays interdits, avec le Canada et les Pays-Bas.",
    },
    {
      topic: "safety",
      q: "Qu'est-ce que le fonds SAFU de Binance ?",
      a: "Le SAFU (Secure Asset Fund for Users) est un fonds créé par Binance pour protéger les actifs des utilisateurs dans les cas extrêmes. Selon Binance, il détenait en février 2026 des actifs crypto d'une valeur d'environ 1 milliard de dollars et il est réapprovisionné s'il passe sous les 800 millions de dollars.",
    },
    {
      topic: "safety",
      q: "Comment vérifier la preuve de réserves de Binance ?",
      a: "Binance publie une preuve de réserves sur sa page dédiée et permet aux utilisateurs connectés de vérifier que leur propre solde y est inclus.",
    },
    {
      topic: "referral",
      q: "NAKAMOTOS est-il le meilleur code de parrainage Binance ?",
      a: "Les codes diffèrent par la part des frais de trading que leur titulaire reverse et par la présence ou non d'une offre de bienvenue affiliée. NAKAMOTOS vous rend jusqu'à 20 % de vos frais de trading, comme l'affiche sa page d'inscription (“Up to 20% trade rebates”), et donne accès au bonus de bienvenue jusqu'à 19 800 USD. Ouvrez la page d'inscription d'un code et lisez ce qu'elle affiche avant de vous inscrire, et ne vous fiez pas à une page qui promet plus que ce qu'affiche la page d'inscription.",
    },
    {
      topic: "referral",
      q: "Quelle part de mes frais me rend NAKAMOTOS ?",
      a: "Jusqu'à 20 %, comme l'affiche la page d'inscription de Binance pour ce code (“Up to 20% trade rebates”). Ne vous fiez pas à une page qui promet plus que ce qu'affiche la page d'inscription.",
    },
    {
      topic: "referral",
      q: "NAKAMOTOS est-il un code de parrainage Binance officiel ?",
      a: "NAKAMOTOS est un véritable code affilié Binance : la page d'inscription de Binance elle-même nomme son titulaire, “Son of Nakamoto (Code: NAKAMOTOS)”. Ce site est indépendant et n'est pas exploité par Binance. NAKAMOTOS est notre code : Binance nous verse donc une commission sur vos frais de trading, sans aucun coût supplémentaire pour vous.",
    },
  ],
};
