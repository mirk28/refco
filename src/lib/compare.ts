/**
 * Comparison logic for the "[Exchange] alternatives" and "[Exchange] vs [Exchange]" pages.
 *
 * Only the logic lives here: who is cheaper, who offers what, which country is open. It reads the verified
 * fields in `src/data/exchanges/` and `src/data/alternatives/`, so a comparison can never state a fee, a
 * leverage limit or a country rule that differs from the exchange pages.
 *
 * The sentences built from it are written once per language in `src/i18n/compare/<locale>.ts`
 * (`compareText(locale)`): every language phrases them in its own grammar, from the same facts.
 */
import type { Exchange, Fee } from "@/data/exchanges";
import { getExchange } from "@/data/exchanges";
import { alternativesData } from "@/data/alternatives";
import type { AlternativesInfo, CountryKey, FeatureKey } from "@/data/alternatives";
import { alternativesFor, exchangesFor } from "@/data/i18n";
import type { Locale } from "@/i18n/config";
import { byAccountType, feePair, pct, rankedOnSpot, spotFee, spotPair, spotRates, underReview } from "./fees";

export { byAccountType, feePair, pct, rankedOnSpot, spotFee, spotPair, spotRates };

/* --------------------------------- helpers --------------------------------- */

/** The English entry of an exchange – for rules that are read off its (English) wording. */
const english = (e: Exchange) => getExchange(e.slug) ?? e;
/** The researched facts of an exchange (products, countries, MiCA). They are the same in every language. */
const facts = (e: Exchange): AlternativesInfo => alternativesData[e.slug];

export const leverageOf = (e: Exchange) => Number(english(e).maxLeverage.match(/(\d+)x/)?.[1] ?? 0);
export const shortLeverage = (e: Exchange) => e.maxLeverage.replace(/\s*\(.*\)/, "");

/** "a" / "b" – that side is cheaper; "tie" – same rates; null – one is cheaper for makers, the other for takers. */
export type FeeEdge = "a" | "b" | "tie" | null;
export const byFees = (fa: Fee, fb: Fee): FeeEdge => {
  const m = Math.sign(pct(fa.maker) - pct(fb.maker));
  const t = Math.sign(pct(fa.taker) - pct(fb.taker));
  if (m === 0 && t === 0) return "tie";
  if (m <= 0 && t <= 0) return "a";
  if (m >= 0 && t >= 0) return "b";
  return null;
};
/**
 * Who is cheaper on spot at the entry tier. With one rate each this is `byFees`. Where a rate depends on the
 * account model, a side is ahead only if it is cheaper whichever account applies; otherwise the answer is
 * null – no winner. A rate under review (`needs_review`) never decides anything.
 */
export function spotEdge(a: Exchange, b: Exchange): FeeEdge {
  if (underReview(a) || underReview(b)) return null;
  if (rankedOnSpot(a) && rankedOnSpot(b)) return byFees(a.spotFees, b.spotFees);
  const bounds = (e: Exchange) => {
    const makers = spotRates(e).map((f) => pct(f.maker));
    const takers = spotRates(e).map((f) => pct(f.taker));
    return { lowM: Math.min(...makers), highM: Math.max(...makers), lowT: Math.min(...takers), highT: Math.max(...takers) };
  };
  const [x, y] = [bounds(a), bounds(b)];
  if (x.highM <= y.lowM && x.highT <= y.lowT) return "a";
  if (y.highM <= x.lowM && y.highT <= x.lowT) return "b";
  return null;
}
/**
 * May a sentence set the spot rates of the two against each other (cheaper, same, cheaper for makers only)?
 * Yes for two single verified rates, and where one side is cheaper whichever account applies.
 */
export const spotComparable = (a: Exchange, b: Exchange) => (rankedOnSpot(a) && rankedOnSpot(b)) || spotEdge(a, b) !== null;
/** The alternatives entry of an exchange with its texts in the given language. */
export const altInfo = (e: Exchange, locale: Locale): AlternativesInfo => alternativesFor(locale)[e.slug];
export const lcFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
export const verb = (list: unknown[], singular: string, plural: string) => (list.length === 1 ? singular : plural);

