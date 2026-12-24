/**
 * What trading a given volume costs in fees at an exchange's entry tier.
 *
 *   cost = volume × (maker share × maker rate + taker share × taker rate), the rates in basis points / 10,000
 *
 * Nothing is rounded on the way; `feeCost` rounds the result to the cent. Where an exchange has no single
 * rate – its spot rate depends on the account type, or a rate is under review – the cost is `null`, never 0.
 */
import type { Exchange, Fee } from "@/data/types";
import { rateValue } from "@/i18n/config";
import { rankedOnSpot } from "./fees";

/** A rate as basis points: "0.10%" → 10, "0,055 %" → 5.5. */
export const bps = (rate: string) => Math.round(rateValue(rate) * 1e6) / 1e4;

export type CostInput = {
  /** Traded volume, in the currency the cost is wanted in. */
  volume: number;
  /** Share of the volume filled as maker, 0 to 1; the rest is taker volume. */
  makerShare: number;
  makerBps: number;
  takerBps: number;
};

export function feeCost({ volume, makerShare, makerBps, takerBps }: CostInput): number {
  if (!(volume >= 0) || !Number.isFinite(volume)) throw new RangeError("feeCost: volume must be a number of 0 or more");
  if (!(makerShare >= 0 && makerShare <= 1)) throw new RangeError("feeCost: makerShare must be between 0 and 1");
  if (!(makerBps >= 0 && takerBps >= 0)) throw new RangeError("feeCost: rates must be 0 or more");
  return Math.round((volume * (makerShare * makerBps + (1 - makerShare) * takerBps)) / 100) / 100;
}

const costAt = (f: Fee, volume: number, makerShare: number) => feeCost({ volume, makerShare, makerBps: bps(f.maker), takerBps: bps(f.taker) });

/** Fee cost on perpetual futures at the entry tier, or null while the rate is under review. */
export const futuresCost = (e: Exchange, volume: number, makerShare: number): number | null =>
  e.futuresFees.status === "needs_review" ? null : costAt(e.futuresFees, volume, makerShare);

/** Fee cost on spot at the entry tier, or null where the exchange has no single verified spot rate. */
export const spotCost = (e: Exchange, volume: number, makerShare: number): number | null => (rankedOnSpot(e) ? costAt(e.spotFees, volume, makerShare) : null);

/** Fee cost on spot for each account type of the exchange, in the order of its fee records. */
export const spotCostByAccount = (e: Exchange, volume: number, makerShare: number) =>
  [e.spotFees, ...(e.spotFeesOther ?? [])].map((f) => ({ account: f.account, cost: f.status === "needs_review" ? null : costAt(f, volume, makerShare) }));
