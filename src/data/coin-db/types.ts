/**
 * The coin and stock listing database (built by `scripts/coin-db/build.mjs`).
 * The full list is the static file `public/data/coin-db.json`; `summary.ts` holds its counts and first rows.
 */

/** c = crypto, s = company share, e = ETF, m = commodity, f = FX rate or index. */
export type AssetType = "c" | "s" | "e" | "m" | "f";
export const assetTypes: AssetType[] = ["c", "s", "e", "m", "f"];

/**
 * One exchange's markets of an asset:
 * [spot quote currencies ("USDT,USDC", "" = no spot), margin (1/0), futures (max. leverage, -1 = futures without a published
 * leverage, 0 = none), the symbols traded there].
 */
export type ExchangeListing = [string, 0 | 1, number, string];

/** Index of an exchange in `CoinDb.exchanges` (same order as `exchanges` in src/data/exchanges.ts). */
export type CoinRow = {
  /** Ticker: BTC, TSLA, XAU. */
  s: string;
  t: AssetType;
  /** Name: Bitcoin, Tesla, Inc., Gold. */
  n: string;
  /** CoinGecko id (crypto). */
  id?: string;
  /** Market-cap rank on CoinGecko. */
  rk?: number;
  /** Price in USD. */
  p?: number;
  /** Change over 24 hours in percent. */
  ch?: number;
  /** Market cap, fully diluted valuation, circulating and maximum supply (crypto). */
  mc?: number;
  fdv?: number;
  cs?: number;
  ms?: number;
  /** All-time high in USD and the distance to it in percent. */
  ath?: number;
  athc?: number;
  /** 24h volume on the seven exchanges (USD-quoted spot pairs and perpetuals), in USD. */
  v?: number;
  /** Market of a share: US, HK, KR, JP, TW, CN, Pre-IPO. */
  rg?: string;
  /** Categories (indices into `CoinDb.categories`). */
  c?: number[];
  /** Token families of a share: xstock, ondo, bstock, rstock, okx-xstock. */
  tk?: string[];
  /** Listings per exchange index. */
  x: Record<string, ExchangeListing>;
};

export type CoinDb = {
  v: 1;
  generated: string;
  exchanges: string[];
  categories: string[];
  rows: CoinRow[];
};

export type CoinDbSummary = {
  generated: string;
  total: number;
  byType: Record<AssetType, number>;
  /** Counts per exchange, in the order of `exchanges`. */
  perExchange: {
    cryptoSpot: number[];
    cryptoMargin: number[];
    cryptoFutures: number[];
    tradfiSpot: number[];
    tradfiFutures: number[];
  };
  /** Crypto assets with a spot pair on all seven exchanges, and on one exchange only. */
  onAll: number;
  onOne: number;
  bytes: number;
};

/** Category keys of the build script, in its order. */
export const categoryKeys = ["l1", "l2", "defi", "meme", "ai", "gaming", "nft", "rwa", "stable", "cex", "privacy", "depin", "infra", "payments", "lst", "pow", "social"] as const;
export type CategoryKey = (typeof categoryKeys)[number];
