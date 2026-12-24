import type { Metadata } from "next";
import Link from "next/link";
import { exchangePath } from "@/data/exchanges";
import { exchangesFor } from "@/data/i18n";
import { summary, topRows } from "@/data/coin-db/summary";
import { coinListLocales, coinListPath, coinsText } from "@/i18n/coins";
import { homeAnchor, homePath, localeInfo } from "@/i18n/config";
import type { Locale } from "@/i18n/config";
import { Breadcrumbs, FaqList } from "@/components/Blocks";
import { JsonLd } from "@/components/JsonLd";
import { ArrowIcon } from "@/components/Icons";
import { absoluteUrl, breadcrumbLd, faqLd, graph, monthYearOf, prettyDate, shareImages, shortMonthYearOf } from "@/lib/seo";
import { CoinExplorer } from "./CoinExplorer";

/*
 * The coin and stock listing database: which of the seven exchanges lists which asset, on spot, margin and futures.
 * Data: `scripts/coin-db/build.mjs` → `public/data/coin-db.json` (loaded in the browser) and `src/data/coin-db/summary.ts`
 * (counts and the 100 largest coins, rendered here). The exchanges in the data are in the order of `exchanges`.
 */

const dataDate = summary.generated.slice(0, 10);
const fmtInt = (n: number, locale: Locale) => n.toLocaleString(localeInfo[locale].dateLocale);
/** The counts by asset type, as the description and the lead name them. They add up to the total. */
const countsFor = (locale: Locale) => {
  const { c, s, e, m, f } = summary.byType;
  if (c + s + e + m + f !== summary.total) throw new Error("coin list: the asset types do not add up to the total");
  const n = (v: number) => fmtInt(v, locale);
  return { total: n(summary.total), crypto: n(c), shares: n(s), etfs: n(e), commodities: n(m), fx: n(f) };
};

function languages() {
  return Object.fromEntries([...coinListLocales.map((l) => [localeInfo[l].htmlLang, coinListPath(l)]), ["x-default", coinListPath("en")]]);
}

export function coinDbMetadata(locale: Locale): Metadata {
  const t = coinsText(locale);
  // The month in the title is the month of the data snapshot.
  const title = t.title(fmtInt(summary.total, locale), shortMonthYearOf(dataDate, locale));
  const description = t.description(countsFor(locale));
  const path = coinListPath(locale);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path, languages: languages() },
    openGraph: { type: "website", title, description, url: path, ...(locale === "en" ? { images: shareImages() } : { locale: localeInfo[locale].ogLocale }) },
    twitter: { card: "summary_large_image", title, description, ...(locale === "en" ? { images: shareImages() } : {}) },
  };
}

