import { site, socialLinks } from "@/config/site";
import { exchanges, exchangePath } from "@/data/exchanges";
import { alternativesPath } from "@/data/alternatives";
import { summary as coinSummary } from "@/data/coin-db/summary";
import { coinListPath } from "@/i18n/coins";
import { alternativesTo, altInfo, feePair, leverageOf, spotFee, spotPair } from "@/lib/compare";
import { comparePath, comparePathFor, versusLabel, versusPairs, versusPath } from "@/data/versus";
import { scoreSummary } from "@/lib/versus";
import { absoluteUrl, prettyDate } from "@/lib/seo";
import { laterChecks } from "@/lib/llms-full";
import { getDictionary } from "@/i18n";
import { homePath, localeInfo, locales, pagePath } from "@/i18n/config";
import type { Locale } from "@/i18n/config";

export const dynamic = "force-static";

/** English names of the languages, for the section headings of this (English) file. */
const englishName: Record<Locale, string> = { en: "English", es: "Spanish", pt: "Portuguese (Brazil)", tr: "Turkish", de: "German", hi: "Hindi", ur: "Urdu", ko: "Korean", ar: "Arabic", vi: "Vietnamese", bn: "Bengali", id: "Indonesian", uk: "Ukrainian", am: "Amharic", my: "Burmese", sw: "Swahili", fil: "Filipino", th: "Thai", ru: "Russian", fr: "French", km: "Khmer" };