/** The other exchanges with their texts in the given language, ordered by CoinMarketCap's derivatives ranking. */
export const alternativesTo = (e: Exchange, locale: Locale) =>
  exchangesFor(locale)
    .filter((x) => x.slug !== e.slug)
    .sort((a, b) => a.market.rank - b.market.rank);

/** All entries sharing the best score (lower is better). */
function best<T>(list: T[], score: (t: T) => number): T[] {
  const min = Math.min(...list.map(score));
  return list.filter((t) => score(t) === min);
}
const feeScore = (f: Fee) => pct(f.taker) * 1000 + pct(f.maker);

export const lowestFutures = (list: Exchange[]) => best(list, (e) => feeScore(e.futuresFees));
/** The lowest entry-tier spot fee among the exchanges with one verified rate. Read it together with `spotRivals`. */
export const lowestSpot = (list: Exchange[]) => {
  const low = best(list.filter(rankedOnSpot), (e) => feeScore(e.spotFees));
  if (!low.length) throw new Error("lowestSpot: no exchange in the list has a single verified spot rate");
  return low;
};
/**
 * Exchanges with several spot rates that are not dearer than `lowestSpot` on every account model. While the
 * list holds one, no exchange is "the cheapest on spot": the sentences say so and name the range instead.
 */
export const spotRivals = (list: Exchange[]) => {
  const low = lowestSpot(list)[0];
  return byAccountType(list).filter((e) => spotEdge(low, e) !== "a");
};
export const highestLeverage = (list: Exchange[]) => best(list, (e) => -leverageOf(e));
export const largestOpenInterest = (list: Exchange[]) => best(list, (e) => -e.market.openInterestBn);
export const mostMarkets = (list: Exchange[]) => best(list, (e) => -e.market.markets);
export const withFeature = (list: Exchange[], key: FeatureKey) => list.filter((e) => facts(e).features[key].has === true);
/** Exchanges that name a MiCA-authorised entity, whether or not it can be used at the moment. */
export const withMica = (list: Exchange[]) => list.filter((e) => facts(e).mica);
/** Does the exchange name a MiCA-authorised entity that residents of the EEA can use today? */
export const hasUsableMica = (e: Exchange) => Boolean(facts(e).mica) && facts(e).micaUsable !== false;
export const withUsableMica = (list: Exchange[]) => list.filter(hasUsableMica);

/** "yes" – the exchange documents a self-service way; "request" – only by support request; "no" – sign-up only or undocumented. */
export const addLater = (e: Exchange): "yes" | "request" | "no" => {
  const rule = english(e).referral.afterSignupShort;
  return /^yes/i.test(rule) ? "yes" : /^by request/i.test(rule) ? "request" : "no";
};

/** Is the standard fee `a` lower than `b`? The taker fee decides, the maker fee breaks a tie. */
export const cheaper = (a: Fee, b: Fee) => feeScore(a) < feeScore(b);
/** Is `a` cheaper than `x` on spot? Where a rate depends on the account model, only if that holds for every account. */
export const cheaperOnSpot = (a: Exchange, x: Exchange) =>
  rankedOnSpot(a) && rankedOnSpot(x) ? cheaper(a.spotFees, x.spotFees) : spotEdge(a, x) === "a";
/**
 * Is the derivatives market of `a` larger than that of `x`? Open interest, 24-hour volume and the number of
 * markets describe the same thing – size – so they count as one point, and only when all three agree.
 */
export const largerMarket = (a: Exchange, x: Exchange) => {
  const d = [a.market.openInterestBn - x.market.openInterestBn, a.market.volume24hBn - x.market.volume24hBn, a.market.markets - x.market.markets];
  return d.every((v) => v >= 0) && d.some((v) => v > 0);
};

/* ---------------------------------- country --------------------------------- */

/** Where the alternatives stand in one country, grouped by status. */
export function countryGroups(alts: Exchange[], key: CountryKey) {
  const by = (status: string) => alts.filter((a) => facts(a).countries[key].status === status);
  return { open: by("open"), regional: by("regional"), partial: by("partial"), restricted: by("restricted") };
}