export function CoinDbPage({ locale }: { locale: Locale }) {
  const t = coinsText(locale);
  const exchanges = exchangesFor(locale);
  const path = coinListPath(locale);
  const n = (v: number) => fmtInt(v, locale);
  const date = prettyDate(dataDate, locale);
  const pe = summary.perExchange;
  const maxIdx = (a: number[]) => a.indexOf(Math.max(...a));
  const most = maxIdx(pe.cryptoSpot);
  const mostF = maxIdx(pe.cryptoFutures);
  const answer = t.answer({
    onAll: n(summary.onAll),
    onOne: n(summary.onOne),
    most: exchanges[most].name,
    mostCount: n(pe.cryptoSpot[most]),
    mostFutures: exchanges[mostF].name,
    mostFuturesCount: n(pe.cryptoFutures[mostF]),
  });
  const faqs = t.faqs({ total: n(summary.total), date, onAll: n(summary.onAll), most: exchanges[most].name, mostCount: n(pe.cryptoSpot[most]) });
  const crumbs = [
    { name: t.crumbHome, path: homePath(locale) },
    { name: t.crumbPage, path },
  ];
  const title = t.title(n(summary.total), monthYearOf(dataDate, locale));
  const description = t.description(countsFor(locale));
  const url = absoluteUrl(path);

  return (
    <>
      <JsonLd
        data={graph(
          {
            "@type": "CollectionPage",
            "@id": `${url}#webpage`,
            url,
            name: title,
            description,
            inLanguage: localeInfo[locale].htmlLang,
            isPartOf: { "@id": absoluteUrl("/#website") },
            dateModified: dataDate,
            mainEntity: { "@id": `${url}#dataset` },
          },
          {
            "@type": "Dataset",
            "@id": `${url}#dataset`,
            name: t.crumbPage,
            description,
            url,
            dateModified: summary.generated,
            isAccessibleForFree: true,
            creator: { "@id": absoluteUrl("/#organization") },
            keywords: ["crypto exchange listings", "coin list", "spot", "margin", "futures", "tokenized stocks", ...exchanges.map((e) => e.name)],
            variableMeasured: ["spot listing", "margin listing", "futures listing", "max. leverage", "price", "market cap", "24h volume", "category"],
            distribution: { "@type": "DataDownload", encodingFormat: "application/json", contentUrl: absoluteUrl("/data/coin-db.json") },
          },
          breadcrumbLd(crumbs),
          faqLd(faqs),
        )}
      />

      <section className="lp-hero">
        <div className="container">
          <Breadcrumbs items={crumbs} locale={locale} />
          <div style={{ padding: "18px 0 40px", maxWidth: 880 }}>
            <span className="updated">
              <span className="dot" aria-hidden="true" /> {t.updated(date)}
            </span>
            <h1 style={{ margin: "14px 0", fontSize: "clamp(1.9rem, 3.6vw, 2.7rem)" }}>{t.h1}</h1>
            <p className="lead" style={{ maxWidth: 840 }}>
              {t.lead(countsFor(locale))}
            </p>
            <div className="answer">
              <strong>{t.quickAnswer}</strong>
              <p>{answer}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 40 }} id="explorer" aria-labelledby="h-explorer">
        <div className="container cdb-container">
          <h2 id="h-explorer">{t.explorerTitle}</h2>
          <p className="muted" style={{ maxWidth: 880 }}>
            {t.explorerText}
          </p>
          <CoinExplorer
            ui={t.ui}
            exchanges={exchanges.map((e) => ({ slug: e.slug, name: e.name, href: exchangePath(e.slug, locale) }))}
            initialRows={topRows}
            total={summary.total}
            dataUrl={`/data/coin-db.json?v=${encodeURIComponent(summary.generated)}`}
            numberLocale={localeInfo[locale].dateLocale}
          />
        </div>
      </section>

      <div className="section" style={{ paddingTop: 16 }}>
        <div className="container">
          <article className="prose prose-wide">
            <section id="per-exchange" aria-labelledby="h-per-exchange">
              <h2 id="h-per-exchange">{t.statsTitle}</h2>
              <p>{t.statsText}</p>
              <div className="table-wrap">
                <table className="kv wider cdb-stats">
                  <thead>
                    <tr>
                      <th scope="col">{t.statsCols.exchange}</th>
                      <th scope="col">{t.statsCols.cryptoSpot}</th>
                      <th scope="col">{t.statsCols.cryptoMargin}</th>
                      <th scope="col">{t.statsCols.cryptoFutures}</th>
                      <th scope="col">{t.statsCols.tradfiSpot}</th>
                      <th scope="col">{t.statsCols.tradfiFutures}</th>
                      <th scope="col">{t.statsCols.code}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {exchanges.map((e, i) => (
                      <tr key={e.slug}>
                        <th scope="row">{e.name}</th>
                        <td>{n(pe.cryptoSpot[i])}</td>
                        <td>{pe.cryptoMargin[i] ? n(pe.cryptoMargin[i]) : "–"}</td>
                        <td>{n(pe.cryptoFutures[i])}</td>
                        <td>{pe.tradfiSpot[i] ? n(pe.tradfiSpot[i]) : "–"}</td>
                        <td>{pe.tradfiFutures[i] ? n(pe.tradfiFutures[i]) : "–"}</td>
                        <td>
                          <Link href={exchangePath(e.slug, locale)}>{t.codeLink(e.name)}</Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="small muted" style={{ marginTop: 12 }}>
                {t.statsNote(date)}
              </p>
            </section>

            <section id="sources" aria-labelledby="h-sources">
              <h2 id="h-sources">{t.sourcesTitle}</h2>
              <ul>
                {t.sources.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </section>

            <section id="faq" aria-labelledby="h-faq">
              <h2 id="h-faq">{t.faqTitle}</h2>
              <div className="faq-group">
                <FaqList faqs={faqs} />
              </div>
            </section>
          </article>
        </div>
      </div>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cta-band">
            <div>
              <h2>{t.ctaTitle}</h2>
              <p>{t.ctaText}</p>
            </div>
            <Link href={homeAnchor(locale, "exchanges")} className="btn btn-primary btn-lg">
              {t.ctaButton} <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
