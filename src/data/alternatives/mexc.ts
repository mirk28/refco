import type { AlternativesInfo } from "../types";

/**
 * Products and countries checked against mexc.com on 2026-12-24 (global site, logged out). The help-centre search for options
 * and the article on account types were last read on 2026-11-16.
 * Everything else restates facts from `../exchanges/mexc.ts`.
 */
export const mexc: AlternativesInfo = {
  role: "Zero maker fees, up to 500x",
  pick: "MEXC has the lowest standard fees (0% maker) and the highest leverage (up to 500x on BTCUSDT) of the seven exchanges on this site, but no tier-one licence and faces a US order that takes effect on 9 January 2027",
  pitch:
    "MEXC competes on price: no maker fee on spot and on most futures contracts, 0.02% taker on ETHUSDT futures and up to 500x on BTCUSDT and ETHUSDT. It lists 1,224 spot pairs and 1,157 futures contracts – and states itself that it holds no tier-one licence and no MiCA authorisation. From 9 January 2027 a US order prohibits US financial institutions from transfers involving MEXC Global.",
  chooseIf: [
    "You trade often and fees are your biggest cost – makers pay 0% on spot and on most futures contracts",
    "You hunt new listings: 1,224 spot pairs and 1,157 futures contracts",
    "You registered without a referral code – MEXC lets you link a referrer yourself within 30 days",
  ],
  thinkTwiceIf: [
    "Regulation matters to you – MEXC states that it has no tier-one licence and no MiCA authorisation, and the US authority FinCEN has named MEXC Global a primary money laundering concern",
    "You live in the United States, the United Kingdom, Canada, France, the Netherlands, Singapore or Hong Kong – all are prohibited jurisdictions in MEXC's User Agreement",
    "You count on the bonuses – they cannot be withdrawn and are forfeited if you move funds out of the Futures account early",
  ],
  intro:
    "MEXC attracts traders with zero maker fees, up to 500x leverage and a very long list of markets. People look for a MEXC alternative mainly for regulatory reasons – MEXC states that it holds no tier-one licence and no MiCA authorisation, and a US order against it takes effect on 9 January 2027 –, because it has left the Netherlands, is winding down in France and is closed to the United States, the United Kingdom and Canada, or because they need products MEXC does not show on its site, such as options or spot margin. This page compares the six closest alternatives with MEXC, using figures from the exchanges' own sites.",
  reasons: [
    {
      title: "No tier-one licence",
      text: "The contracting entity is MEXC (Comoros) Ltd, registered in the Union of Comoros. MEXC names no licence on its own pages, states that it has no tier-one licence and no MiCA authorisation, and notes in its own guide that it appears in ESMA's interim register of non-compliant entities.",
    },
    {
      title: "A US order takes effect on 9 January 2027",
      text: "On 6 November 2026 FinCEN, the financial-crime authority of the US Treasury, named MEXC Global a primary money laundering concern in connection with Russian illicit finance. From 9 January 2027 US financial institutions may neither send funds to it nor receive funds from it, crypto included. MEXC says that it is operating normally and that user assets are secure.",
    },
    {
      title: "MEXC has left the Netherlands and is leaving France",
      text: "The User Agreement (updated 9 December 2026) names France and the Netherlands as prohibited. The final offboarding date for the Netherlands was 16 November 2026; in France MEXC is winding down in batches until 5 March 2027.",
    },
    {
      title: "Closed to the US, the UK and Canada",
      text: "The United States, the United Kingdom, Canada, Singapore, Hong Kong, Malaysia, mainland China, Russia, Belarus and Kazakhstan are prohibited jurisdictions as well.",
    },
    {
      title: "Verification is needed in practice",
      text: "MEXC states that not completing KYC may affect your access to deposits, withdrawals and trading, and its rewards require at least Primary KYC.",
    },
    {
      title: "Bonuses with strings attached",
      text: "Bonuses cannot be withdrawn – only the profit made with them – and moving funds out of the Futures account before a bonus is used up forfeits the whole bonus.",
    },
    {
      title: "Products we did not find",
      text: "On 24 December 2026 the menus of MEXC's own site listed no options trading, no spot margin and no self-custody wallet.",
    },
  ],
  stayIf: [
    "Fees decide for you: 0% maker and 0.02% taker on ETHUSDT futures, 0% / 0.05% on BTC/USDT spot",
    "You trade new and small tokens early – 1,224 spot pairs and 1,157 futures contracts",
    "You accept an offshore venue and keep only trading capital there",
  ],
  faqs: [
    {
      q: "Is MEXC leaving France and the Netherlands?",
      a: "Yes. MEXC's User Agreement (updated 9 December 2026) names both as prohibited jurisdictions. For the Netherlands the final offboarding date was 16 November 2026; in France it is winding down in batches between 28 October 2026 and 5 March 2027, and registrations are already closed.",
    },
    {
      q: "Does MEXC serve the EU?",
      a: "MEXC's own pages do not agree. Its User Agreement prohibits France and the Netherlands, and its article on restricted countries calls the other EU and EEA countries not prohibited – while stating that MEXC has no MiCA authorisation and is listed in ESMA's interim register of non-compliant entities. Two newer MEXC articles, of 22 October and 7 November 2026, say that MEXC does not serve the EEA. Anyone in the EEA who wants a platform authorised under MiCA has to look at the alternatives.",
    },
    {
      q: "Does MEXC offer options or spot margin trading?",
      a: "We found neither on MEXC's own site. On 24 December 2026 its menus listed neither product; on 16 November 2026 its help centre returned no results for options, and the account types it described were Spot, Futures, Fiat and Copy Trade. MEXC's derivatives are USDT-margined and coin-margined futures.",
    },
  ],
  reserves: "USDT 130%, USDC 134%, BTC 411%, ETH 111% (snapshot of 9 December 2026)",
  fund: "Guardian Fund of $100 million and 2,000 BTC, plus a futures insurance fund",
  features: {
    copyTrading: { has: true, note: "Futures copy trading with a separate Copy Trade account" },
    tradingBots: { has: true, note: "Futures grid bot, plus spot grid and DCA bots" },
    options: { has: null, note: "" },
    demoTrading: { has: true, note: "Futures demo trading on live market data" },
    margin: { has: null, note: "" },
    p2p: { has: true, note: "Zero-fee P2P for USDT, BTC, ETH and other coins" },
    fiat: { has: true, note: "Visa and Mastercard cards, bank transfer and Apple Pay" },
    earn: { has: true, note: "Flexible and fixed savings and On-Chain Earn" },
    launchpad: { has: true, note: "Launchpad token subscriptions" },
    web3Wallet: { has: null, note: "" },
    card: { has: true, note: "MEXC Global Card, a crypto payment card; the APAC Card ended on 11 November 2026" },
  },
  countries: {
    us: { status: "restricted" },
    uk: { status: "restricted" },
    ca: { status: "restricted" },
    de: { status: "partial", note: "not on the prohibited list, but MEXC has no MiCA authorisation and says in a newer article that it does not serve the EU/EEA" },
    fr: { status: "restricted", note: "winding down until 5 March 2027" },
    nl: { status: "restricted", note: "final offboarding on 16 November 2026" },
    es: { status: "partial", note: "not on the prohibited list, but MEXC has no MiCA authorisation and says in a newer article that it does not serve the EU/EEA" },
    it: { status: "partial", note: "not on the prohibited list, but MEXC has no MiCA authorisation and says in a newer article that it does not serve the EU/EEA" },
    au: { status: "partial", note: "not on the prohibited list; 500x leverage is not offered" },
    jp: { status: "partial", note: "not prohibited, but MEXC lists Japan as limited – its app is not in Japanese app stores" },
    sg: { status: "restricted" },
    hk: { status: "restricted" },
    in: { status: "partial", note: "not prohibited, but MEXC lists India as limited – its app is not listed there" },
    ae: { status: "open" },
  },
  regional:
    "In Brazil MEXC's services are provided by MEXC Brasil, a local company of the group that offers no futures (MEXC notice of 16 December 2026).",
  mica: "",
  sources: [
    { label: "MEXC: Copy trading", url: "https://www.mexc.com/futures/copyTrade/home" },
    { label: "MEXC: Futures grid bot", url: "https://www.mexc.com/futures/trading-bots/grid" },
    { label: "MEXC: Futures demo trading", url: "https://www.mexc.com/support/article/mexc-futures-demo-trading-395243119875185664" },
    { label: "MEXC: Account types explained", url: "https://www.mexc.com/support/article/mexc-account-types-explained-468775038747179008" },
    { label: "MEXC: P2P trading", url: "https://www.mexc.com/buy-crypto/p2p" },
    { label: "MEXC: Buying crypto by card or bank transfer", url: "https://www.mexc.com/buy-crypto" },
    { label: "MEXC: Earn", url: "https://www.mexc.com/earn" },
    { label: "MEXC: Launchpad", url: "https://www.mexc.com/launchpad" },
    { label: "MEXC: Understanding the MEXC Card", url: "https://www.mexc.com/support/article/understanding-the-mexc-card-446453561133852672" },
    { label: "MEXC: Service wind-down in France", url: "https://www.mexc.com/support/article/mexc-france-service-wind-down-493960039776252928" },
    { label: "MEXC: Service changes in Brazil", url: "https://www.mexc.com/announcements/article/mexc-brazil-17827791540381" },
    { label: "MEXC: End of the APAC Card", url: "https://www.mexc.com/announcements/article/mexc-apac-card-service-discontinuation-notice-17827791539730" },
    { label: "MEXC Learn: MEXC vs HTX (EEA, 22 October 2026)", url: "https://www.mexc.com/learn/article/mexc-vs-htx-formerly-huobi-who-shows-you-their-reserves-and-who-still-charges-0-20-on-every-spot-trade/1" },
    { label: "MEXC Learn: Looking for MEXC alternatives", url: "https://www.mexc.com/learn/article/looking-for-mexc-alternatives-three-reasons-to-switch-and-336-reasons-to-stay/1" },
  ],
};
