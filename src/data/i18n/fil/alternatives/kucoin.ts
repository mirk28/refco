import type { AlternativesText } from "../../../types";

export const kucoin: AlternativesText = {
  role: "Libreng trading bot",
  pick: "Ang KuCoin ay may libreng trading bot, pero ipinagbabawal ng batas ng EU ang mga transaction dito",
  pitch:
    "Mahigit 1,000 token ang nakalista sa KuCoin, at pinadadali nito ang automated trading: walang bayad ang mga trading bot nito bukod sa trading fee. Sa futures, 0.02% maker / 0.06% taker ang fees at may leverage na hanggang 125x sa BTCUSDT perpetual contract, at tumatagal nang 365 araw ang referral. Hindi ito magagamit ng mga residente ng EU: mula Disyembre 18, 2026, ipinagbabawal ng batas ng EU ang mga transaction sa KuCoin Global.",
  chooseIf: [
    "Gusto mong gawing automated ang trading mo – libreng gamitin ang mga bot ng KuCoin",
    "Naghahanap ka ng mga altcoin: mahigit 1,000 nakalistang token at 1,300+ trading pair",
    "Baka nakaligtaan mo ang referral code – may request na “Link Referrer” sa help center ng KuCoin",
  ],
  thinkTwiceIf: [
    "Nakatira ka sa EU, kung saan ipinagbabawal ang mga transaction sa KuCoin Global mula Disyembre 18, 2026, o sa United States, Singapore, Hong Kong o mga probinsya ng Canada na Ontario at British Columbia",
    "Nagte-trade ka ng maliliit na token – tumataas sa 0.20% at 0.30% ang spot fees para sa mga Class B at Class C token",
    "Gusto mo ng options – isinara ng KuCoin ang options trading nito noong Enero 15, 2026",
  ],
  intro:
    "Kilala ang KuCoin sa libreng trading bot at sa mahabang listahan ng mga altcoin. Naghahanap ng mga alternatibo sa KuCoin ang mga trader pangunahin dahil ipinagbabawal ng batas ng EU ang mga transaction sa KuCoin Global mula Disyembre 18, 2026, dahil isinara nito ang mga account ng mga user sa US noong Enero 2025, dahil restricted ang Singapore, Hong Kong at ilang bahagi ng Canada, o dahil gusto nila ng futures market na mas malaki kaysa sa KuCoin. Inihahambing ng page na ito ang anim na pinakamalapit na alternatibo sa KuCoin, gamit ang mga numero mula sa sariling website ng mga exchange.",
  reasons: [
    {
      title: "Ipinagbawal ng EU ang mga transaction sa KuCoin",
      text: "Inilagay ng Council Regulation (EU) 2026/2846 ang KuCoin (Peken Global Limited) sa listahan ng EU sa ilalim ng sanctions laban sa Russia simula Disyembre 18, 2026. Ayon sa KuCoin, hindi na puwedeng gumawa ng transaction sa KuCoin Global ang mga user sa EU, kasama ang deposit at withdrawal; hanggang Enero 7, 2027, pinapayagan ang mga transaction na kailangan para tapusin ang ugnayan. Itinatanggi ng KuCoin ang paratang at kukuwestiyunin nito ang desisyon.",
    },
    {
      title: "Umalis ang KuCoin sa United States",
      text: "Noong Enero 27, 2025, inanunsyo ng KuCoin ang kasunduan nito sa US Department of Justice; naisara na nito ang mga account ng mga user sa US simula Enero 23, 2025. Restricted na lokasyon sa Terms of Use ng KuCoin ang United States, kasama ang mga teritoryo nito.",
    },
    {
      title: "Iba pang restricted na bansa",
      text: "Nakalista rin sa Terms of Use (na-update noong Oktubre 29, 2026) ang Singapore, mainland China at Hong Kong, Malaysia, Kazakhstan, Uzbekistan, Russia, Belarus, France, Netherlands at ang mga probinsya ng Canada na Ontario at British Columbia.",
    },
    {
      title: "Mas maliit na futures market",
      text: "Mas mababa ang futures volume ng KuCoin kaysa sa limang nangungunang exchange sa derivatives ranking ng CoinMarketCap. Hindi namin sinukat ang spread o ang lalim ng order book.",
    },
    {
      title: "Mas mataas na fees sa maliliit na token",
      text: "Para lang sa mga Class A token ang standard spot rate na 0.10%. Sa mga Class B token, 0.20% ang fee, at 0.30% sa mga Class C token; 0.06% naman ang binabayaran ng mga taker sa futures.",
    },
    {
      title: "Wala nang options",
      text: "Inanunsyo ng KuCoin noong Disyembre 24, 2025, na ititigil nito ang options trading service nito; isinara ang mga entry point sa web at app noong Enero 15, 2026.",
    },
    {
      title: "Ang hack noong 2020",
      text: "Noong 2020, humigit-kumulang $285 milyon ang naapektuhan ng isang hack. Ayon sa KuCoin, ito at ang insurance fund nito ang sumagot sa humigit-kumulang $45.55 milyong hindi na nabawi, at walang user na nalugi.",
    },
  ],
  stayIf: [
    "Ginagamit mo ang mga libreng trading bot ng KuCoin at nagagawa ng mga ito ang kailangan mo",
    "May hawak kang KCS – kapag KCS ang ipinambayad mo, may 20% diskwento ka sa spot at margin fees",
    "Nakatira ka sa labas ng EU, sa isang bansang hindi restricted sa KuCoin – ayon sa KuCoin, walang nagbabago para sa iyo",
  ],
  faqs: [
    {
      q: "Puwede pa bang mag-trade sa KuCoin ang mga user sa US?",
      a: "Hindi. Restricted na lokasyon sa Terms of Use ng KuCoin ang United States, kasama ang mga teritoryo nito, at isinara ng KuCoin ang mga account ng mga user sa US simula Enero 23, 2025. Makikita sa table ng mga bansa sa page na ito kung paano tinatrato ng mga alternatibo ang United States.",
    },
    {
      q: "May options trading pa ba ang KuCoin?",
      a: "Hindi na. Inanunsyo ng KuCoin noong Disyembre 24, 2025, na ititigil nito ang options trading service nito, at isinara ang mga entry point sa web at app noong Enero 15, 2026.",
    },
    {
      q: "Pareho ba ang KuCoin EU at ang KuCoin?",
      a: "Hindi. Hiwalay na kumpanya ang KuCoin EU Exchange GmbH sa Vienna, na may lisensya sa ilalim ng MiCAR at sariling site, ang kucoin.eu. Wala itong trading at hindi ito tumatanggap ng bagong customer mula Pebrero 4, 2026, at pinagbawalan ito ng Financial Market Authority (FMA) ng Austria na ipagpatuloy ang negosyo nito. Puwede pang i-withdraw ang mga asset. Para sa KuCoin Global ang pagbabawal ng EU sa mga transaction, hindi para sa KuCoin EU.",
    },
    {
      q: "Aling mga bansa ang apektado ng pagbabawal ng EU sa KuCoin?",
      a: "Lahat ng miyembrong bansa ng EU. Umiiral ang pagbabawal mula Disyembre 18, 2026, at sakop din nito ang mga mamamayan ng EU at mga kumpanya ng EU sa ibang lugar. Ayon sa KuCoin, walang nagbabago para sa mga user sa labas ng EU, pero nananatiling restricted sa Terms of Use nito ang Singapore, Hong Kong, United States at ilan pang bansa.",
    },
  ],
  reserves: "BTC 118%, ETH 117%, USDT 108%, USDC 136% (data noong Nobyembre 30, 2026)",
  fund: "",
  featureNotes: {
    copyTrading: "Copy trading sa futures, sa mga USDT perpetual contract",
    tradingBots: "Libreng bot, kasama ang spot grid at DCA",
    options: "Isinara ang options trading noong Enero 15, 2026",
    demoTrading: "",
    margin: "Spot margin, 10x sa BTC/USDT",
    p2p: "P2P marketplace para bumili ng USDT gamit ang lokal na currency",
    fiat: "Visa at Mastercard na card, Apple Pay at bank transfer",
    earn: "KuCoin Earn, kasama ang flexible savings at dual investment",
    launchpad: "Mga token sale sa Spotlight at GemPool",
    web3Wallet: "KuCoin Web3 Wallet, multi-chain at self-custody",
    card: "KuCard: Mastercard sa Australia; sa KuCoin EU, na suspendido ang trading, ang Visa card para sa EEA",
  },
  countryNotes: {
    ca: "restricted ang Ontario at British Columbia",
    de: "may pagbabawal ng EU sa mga transaction mula Disyembre 18, 2026",
    fr: "may pagbabawal ng EU sa mga transaction mula Disyembre 18, 2026",
    nl: "may pagbabawal ng EU sa mga transaction mula Disyembre 18, 2026",
    es: "may pagbabawal ng EU sa mga transaction mula Disyembre 18, 2026",
    it: "may pagbabawal ng EU sa mga transaction mula Disyembre 18, 2026",
    au: "KuCoin AU",
    ae: "pinagmulta ng regulator ng Dubai ang KuCoin noong Hunyo 2026 dahil sa operasyong walang lisensya",
  },
  regional:
    "May lisensya sa ilalim ng MiCAR ang KuCoin EU Exchange GmbH sa Vienna (kucoin.eu), pero wala na itong trading mula Pebrero 4, 2026, at pinagbawalan ito ng FMA ng Austria na ipagpatuloy ang negosyo nito. Ang KuCoin AU (Axis One Markets Pty Ltd, rehistrado sa AUSTRAC) ang para sa Australia, tumatakbo ang KuCoin Thailand sa kucoin.th, at may hiwalay na tuntunin ng KuCoin Brasil para sa mga residente ng Brazil.",
  mica: "KuCoin EU Exchange GmbH, Vienna – may lisensya, pero ipinagbawal ng FMA ng Austria ang negosyo nito (Disyembre 2026)",
  sourceLabels: [
    "KuCoin: Copy trading sa futures",
    "KuCoin: Mga trading bot (strategy trading)",
    "KuCoin: Abiso sa pagtigil ng options trading",
    "KuCoin: Margin trading",
    "KuCoin: P2P trading",
    "KuCoin: Pagbili ng crypto gamit ang card o bank transfer",
    "KuCoin: Earn",
    "KuCoin: Spotlight launchpad",
    "KuCoin: Web3 Wallet",
    "KuCoin: KuCard",
    "KuCoin EU: General Terms",
    "VARA: Abiso ng multa laban sa Peken Global Limited (KuCoin)",
    "KuCoin AU",
  ],
};
