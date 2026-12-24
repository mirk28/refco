// Run: npm test
import test from "node:test";
import assert from "node:assert/strict";
import { bps, feeCost, futuresCost, spotCost, spotCostByAccount } from "@/lib/cost";
import { exchanges } from "@/data/exchanges";

const by = (slug) => exchanges.find((e) => e.slug === slug);

test("basis points are read from every notation", () => {
  assert.equal(bps("0.10%"), 10);
  assert.equal(bps("0.08%"), 8);
  assert.equal(bps("0.055%"), 5.5);
  assert.equal(bps("0,02 %"), 2);
  assert.equal(bps("%0,06"), 6);
  assert.equal(bps("0.00%"), 0);
});

test("10,000 USD at 10/10 against 8/10 basis points: the difference is 0, 1 and 2 USD", () => {
  const A = { makerBps: 10, takerBps: 10 };
  const B = { makerBps: 8, takerBps: 10 };
  const cost = (rates, makerShare) => feeCost({ volume: 10_000, makerShare, ...rates });
  assert.deepEqual([cost(A, 0), cost(B, 0)], [10, 10]);
  assert.deepEqual([cost(A, 0.5), cost(B, 0.5)], [10, 9]);
  assert.deepEqual([cost(A, 1), cost(B, 1)], [10, 8]);
  assert.deepEqual([0, 0.5, 1].map((s) => cost(A, s) - cost(B, s)), [0, 1, 2]);
});

test("the result is rounded to the cent and no volume costs nothing", () => {
  assert.equal(feeCost({ volume: 1234.56, makerShare: 0.3, makerBps: 2, takerBps: 5.5 }), 0.55);
  assert.equal(feeCost({ volume: 0, makerShare: 0.5, makerBps: 2, takerBps: 5 }), 0);
});

test("input outside the model is refused", () => {
  assert.throws(() => feeCost({ volume: 100, makerShare: 1.2, makerBps: 1, takerBps: 1 }), RangeError);
  assert.throws(() => feeCost({ volume: -1, makerShare: 0.5, makerBps: 1, takerBps: 1 }), RangeError);
  assert.throws(() => feeCost({ volume: 100, makerShare: 0.5, makerBps: Number.NaN, takerBps: 1 }), RangeError);
});

test("an exchange without one spot rate has no spot cost, not a cost of 0", () => {
  const okx = by("okx");
  assert.equal(spotCost(okx, 10_000, 0.5), null);
  assert.deepEqual(spotCostByAccount(okx, 10_000, 0), [
    { account: "spot_and_derivatives", cost: 10 },
    { account: "spot_only", cost: 20 },
  ]);
  assert.equal(spotCost(by("binance"), 10_000, 0.5), 10);
  assert.equal(futuresCost(by("binance"), 10_000, 0.5), 3.5);
  assert.equal(futuresCost({ ...okx, futuresFees: { ...okx.futuresFees, status: "needs_review" } }, 10_000, 0.5), null);
});
