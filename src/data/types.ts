/**
 * Types for the exchange data in `src/data/exchanges/`.
 *
 * Every factual value about a referral code, registration, verification, welcome offer or fee
 * is read from the exchange's own website or help centre and listed under `sources`.
 */
import type { Locale } from "@/i18n/config";

/**
 * `verified` – read on the exchange's current price sheet on `verifiedAt`.
 * `needs_review` – sources disagree or the sheet could not be read; the rate is shown with its note and never ranked.
 */
export type FeeStatus = "verified" | "needs_review";
/**
 * One published entry-tier rate; `maker` and `taker` are its two order roles.
 * The other fields say whose price sheet it is and which accounts and pairs it covers. Leave them out where the
 * exchange has one sheet for every account: then `Exchange.feesUrl` and the exchange's review date apply.
 * A rate that is not established stays out of the data; it is never written as 0.
 */
export type Fee = {
  maker: string;
  taker: string;
  /** Company whose price sheet this is, e.g. "OKX Europe". */
  entity?: string;
  /** Account model the rate applies to, where the sheet has more than one. */
  account?: "spot_and_derivatives" | "spot_only";
  /** Pairs the rate covers, where the sheet has groups. */
  pairGroup?: string;
  /** Fee tier. Every rate on this site is the entry tier. */
  tier?: "regular";
  /** ISO date the rate took effect, where the exchange announced one. */
  effectiveFrom?: string;
  /** ISO date we read the rate on the price sheet. */
  verifiedAt?: string;
  sourceUrl?: string;
  /** Default: "verified". */
  status?: FeeStatus;
};
export type FaqTopic = "referral" | "signup" | "bonus" | "fees" | "safety";
export type Faq = { q: string; a: string; topic?: FaqTopic };
/** An official page of the exchange that a fact on our page was checked against. */
export type Source = { label: string; url: string };
export type Step = { title: string; text: string };
/** One language version of a guide published outside this site. */
export type GuideLink = {
  /** English name of the language, shown in front of `language`, e.g. "Hindi". Leave out where both are the same. */
  name?: string;
  /** "video" uses the block's `videoLinkLabel` instead of `linkLabel`. */
  kind?: "video";
  /** Language name as its readers write it, e.g. "Español". */
  language: string;
  /** BCP 47 language tag of the linked article, e.g. "pt-BR". */
  hreflang: string;
  url: string;
  /**
   * Same article in the language of a page of ours, where the platform has that language (e.g. Binance Square's
   * own translation under /de/). Pages in a locale that is missing here use `url`.
   */
  byLocale?: Partial<Record<string, { language: string; hreflang: string; url: string }>>;
  /** Fixed link text (e.g. the title of an article on another platform); used as it is in every language. */
  label?: string;
};
/**
 * The main guide on another platform, linked near the top of the page (hero) and on the home page card.
 * `title` is the title as the platform shows it; `byLocale` has the platform's own translation where it exists.
 */
export type FeaturedGuide = {
  title: string;
  hreflang: string;
  url: string;
  byLocale?: Partial<Record<string, { title: string; hreflang: string; url: string }>>;
};
/** Optional "deposited but no rebate yet? make the first trade" block shown after the sign-up steps. */
export type FirstTrade = { heading: string; intro: string; steps: { title: string; text: string }[]; note: string };

/** A sentence with one link in it: the text before the link, the link text, the text after it. */
export type LinkSentence = [before: string, linkText: string, after: string];

/** Texts of `codePage`, translated per language. */
export type CodePageText = {
  /** Shown under the quick answer at the top of the page. */
  top: LinkSentence;
  /** Shown in "Use the code", after what the code gives an invited user. */
  inText: LinkSentence;
};

/**
 * The exchange's own page for our code (Binance: binance.com/<language>/events/NAKAMOTOS, added 2026-12-18).
 * The page has language versions (its hreflang set); every page of ours links the version for its language.
 */
export type CodePage = CodePageText & {
  /** Language version per language of ours, e.g. `{ de: { url: ".../de/...", hreflang: "de" } }`; "en" is used for the others. */
  urls: { en: { url: string; hreflang: string } } & Partial<Record<string, { url: string; hreflang: string }>>;
};

