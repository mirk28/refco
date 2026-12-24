// Run: npm test
// The real comparison logic (src/lib/compare.ts, src/lib/versus.ts) and the English sentences built from it.
import test from "node:test";
import assert from "node:assert/strict";
import { exchanges } from "@/data/exchanges";
import { versusPairs, versusPairsFor } from "@/data/versus";
import { locales } from "@/i18n/config";
import { compareText } from "@/i18n/compare";
import { versusText } from "@/i18n/versus";
import {
  addLater,
  alternativesTo,
  byAccountType,
  cheaperOnSpot,
  largerMarket,
  lowestSpot,
  rankedOnSpot,
  spotComparable,
  spotEdge,
  spotFee,
  spotPair,
  spotRates,
  spotRivals,
} from "@/lib/compare";
import { buildVersusFaqs, feeScope, scoreRows, scoreSummary, versusAnswer } from "@/lib/versus";

const by = (slug) => exchanges.find((e) => e.slug === slug);
const [binance, okx, bybit, gate, mexc] = ["binance", "okx", "bybit", "gate", "mexc"].map(by);
const ct = compareText("en");
const vt = versusText("en");
const row = (a, b, label) => scoreRows(a, b).find((r) => r.label === label);
/** A copy of an exchange whose spot rates are marked as conflicting with their source. */
const underReview = (e) => ({ ...e, spotFees: { ...e.spotFees, status: "needs_review" } });

test("OKX has one spot rate per account type, and the range is what is shown", () => {
  assert.deepEqual(spotRates(okx).map((f) => [f.account, f.maker, f.taker]), [
    ["spot_and_derivatives", "0.08%", "0.10%"],
    ["spot_only", "0.10%", "0.20%"],
  ]);
  assert.deepEqual(byAccountType(exchanges), [okx]);
  assert.equal(rankedOnSpot(okx), false);
  assert.deepEqual(spotFee(okx), { maker: "0.08%–0.10%", taker: "0.10%–0.20%" });
  assert.equal(spotPair(binance), "0.10% / 0.10%");
  for (const f of spotRates(okx)) assert.ok(f.entity && f.verifiedAt && f.sourceUrl, "every OKX spot record names platform, date and source");
});

test("a spot rate that depends on the account type wins a row only if every account type agrees", () => {
  // Binance 0.10 / 0.10: OKX is cheaper for makers with derivatives enabled and dearer for takers on a spot-only account.
  assert.equal(spotEdge(binance, okx), null);
  assert.equal(spotEdge(okx, binance), null);
  assert.equal(spotComparable(binance, okx), false);
  assert.equal(cheaperOnSpot(okx, binance), false);
  assert.equal(cheaperOnSpot(binance, okx), false);
  // MEXC 0.00 / 0.05 is below both OKX rates.
  assert.equal(spotEdge(mexc, okx), "a");
  assert.equal(spotEdge(okx, mexc), "b");
  assert.equal(cheaperOnSpot(mexc, okx), true);
  // Two single rates are compared as before.
  assert.equal(spotEdge(binance, bybit), "tie");
  assert.equal(spotEdge(mexc, binance), "a");
});

test("a rate under review decides nothing and is not shown", () => {
  const open = underReview(binance);
  assert.equal(rankedOnSpot(open), false);
  assert.equal(spotEdge(open, mexc), null);
  assert.equal(spotEdge(mexc, open), null);
  assert.equal(cheaperOnSpot(mexc, open), false);
  assert.throws(() => spotFee(open), /needs_review/);
  assert.deepEqual(lowestSpot([open, mexc, bybit]), [mexc]);
});

test("the lowest spot fee is named only while no account-dependent rate could undercut it", () => {
  assert.deepEqual(lowestSpot(exchanges), [mexc]);
  assert.deepEqual(spotRivals(exchanges), []);
  const withoutMexc = exchanges.filter((e) => e !== mexc);
  assert.ok(!lowestSpot(withoutMexc).includes(okx));
  assert.deepEqual(spotRivals(withoutMexc), [okx]);
});

test("scorecard: the spot row of Binance and OKX has no winner and names what the rate applies to", () => {
  const r = row(binance, okx, vt.rows.spotFees.label);
  assert.equal(r.edge, null);
  assert.equal(r.a, "0.10% / 0.10%");
  assert.equal(r.b, "0.08%–0.10% / 0.10%–0.20%");
  assert.equal(r.noteA, "binance.com");
  assert.equal(r.noteB, "OKX Europe");
  assert.equal(row(mexc, okx, vt.rows.spotFees.label).edge, "a");
  assert.equal(feeScope(mexc.futuresFees), "mexc.com · ETHUSDT");
  assert.equal(row(binance, mexc, vt.rows.futuresFees.label).noteB, "mexc.com · ETHUSDT");
  assert.equal(feeScope(bybit.futuresFees), "bybit.com");
});

