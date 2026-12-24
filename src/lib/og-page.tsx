import type { Exchange } from "@/data/types";
import { exchangesFor } from "@/data/i18n";
import { getDictionary } from "@/i18n";
import { alternativesTexts } from "@/i18n/alternatives";
import type { Locale } from "@/i18n/config";
import { alternativesTo, feePair, leverageOf } from "./compare";
import { renderCard } from "./og";
import { findPage } from "./pages";
import { factsDate, monthYearFor, monthYearOf, oldest } from "./seo";

/**
 * Share card of the page behind `/<locale>/<segment>` – used by `src/app/<locale>/[page]/opengraph-image.tsx`
 * of every language other than English. (The English cards: `src/app/[slug]/opengraph-image/route.tsx`.)
 */
export async function renderPageOg(segment: string, locale: Locale) {
  const t = getDictionary(locale).og;
  // "Checked <month>": the month of the oldest fact check among the exchanges on the page.
  const checked = (list: Exchange[]) => t.exchangeKicker(monthYearOf(oldest(list.map(factsDate)), locale));
  const page = findPage(segment, locale);

  if (page?.type === "alternatives") {
    const x = page.exchange;
    const texts = alternativesTexts(locale);
    return renderCard(locale, {
      badge: x.name,
      badgeColor: x.brandColor,
      badgeInk: x.brandInk,
      kicker: checked([x, ...alternativesTo(x, locale)]),
      title: texts.ogTitle(x.name),
      subtitle: texts.ogSubtitle(alternativesTo(x, locale).map((a) => a.name).join(" · ")),
      footer: t.footer,
    });
  }
  if (page?.type === "versus") {
    const { a, b } = page.pair;
    return renderCard(locale, {
      badge: t.versusBadge,
      kicker: checked([a, b]),
      title: `${a.name} vs ${b.name}`,
      subtitle: t.versusSubtitle(feePair(a.futuresFees), feePair(b.futuresFees), leverageOf(a), leverageOf(b)),
      footer: t.footer,
    });
  }
  if (page?.type === "referral") {
    const e = page.exchange;
    return renderCard(locale, {
      badge: e.name,
      badgeColor: e.brandColor,
      badgeInk: e.brandInk,
      kicker: checked([e]),
      title: t.exchangeTitle(e),
      subtitle: t.exchangeSubtitle(e),
      footer: t.footer,
    });
  }
  // Hub, about and legal pages show the general card of the language.
  return renderCard(locale, {
    kicker: t.homeKicker(monthYearFor(locale)),
    title: t.homeTitle,
    subtitle: exchangesFor(locale)
      .map((e) => e.name)
      .join(" · "),
    footer: t.footer,
  });
}