export type ExternalGuides = {
  heading: string;
  intro: string;
  /** What every linked article is; shown before the language name in the link text. */
  linkLabel: string;
  /** Link text for links of kind "video". */
  videoLinkLabel?: string;
  /** Text in front of the featured guide's title, e.g. "Full guide on Binance Square:". */
  featuredLead?: string;
  /** Shown at the top of the page, not repeated in `links`. */
  featured?: FeaturedGuide;
  links: GuideLink[];
};

export type ExchangeVideo = {
  /** Paths under public/, e.g. "/video/x.mp4". */
  src: string;
  poster: string;
  captions: string;
  title: string;
  description: string;
  /** ISO 8601 duration, e.g. "PT1M52S". */
  duration: string;
  uploadDate: string;
  transcript: string;
};

/* ------------------------------ Language versions ------------------------------ */

/**
 * The text of an exchange entry in another language (`src/data/i18n/<locale>/<slug>.ts`).
 *
 * Only text lives here. Codes, links, fee numbers, market data and source URLs are always taken from the
 * English entry in `src/data/exchanges/<slug>.ts`, so a translation cannot change a fact by accident.
 * Every array must have the same length and order as in the English entry; `scripts/check-i18n.mjs`
 * verifies that, and that every number of the English text also appears in the translation.
 */
export type ExchangeText = {
  referral: ReferralInfo;
  signup: SignupInfo;
  welcomeTasks: { task: string; reward: string }[];
  tokenDiscount: string;
  /** Names of the markets in `extraFees`, same order. */
  extraFeeMarkets: string[];
  /** Labels of `sources`, same order. The linked pages stay the official (English) ones. */
  sourceLabels: string[];
  /** Texts of the `guides` block; leave out if the English entry has none. */
  guides?: { heading: string; intro: string; linkLabel: string; videoLinkLabel?: string; featuredLead?: string };
  /** Texts of `codePage`; leave out if the English entry has none. */
  codePage?: CodePageText;
  feeDiscount: string;
  referralCovers: string[];
  bonusHeadline: string;
  /** Translation of the English `titleOffer`; leave out if the English entry has none. */
  titleOffer?: string;
  benefits: string[];
  benefitNote: string;
  headquarters: string;
  regulation: string;
  users: string;
  assets: string;
  maxLeverage: string;
  feeNote: string;
  products: string[];
  tagline: string;
  quickAnswer: string;
  about: string[];
  highlights: { title: string; text: string }[];
  pros: string[];
  cons: string[];
  bestFor: string[];
  /** Texts of the `firstTrade` block; leave out if the English entry has none. */
  firstTrade?: FirstTrade;
  signupTip: string;
  safety: string;
  restricted: string;
  faqs: Faq[];
};

/* ------------------------- "[Exchange] alternatives" pages ------------------------- */

/** Products compared on the alternatives pages. */
export type FeatureKey =
  | "copyTrading"
  | "tradingBots"
  | "options"
  | "demoTrading"
  | "p2p"
  | "fiat"
  | "earn"
  | "launchpad"
  | "web3Wallet"
  | "card"
  | "margin";
/**
 * `has: true` – the exchange shows the product on its own site (see `sources`).
 * `has: false` – the exchange itself says it does not offer it.
 * `has: null` – no official page for it was found at the review date.
 */
export type FeatureInfo = { has: boolean | null; note: string };

/** Countries compared on the alternatives pages. */
export type CountryKey = "us" | "uk" | "ca" | "de" | "fr" | "nl" | "es" | "it" | "au" | "jp" | "sg" | "hk" | "in" | "ae";
/**
 * `restricted` – closed to residents according to the exchange's own list of restricted countries or its own notices.
 * `regional` – served by a separate regional platform that the exchange names.
 * `partial` – only some products or regions are restricted.
 * `open` – not on the restricted list at the review date (no guarantee that every product is offered).
 */
export type CountryStatus = "restricted" | "regional" | "partial" | "open";
export type CountryInfo = { status: CountryStatus; note?: string };

/**
 * Content and researched facts for the alternatives pages (`src/data/alternatives/<slug>.ts`).
 * Every fact is taken from the exchange's own pages: either from `Exchange.sources` or from `sources` here.
 */