test("scorecard: leverage is not a point, and market size is one point", () => {
  for (const { a, b } of versusPairs) {
    const rows = scoreRows(a, b);
    assert.equal(rows.find((r) => r.label === vt.rows.leverage.label).edge, null, `${a.name} vs ${b.name}: leverage`);
    assert.equal(rows.filter((r) => r.label === vt.rows.marketSize.label).length, 1);
    assert.equal(new Set(rows.map((r) => r.label)).size, rows.length, "row labels are unique");
    const s = scoreSummary(a, b);
    assert.equal(s.a.length + s.b.length + s.tie.length, s.measurable);
    assert.equal(s.measurable, rows.filter((r) => r.edge !== null).length);
    assert.ok(!s.a.concat(s.b, s.tie).some((r) => r.topic === ""), "a counted row has a name for the answer sentence");
  }
  assert.equal(vt.rows.leverage.topic, "");
  // Fixed figures, so that a new market snapshot does not change what is tested: one point when open interest, volume and
  // markets all agree, none as soon as one of the three points the other way.
  const sized = (e, openInterestBn, volume24hBn, markets) => ({ ...e, market: { ...e.market, openInterestBn, volume24hBn, markets } });
  const big = sized(binance, 30, 20, 800);
  const small = sized(okx, 8, 10, 500);
  const mixed = sized(gate, 13, 5, 900);
  assert.equal(largerMarket(big, small), true);
  assert.equal(row(big, small, vt.rows.marketSize.label).edge, "a");
  assert.equal(largerMarket(big, mixed), false);
  assert.equal(largerMarket(mixed, big), false);
  assert.equal(row(big, mixed, vt.rows.marketSize.label).edge, null);
});

test("English sentences: spot fees of Binance and OKX are stated as depending on the account type", () => {
  const sentence = ct.feeSentence(binance, okx, "spot");
  assert.match(sentence, /0\.10% \/ 0\.10%/);
  assert.match(sentence, /0\.08%–0\.10% \/ 0\.10%–0\.20%/);
  assert.match(sentence, /depends on the account type/);
  assert.doesNotMatch(sentence, /is cheaper for/);
  assert.match(ct.feeSentence(mexc, okx, "spot"), /MEXC is cheaper whichever account type applies/);
  assert.match(ct.feeSummary(binance, alternativesTo(binance, "en"), "spot"), /Depends on the account type: OKX \(0\.08%–0\.10% \/ 0\.10%–0\.20%\)/);
  assert.match(ct.feeSummary(okx, alternativesTo(okx, "en"), "spot"), /Cheaper: MEXC/);
  for (const [a, x] of [[okx, binance], [binance, okx]]) {
    const points = ct.advantages(a, x).join(" | ");
    assert.doesNotMatch(points, /spot/i, `${a.name} over ${x.name}: no spot advantage`);
    assert.doesNotMatch(points, /leverage/i);
    assert.doesNotMatch(points, /derivatives markets/i);
  }
});

