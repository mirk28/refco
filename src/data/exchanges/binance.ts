import type { Exchange } from "../types";

/**
 * Facts checked against binance.com on 2026-12-19 (global site, no regional redirect; see factsChecked).
 * Code NAKAMOTOS since 2026-12-17: its sign-up page showed “Son of Nakamoto (Code: NAKAMOTOS)”, “Up to 20% trade rebates”
 * and “Up to $19,800 new user bonus” that day. Never state a Futures percentage, USDC as payout, a rebate above 20%,
 * or that 20% is the most Binance allows (no Binance page states a ceiling; checked 2026-12-19).
 * State the rebate only as "up to 20%", as the sign-up page does: never as a flat 20%, never split into Spot and Futures
 * (Marko, 2026-12-22). This holds for all 21 languages; the video transcript keeps the words spoken in the video.
 */
export const binance: Exchange = {
  slug: "binance",
  name: "Binance",
  homepage: "https://www.binance.com/",
  affiliateUrl: "https://www.binance.com/join?ref=NAKAMOTOS",
  referralCode: "NAKAMOTOS",
  factsChecked: "2026-12-19",
  pageUpdated: "2026-12-19",
  referral: {
    codeName: "Referral ID",
    whereShort: "“Referral ID (Optional)” field on the last step of registration",
    apply:
      "Enter it in the “Referral ID (Optional)” field on the last step of registration, or open the sign-up link on this page, which fills it in for you.",
    whereToEnter:
      "Binance asks for the referral code on the last step of registration – after you have confirmed your email address or phone number and set a password – both on the website and in the app. If you arrive through a referral link, Binance fills the code in for you and shows a green tick with “Linked” next to it. Otherwise type NAKAMOTOS into the “Referral ID (Optional)” field. The step is optional and can be skipped.",
    afterSignupShort: "Yes – within 30 days, before any deposit or trade",
    afterSignup:
      "Yes, under conditions. With Binance's standard binding you bind a missing referral code on its referral binding page (binance.com/en/activity/referral/bind-ref) if your account is less than 30 days old, has no deposit or trading activity, has no referral yet and is a main account, if your identity verification was not used on another account in the past 180 days, and if the account is not flagged for wash trading. Once a referral is linked, Binance states that it cannot be changed or removed. For some existing accounts without a referrer Binance describes a separate request, Affiliate Rebind: the affiliate starts it, Binance sets conditions of its own – among them less than 5,000 USD of trading volume in the past 90 days and 150,000 USD of volume within 30 days of the request – and does not guarantee approval. Trading that much costs fees and carries a real risk of loss, so it is never a reason to trade more.",
    inviteeReward:
      "NAKAMOTOS gives you back up to 20% of your trading fees: on 17 December 2026 Binance's sign-up page for the code showed “Son of Nakamoto (Code: NAKAMOTOS)” with “Up to 20% trade rebates”. Binance adds up the rebate every hour and pays it into your Spot account within about six hours of each trade that charged a fee. On top of that, NAKAMOTOS is an affiliate code with Binance's Affiliate-Boosted Welcome Bonus: tasks worth up to 100 USD right after registration and, once your identity is verified within 30 days, seven deposit-and-trading tiers worth up to 19,700 USD more – up to 19,800 USD in vouchers in total.",
    guide: [
      "Binance runs two referral modes, and a new user can only be in one of them. A fee-sharing link such as binance.com/join?ref=NAKAMOTOS – the one on this page – works on the Pro side: the referrer earns a commission on your trading fees and passes part of it back to you as a rebate. The other mode, Referral Lite, works with trading-fee rebate vouchers for small first purchases and trades; Binance does not issue those vouchers under a fee-sharing code such as NAKAMOTOS.",
      "One referral covers Spot, Margin and Futures. When you later open a Futures account, Binance shows a second, optional “Futures Referral ID” field. It only accepts a code from the same referrer who invited your main account: with NAKAMOTOS, enter NAKAMOTOS again or leave the field empty.",
      "Where you live matters. Since 1 July 2026, users registered in EEA countries can no longer take part in the Binance referral programme in any capacity. Binance's Referral Program Additional Notes also exclude Singapore residents, users of Binance FZE (its Dubai entity) and of Binance Israel, users residing in Japan as referred users, users based in Turkey and referred users resident in Hong Kong, and Binance has removed referral commissions for UK-based users. You can still open an account from the countries Binance serves, but the referral then has no effect.",
    ],
  },
  signup: {
    methods: ["an email address", "a phone number", "Google", "Apple", "Telegram"],
    steps: [
      {
        title: "Open the Binance registration page",
        text: "Use the sign-up button on this page. It opens Binance's registration page with the referral attached – Binance shows “Son of Nakamoto (Code: NAKAMOTOS)” next to the form.",
      },
      {
        title: "Enter your email address or phone number",
        text: "Or continue with Google, Apple or Telegram. Accept the Terms of Use and Privacy Notice to go on.",
      },
      {
        title: "Confirm the 6-digit code",
        text: "Binance sends a 6-digit verification code to your email or phone. It is valid for 30 minutes.",
      },
      {
        title: "Set a password",
        text: "At least 8 characters, including one uppercase letter and one number.",
      },
      {
        title: "Check the referral code",
        text: "On the last step the Referral ID should already be filled in, with a green tick and “Linked”. If the field is empty, enter NAKAMOTOS – or skip it if you do not want a referral.",
      },
      {
        title: "Verify your identity",
        text: "Binance then leads you to identity verification. Every new user has to complete it before depositing or trading.",
      },
    ],
    kycShort: "Mandatory for all products",
    kyc: "Yes. Binance requires every new user to complete identity verification (status “Verified”) before using any product – including crypto deposits and trades. You pick a document, upload it and pass a liveness check; Binance says the review is usually finished within 48 hours. Older accounts that never verified are limited to withdrawals.",
    documents: "Most users can verify with a passport, a national ID card or a driver's licence, followed by a liveness (face) check.",
    minAge: "18 years, or the age of majority where you live if that is higher (Binance Terms of Use)",
  },
  tasksChecked: "2026-12-19",
  welcomeTasks: [
    { task: "After registration: beginner tasks", reward: "Up to 100 USD" },
    { task: "After identity verification, tier 1: net deposit of 100 USD and 3,000 USD spot trading volume within 7 days", reward: "Up to 100 USD" },
    { task: "Tier 2: net deposit of 200 USD and 10,000 USD spot trading volume within 7 days", reward: "Up to 200 USD" },
    { task: "Tier 3: net deposit of 500 USD and 30,000 USD spot trading volume within 7 days", reward: "Up to 400 USD" },
    { task: "Tier 4: net deposit of 2,000 USD and 500,000 USD spot or futures trading volume within 14 days", reward: "Up to 1,000 USD" },
    { task: "Tier 5: net deposit of 5,000 USD and 5,000,000 USD spot or futures trading volume within 14 days", reward: "Up to 3,000 USD" },
    { task: "Tier 6: net deposit of 10,000 USD and 20,000,000 USD spot or futures trading volume within 30 days", reward: "Up to 5,000 USD" },
    { task: "Tier 7: net deposit of 20,000 USD and 50,000,000 USD spot or futures trading volume within 30 days", reward: "Up to 10,000 USD" },
  ],
  tokenDiscount:
    "Paying fees in BNB takes 25% off spot fees (0.075% instead of 0.10%) and 10% off USDⓈ-M futures fees (0.018% maker / 0.045% taker instead of 0.02% / 0.05%).",
  extraFees: [{ market: "COIN-M futures", maker: "0.02%", taker: "0.05%" }],
  sources: [
    { label: "Binance: How to register on the website (referral step)", url: "https://www.binance.com/en/support/faq/detail/08f314ad219e45fc9b7a27b67801a5c4" },
    { label: "Binance: How to register in the app", url: "https://www.binance.com/en/support/faq/detail/360042718372" },
    { label: "Binance: Binding a referral code after registration", url: "https://www.binance.com/en/support/faq/detail/6233094e540b4ea4ac50387d1518911b" },
    { label: "Binance: Affiliates Rebind feature (separate request for existing accounts)", url: "https://www.binance.com/en/support/faq/detail/185520b0cb3d43d2a1ab0d12ba223d35" },
    { label: "Binance: Referral Pro and Referral Lite modes", url: "https://www.binance.com/en/support/faq/detail/d10f95a5ac8847bdb6f422a26921745d" },
    { label: "Binance: Referral Program Additional Notes (regional restrictions)", url: "https://www.binance.com/en/support/faq/detail/d06a66559cdd4185aea360752405633e" },
    { label: "Binance: New-user welcome rewards (fee rebate vouchers)", url: "https://www.binance.com/en/support/faq/detail/cfb6e84202c54687b1b639228b56f59e" },
    { label: "Binance: Affiliate-Boosted Welcome Bonus (tasks and tiers)", url: "https://www.binance.com/en/events/welcomebonussignup" },
    { label: "Binance: Spot trading fee rates", url: "https://www.binance.com/en/fee/trading" },
    { label: "Binance: USDⓈ-M futures fee rates", url: "https://www.binance.com/en/fee/futureFee" },
    { label: "Binance: COIN-M futures fee rates", url: "https://www.binance.com/en/fee/deliveryFee" },
    { label: "Binance: Leverage and margin of USDⓈ-M futures", url: "https://www.binance.com/en/futures/trading-parameters/perpetual/leverage-margin" },
    { label: "Binance: Leverage limits for new futures accounts", url: "https://www.binance.com/en/support/faq/detail/360033162192" },
    { label: "Binance: Identity verification", url: "https://www.binance.com/en/support/faq/detail/360027287111" },
    { label: "Binance: Terms of Use", url: "https://www.binance.com/en/terms" },
    { label: "Binance: List of prohibited countries", url: "https://www.binance.com/en/about-legal/list-of-prohibited-countries" },
    { label: "Binance: Licences and registrations", url: "https://www.binance.com/en/about-legal/licenses" },
    { label: "Binance: Proof of reserves", url: "https://www.binance.com/en/proof-of-reserves" },
    { label: "Binance: SAFU fund", url: "https://www.binance.com/en/support/faq/detail/028799e730294ae4a9b382d60d350116" },
    { label: "Binance: About", url: "https://www.binance.com/en/about" },
  ],
  video: {
    // Made 2026-12-17 for the code NAKAMOTOS (son-of-nakamoto/binance-square/video, variant refco, Kokoro voice af_heart).
    // The TOPBINANCE video (/video/binance-referral-code-guide.*) was removed; a copy is in C:\projects\_backup\refco-topbinance-20261217.
    src: "/video/binance-referral-code-nakamotos-guide.mp4",
    poster: "/video/binance-referral-code-nakamotos-guide.jpg",
    captions: "/video/binance-referral-code-nakamotos-guide.en.vtt",
    title: "Binance referral code NAKAMOTOS: how to enter it and what it gives you",
    description:
      "Step-by-step video: where the Referral ID field is in Binance registration, what the code NAKAMOTOS gives you (up to 20% of your trading fees back and a welcome bonus of up to $19,800 in task vouchers), and three mistakes that cost you the referral.",
    duration: "PT1M59S",
    // Full ISO 8601 datetime with offset (Google flags a bare date: "missing a timezone"). Set to the time this version goes live.
    uploadDate: "2026-12-22T14:01:00+01:00",
    transcript: "A referral code on Binance only works if you enter it at the right moment. Here are the four steps, and then the three mistakes that make a code count for nothing. First, on binance.com, choose register and enter your email or phone number. Confirm it is you with the 6-digit code Binance sends. Choose a password with at least eight characters, a number and an uppercase letter. Now the final screen. Find the optional field called Referral ID and type NAKAMOTOS, spelled N-A-K-A-M-O-T-O-S. If you used the sign-up link on referral-code.org, the field is already filled in for you. So why use a code at all? First, NAKAMOTOS gives you back up to 20% of your trading fees. Second, it unlocks a welcome bonus of up to $19,800 in task vouchers, up to $100 after registration and the rest after identity verification. Third, one code covers spot, margin and futures, and it costs you nothing. Your fee rate stays the same. Mistake one. Depositing before the code is linked. After your first deposit or trade, a code can no longer be added. Mistake two. Typing a different code into the Futures Referral ID field. It only accepts the code from whoever referred your main account. Mistake three. Not checking your region. Since July 2026, users registered in EEA countries cannot take part in the referral programme. The code is NAKAMOTOS. The full rules and answers are on referral-code.org.",
  },
  // No guides block since 2026-12-17: the X posts and the YouTube video named the old code. Add one again when a NAKAMOTOS guide is live.
  feeDiscount: "",
  referralCovers: ["Spot", "Margin", "Futures"],
  bonusHeadline: "Up to 20% fee rebate plus up to 19,800 USD welcome bonus",
  titleOffer: "Up to 20%, Up to $19,800",
  // binance.com's page for the code (Marko, 2026-12-18), linked under the quick answer and in "Use the code".
  // urls: the language version Binance serves for each of our languages (its hreflang set, checked 2026-12-18).
  codePage: {
    top: ["Also on binance.com: the page for the ", "Binance referral code", " NAKAMOTOS."],
    inText: ["The rebate and the welcome bonus are also summed up on the ", "NAKAMOTOS page on binance.com", ", with a sign-up button that fills in the code."],
    urls: {
      en: { url: "https://www.binance.com/en/events/NAKAMOTOS", hreflang: "en" },
      es: { url: "https://www.binance.com/es/events/NAKAMOTOS", hreflang: "es" },
      pt: { url: "https://www.binance.com/pt-BR/events/NAKAMOTOS", hreflang: "pt-BR" },
      tr: { url: "https://www.binance.com/en-TR/events/NAKAMOTOS", hreflang: "en-TR" },
      de: { url: "https://www.binance.com/de/events/NAKAMOTOS", hreflang: "de" },
      hi: { url: "https://www.binance.com/en-IN/events/NAKAMOTOS", hreflang: "en-IN" },
      ur: { url: "https://www.binance.com/en/events/NAKAMOTOS", hreflang: "en" },
      ko: { url: "https://www.binance.com/en/events/NAKAMOTOS", hreflang: "en" },
      ar: { url: "https://www.binance.com/ar/events/NAKAMOTOS", hreflang: "ar" },
      vi: { url: "https://www.binance.com/vi/events/NAKAMOTOS", hreflang: "vi" },
      bn: { url: "https://www.binance.com/en-IN/events/NAKAMOTOS", hreflang: "en-IN" },
      id: { url: "https://www.binance.com/id/events/NAKAMOTOS", hreflang: "id" },
      uk: { url: "https://www.binance.com/uk-UA/events/NAKAMOTOS", hreflang: "uk-UA" },
      am: { url: "https://www.binance.com/en/events/NAKAMOTOS", hreflang: "en" },
      my: { url: "https://www.binance.com/en/events/NAKAMOTOS", hreflang: "en" },
      sw: { url: "https://www.binance.com/en/events/NAKAMOTOS", hreflang: "en" },
      fil: { url: "https://www.binance.com/en/events/NAKAMOTOS", hreflang: "en" },
      th: { url: "https://www.binance.com/en/events/NAKAMOTOS", hreflang: "en" },
      ru: { url: "https://www.binance.com/ru/events/NAKAMOTOS", hreflang: "ru" },
      fr: { url: "https://www.binance.com/fr/events/NAKAMOTOS", hreflang: "fr" },
      km: { url: "https://www.binance.com/en/events/NAKAMOTOS", hreflang: "en" },
    },
  },
  benefits: [
    "Up to 20% of your trading fees back, as Binance's sign-up page for the code shows",
    "Affiliate welcome bonus: tasks worth up to 100 USD after registration, then up to 19,700 USD more in seven tiers after identity verification within 30 days",
    "One referral covers Spot, Margin and Futures – no second code needed",
    "25% off spot fees and 10% off USDⓈ-M futures fees when you pay fees in BNB",
    "Binance's standard binding still takes the code up to 30 days after registration if you have not deposited or traded",
  ],
  benefitNote:
    "The welcome bonus is Binance's Affiliate-Boosted Welcome Bonus. It only applies to sign-ups through an approved affiliate's link such as NAKAMOTOS (checked 19 December 2026; on 17 December 2026 the sign-up page for NAKAMOTOS showed “Up to $19,800 new user bonus”). Binance pays the rewards as vouchers in the Rewards Hub. The tasks worth up to 19,700 USD are assigned within 2 hours of identity verification, and only if you verify within 30 days of registration. Each tier needs a net deposit and a trading volume within 7 to 30 days: the first tier 100 USD and 3,000 USD, the last tier, which the full amount requires, 20,000 USD and 50,000,000 USD. Binance gives these tasks to the first 1,000 new users per affiliate in each rolling 30-day period, may show different tasks per user and region, and can change the programme without notice. Where the referral programme does not apply, for example in the EEA, the bonus does not apply either.",
  feesUrl: "https://www.binance.com/en/fee/trading",
  brandColor: "#F0B90B",
  brandInk: "#1E2026",
  logo: "/logos/binance.svg",
  founded: "2017",
  headquarters: "Operated through ADGM-licensed entities in Abu Dhabi",
  regulation: "Regulated by the ADGM FSRA (Abu Dhabi); further licences and registrations incl. Dubai (VARA), Bahrain, Kazakhstan, Australia and Japan",
  users: "320M+ registered users (per Binance)",
  assets: "600+ cryptocurrencies",
  maxLeverage: "Up to 150x (BTCUSDT and ETHUSDT perpetuals)",
  spotFees: { maker: "0.10%", taker: "0.10%", entity: "binance.com" },
  futuresFees: { maker: "0.02%", taker: "0.05%", entity: "binance.com" },
  feeNote: "Higher VIP levels lower the rates further.",
  products: ["Spot", "Margin", "USDⓈ-M & COIN-M futures", "Options", "Copy trading", "Trading bots", "Earn & Launchpool"],
  market: { rank: 1, openInterestBn: 34.09, volume24hBn: 27.59, markets: 819 },
  tagline: "The largest derivatives market by open interest",
  quickAnswer:
    "The Binance referral code is NAKAMOTOS. It gives you back up to 20% of your trading fees and unlocks Binance's welcome bonus of up to 19,800 USD in vouchers: up to 100 USD after registration, the rest in deposit-and-trading tasks after identity verification. Enter it in the “Referral ID (Optional)” field on the last step of registration; the button on this page fills it in for you. Forgot it? Binance's standard binding takes it within 30 days, before any deposit or trade. EEA residents are excluded since 1 July 2026. Code checked on 17 December 2026. NAKAMOTOS is our code: Binance pays us a commission, at no extra cost to you.",
  about: [
    "Binance launched in July 2017 and, by its own account, became the largest crypto exchange in the world within 180 days. Today it reports more than 320 million registered users in over 180 countries and lists more than 600 cryptocurrencies. In derivatives it is the largest of the seven exchanges compared here: on our market-data date it held more open interest than the next three exchanges on CoinMarketCap's derivatives ranking combined. Open interest shows size, not trading costs – we did not measure spreads or slippage.",
    "One login gives access to spot and margin trading, USDⓈ-margined and coin-margined futures, options, trading bots and copy trading, plus Earn and Launchpool. Leverage on USDⓈ-M futures goes up to 150x on the BTCUSDT and ETHUSDT perpetuals for positions of up to 300,000 USDT; coin-margined contracts go up to 125x. New futures accounts cannot use more than 20x during their first 30 days.",
    "Binance.com is regulated by the Financial Services Regulatory Authority of Abu Dhabi Global Market (ADGM) through three licensed entities. Binance also lists licences and registrations in Dubai (VARA), Bahrain, Kazakhstan, Australia (AUSTRAC), India, Indonesia, Japan, New Zealand, Thailand, Mexico, El Salvador, Argentina, Brazil and South Africa. Binance publishes a proof of reserves and lets logged-in users check that their own balance is included, and its SAFU emergency fund held about US$1 billion as of February 2026.",
  ],
  highlights: [
    { title: "Largest derivatives market", text: "Rank 1 by open interest on CoinMarketCap's derivatives ranking." },
    { title: "Low futures fees", text: "0.02% maker / 0.05% taker on the standard tier, 10% less with BNB." },
    { title: "Everything in one app", text: "Futures, options, bots, copy trading and Earn under one account." },
  ],
  pros: [
    "The largest open interest on CoinMarketCap's derivatives ranking",
    "Competitive standard fees with an extra BNB discount",
    "A published proof of reserves and the SAFU fund of about US$1 billion",
    "A missing referral code can still be bound within 30 days by standard binding, before any deposit or trade",
  ],
  cons: [
    "Not available in the United States, Canada and the Netherlands",
    "Identity verification is required before you can deposit or trade",
    "New futures accounts are limited to 20x leverage for the first 30 days",
    "EEA residents have been excluded from the referral programme since July 2026",
  ],
  bestFor: ["Active futures traders who want the largest derivatives market", "Traders who want one platform for everything", "High-volume users who benefit from VIP tiers"],
  firstTrade: {
    heading: "Deposited but no rebate yet? Make your first trade",
    intro:
      "The NAKAMOTOS rebate is a share of the trading fees you pay. A deposit on its own pays no fee, so nothing comes back until your first trade – and many new users stop right after depositing.",
    steps: [
      { title: "Open Spot trading", text: "In the app tap Trade, on the website open Trade → Spot, and choose a pair such as BTC/USDT." },
      { title: "Place a small order", text: "Buy a small amount with a market or a limit order – as a regular user you pay the same 0.10% spot fee either way. The order form shows the smallest amount Binance accepts for the pair." },
      { title: "Pay the fee in BNB", text: "With BNB in your Spot wallet and BNB fee payment turned on, the spot fee is 25% lower – the NAKAMOTOS rebate comes on top." },
      { title: "Find the rebate", text: "Binance adds up the rebate every hour and pays it into your Spot account within about six hours of each trade that charged a fee; your trade history shows what each trade cost in fees." },
      { title: "Check the welcome tasks", text: "Open the Rewards Hub in the app: the welcome tasks must be completed within a set number of days, so look at them right after your first deposit." },
    ],
    note: "Only trade money you can afford to lose. The rebate lowers your fees; it does not protect you from price losses.",
  },
  signupTip:
    "Finish identity verification straight away: Binance does not let new accounts deposit or trade without it, and the welcome tiers worth up to 19,700 USD are only assigned if you verify within 30 days of registration.",
  safety:
    "Binance publishes a proof of reserves and lets logged-in users check that their own balance is included. Turn on two-factor authentication straight after sign-up – Binance recommends at least one 2FA method. The SAFU fund is meant to protect users in extreme cases. No centralised exchange is risk-free, so only keep funds there that you actively trade with.",
  restricted:
    "Binance's list of prohibited countries (updated 5 January 2026) names the United States, Canada, the Netherlands, Cuba, North Korea, Iran, Crimea and the so-called Donetsk and Luhansk People's Republics.",
  faqs: [
    {
      topic: "referral",
      q: "Is NAKAMOTOS a working Binance referral code?",
      a: "Yes. On 17 December 2026 the link binance.com/join?ref=NAKAMOTOS opened Binance's own registration page, which showed “Son of Nakamoto (Code: NAKAMOTOS)” next to the sign-up form together with “Up to 20% trade rebates” and “Up to $19,800 new user bonus”.",
    },
    {
      topic: "referral",
      q: "What is the difference between Binance Referral Pro and Referral Lite?",
      a: "They are two separate modes, and a new user can only be in one. In Referral Pro the referrer earns commission on your trading fees and may share part of it with you as a rebate. In Referral Lite both sides receive trading-fee rebate vouchers for completing small first-purchase and first-trade tasks. NAKAMOTOS shares fees with you, so it works on the Pro side and the Lite vouchers do not apply.",
    },
    {
      topic: "referral",
      q: "Is there a separate Binance Futures referral code?",
      a: "Binance shows an optional “Futures Referral ID” field when you open a Futures account. It only accepts a code from the same referrer whose code or link you used to register – with NAKAMOTOS, that is NAKAMOTOS again – so one referral covers Spot, Margin and Futures.",
    },
    {
      topic: "referral",
      q: "Can I change my Binance referral code later?",
      a: "No. Binance states that once the referral relationship has been established, it cannot be changed or removed. Only an account without any referral can bind one: by standard binding within 30 days of registration and before its first deposit or trade, or – for some existing accounts – through the separate Affiliate Rebind request, which has conditions of its own and no guaranteed approval.",
    },
    {
      topic: "referral",
      q: "Does the Binance referral code work in the EU?",
      a: "No longer. According to Binance's Referral Program Additional Notes, users registered under EEA countries have not been eligible to take part in the Binance Referral Program since 1 July 2026. The same notes also exclude Singapore, Binance FZE (Dubai) and Binance Israel users, Japan residents as referred users, users based in Turkey and Hong Kong-resident referred users, and pay no referral commissions for UK-based users.",
    },
    {
      topic: "signup",
      q: "Can I sign up to Binance with Google, Apple or Telegram?",
      a: "Yes. Besides an email address or phone number, Binance's registration page offers “Continue with Google”, “Continue with Apple” and “Continue with Telegram”.",
    },
    {
      topic: "signup",
      q: "What are the Binance password requirements?",
      a: "A Binance password needs at least 8 characters, including one uppercase letter and one number.",
    },
    {
      topic: "signup",
      q: "How long is the Binance verification code valid?",
      a: "The 6-digit code Binance sends to your email or phone during registration is valid for 30 minutes.",
    },
    {
      topic: "signup",
      q: "How long does Binance identity verification take?",
      a: "Binance says the review is usually completed within 48 hours after you submit your document and pass the liveness check.",
    },
    {
      topic: "signup",
      q: "Can I use Binance without KYC?",
      a: "No. All new users must be verified before they can use Binance products, including crypto deposits and trades. Unverified older accounts can only withdraw.",
    },
    {
      topic: "bonus",
      q: "What is the Binance welcome bonus for new users?",
      a: "With an affiliate code such as NAKAMOTOS it is Binance's Affiliate-Boosted Welcome Bonus, worth up to 19,800 USD in vouchers. Tasks worth up to 100 USD appear after registration. Within 2 hours of identity verification Binance adds seven tiers worth up to 19,700 USD; each asks for a net deposit and a trading volume within 7 to 30 days, from 100 USD and 3,000 USD in the first tier to 20,000 USD and 50,000,000 USD in the last. Verify within 30 days of registration, or the second part is not assigned.",
    },
    {
      topic: "bonus",
      q: "Can I withdraw the Binance welcome bonus?",
      a: "Not as cash. Binance pays the rewards as vouchers in the Rewards Hub, not as a cash balance. The Rewards Hub shows what each voucher can be used for and when it expires.",
    },
    {
      topic: "bonus",
      q: "Which countries are excluded from the Binance welcome vouchers?",
      a: "The bonus needs a valid referral, so it does not apply where Binance's referral programme is closed, such as the EEA since 1 July 2026. For the welcome vouchers Binance's terms also exclude, among others, the United Kingdom, the United States, Canada, the Netherlands, Croatia, Norway, Iceland, Liechtenstein, Serbia, Albania, Russia, Japan, Singapore and Hong Kong. The full list is in Binance's help article on the welcome rewards.",
    },
    {
      topic: "fees",
      q: "How much is the Binance BNB fee discount?",
      a: "Paying fees in BNB takes 25% off spot fees – 0.075% instead of 0.10% for regular users – and 10% off USDⓈ-M futures fees, which gives 0.018% maker and 0.045% taker.",
    },
    {
      topic: "fees",
      q: "What is the maximum leverage on Binance?",
      a: "Up to 150x on the BTCUSDT and ETHUSDT USDⓈ-M perpetual contracts for positions of up to 300,000 USDT, and up to 125x on the BTCUSD coin-margined perpetual. Futures accounts younger than 30 days cannot use more than 20x. High leverage sharply increases the risk of liquidation.",
    },
    {
      topic: "fees",
      q: "What are Binance COIN-M futures fees?",
      a: "Regular users pay 0.02% maker and 0.05% taker on COIN-M futures, the same rates as on USDT-margined USDⓈ-M contracts.",
    },
    {
      topic: "safety",
      q: "Is Binance available in the US?",
      a: "No. The United States is on Binance's list of prohibited countries, together with Canada and the Netherlands.",
    },
    {
      topic: "safety",
      q: "What is the Binance SAFU fund?",
      a: "SAFU (Secure Asset Fund for Users) is a fund Binance set up to protect users' assets in extreme cases. Binance states that it held crypto assets worth about US$1 billion as of February 2026 and is topped up if it falls below US$800 million.",
    },
    {
      topic: "safety",
      q: "How do I check Binance's proof of reserves?",
      a: "Binance publishes a proof of reserves on its proof-of-reserves page and lets logged-in users check that their own balance is included.",
    },
    // Added 2026-12-17 (code NAKAMOTOS). New questions go at the end: scripts/check-i18n.mjs addresses FAQs by index.
    {
      topic: "referral",
      q: "Is NAKAMOTOS the best Binance referral code?",
      a: "Codes differ in the share of trading fees the owner passes back and in whether they carry an affiliate welcome offer. NAKAMOTOS gives you back up to 20% of your trading fees, as its sign-up page shows (“Up to 20% trade rebates”), and carries the welcome bonus of up to 19,800 USD. Open a code's sign-up page and read what it shows before you register, and do not trust a page that promises more than the sign-up page shows.",
    },
    {
      topic: "referral",
      q: "How much of my fees does NAKAMOTOS give back?",
      a: "Up to 20%, as Binance's sign-up page for the code shows (“Up to 20% trade rebates”). Do not trust a page that promises more than the sign-up page shows.",
    },
    {
      topic: "referral",
      q: "Is NAKAMOTOS an official Binance referral code?",
      a: "NAKAMOTOS is a genuine Binance affiliate code: Binance's own sign-up page names its owner, “Son of Nakamoto (Code: NAKAMOTOS)”. This website is independent and not operated by Binance. NAKAMOTOS is our code, so Binance pays us a commission on your trading fees, at no extra cost to you.",
    },
  ],
};