export type AlternativesInfo = {
  /* --- this exchange as an alternative to another one --- */
  /** Short label for tables, e.g. "Copy trading". */
  role: string;
  /** Half sentence for quick answers, starting with the exchange name, e.g. "Gate lists more than 5,500 assets by its own count". */
  pick: string;
  /** Two or three sentences on what this exchange offers as an alternative. */
  pitch: string;
  chooseIf: string[];
  thinkTwiceIf: string[];
  /* --- this exchange as the one people want to replace --- */
  /** Lead paragraph of its alternatives page. */
  intro: string;
  /** Why people look for an alternative – facts about this exchange only. */
  reasons: { title: string; text: string }[];
  /** When staying is the better choice. */
  stayIf: string[];
  /** Questions specific to this exchange's alternatives page. */
  faqs: Faq[];
  /* --- researched facts --- */
  /** Proof of reserves in one line, with the snapshot date. */
  reserves: string;
  /** User-protection or insurance fund in one line ("" if the exchange names none). */
  fund: string;
  features: Record<FeatureKey, FeatureInfo>;
  countries: Record<CountryKey, CountryInfo>;
  /** Regional platforms named by the exchange, in one or two sentences ("" if none). */
  regional: string;
  /** The MiCA-authorised entity the exchange names for EEA residents, e.g. "OKX Europe Limited, Malta" ("" if it names none). */
  mica: string;
  /**
   * `false` – residents of the EEA cannot use the entity in `mica` at the review date (not open yet, or its business is
   * suspended); `mica` then says so. It is listed as an entity, but never as a platform to pick or as an advantage.
   */
  micaUsable?: false;
  /** Earlier brand name people still search for, e.g. "Gate.io". */
  formerName?: string;
  /** Official pages the features, countries and regional platforms were checked against. */
  sources: Source[];
};

/**
 * The text of an alternatives entry in another language (`src/data/i18n/<locale>/alternatives/<slug>.ts`).
 *
 * Only text lives here. Whether a product exists (`has`), the status of a country, the former brand name and
 * the source URLs are always taken from the English entry in `src/data/alternatives/<slug>.ts`.
 * Every array must have the same length and order as in the English entry.
 */
export type AlternativesText = {
  role: string;
  pick: string;
  pitch: string;
  chooseIf: string[];
  thinkTwiceIf: string[];
  intro: string;
  reasons: { title: string; text: string }[];
  stayIf: string[];
  faqs: Faq[];
  reserves: string;
  fund: string;
  /** The `note` of every product in `features` ("" where the English note is empty). */
  featureNotes: Record<FeatureKey, string>;
  /** The `note` of every country in `countries` that has one in the English entry. */
  countryNotes: Partial<Record<CountryKey, string>>;
  regional: string;
  mica: string;
  /** Labels of `sources`, same order. The linked pages stay the official ones. */
  sourceLabels: string[];
};

/** How the referral code works on this exchange. */
export type ReferralInfo = {
  /** What the exchange itself calls the code, e.g. "Referral ID". */
  codeName: string;
  /** Short value for the facts table: where the code goes (only field labels that were seen on the official form). */
  whereShort: string;
  /** One sentence telling the reader how to apply the code – used in the "What is the code?" answer. */
  apply: string;
  /** Where the code goes on web and in the app. */
  whereToEnter: string;
  /** Short value for the facts table, e.g. "No – only at sign-up" or "Yes – within 14 days". */
  afterSignupShort: string;
  /** The official rule on adding a code to an existing account. */
  afterSignup: string;
  /** What the invited user receives under the official referral programme. */
  inviteeReward: string;
  /** Explanatory paragraphs for the "how the code works" section. */
  guide: string[];
};

export type SignupInfo = {
  /** Sign-up methods offered on the official registration form. */
  methods: string[];
  /** Registration steps as documented by the exchange. */
  steps: Step[];
  /** Short value for the facts table, e.g. "Mandatory". */
  kycShort: string;
  /** What identity verification is needed for, and what works without it. */
  kyc: string;
  documents: string;
  minAge: string;
};