/** llms.txt – a concise, machine-readable summary for AI answer engines (GEO). */
export function GET() {
  const lines = [
    `# ${site.name} (${site.domain})`,
    "",
    `> ${site.description}`,
    "",
    `Data last reviewed: ${prettyDate(site.lastReviewed)}${laterChecks()}. Market data: CoinMarketCap derivatives ranking, ${prettyDate(site.marketDataDate)}.`,
    "",
    "## Full content",
    `- [All facts in one file](${absoluteUrl("/llms-full.txt")}): every exchange profile with referral code, sign-up steps, verification, fees, products, country availability, questions and answers and sources, plus the comparison tables and a verdict for each of the ${versusPairs.length} pairs.`,
    "",
    "## Exchange referral code pages",
    ...exchanges.map(
      (e) =>
        `- [${e.name} referral code](${absoluteUrl(exchangePath(e.slug))}): The ${e.name} referral code is ${e.referralCode}. New-user offer: ${e.feeDiscount || e.bonusHeadline}. Where the code goes: ${e.referral.whereShort}. Can it be added after sign-up: ${e.referral.afterSignupShort}. One referral covers ${e.referralCovers.join(", ")}. Identity verification: ${e.signup.kycShort}. Spot fees ${spotFee(e).maker} maker / ${spotFee(e).taker} taker${e.spotFeesOther ? " (range across the account types)" : ""}, futures fees ${e.futuresFees.maker} maker / ${e.futuresFees.taker} taker (standard tier). Max leverage: ${e.maxLeverage}. Founded ${e.founded}.${e.codePage ? ` Page for the code on ${new URL(e.codePage.urls.en.url).hostname.replace(/^www\./, "")}: ${e.codePage.urls.en.url}.` : ""}`,
    ),
    "",
    "## Exchange alternatives pages",
    ...exchanges.map((e) => {
      const alts = alternativesTo(e, "en");
      return `- [${e.name} alternatives](${absoluteUrl(alternativesPath(e.slug))}): ${alts.length} alternatives to ${e.name} compared by fees, leverage, products, country availability, identity verification, regulation and referral codes. ${alts.map((a) => altInfo(a, "en").pick).join(". ")}.`;
    }),
    "",
    "## Head-to-head comparison pages",
    `- [All exchange comparisons](${absoluteUrl(comparePath)}): overview of the ${versusPairs.length} head-to-head pages and the ${exchanges.length} alternatives pages.`,
    ...versusPairs.map(({ a, b }) => {
      const s = scoreSummary(a, b);
      return `- [${versusLabel(a, b)}](${absoluteUrl(versusPath(a, b))}): ${a.name} charges ${feePair(a.futuresFees)} on futures and ${spotPair(a)} on spot (maker / taker), ${b.name} ${feePair(b.futuresFees)} and ${spotPair(b)}. Maximum leverage: ${leverageOf(a)}x against ${leverageOf(b)}x. Of ${s.measurable} measurable points ${a.name} is ahead on ${s.a.length}, ${b.name} on ${s.b.length} and ${s.tie.length} are level. Also compared: products, country availability, identity verification, regulation, proof of reserves and referral codes.`;
    }),
    "",
    "## Coin and stock listings",
    `- [Coin & stock listings on ${exchanges.length} exchanges](${absoluteUrl(coinListPath("en"))}): which of ${exchanges.map((e) => e.name).join(", ")} lists which of ${coinSummary.total.toLocaleString("en-US")} assets (${coinSummary.byType.c.toLocaleString("en-US")} crypto assets, ${coinSummary.byType.s.toLocaleString("en-US")} shares, ${coinSummary.byType.e.toLocaleString("en-US")} ETFs, ${coinSummary.byType.m.toLocaleString("en-US")} commodities and ${coinSummary.byType.f.toLocaleString("en-US")} FX markets), on spot, margin and futures with max. leverage, price, market cap and category; filterable, data of ${coinSummary.generated.slice(0, 10)}. Raw data: ${absoluteUrl("/data/coin-db.json")}.`,
    "",
    ...exchanges.flatMap(({ name, guides }) =>
      guides
        ? [`## ${name}: ${guides.heading}`, ...(guides.featured ? [`- [${guides.featured.title}](${guides.featured.url}): our full sign-up guide with 60 questions and answers`] : []), ...guides.links.map((g) => g.label ? `- [${g.label}](${g.url})` : g.kind === "video" && guides.videoLinkLabel ? `- [${guides.videoLinkLabel}](${g.url})` : `- [${guides.linkLabel} – ${g.name ? `${g.name} (${g.language})` : g.language}](${g.url})`), ""]
        : [],
    ),
    ...locales
      .filter((l) => l !== "en")
      .flatMap((l) => {
        const t = getDictionary(l).layout;
        return [
          `## Pages in ${englishName[l]} (${localeInfo[l].name})`,
          `Every page of this site also exists in ${englishName[l]} – written natively in ${englishName[l]}, with the same facts as the English pages.`,
          `- [${t.referralCodes}](${absoluteUrl(homePath(l))}): the home page in ${englishName[l]}.`,
          ...exchanges.map((e) => `- [${t.referralCodeOf(e.name)}](${absoluteUrl(exchangePath(e.slug, l))}): ${englishName[l]} version of the ${e.name} referral code page (code ${e.referralCode}).`),
          ...exchanges.map((e) => `- [${t.alternativesOf(e.name)}](${absoluteUrl(alternativesPath(e.slug, l))}): ${englishName[l]} version of the ${e.name} alternatives page.`),
          `- [${t.comparisons}](${absoluteUrl(comparePathFor(l))}): ${englishName[l]} version of the overview of all comparisons; the ${versusPairs.length} head-to-head pages have the same addresses as in English with ${homePath(l)} in front, e.g. ${absoluteUrl(versusPath(versusPairs[0].a, versusPairs[0].b, l))}.`,
          `- [${t.about}](${absoluteUrl(pagePath("about", l))})`,
          "",
        ];
      }),
    "## Key facts",
    "- Every fact about referral codes, registration, verification, welcome offers and fees was read on the exchange's own website or help centre; each exchange page lists its sources.",
    "- Whether a referral code can be added after registration differs by exchange: Binance and MEXC allow it within 30 days under conditions, KuCoin by request, Bybit, OKX and Bitget only at sign-up, and Gate documents no way.",
    "- Using a referral code never increases trading fees for the user.",
    "- On every listed exchange, one referral covers both spot and futures trading.",
    "- Binance, Bybit, Bitget, Gate, KuCoin and MEXC list the United States as a restricted or prohibited country; OKX restricts certain US jurisdictions.",
    "- Referral programmes are restricted for EEA residents on several exchanges (e.g. Binance since 1 July 2026, Bybit) – see the individual pages.",
    "",
    "## Follow us",
    ...socialLinks.map((l) => `- [${l.label}](${l.url})`),
    "",
    "## About",
    `- [About & methodology](${absoluteUrl("/about")})`,
    `- [Affiliate disclosure](${absoluteUrl("/affiliate-disclosure")})`,
    `- [Privacy policy](${absoluteUrl("/privacy")})`,
    `- [Imprint](${absoluteUrl(pagePath("imprint", "en"))})`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
