/**
 * Central site configuration.
 * Everything brand- or legal-related lives here so it can be changed in one place.
 */
export const site = {
  name: "RefCo",
  domain: "referral-code.org",
  url: "https://referral-code.org",
  tagline: "Verified referral codes for crypto exchanges – spot & futures",
  description:
    "Verified referral codes for Binance, OKX, Bybit, Bitget, Gate, KuCoin and MEXC – unlock new-user bonuses and fee rebates for spot and futures trading with one sign-up link. Fees, facts and honest pros and cons.",
  locale: "en_US",
  language: "en",
  /**
   * Oldest fact check of the seven exchanges (ISO): every exchange was read on this day or later. An exchange that was
   * read later says so in `factsChecked` (src/data/exchanges/<slug>.ts). Move this date only when all seven were read again.
   */
  lastReviewed: "2026-12-19",
  /** Date the privacy policy text was last changed (ISO): "Last updated" on the privacy page only. 2026-12-22: click count described. Set it to the day the change goes live. */
  privacyUpdated: "2026-12-22",
  /**
   * Month shown in titles, H1s and "updated" lines (ISO date in that month). Kept apart from lastReviewed, which stays the fact-check date.
   * Texts that say "checked" do not use it: descriptions, share cards and the lines under the tables name the month or day of the
   * page's own fact check (factsDate and feesDate in src/lib/seo.ts). So a title can name a later month than the check it sits on.
   */
  titleMonth: "2026-12-02",
  /** Date the exchange pages were last edited (ISO): visible "updated" line, dateModified, sitemap lastmod. Facts keep lastReviewed. 2026-12-24: fees by account type, market size as one point, fact and market dates side by side. */
  pagesUpdated: "2026-12-24",
  /** Date of the last edit of the home, comparison, pair and alternatives pages (ISO; 2026-12-24: fees by account type, market size as one point, two dates). dateModified and sitemap lastmod of these pages. */
  allPagesUpdated: "2026-12-24",
  /** Date the about, affiliate disclosure and imprint pages were last edited (ISO; 2026-12-17: URLs without trailing slash). Sitemap lastmod only; the privacy page uses privacyUpdated. */
  legalPagesUpdated: "2026-12-17",
  /** Day the translated pages went live (ISO, fixed): datePublished of every page that is not English. */
  translationsPublished: "2026-11-17",
  /** Snapshot date of the CoinMarketCap market data shown on the pages. */
  marketDataDate: "2026-12-24",
  contactEmail: "hello@referral-code.org",
  /**
   * Google Analytics 4 measurement ID. Analytics is loaded only after the visitor has allowed it in the
   * consent banner (src/components/Analytics.tsx). Set to "" to switch Analytics and the banner off.
   */
  analyticsId: "G-95BQH69LCJ",
  /**
   * Count clicks on links to the exchanges (sign-up links and the exchange's own page for a code). When on, the
   * script tag of /site.js carries `data-clicks` and a click asks our server for /besuch/<exchange>.txt; the log
   * analysis (bothunter) counts requests under /besuch/ as clicks of the page viewed before. No cookie, no
   * storage, no identifier (public/site.js). The privacy policy describes it in every language (section 3, "Click count").
   */
  clickCount: true as boolean,
  themeColor: "#0B1B33",
  social: {
    // Our channels (Son of Nakamoto, since 2026-12-07): Organization schema (sameAs), footer of every page, llms files.
    x: "https://x.com/SonOfNakamotoTV",
    youtube: "https://www.youtube.com/@SonOfNakamotoTV",
    binanceSquare: "https://www.binance.com/en/square/profile/SonOfNakamoto",
    telegram: "",
  },
  /** Link text of each profile in `social`, the same in every language. */
  socialLabels: {
    x: "X (Twitter) – @SonOfNakamotoTV",
    youtube: "YouTube – Son of Nakamoto",
    binanceSquare: "Binance Square – Son of Nakamoto",
    telegram: "Telegram",
  },
} as const;

/** The profiles in `site.social` that are set, with their link text. */
export const socialLinks = (Object.keys(site.social) as (keyof typeof site.social)[])
  .filter((k) => site.social[k])
  .map((k) => ({ label: site.socialLabels[k], url: site.social[k] as string }));

/**
 * Operator shown in the imprint (Impressum) and named as controller in the privacy policy.
 *
 * `operatorType: "private"` – a private individual: the imprint shows no representative, no register entry
 * and no VAT number. Set it to "company" and fill `representative`, `registerEntry` and `vatId` if the
 * website is run by a company. Empty optional fields (`phone`) are not shown.
 */
export const legal = {
  operatorType: "private" as "private" | "company",
  operator: "Vitali Vendeta",
  representative: "",
  street: "Plac Defilad 1",
  zipCity: "00-901 Warszawa",
  country: "Polska",
  email: "hello@referral-code.org",
  phone: "",
  registerEntry: "",
  vatId: "",
  hostingProvider: "Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA",
} as const;

