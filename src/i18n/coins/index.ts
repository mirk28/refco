import type { Locale } from "@/i18n/config";
import { en } from "./en";
import type { CoinsText } from "./en";

export type { CoinsText, CoinsUi } from "./en";

/**
 * Languages that have the coin listing page. English only for now: the other languages get the page when their
 * text file is written natively (same facts and sections) and listed here and in `coinListSegments`.
 */
const texts: Partial<Record<Locale, CoinsText>> = { en };
const coinListSegments: Partial<Record<Locale, string>> = { en: "coin-listings" };

export const coinListLocales = Object.keys(texts) as Locale[];
export const hasCoinList = (locale: Locale) => Boolean(texts[locale]);
export const coinsText = (locale: Locale): CoinsText => texts[locale] ?? en;
/** `/coin-listings/`, in other languages `/<locale>/<segment>/`. */
export const coinListPath = (locale: Locale = "en") => (locale === "en" ? `/${coinListSegments.en}/` : `/${locale}/${coinListSegments[locale] ?? coinListSegments.en}/`);