test("English answers: no cheapest on spot where OKX could undercut, and OKX is named where it was left out", () => {
  const fees = (x) => ct.buildAlternativesFaqs(x, alternativesTo(x, "en")).flatMap((g) => g.faqs);
  const find = (x, start) => fees(x).find((f) => f.q.startsWith(start)).a;
  assert.match(find(mexc, "Which MEXC alternative has the lowest fees"), /no exchange is cheapest for everyone/);
  assert.match(find(binance, "Which Binance alternative has the lowest fees"), /On spot, MEXC is cheapest with 0\.00% \/ 0\.05%/);
  assert.match(find(binance, "Which exchanges are cheaper than Binance"), /OKX's spot rate depends on the account type: 0\.08%–0\.10% \/ 0\.10%–0\.20%/);
  assert.match(find(okx, "Which OKX alternative has the lowest fees"), /OKX's spot rate depends on the account type/);
});

test("no page claims depth, liquidity or spreads from open interest", () => {
  const texts = [];
  for (const { a, b } of versusPairs) {
    texts.push(versusAnswer(a, b), vt.depthSentence(a, b), ...buildVersusFaqs(a, b).flatMap((g) => g.faqs.flatMap((f) => [f.q, f.a])));
    texts.push(...scoreRows(a, b).flatMap((r) => [r.label, r.topic]));
  }
  for (const x of exchanges) {
    const alts = alternativesTo(x, "en");
    texts.push(ct.quickAnswer(x, alts), ...ct.buildAlternativesFaqs(x, alts).flatMap((g) => g.faqs.flatMap((f) => [f.q, f.a])));
    texts.push(x.tagline, x.quickAnswer, ...x.about, ...x.pros, ...x.bestFor, ...x.highlights.flatMap((h) => [h.title, h.text]));
  }
  for (const t of texts) assert.doesNotMatch(t, /deepest|deeper market|tight(er)? spreads|deepest liquidity/i);
  assert.match(vt.depthSentence(binance, okx), /did not measure spreads or order-book depth/);
  const home = getDictionary("en").home;
  assert.doesNotMatch(home.compareLead, /depth/i);
  // No promise about how often the site is checked: the dates on the pages say it.
  for (const card of home.trustCards) assert.doesNotMatch(`${card.title} ${card.text}`, /regularly|fresh/i);
});

test("Binance: both ways to bind a code after registration are told apart", () => {
  assert.equal(addLater(binance), "yes");
  assert.match(binance.referral.afterSignup, /Rebind/);
  assert.match(binance.referral.afterSignup, /30 days/);
  assert.match(binance.referral.afterSignup, /does not guarantee approval/);
  assert.match(binance.referral.afterSignup, /never a reason to trade more/);
});

test("21 pairs in each of the 21 languages: 441 pair pages", () => {
  assert.equal(versusPairs.length, 21);
  assert.equal(locales.length, 21);
  assert.equal(locales.reduce((n, l) => n + versusPairsFor(l).length, 0), 441);
});

/* ------------------------------ every language ------------------------------ */

import { readFileSync, readdirSync } from "node:fs";
import { exchangesFor } from "@/data/i18n";
import { getDictionary } from "@/i18n";
import { alternativesTexts } from "@/i18n/alternatives";

// TEST_LOCALES=en,de narrows the tests of this section to some languages (while a language is being written).
const checked = process.env.TEST_LOCALES ? process.env.TEST_LOCALES.split(",") : locales;

const textFiles = (locale) => [
  `src/i18n/${locale}.tsx`,
  `src/i18n/compare/${locale}.ts`,
  `src/i18n/versus/${locale}.tsx`,
  `src/i18n/alternatives/${locale}.tsx`,
  ...(locale === "en"
    ? []
    : [`src/data/i18n/${locale}`, `src/data/i18n/${locale}/alternatives`].flatMap((dir) => readdirSync(dir).filter((f) => f.endsWith(".ts")).map((f) => `${dir}/${f}`))),
];

test("no language file holds a sentence that is still to be written", () => {
  for (const locale of checked) for (const file of textFiles(locale)) assert.ok(!readFileSync(file, "utf8").includes("@@WRITE"), `${file} holds a placeholder`);
});

test("every language says that OKX's spot rate depends on the account type, with both rates", () => {
  for (const locale of checked) {
    const list = exchangesFor(locale);
    const of = (slug) => list.find((e) => e.slug === slug);
    const [b, o, m] = [of("binance"), of("okx"), of("mexc")];
    const c = compareText(locale);
    const range = spotPair(o);
    assert.notEqual(range, spotPair(b), locale);
    // one sentence per exchange, with the range
    assert.ok(c.byAccount([o]).includes(range), `${locale}: byAccount`);
    assert.ok(c.byAccount([o]).includes(o.name), `${locale}: byAccount names the exchange`);
    // the pair sentence shows both rates, in both directions, and differs between "depends" and "cheaper either way"
    for (const [x, y] of [[b, o], [o, b], [m, o], [o, m]]) {
      const s = c.feeSentence(x, y, "spot");
      assert.ok(s.includes(spotPair(x)) && s.includes(spotPair(y)), `${locale}: feeSentence ${x.slug}–${y.slug} shows both rates`);
      assert.ok(s.includes(x.name) && s.includes(y.name), `${locale}: feeSentence ${x.slug}–${y.slug} names both`);
    }
    assert.notEqual(c.feeSentence(b, o, "spot").replaceAll(b.name, "").replaceAll(spotPair(b), ""), c.feeSentence(m, o, "spot").replaceAll(m.name, "").replaceAll(spotPair(m), ""), `${locale}: verdicts differ`);
    // the summaries of the alternatives pages: OKX is in none of the "cheaper / same / dearer" lists of Binance
    const others = (x) => list.filter((e) => e.slug !== x.slug).sort((p, q) => p.market.rank - q.market.rank);
    assert.ok(c.feeSummary(b, others(b), "spot").includes(`OKX (${range})`), `${locale}: feeSummary of Binance lists OKX with its range`);
    // no advantage bullet is built from OKX's first spot rate alone
    for (const bullet of [...c.advantages(o, b), ...c.advantages(b, o)]) assert.ok(!bullet.includes(o.spotFees.maker), `${locale}: advantage bullet uses one OKX spot rate: ${bullet}`);
    // FAQ of the alternatives pages: the account note is there where OKX is shown or left out
    const fees = (x) => c.buildAlternativesFaqs(x, others(x)).flatMap((g) => g.faqs);
    assert.ok(fees(o).filter((f) => f.a.includes(c.byAccount([o]))).length >= 2, `${locale}: OKX alternatives FAQ carries the account note`);
    assert.ok(fees(b).some((f) => f.a.includes(c.byAccount([o]))), `${locale}: Binance alternatives FAQ carries the account note`);
    // the fee table of the OKX page has a label for each account type, and they differ
    const rowFor = getDictionary(locale).exchange.spotRowFor;
    assert.ok(rowFor.spot_and_derivatives && rowFor.spot_only && rowFor.spot_and_derivatives !== rowFor.spot_only, `${locale}: spotRowFor`);
  }
});

test("every language: the scorecard has one market-size row, leverage is no point, the hub names the account types", () => {
  for (const locale of checked) {
    const list = exchangesFor(locale);
    const of = (slug) => list.find((e) => e.slug === slug);
    const v = versusText(locale);
    assert.equal(v.rows.leverage.topic, "", `${locale}: leverage has no topic`);
    assert.equal(v.rows.marketSize.label.split(" · ").length, 3, `${locale}: market-size label names three values`);
    assert.ok(v.rows.marketSize.topic, `${locale}: market-size topic`);
    assert.ok(v.page.appliesTo, `${locale}: appliesTo`);
    const labels = scoreRows(of("binance"), of("okx"), locale).map((r) => r.label);
    assert.equal(new Set(labels).size, labels.length, `${locale}: row labels are distinct`);
    assert.equal(scoreRows(of("binance"), of("okx"), locale).find((r) => r.label === v.rows.leverage.label).edge, null, `${locale}: leverage decides nothing`);
    const facts = {
      all: list,
      ranked: [...list].sort((p, q) => p.market.rank - q.market.rank),
      lowF: list.filter((e) => e.slug === "mexc"),
      lowS: lowestSpot(list),
      hi: list.filter((e) => e.slug === "mexc"),
      oi: list.filter((e) => e.slug === "binance"),
      mica: list.filter((e) => ["okx", "bybit", "bitget", "gate", "kucoin"].includes(e.slug)),
      micaUsable: list.filter((e) => ["okx", "bybit", "gate"].includes(e.slug)),
      date: "D1",
      marketDate: "D2",
    };
    assert.ok(v.hub.faqs(facts)[0].a.includes(compareText(locale).byAccount([of("okx")])), `${locale}: hub FAQ on fees carries the account note`);
    assert.ok(v.page.glanceNote("D2", "D1").includes("D2") && v.page.glanceNote("D2", "D1").includes("D1"), `${locale}: glanceNote keeps both dates`);
    const homeFaqs = getDictionary(locale).home.faqs("D1", "D2");
    assert.ok(homeFaqs.at(-1).a.includes("D1") && homeFaqs.at(-1).a.includes("D2"), `${locale}: the home FAQ on updates names both dates`);
  }
});

test("every language: the line above the heading names the fact check and the edit as two dates", () => {
  for (const locale of checked) {
    const v = versusText(locale);
    const lines = { exchange: getDictionary(locale).exchange.updated, pair: v.page.updated, hub: v.hub.updated, alternatives: alternativesTexts(locale).updated };
    for (const [where, line] of Object.entries(lines)) {
      const two = line("D1", "D2");
      assert.ok(two.includes("D1") && two.includes("D2"), `${locale} ${where}: both dates in "${two}"`);
      assert.equal(line("D2", "D2").split("D2").length, 2, `${locale} ${where}: one date when check and edit fall on the same day`);
    }
    assert.equal(new Set(Object.values(lines).map((line) => line("D1", "D2"))).size, 1, `${locale}: the same wording in all four places`);
  }
});
