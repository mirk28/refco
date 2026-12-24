// Adapter for the behaviour contract of the external audit of 2026-12-24 (Referral_Claude_Code_Kit, tests/cases.json).
// This site answers the cases about fee data of an exchange; the cases about the Binance referral rules are answered
// by the adapter of binance-referral-code.net, which merges this file's output (its option --merge).
// It gets the id and the input of each case, calls the real functions of src/lib/compare.ts and writes what they return.
// The expected values are not in this repository: test/audit-case-inputs.json holds id and input only, and the
// comparison is done by the kit's own script:
//   node --import ./test/register.mjs test/audit-adapter.mjs test/audit-case-inputs.json actual-refco.json
//   python -I <kit>/tests/check_cases.py <merged actual.json>
import { readFileSync, writeFileSync } from "node:fs";
import { exchanges } from "@/data/exchanges";
import { rankedOnSpot, spotEdge, spotRates } from "@/lib/compare";

const [casesFile = "test/audit-case-inputs.json", outFile = "actual-refco.json"] = process.argv.slice(2);
const out = {};
for (const { id, input: i } of JSON.parse(readFileSync(casesFile, "utf8"))) {
  if (!("exchange" in i)) continue;
  const found = exchanges.find((e) => e.name === i.exchange);
  if (!found) throw new Error(`${id}: unknown exchange ${i.exchange}`);
  // A conflict between the sources of a rate is what the data marks as "needs_review".
  const mark = (f) => (i.sourceConflict ? { ...f, status: "needs_review" } : f);
  const e = { ...found, spotFees: mark(found.spotFees), spotFeesOther: found.spotFeesOther?.map(mark) };
  const others = exchanges.filter((x) => x.slug !== e.slug);
  out[id] = {
    // One verified spot rate that every new account pays, whatever its account type.
    universalRate: rankedOnSpot(e),
    // Does the spot row of any pair page name a winner?
    scoreWinner: others.some((x) => ["a", "b"].includes(spotEdge(x, e))),
    // For the reader of this file, not compared: the rate that applies to the account of the case.
    applies: spotRates(found)
      .filter((f) => !f.account || f.account === (i.xPerps ? "spot_and_derivatives" : "spot_only"))
      .map((f) => ({ entity: f.entity, account: f.account ?? null, maker: f.maker, taker: f.taker, effectiveFrom: f.effectiveFrom ?? null, verifiedAt: f.verifiedAt ?? null })),
  };
}
writeFileSync(outFile, JSON.stringify(out, null, 1));
console.log(`${Object.keys(out).length} case(s) answered -> ${outFile}`);
