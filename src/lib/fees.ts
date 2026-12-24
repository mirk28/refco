/**
 * The entry-tier fee records of an exchange, read the same way everywhere.
 *
 * This module depends on nothing but the data types, so the dictionaries (`src/i18n/<locale>.tsx`) can show
 * exactly the spot rate the comparison pages show. The comparison logic (`compare.ts`) re-exports it.
 */
import type { Exchange, Fee } from "@/data/types";
import { rangeSignFor, rateValue } from "@/i18n/config";

/** The number in a fee rate, whatever the notation of the language (`0.02%`, `0,02%`, `%0,02`). */
export const pct = (s: string) => rateValue(s);
export const feePair = (f: Fee) => `${f.maker} / ${f.taker}`;

/**
 * Every entry-tier spot rate of an exchange: the one in `spotFees` and those of its other account models
 * (`spotFeesOther`). OKX Europe, for example, charges a spot-only account more than an account that also
 * has derivatives enabled.
 */
export const spotRates = (e: Exchange): Fee[] => [e.spotFees, ...(e.spotFeesOther ?? [])];
/** Exchanges whose entry-tier spot rate depends on the account model. */
export const byAccountType = (list: Exchange[]) => list.filter((e) => spotRates(e).length > 1);
export const underReview = (e: Exchange) => spotRates(e).some((f) => f.status === "needs_review");
/** One verified entry-tier spot rate that applies to every new account. */
export const rankedOnSpot = (e: Exchange) => spotRates(e).length === 1 && !underReview(e);
/** One value when all agree, otherwise the range from the lowest to the highest ("0.08%–0.10%", Korean "0.08%~0.10%"). */
const span = (values: string[], sign: string) => {
  const sorted = [...values].sort((a, b) => pct(a) - pct(b));
  const [low, high] = [sorted[0], sorted[sorted.length - 1]];
  return pct(low) === pct(high) ? low : `${low}${sign}${high}`;
};
/**
 * The spot rate to show in tables, cards and sentences: the single rate, or the range across the account models.
 * A rate marked `needs_review` is not shown at all: the build stops until it is settled against the price sheet.
 */
export const spotFee = (e: Exchange): Fee => {
  const rates = spotRates(e);
  if (underReview(e)) throw new Error(`${e.name}: a spot rate is marked needs_review – settle it against the official price sheet before publishing`);
  const sign = rangeSignFor(e.locale);
  return { maker: span(rates.map((f) => f.maker), sign), taker: span(rates.map((f) => f.taker), sign) };
};
export const spotPair = (e: Exchange) => feePair(spotFee(e));