export type Exchange = {
  /** Language of the texts of this entry; the English data has none. Set by `localizeExchange`. */
  locale?: Locale;
  slug: string;
  name: string;
  homepage: string;
  affiliateUrl: string;
  referralCode: string;
  /**
   * Visitors from the EU do not see the sign-up links, the QR code and the banner of this exchange, but a short
   * note instead (`blocks.notInEu`). The country is decided by /region.css, see `rewrites` in next.config.mjs.
   */
  signupHiddenInEu?: boolean;
  /** Optional separate app-download referral link for the QR code (defaults to affiliateUrl). */
  appUrl?: string;
  referral: ReferralInfo;
  signup: SignupInfo;
  /** Welcome-offer tasks and their rewards as listed by the exchange (empty if it publishes none publicly). */
  welcomeTasks: { task: string; reward: string }[];
  /** Fee discount for paying with the exchange token, as published ("" if none). */
  tokenDiscount: string;
  /** Additional fee rows beyond spot and USDT futures, e.g. options or coin-margined contracts. */
  extraFees: { market: string; maker: string; taker: string }[];
  /** Official pages the facts were checked against. */
  sources: Source[];
  /** Guides about this exchange on another platform; shown on the exchange page and listed in llms.txt. */
  guides?: ExternalGuides;
  /** The exchange's own page for our code; linked under the quick answer and in "Use the code". */
  codePage?: CodePage;
  /** Tutorial video (English, self-hosted under /public/video). Shown on the English page only. */
  video?: ExchangeVideo;
  /**
   * Fee discount YOU pass on to users (kickback set in your affiliate dashboard),
   * e.g. "10% off trading fees for life". Leave empty if you don't share commission.
   * When set, it is shown as the main benefit everywhere.
   */
  feeDiscount: string;
  /** Products the referral/affiliate link covers – one link, all products. */
  referralCovers: string[];
  /** Short benefit headline used in titles, cards and hero (verified at review date). */
  bonusHeadline: string;
  /** Optional short offer for the page title, e.g. "Up to $19,800"; tried first when set. */
  titleOffer?: string;
  /** ISO date the new-user offer and its tasks were read, when it is not the date of the fact check (factsChecked, else site.lastReviewed). */
  tasksChecked?: string;
  /** ISO date this exchange's facts were last checked, when later than site.lastReviewed, the oldest check of the seven. */
  factsChecked?: string;
  /**
   * Values that could not be confirmed at the last fact check, or on which two official pages disagree. Not shown on the
   * pages: a list for the next check. Fees carry their own `status`. `confirmed` is the day the value was last read.
   */
  needsReview?: { field: string; status: "needs_review"; confirmed: string; reason: string }[];
  /** ISO date this exchange's referral and alternatives pages were last edited, when later than site.pagesUpdated and site.allPagesUpdated. */
  pageUpdated?: string;
  /** Concrete new-user benefits (verified at review date). */
  benefits: string[];
  /** Small print for the benefits (conditions). */
  benefitNote: string;
  feesUrl: string;
  brandColor: string;
  brandInk: string;
  /** Path to logo in /public/logos – leave empty to show the monogram tile. */
  logo: string;
  founded: string;
  headquarters: string;
  regulation: string;
  users: string;
  assets: string;
  maxLeverage: string;
  spotFees: Fee;
  /**
   * Entry-tier spot rates of the exchange's other account models. While this is set, tables show the range over
   * all rates and the exchange is not ranked on spot fees (`rankedOnSpot` in src/lib/compare.ts); `feeNote` says
   * which rate belongs to which account.
   */
  spotFeesOther?: Fee[];
  futuresFees: Fee;
  feeNote: string;
  products: string[];
  /** CoinMarketCap derivatives ranking snapshot (see site.marketDataDate) – third-party data. */
  market: { rank: number; openInterestBn: number; volume24hBn: number; markets: number };
  tagline: string;
  quickAnswer: string;
  about: string[];
  highlights: { title: string; text: string }[];
  pros: string[];
  cons: string[];
  bestFor: string[];
  firstTrade?: FirstTrade;
  signupTip: string;
  safety: string;
  restricted: string;
  /** Exchange-specific questions; the common ones are generated in `src/lib/faqs.ts`. */
  faqs: Faq[];
};
