import type { AlternativesText } from "../../../types";

export const gate: AlternativesText = {
  role: "Malawak na pagpipilian ng altcoin",
  pick: "Ang Gate ay may mahigit 5,500 nakalistang asset ayon sa sarili nitong bilang at leverage na hanggang 200x sa BTCUSDT perpetual contract",
  pitch:
    "Mahigit 5,500 digital asset ang nakalista sa Gate ayon sa sarili nitong bilang, at nag-aalok ito ng leverage na hanggang 200x sa BTCUSDT perpetual contract sa 0.02% maker / 0.05% taker. Sa link namin, bumabalik sa iyo ang bahagi ng trading fees mo sa loob ng isang taon (10% hanggang Disyembre 31, 2026, pagkatapos ay ang rate na makikita sa account mo), at naglalathala ang Gate ng proof of reserves mula pa noong 2020.",
  chooseIf: [
    "Nagte-trade ka ng altcoin at gusto mo ng mahabang listahan ng mga token at ng altcoin futures sa iisang lugar",
    "Gusto mong maibalik ang bahagi ng trading fees mo – sa link namin, sa loob ng isang taon",
    "Mahalaga sa iyo ang mahabang kasaysayan: itinatag noong 2013, may proof of reserves mula 2020 at 114% sa pinakabagong batch",
  ],
  thinkTwiceIf: [
    "Nakatira ka sa bansang hindi saklaw ng global site – kabilang sa listahan ang US, UK, Canada, Germany, France, Spain at Netherlands, at mas kaunti ang produkto sa mga regional site ng Gate na nagsisilbi sa ilan sa mga ito",
    "Posibleng makalimutan mo ang referral link – walang dokumentadong paraan ang Gate para magdagdag ng code sa ibang pagkakataon",
    "Pangunahin kang nagte-trade ng maliliit na token gamit ang leverage – mataas ang panganib sa volatility at liquidity ng mga ito",
  ],
  intro:
    "Kilala bilang Gate.io hanggang 2025, ang Gate ay may mahigit 5,500 nakalistang digital asset ayon sa sarili nitong bilang at tumatakbo na mula pa noong 2013. Naghahanap ang mga tao ng mga alternatibo sa Gate pangunahin dahil sarado ang global site sa mahabang listahan ng mga bansa, dahil mas kaunti ang produkto sa mga regional site ng Gate, o dahil mas gusto nila ng mas simpleng platform na mas kaunti ang market. Inihahambing ng pahinang ito ang anim na pinakamalapit na alternatibo sa Gate, gamit ang mga numero mula sa sariling website ng mga exchange.",
  reasons: [
    {
      title: "Hindi saklaw ng global site ang maraming bansa",
      text: "Pinangangalanan ng User Agreement ng Gate (na-update noong Hulyo 22, 2026) ang 36 restricted na lokasyon, kabilang ang United States, United Kingdom, Canada, Germany, France, Spain, Netherlands, Austria, India, Japan, Singapore, Hong Kong, South Korea at United Arab Emirates – at sinasabi nitong hindi pa kumpleto ang listahan.",
    },
    {
      title: "Mas kaunti ang alok ng mga regional site",
      text: "Mga hiwalay na platform ng Gate ang nagsisilbi sa mga residente ng EEA (European Economic Area), US, UK, Australia at Dubai. Nang suriin namin, spot, convert, OTC, staking at isang crypto card ang ipinakita ng Gate EU, at spot, convert at OTC naman ang sa Gate UK.",
    },
    {
      title: "Hindi tumatawid sa ibang site ang referral",
      text: "Hindi sinusuportahan ng Gate ang imbitasyon sa pagitan ng magkakaibang site: hindi nadadala sa regional site ng Gate ang referral na ginawa sa global site. Sa EEA, sa spot trading lang binabayaran ang komisyon.",
    },
    {
      title: "Walang paraan para magdagdag ng referral code sa ibang pagkakataon",
      text: "Walang inilalathalang paraan ang Gate para magdagdag ng referral code sa account na mayroon na, at nagbababala ang sarili nitong gabay na baka hindi maitala ang referral kung mag-sign up ka nang walang link.",
    },
    {
      title: "Mapanganib ang maliliit na token",
      text: "Sa mahigit 5,500 asset, maliit ang maraming market. Mataas ang panganib sa volatility at liquidity ng maliliit na token sa Gate, lalo na kapag may leverage ang trade.",
    },
    {
      title: "Maikling palugit para sa mga bagong account",
      text: "Dapat matapos ang mga newbie task sa loob ng 15 araw mula sa pag-sign up, at limitado sa 20x na leverage ang mga bagong futures account sa unang tatlong araw nila.",
    },
  ],
  stayIf: [
    "Nagte-trade ka ng mga token na hindi nakalista sa mga alternatibo",
    "Nasa unang taon ka pa – tumatagal nang isang taon ang fee rebate mula sa Super Commission",
    "Nagbabayad ka ng spot fees gamit ang GT, na nagpapababa sa standard fee mula 0.10% tungo sa 0.09%",
  ],
  faqs: [
    {
      q: "Pareho ba ang Gate.io at Gate?",
      a: "Oo. Lumipat ang Gate.io sa international domain na gate.com noong Mayo 2025; iisang exchange ito, na itinatag noong 2013. Kaya ang sinumang naghahanap ng mga alternatibo sa Gate.io ay naghahanap din ng mga alternatibo sa Gate.",
    },
    {
      q: "Available ba ang Gate sa US?",
      a: "Hindi sa global site: nakalista ang United States bilang restricted na lokasyon sa User Agreement, at hindi pinapayagan ang mga US person. Ang Gate US, Inc. (gate.com/en-us) ang nagsisilbi sa mga residente ng US; may hawak itong mga money-transmitter license ng mga estado, at wala itong operasyon sa New York, Texas, Washington, North Carolina, Louisiana, Alaska at US Virgin Islands.",
    },
    {
      q: "May lisensya ba ang Gate sa ilalim ng MiCA?",
      a: "Oo, para sa European platform nito. Awtorisado ng Malta Financial Services Authority ang Gate Technology Ltd sa Malta bilang crypto-asset service provider sa ilalim ng MiCA, at sa gate.com/en-eu nito pinagsisilbihan ang mga residente ng EEA. Hiwalay ito sa global site, at doon, sa spot trading lang binabayaran ang komisyon sa referral.",
    },
  ],
  reserves: "114% sa 493 asset (batch noong Disyembre 22, 2026)",
  fund: "SAFU fund ng Gate na $500 milyon (noong Agosto 8, 2025)",
  featureNotes: {
    copyTrading: "Copy trading sa futures, at may mga tab din para sa CFD at stock",
    tradingBots: "Spot at futures grid, DCA, margin grid, rebalance at arbitrage bot",
    options: "Options sa 12 underlying asset gaya ng BTC, ETH at SOL",
    demoTrading: "Demo trading gamit ang virtual na pondo sa testnet.gate.com",
    margin: "Isolated at cross margin",
    p2p: "P2P Express para sa USDT, USDC, BTC at DOGE",
    fiat: "Card, bank transfer, Apple Pay, Google Pay, PIX at PromptPay",
    earn: "Simple Earn, staking, dual investment at auto-invest",
    launchpad: "Launchpad, Launchpool at CandyDrop",
    web3Wallet: "Gate Wallet, self-custody, bilang app at Chrome extension",
    card: "Gate Card sa Visa o Mastercard, sa mga bansang hindi restricted lang",
  },
  countryNotes: {
    us: "Gate US, maliban sa New York, Texas at limang iba pang hurisdiksyon",
    uk: "Gate UK, spot, convert at OTC lang",
    de: "Gate EU",
    fr: "Gate EU",
    nl: "Gate EU",
    es: "Gate EU",
    it: "Gate EU",
    au: "Gate Australia",
    jp: "Gate Japan, hiwalay na kumpanya; walang trading service na makikita sa site nito",
    ae: "Gate Dubai",
  },
  regional:
    "May hiwalay na platform ang Gate para sa ilang rehiyon: Gate EU (Gate Technology Ltd, Malta, awtorisado ng MFSA sa ilalim ng MiCA at may passporting sa buong EEA), Gate US (Gate US, Inc., mga money-transmitter license ng mga estado; wala sa New York, Texas, Washington, North Carolina, Louisiana, Alaska at US Virgin Islands), Gate UK (spot, convert at OTC), Gate Australia (rehistrado sa AUSTRAC) at Gate Dubai (Gate Technology FZE, lisensyado ng VARA). Hiwalay na kumpanya ang Gate Japan, at walang trading service sa site nito nang suriin namin. Mas kaunti ang produkto sa mga regional site kaysa sa global site, at hindi nadadala ang referral mula sa isang site papunta sa iba.",
  mica: "Gate Technology Ltd, Malta, awtorisado ng MFSA",
  sourceLabels: [
    "Gate: Copy trading",
    "Gate: Mga trading bot",
    "Gate: Options",
    "Gate: Demo trading (testnet)",
    "Gate: Margin trading",
    "Gate: P2P Express",
    "Gate: Pagbili ng crypto gamit ang card o bank transfer",
    "Gate: Earn",
    "Gate: Launchpad",
    "Gate Wallet",
    "Gate: Gate Card",
    "Gate: SAFU fund para sa seguridad ng asset ng mga user",
    "Gate EU",
    "Gate US: Mga lisensya",
    "Gate UK",
    "Gate Australia",
    "Gate Dubai",
    "Gate Japan",
  ],
};
