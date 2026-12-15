// Builds the coin and stock listing database of the seven exchanges on the site.
//
//   node scripts/coin-db/build.mjs            fetch everything, write the outputs
//   node scripts/coin-db/build.mjs --cached   reuse the responses of today in .cache/coin-db/ (no requests)
//
// Sources (all public, no API key):
//   - the exchanges' own market lists: spot pairs, margin pairs, perpetual futures (max. leverage)
//   - the exchanges' 24h tickers: price, change and volume of every pair
//   - CoinGecko: name, rank, market cap, FDV, supply, all-time high and category of the crypto assets
//   - Nasdaq Trader symbol directory: company names of US shares and whether a ticker is an ETF
//
// Outputs:
//   public/data/coin-db.json      every asset (loaded by the filter page in the browser)
//   src/data/coin-db/summary.ts   counts per exchange and market, the date, the first rows (rendered on the server)
//
// Tokenized shares are grouped under the share they track: TSLAX (xStocks), TSLAON (Ondo), XTSLA (OKX),
// rTSLA (Bitget rStocks) and the TSLA perpetuals are one row "TSLA".
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const cacheDir = path.join(root, ".cache/coin-db");
const useCache = process.argv.includes("--cached");
fs.mkdirSync(cacheDir, { recursive: true });

/* ---------------------------------- fetching --------------------------------- */

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const today = new Date().toISOString().slice(0, 10);

async function get(name, url, { tries = 6, gap = 0, text = false } = {}) {
  const file = path.join(cacheDir, `${today}_${name}.${text ? "txt" : "json"}`);
  if (fs.existsSync(file) && (useCache || name.startsWith("cg_"))) {
    const raw = fs.readFileSync(file, "utf8");
    return text ? raw : JSON.parse(raw);
  }
  if (useCache) throw new Error(`not cached: ${name}`);
  for (let i = 1; i <= tries; i++) {
    if (gap) await sleep(gap);
    try {
      const res = await fetch(url, { headers: { "user-agent": "refco-coin-db/1.0", accept: text ? "text/plain" : "application/json" } });
      if (res.status === 429 || res.status >= 500) {
        const wait = Math.min(90_000, 15_000 * i);
        console.warn(`  ${name}: HTTP ${res.status}, waiting ${wait / 1000}s`);
        await sleep(wait);
        continue;
      }
      if (!res.ok) throw new Error(`${name}: HTTP ${res.status}`);
      const raw = await res.text();
      const data = text ? raw : JSON.parse(raw);
      fs.writeFileSync(file, raw);
      return data;
    } catch (err) {
      if (i === tries) throw err;
      console.warn(`  ${name}: ${err.message}, retry ${i}`);
      await sleep(3000 * i);
    }
  }
  throw new Error(`${name}: gave up`);
}

/** Bybit pages with a cursor. */
async function bybitAll(name, category) {
  const list = [];
  let cursor = "";
  for (let page = 0; page < 20; page++) {
    const url = `https://api.bybit.com/v5/market/instruments-info?category=${category}&limit=1000${cursor ? `&cursor=${encodeURIComponent(cursor)}` : ""}`;
    const r = await get(`${name}_${page}`, url);
    list.push(...r.result.list);
    cursor = r.result.nextPageCursor;
    if (!cursor) break;
  }
  return list;
}

/* ------------------------------- normalisation ------------------------------- */

const EXCHANGES = ["binance", "okx", "bybit", "bitget", "gate", "kucoin", "mexc"];
const X = Object.fromEntries(EXCHANGES.map((e, i) => [e, i]));

const FIAT = new Set(
  "USD EUR GBP TRY BRL AUD JPY PLN ARS ZAR UAH RUB IDR NGN MXN CZK RON AED KZT INR KRW VND PHP THB COP PEN CLP CHF CAD SEK NOK DKK HUF BGN SGD HKD NZD TWD SAR".split(" "),
);
/** Leveraged tokens (BTC3L, ETH5S …) are products of the exchange, not assets. */
const leveraged = (s, name = "") => /^[A-Z0-9]{2,}[2-5][LS]$/.test(s) || /\b[2-5]x (long|short)\b/i.test(name);
const DIVISOR = /^(1000000|100000|10000|1000|1M|1K)(?=[A-Z])/;

/** Commodities: other spellings of a ticker, and the names. */
const COMMODITY_ALIAS = {
  GOLD: "XAU", SILVER: "XAG", PLATINUM: "XPT", PALLADIUM: "XPD", COPPER: "XCU", HG: "XCU", WTI: "CL", USOIL: "CL", BRENT: "BZ", UKOIL: "BZ",
  NATGAS: "NG", ALUMINUM: "XAL", ALUMINIUM: "XAL", LEAD: "XPB", NICKEL: "XNI",
};
const COMMODITY_NAME = {
  XAU: "Gold", XAG: "Silver", XPT: "Platinum", XPD: "Palladium", XCU: "Copper", CL: "WTI crude oil", BZ: "Brent crude oil", NG: "Natural gas",
  XAL: "Aluminium", XPB: "Lead", XNI: "Nickel", H100: "H100 GPU rental price",
};
const commodityTicker = (s) => COMMODITY_ALIAS[s] ?? (COMMODITY_NAME[s] ? s : undefined);
/** Tokens that hold gold: crypto assets, even where an exchange files them under metals. */
const GOLD_TOKENS = new Set(["PAXG", "XAUT", "KAU", "XAUM", "DGX"]);
const FX = new Set(["EURUSD", "GBPUSD", "USDJPY", "USDBRL", "AUDUSD", "USDCAD", "USDCHF", "NZDUSD", "USDCNH"]);
const INDEX_NAMES = {
  NAS100: "Nasdaq 100", SPX500: "S&P 500", SP500: "S&P 500", US30: "Dow Jones 30", US2000: "Russell 2000", JP225: "Nikkei 225", JPN225: "Nikkei 225",
  HK50: "Hang Seng 50", GER40: "DAX 40", UK100: "FTSE 100", AUS200: "ASX 200", KR200: "KOSPI 200", TW88: "Taiwan index", HSCHKD: "Hang Seng China Enterprises",
  B200: "B200 index", BVOL: "Bitcoin volatility", EVOL: "Ether volatility", GVZ: "Gold volatility", VOLX: "Volatility index",
  BTCDOM: "Bitcoin dominance index", DEFI: "DeFi composite index", ALL: "Binance all-coin index",
};

/* ---------------------------------- the rows --------------------------------- */

/**
 * key "c:BTC" | "s:TSLA" | "e:SPY" | "m:XAU" | "f:EURUSD" (crypto, share, ETF, commodity, FX/index)
 * per exchange: spot quotes, margin, futures leverage, the symbols traded there
 */
const assets = new Map();
function asset(type, ticker) {
  const key = `${type}:${ticker}`;
  let a = assets.get(key);
  if (!a) {
    a = { type, ticker, names: [], region: "", ex: EXCHANGES.map(() => ({ spot: new Set(), margin: false, lev: 0, fut: false, syms: new Set() })), px: [], tags: new Set() };
    assets.set(key, a);
  }
  return a;
}
const nameOf = (a, n, weight = 1) => {
  if (n && n.trim()) a.names.push({ n: n.trim(), w: weight });
};

/* --------------------------- share / ETF classifier --------------------------- */

let usListed = new Map(); // ticker -> { name, etf }
const shareType = (ticker, hint) => {
  if (hint === "e") return "e";
  const us = usListed.get(ticker);
  if (us?.etf) return "e";
  return "s";
};
const cleanShareName = (n = "") =>
  n
    .replace(/\s*\((?:Ondo|bStocks)[^)]*\)\s*$/i, "")
    .replace(/\s+(xStock|Ondo Tokenized|Tokenized Stock|rStock|\(Ondo Tokenized\))\s*$/i, "")
    .replace(/\s+-\s+.*$/, "")
    .replace(/\s+(Common Stock|Class [A-C] Common Stock|Ordinary Shares|American Depositary Shares.*)$/i, "")
    .trim();

/* ------------------------------------ main ----------------------------------- */

async function main() {
  console.log("Nasdaq symbol directory …");
  for (const [name, url, symCol, nameCol, etfCol] of [
    ["nasdaqlisted", "https://www.nasdaqtrader.com/dynamic/SymDir/nasdaqlisted.txt", 0, 1, 6],
    ["otherlisted", "https://www.nasdaqtrader.com/dynamic/SymDir/otherlisted.txt", 0, 1, 4],
  ]) {
    const txt = await get(name, url, { text: true });
    for (const line of txt.split(/\r?\n/).slice(1)) {
      const c = line.split("|");
      if (c.length < 5 || c[0].startsWith("File Creation")) continue;
      const sym = c[symCol].replace(/[.$]/g, "");
      if (!usListed.has(sym)) usListed.set(sym, { name: c[nameCol], etf: c[etfCol] === "Y" });
    }
  }
  console.log(`  ${usListed.size} US tickers`);

  console.log("Exchange markets …");
  const [
    binSpot, binFut, binTick, binFutTick,
    okxSpot, okxMargin, okxSwap, okxSpotTick, okxSwapTick,
    bybSpot, bybLin, bybSpotTick, bybLinTick,
    bgSpot, bgMargin, bgFutUsdt, bgFutUsdc, bgFutCoin, bgSpotTick, bgFutTick,
    gateSpot, gateMargin, gateFut, gateSpotTick, gateFutTick,
    kuSpot, kuCur, kuFut, kuTick,
    mxSpot, mxFut, mxTick, mxFutTick,
  ] = await Promise.all([
    get("binance_spot", "https://api.binance.com/api/v3/exchangeInfo?permissions=SPOT"),
    get("binance_fut", "https://fapi.binance.com/fapi/v1/exchangeInfo"),
    get("binance_spot_tick", "https://api.binance.com/api/v3/ticker/24hr"),
    get("binance_fut_tick", "https://fapi.binance.com/fapi/v1/ticker/24hr"),
    get("okx_spot", "https://www.okx.com/api/v5/public/instruments?instType=SPOT"),
    get("okx_margin", "https://www.okx.com/api/v5/public/instruments?instType=MARGIN"),
    get("okx_swap", "https://www.okx.com/api/v5/public/instruments?instType=SWAP"),
    get("okx_spot_tick", "https://www.okx.com/api/v5/market/tickers?instType=SPOT"),
    get("okx_swap_tick", "https://www.okx.com/api/v5/market/tickers?instType=SWAP"),
    bybitAll("bybit_spot", "spot"),
    bybitAll("bybit_linear", "linear"),
    get("bybit_spot_tick", "https://api.bybit.com/v5/market/tickers?category=spot"),
    get("bybit_linear_tick", "https://api.bybit.com/v5/market/tickers?category=linear"),
    get("bitget_spot", "https://api.bitget.com/api/v2/spot/public/symbols"),
    get("bitget_margin", "https://api.bitget.com/api/v2/margin/currencies"),
    get("bitget_fut_usdt", "https://api.bitget.com/api/v2/mix/market/contracts?productType=USDT-FUTURES"),
    get("bitget_fut_usdc", "https://api.bitget.com/api/v2/mix/market/contracts?productType=USDC-FUTURES"),
    get("bitget_fut_coin", "https://api.bitget.com/api/v2/mix/market/contracts?productType=COIN-FUTURES"),
    get("bitget_spot_tick", "https://api.bitget.com/api/v2/spot/market/tickers"),
    get("bitget_fut_tick", "https://api.bitget.com/api/v2/mix/market/tickers?productType=USDT-FUTURES"),
    get("gate_spot", "https://api.gateio.ws/api/v4/spot/currency_pairs"),
    get("gate_margin", "https://api.gateio.ws/api/v4/margin/uni/currency_pairs"),
    get("gate_fut", "https://api.gateio.ws/api/v4/futures/usdt/contracts"),
    get("gate_spot_tick", "https://api.gateio.ws/api/v4/spot/tickers"),
    get("gate_fut_tick", "https://api.gateio.ws/api/v4/futures/usdt/tickers"),
    get("kucoin_spot", "https://api.kucoin.com/api/v2/symbols"),
    get("kucoin_currencies", "https://api.kucoin.com/api/v3/currencies"),
    get("kucoin_fut", "https://api-futures.kucoin.com/api/v1/contracts/active"),
    get("kucoin_tick", "https://api.kucoin.com/api/v1/market/allTickers"),
    get("mexc_spot", "https://api.mexc.com/api/v3/exchangeInfo"),
    get("mexc_fut", "https://contract.mexc.com/api/v1/contract/detail"),
    get("mexc_tick", "https://api.mexc.com/api/v3/ticker/24hr"),
    get("mexc_fut_tick", "https://contract.mexc.com/api/v1/contract/ticker"),
  ]);

  /* ---- ticker lookups: symbol -> { p, ch, v } (price, 24h change %, 24h quote volume in USD) ---- */
  const USDQ = new Set(["USDT", "USDC", "USD", "FDUSD", "USD1"]);
  const tick = EXCHANGES.map(() => ({ spot: new Map(), fut: new Map() }));
  const num = (v) => (v === undefined || v === null || v === "" ? NaN : Number(v));
  const putT = (ex, kind, sym, p, ch, v) => {
    p = num(p);
    if (!(p > 0)) return;
    tick[X[ex]][kind].set(sym, { p, ch: num(ch), v: num(v) || 0 });
  };
  for (const t of binTick) putT("binance", "spot", t.symbol, t.lastPrice, t.priceChangePercent, t.quoteVolume);
  for (const t of binFutTick) putT("binance", "fut", t.symbol, t.lastPrice, t.priceChangePercent, t.quoteVolume);
  for (const t of okxSpotTick.data) putT("okx", "spot", t.instId, t.last, ((t.last - t.open24h) / t.open24h) * 100, t.volCcy24h);
  for (const t of okxSwapTick.data) putT("okx", "fut", t.instId, t.last, ((t.last - t.open24h) / t.open24h) * 100, num(t.volCcy24h) * num(t.last));
  for (const t of bybSpotTick.result.list) putT("bybit", "spot", t.symbol, t.lastPrice, num(t.price24hPcnt) * 100, t.turnover24h);
  for (const t of bybLinTick.result.list) putT("bybit", "fut", t.symbol, t.lastPrice, num(t.price24hPcnt) * 100, t.turnover24h);
  for (const t of bgSpotTick.data) putT("bitget", "spot", t.symbol, t.lastPr, num(t.change24h) * 100, t.quoteVolume);
  for (const t of bgFutTick.data) putT("bitget", "fut", t.symbol, t.lastPr, num(t.change24h) * 100, t.usdtVolume ?? t.quoteVolume);
  for (const t of gateSpotTick) putT("gate", "spot", t.currency_pair, t.last, t.change_percentage, t.quote_volume);
  for (const t of gateFutTick) putT("gate", "fut", t.contract, t.last, t.change_percentage, t.volume_24h_quote);
  for (const t of kuTick.data.ticker) putT("kucoin", "spot", t.symbol, t.last, num(t.changeRate) * 100, t.volValue);
  for (const t of kuFut.data) putT("kucoin", "fut", t.symbol, t.lastTradePrice, num(t.priceChgPct) * 100, t.turnoverOf24h);
  for (const t of mxTick) putT("mexc", "spot", t.symbol, t.lastPrice, num(t.priceChangePercent) * 100, t.quoteVolume);
  for (const t of mxFutTick.data) putT("mexc", "fut", t.symbol, t.lastPrice, num(t.riseFallRate) * 100, t.amount24);

  /** Records a spot pair; quote-USD pairs add their price and volume. */
  const addSpot = (a, ex, sym, quote, tickKey, div = 1) => {
    const e = a.ex[X[ex]];
    e.spot.add(quote);
    e.syms.add(sym);
    const t = tick[X[ex]].spot.get(tickKey);
    if (t && USDQ.has(quote)) a.px.push({ ...t, p: t.p / div, w: t.v, kind: "spot" });
  };
  const addFut = (a, ex, sym, lev, tickKey, div = 1) => {
    const e = a.ex[X[ex]];
    e.fut = true;
    e.lev = Math.max(e.lev, Math.round(num(lev) || 0));
    e.syms.add(sym);
    const t = tick[X[ex]].fut.get(tickKey);
    if (t) a.px.push({ ...t, p: t.p / div, w: t.v, kind: "fut" });
  };

  /* ---- spot tokenized shares: provider rules ---- */
  // returns { ticker, provider } or undefined
  const xStock = (s) => (/^[A-Z0-9]{1,6}X$/.test(s) ? s.slice(0, -1) : undefined);
  const ondo = (s) => (/^[A-Z0-9]{1,6}ON$/.test(s) ? s.slice(0, -2) : undefined);

  /** A crypto base asset (1000PEPE → PEPE where PEPE is known). */
  const spotBases = new Set();
  const MULT = { "1000000": 1e6, "100000": 1e5, "10000": 1e4, "1000": 1e3, "1M": 1e6, "1K": 1e3 };
  /** [ticker, how many units one contract or token stands for] */
  const cryptoTickerDiv = (s) => {
    if (s === "XBT") return ["BTC", 1];
    const m = DIVISOR.exec(s);
    if (m && spotBases.has(s.slice(m[0].length))) return [s.slice(m[0].length), MULT[m[1]]];
    const tail = /^([A-Z0-9]+?)(1000|10000|1000000)$/.exec(s);
    if (tail && spotBases.has(tail[1])) return [tail[1], MULT[tail[2]]];
    return [s, 1];
  };
  const cryptoTicker = (s) => cryptoTickerDiv(s)[0];
  const divOf = (s) => cryptoTickerDiv(s)[1];

  /* ================================ spot ================================ */
  // Binance
  for (const s of binSpot.symbols) {
    if (s.status !== "TRADING" || !s.isSpotTradingAllowed) continue;
    spotBases.add(s.baseAsset);
  }
  // collect bases of all exchanges first (for the 1000-prefix check)
  for (const s of okxSpot.data) spotBases.add(s.baseCcy);
  for (const s of bybSpot) spotBases.add(s.baseCoin);
  for (const s of bgSpot.data) spotBases.add(s.baseCoin);
  for (const s of gateSpot) spotBases.add(s.base);
  for (const s of kuSpot.data) spotBases.add(s.baseCurrency);
  for (const s of mxSpot.symbols) spotBases.add(s.baseAsset);

  // Binance spot flags nothing: its bStocks (TSLAB, NVDAB …) are known by their CoinGecko names.
  const CG = "https://api.coingecko.com/api/v3";
  const cgList = await get("cg_list", `${CG}/coins/list`, { gap: 2500 });
  const bStock = (s) => (/^[A-Z0-9]{1,10}B$/.test(s) ? s.slice(0, -1) : undefined);
  const bStocks = new Map(); // base -> clean name
  for (const c of cgList) {
    const sym = c.symbol.toUpperCase();
    if (/\(bStocks Tokenized (Stock|ETF)\)/i.test(c.name) && bStock(sym)) bStocks.set(sym, c.name.replace(/\s*\(bStocks[^)]*\)\s*$/i, "").trim());
  }

  for (const s of binSpot.symbols) {
    if (s.status !== "TRADING" || !s.isSpotTradingAllowed) continue;
    if (FIAT.has(s.baseAsset) || leveraged(s.baseAsset)) continue;
    let a;
    if (bStocks.has(s.baseAsset)) {
      const t = bStock(s.baseAsset);
      a = asset(shareType(t), t);
      a.tags.add("bstock");
      nameOf(a, bStocks.get(s.baseAsset), 2);
    } else a = asset("c", cryptoTicker(s.baseAsset));
    addSpot(a, "binance", s.symbol, s.quoteAsset, s.symbol, a.type === "c" ? divOf(s.baseAsset) : 1);
    if (s.isMarginTradingAllowed) a.ex[X.binance].margin = true;
  }

  // OKX: instCategory 1 crypto, 3 shares, 4 commodities
  for (const s of okxSpot.data) {
    if (s.state !== "live") continue;
    const base = s.baseCcy;
    if (FIAT.has(base)) continue;
    let a;
    if (s.instCategory === "3" && /^X[A-Z0-9]+$/.test(base)) {
      const t = base.slice(1);
      a = asset(shareType(t), t);
      a.tags.add("okx-xstock");
    } else a = asset("c", cryptoTicker(base));
    addSpot(a, "okx", s.instId, s.quoteCcy, s.instId, a.type === "c" ? divOf(base) : 1);
  }
  for (const s of okxMargin.data) {
    if (s.state !== "live") continue;
    const base = s.baseCcy;
    const key = s.instCategory === "3" && /^X/.test(base) ? null : `c:${base}`;
    if (key && assets.has(key)) assets.get(key).ex[X.okx].margin = true;
  }

  // Bybit: symbolType xstocks
  for (const s of bybSpot) {
    if (s.status !== "Trading") continue;
    const base = s.baseCoin;
    if (FIAT.has(base) || leveraged(base)) continue;
    let a;
    if (s.symbolType === "xstocks" && xStock(base)) {
      const t = xStock(base);
      a = asset(shareType(t), t);
    } else a = asset("c", cryptoTicker(base));
    addSpot(a, "bybit", s.symbol, s.quoteCoin, s.symbol, a.type === "c" ? divOf(base) : 1);
    if (s.marginTrading && s.marginTrading !== "none") a.ex[X.bybit].margin = true;
  }

  // Bitget: rXXX = Remora rStocks, xStocks and Ondo by name lookup later
  const bitgetMargin = new Set(
    bgMargin.data.filter((m) => m.status === "1" && (m.isCrossBorrowable || m.isIsolatedBaseBorrowable || Number(m.maxCrossedLeverage) > 0 || Number(m.maxIsolatedLeverage) > 0)).map((m) => m.baseCoin),
  );
  const pendingXStock = []; // [exchange, base, symbol, quote, tickKey, margin]
  for (const s of bgSpot.data) {
    if (s.status !== "online") continue;
    const base = s.baseCoin;
    if (FIAT.has(base) || leveraged(base)) continue;
    const r = /^r([A-Z][A-Z0-9]{0,5})$/.exec(base);
    if (r && usListed.has(r[1])) {
      const a = asset(shareType(r[1]), r[1]);
      a.tags.add("rstock");
      addSpot(a, "bitget", s.symbol, s.quoteCoin, s.symbol);
      continue;
    }
    pendingXStock.push(["bitget", base, s.symbol, s.quoteCoin, s.symbol, bitgetMargin.has(base)]);
  }

  // Gate: names tell xStocks / Ondo
  const gateMarginSet = new Set(gateMargin.filter((m) => m.status === "enabled").map((m) => m.currency_pair));
  const tokenizedByName = new Map(); // base -> ticker, learnt from names (Gate, MEXC)
  const learnName = (base, name) => {
    if (!name) return;
    if (/xStock/i.test(name) && xStock(base)) tokenizedByName.set(base, { t: xStock(base), name: cleanShareName(name), fam: "xstock" });
    else if (/Ondo/i.test(name) && ondo(base) && !/^Ondo$/i.test(name.trim())) tokenizedByName.set(base, { t: ondo(base), name: cleanShareName(name), fam: "ondo" });
    else if (/bStocks/i.test(name) && bStock(base)) tokenizedByName.set(base, { t: bStock(base), name: bStocks.get(base) ?? cleanShareName(name), fam: "bstock" });
  };
  for (const s of gateSpot) learnName(s.base, s.base_name);
  for (const s of mxSpot.symbols) {
    if ((s.conceptPlates || []).includes("Tokenized Stocks") || /xStock|Ondo/i.test(s.fullName || "")) learnName(s.baseAsset, s.fullName);
    if ((s.conceptPlates || []).includes("Tokenized Stocks")) {
      const base = s.baseAsset;
      if (!tokenizedByName.has(base)) {
        const t = xStock(base) && usListed.has(xStock(base)) ? xStock(base) : ondo(base) && usListed.has(ondo(base)) ? ondo(base) : undefined;
        if (t) tokenizedByName.set(base, { t, name: cleanShareName(s.fullName) });
      }
    }
  }
  for (const s of kuSpot.data) {
    if (s.market !== "Stocks") continue;
    const base = s.baseCurrency;
    const t = xStock(base) ?? ondo(base);
    if (t && !tokenizedByName.has(base)) tokenizedByName.set(base, { t, name: "" });
  }
  for (const s of bybSpot) if (s.symbolType === "xstocks" && xStock(s.baseCoin)) tokenizedByName.set(s.baseCoin, { t: xStock(s.baseCoin), name: "" });

  const spotAsset = (base, name) => {
    const tok = tokenizedByName.get(base);
    if (tok) {
      const a = asset(shareType(tok.t), tok.t);
      a.tags.add(tok.fam ?? (/ON$/.test(base) && base !== `${tok.t}X` ? "ondo" : "xstock"));
      nameOf(a, tok.name, 2);
      return a;
    }
    const a = asset("c", cryptoTicker(base));
    nameOf(a, name);
    return a;
  };

  for (const s of gateSpot) {
    if (s.trade_status !== "tradable") continue;
    if (FIAT.has(s.base) || leveraged(s.base, s.base_name)) continue;
    const a = spotAsset(s.base, s.base_name);
    addSpot(a, "gate", s.id, s.quote, s.id, a.type === "c" ? divOf(s.base) : 1);
    if (gateMarginSet.has(s.id)) a.ex[X.gate].margin = true;
  }
  for (const [ex, base, sym, quote, tk, margin] of pendingXStock) {
    const a = spotAsset(base);
    addSpot(a, ex, sym, quote, tk, a.type === "c" ? divOf(base) : 1);
    if (margin) a.ex[X[ex]].margin = true;
  }

  // KuCoin
  const kuNames = new Map((kuCur.data || []).map((c) => [c.currency, c.fullName]));
  for (const s of kuSpot.data) {
    if (!s.enableTrading) continue;
    const base = s.baseCurrency;
    if (FIAT.has(base) || leveraged(base)) continue;
    const a = spotAsset(base, kuNames.get(base));
    addSpot(a, "kucoin", s.symbol, s.quoteCurrency, s.symbol, a.type === "c" ? divOf(base) : 1);
    if (s.isMarginEnabled) a.ex[X.kucoin].margin = true;
  }

  // MEXC (no margin pairs in the public API)
  for (const s of mxSpot.symbols) {
    if (s.status !== "1" || !s.isSpotTradingAllowed) continue;
    const base = s.baseAsset;
    if (FIAT.has(base) || leveraged(base, s.fullName)) continue;
    const a = spotAsset(base, s.fullName);
    addSpot(a, "mexc", s.symbol, s.quoteAsset, s.symbol, a.type === "c" ? divOf(base) : 1);
    for (const p of s.conceptPlates || []) a.tags.add(`mexc:${p}`);
  }

  /* ============================== futures ============================== */
  const tradfi = (ticker, typeHint, name, region) => {
    let a;
    const com = commodityTicker(ticker);
    if (GOLD_TOKENS.has(ticker)) a = asset("c", ticker);
    else if (typeHint === "m" || (com && typeHint !== "s" && typeHint !== "e")) {
      const t = com ?? ticker;
      a = asset("m", t);
      nameOf(a, COMMODITY_NAME[t] ?? name, COMMODITY_NAME[t] ? 9 : 3);
      return a;
    } else if (typeHint === "f" || FX.has(ticker) || INDEX_NAMES[ticker]) {
      a = asset("f", ticker);
      nameOf(a, INDEX_NAMES[ticker] ?? name, 3);
      return a;
    } else {
      a = asset(shareType(ticker, typeHint), ticker);
      if (region && !a.region) a.region = region;
    }
    nameOf(a, name, 2);
    return a;
  };

  // Binance USDT-M
  for (const s of binFut.symbols) {
    if (s.status !== "TRADING") continue;
    const u = s.underlyingType;
    let a;
    if (u === "COIN" || u === "PREMARKET") {
      if (u === "PREMARKET" && ["OPENAI", "ANTHROPIC", "SPACEX", "XAI"].includes(s.baseAsset)) a = tradfi(s.baseAsset, "s", "", "Pre-IPO");
      else a = asset("c", cryptoTicker(s.baseAsset));
      for (const t of s.underlyingSubType || []) a.tags.add(`binance:${t}`);
    } else if (u === "COMMODITY") a = tradfi(s.baseAsset, "m");
    else if (u === "FX" || u === "INDEX") a = tradfi(s.baseAsset, "f");
    else a = tradfi(s.baseAsset, "", "", u === "EQUITY" ? "US" : u.replace("_EQUITY", ""));
    addFut(a, "binance", s.symbol, 0, s.symbol, a.type === "c" ? divOf(s.baseAsset) : 1);
  }
  // Binance leverage brackets need an API key; Binance's public max. leverage: 125x BTC/ETH – we leave 0 (= "yes").

  // OKX swaps
  for (const s of okxSwap.data) {
    if (s.state !== "live") continue;
    const base = s.ctValCcy && s.ctType === "linear" ? s.ctValCcy : s.instFamily.split("-")[0];
    let a;
    if (s.instCategory === "3") a = tradfi(base, "", "", "");
    else if (s.instCategory === "4") a = tradfi(base, "m");
    else a = asset("c", cryptoTicker(base));
    addFut(a, "okx", s.instId, s.lever, s.instId, a.type === "c" ? divOf(base) : 1);
  }

  // Bybit linear
  for (const s of bybLin) {
    if (s.status !== "Trading") continue;
    const st = s.symbolType;
    let a;
    if (st === "stock" || st === "ETF") a = tradfi(s.underlyingTicker || s.baseCoin, st === "ETF" ? "e" : "s", s.fullName, s.marketRegion || "US");
    else if (st === "commodity") a = tradfi(s.baseCoin, "m", s.fullName);
    else if (st === "forex") a = tradfi(s.baseCoin, "f", s.fullName);
    else {
      a = asset("c", cryptoTicker(s.baseCoin));
      if (s.fullName && s.fullName !== s.symbol) nameOf(a, s.fullName, 0.5);
    }
    addFut(a, "bybit", s.symbol, s.leverageFilter?.maxLeverage, s.symbol, a.type === "c" ? divOf(s.baseCoin) : 1);
  }

  // Bitget
  for (const s of [...bgFutUsdt.data, ...bgFutUsdc.data, ...bgFutCoin.data]) {
    if (s.symbolStatus !== "normal") continue;
    let a;
    if (s.isRwa === "YES" && !GOLD_TOKENS.has(s.baseCoin)) {
      const known = ["s", "e", "m", "f"].map((t) => assets.get(`${t}:${s.baseCoin}`)).find(Boolean);
      a = known ?? tradfi(s.baseCoin, "", "", "");
    } else a = asset("c", cryptoTicker(s.baseCoin));
    addFut(a, "bitget", s.symbol, s.maxLever, s.symbol, a.type === "c" ? divOf(s.baseCoin) : 1);
  }

  // Gate USDT perpetuals
  for (const s of gateFut) {
    if (s.status !== "trading" || s.in_delisting) continue;
    const base = s.name.split("_")[0];
    const ct = s.contract_type;
    let a;
    if (ct === "stocks") a = tradfi(base, "", "", "");
    else if (ct === "metals" || ct === "commodities") a = GOLD_TOKENS.has(base) ? asset("c", base) : ["IAU", "SLV"].includes(base) ? tradfi(base, "e") : tradfi(base, "m");
    else if (ct === "forex") a = base === "USDC" ? asset("c", "USDC") : tradfi(base, "f");
    else if (ct === "indices") a = tradfi(base, base === "H100" ? "m" : "f");
    else a = asset("c", cryptoTicker(base));
    addFut(a, "gate", s.name, s.leverage_max, s.name, a.type === "c" ? divOf(base) : 1);
  }

  // KuCoin
  for (const s of kuFut.data) {
    if (s.status !== "Open") continue;
    const base = s.baseCurrency === "XBT" ? "BTC" : s.baseCurrency;
    let a;
    if (s.assetClass === "STOCK") {
      const t = /^[A-Z]{2,6}X$/.test(base) && usListed.has(base.slice(0, -1)) && !usListed.has(base) ? base.slice(0, -1) : base;
      a = tradfi(t, "", "", (s.subMarketType || "US.STOCK").split(".")[0]);
    } else if (s.assetClass === "METAL" || s.assetClass === "COMMODITY") a = GOLD_TOKENS.has(base) ? asset("c", base) : tradfi(base, "m");
    else a = asset("c", cryptoTicker(base));
    addFut(a, "kucoin", s.symbol, s.maxLeverage, s.symbol, a.type === "c" ? divOf(base) : 1);
  }

  // MEXC
  for (const s of mxFut.data) {
    if (s.state !== 0 || s.isHidden) continue;
    const plates = s.conceptPlate || [];
    const has = (p) => plates.includes(`mc-trade-zone-${p}`);
    let a;
    const paren = /\(([A-Z]+)\)/.exec(s.baseCoinName || "");
    if (has("metals") || has("Commodities") || has("metalsfutures") || has("OIL")) {
      const t = paren ? paren[1] : s.baseCoin;
      a = GOLD_TOKENS.has(t) ? asset("c", t) : tradfi(t, "m");
    } else if (has("Forex")) a = tradfi(s.baseCoinName || s.baseCoin, "f");
    else if (has("ETF")) a = tradfi(s.baseCoinName || s.baseCoin, "e");
    else if (has("Stock") && INDEX_NAMES[s.baseCoin]) a = tradfi(s.baseCoin, "f");
    else if (has("Stock") || has("preipo")) {
      const region = has("hkstocks") ? "HK" : has("jpstocks") ? "JP" : has("twstocks") ? "TW" : has("krstocks") ? "KR" : has("preipo") ? "Pre-IPO" : "US";
      a = tradfi(s.baseCoinName || s.baseCoin, "", "", region);
    } else {
      a = asset("c", cryptoTicker(s.baseCoin));
      if (s.baseCoinName && s.baseCoinName !== s.baseCoin) nameOf(a, s.baseCoinName, 0.3);
    }
    addFut(a, "mexc", s.symbol, s.maxLeverage, s.symbol, a.type === "c" ? divOf(s.baseCoin) : 1);
  }

  // US directory names
  for (const a of assets.values()) {
    if (a.type !== "s" && a.type !== "e") continue;
    const us = usListed.get(a.ticker);
    if (us) {
      nameOf(a, cleanShareName(us.name), 5);
      if (!a.region) a.region = "US";
      if (us.etf) a.type = "e";
    }
  }
  // An ETF row and a share row with the same ticker: keep one (ETF wins when the directory says so)
  for (const [key, a] of [...assets]) {
    if (a.type !== "s") continue;
    const twin = assets.get(`e:${a.ticker}`);
    if (!twin) continue;
    const [keep, drop] = usListed.get(a.ticker)?.etf ? [twin, a] : [a, twin];
    keep.ex.forEach((e, i) => {
      const d = drop.ex[i];
      d.spot.forEach((q) => e.spot.add(q));
      d.syms.forEach((q) => e.syms.add(q));
      e.margin ||= d.margin;
      e.fut ||= d.fut;
      e.lev = Math.max(e.lev, d.lev);
    });
    keep.px.push(...drop.px);
    keep.names.push(...drop.names);
    drop.tags.forEach((t) => keep.tags.add(t));
    keep.region ||= drop.region;
    assets.delete(drop === a ? key : `e:${a.ticker}`);
  }

  console.log(`  ${assets.size} assets before market data`);

  /* ============================== CoinGecko ============================== */
  console.log("CoinGecko …");
  const cgBySymbol = new Map();
  for (const c of cgList) {
    const s = c.symbol.toUpperCase();
    if (!cgBySymbol.has(s)) cgBySymbol.set(s, []);
    cgBySymbol.get(s).push(c);
  }
  const market = new Map(); // id -> market row
  for (let page = 1; page <= 20; page++) {
    const rows = await get(`cg_markets_${page}`, `${CG}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=250&page=${page}`, { gap: 2500 });
    for (const r of rows) market.set(r.id, r);
    if (rows.length < 250) break;
  }
  console.log(`  ${market.size} coins with market data`);

  const norm = (s = "") => s.toLowerCase().replace(/\b(token|coin|network|protocol|finance|the|chain|labs|dao|ai)\b/g, "").replace(/[^a-z0-9]/g, "");
  const nameMatch = (a, b) => {
    const x = norm(a), y = norm(b);
    return x && y && (x === y || (x.length > 3 && y.includes(x)) || (y.length > 3 && x.includes(y)));
  };
  const bestName = (a) => {
    const score = new Map();
    for (const { n, w } of a.names) score.set(n, (score.get(n) ?? 0) + w);
    return [...score.entries()].sort((p, q) => q[1] - p[1])[0]?.[0] ?? "";
  };

  // pick the CoinGecko coin of every crypto row
  const needIds = new Set();
  const pick = new Map();
  for (const a of assets.values()) {
    if (a.type !== "c") continue;
    const cands = cgBySymbol.get(a.ticker) ?? [];
    if (!cands.length) continue;
    const exName = bestName(a);
    const cap = (c) => market.get(c.id)?.market_cap ?? -1;
    const byCap = (list) => [...list].sort((p, q) => cap(q) - cap(p));
    const withMarket = byCap(cands.filter((c) => market.has(c.id)));
    const exact = exName ? byCap(cands.filter((c) => norm(c.name) && norm(c.name) === norm(exName))) : [];
    const partial = exName ? byCap(cands.filter((c) => nameMatch(c.name, exName))) : [];
    let chosen;
    if (exact.length) chosen = exact[0];
    else if (withMarket.length && (market.get(withMarket[0].id).market_cap_rank ?? 9999) <= 300) chosen = withMarket[0];
    else if (partial.length) chosen = partial[0];
    else if (withMarket.length && !exName) chosen = withMarket[0];
    else if (cands.length === 1 && !exName) chosen = cands[0];
    if (chosen) {
      pick.set(a, chosen.id);
      if (!market.has(chosen.id)) needIds.add(chosen.id);
    }
  }
  const missing = [...needIds];
  for (let i = 0; i < missing.length; i += 200) {
    const ids = missing.slice(i, i + 200);
    const rows = await get(`cg_ids_${i / 200}`, `${CG}/coins/markets?vs_currency=usd&per_page=250&ids=${ids.join(",")}`, { gap: 2500 });
    for (const r of rows) market.set(r.id, r);
  }

  // categories
  const CATEGORIES = {
    l1: ["layer-1", "smart-contract-platform"],
    l2: ["layer-2", "zero-knowledge-zk"],
    defi: ["decentralized-finance-defi", "decentralized-exchange", "lending-borrowing", "yield-farming"],
    meme: ["meme-token"],
    ai: ["artificial-intelligence", "ai-agents"],
    gaming: ["gaming"],
    nft: ["non-fungible-tokens-nft", "metaverse"],
    rwa: ["real-world-assets-rwa", "tokenized-gold"],
    stable: ["stablecoins"],
    cex: ["exchange-based-tokens"],
    privacy: ["privacy-coins"],
    depin: ["depin", "storage"],
    infra: ["infrastructure", "oracle", "interoperability"],
    payments: ["payment-solutions"],
    lst: ["liquid-staking-tokens", "liquid-staking"],
    pow: ["proof-of-work-pow"],
    social: ["socialfi", "fan-token"],
  };
  const catIds = Object.keys(CATEGORIES);
  const cgCats = new Map(); // coin id -> Set(cat)
  for (const [cat, list] of Object.entries(CATEGORIES)) {
    for (const cg of list) {
      for (let page = 1; page <= 8; page++) {
        const rows = await get(`cg_cat_${cg}_${page}`, `${CG}/coins/markets?vs_currency=usd&category=${cg}&order=market_cap_desc&per_page=250&page=${page}`, { gap: 2500 });
        for (const r of rows) {
          if (!cgCats.has(r.id)) cgCats.set(r.id, new Set());
          cgCats.get(r.id).add(cat);
        }
        if (rows.length < 250) break;
      }
    }
  }
  // the exchanges' own sector tags, where CoinGecko has none
  const EXTAG = {
    "binance:Layer-1": "l1", "binance:Layer-2": "l2", "binance:DeFi": "defi", "binance:AI": "ai", "binance:Meme": "meme", "binance:Gaming": "gaming",
    "binance:NFT": "nft", "binance:Metaverse": "nft", "binance:Payment": "payments", "binance:Storage": "depin", "binance:RWA": "rwa", "binance:PoW": "pow",
    "binance:Infrastructure": "infra", "mexc:MEME": "meme", "mexc:AI": "ai", "mexc:AI Agent": "ai", "mexc:DeFi": "defi", "mexc:Perp Dex": "defi",
    "mexc:GameFi": "gaming", "mexc:RWA": "rwa", "mexc:DePIN": "depin", "mexc:Privacy": "privacy", "mexc:POW": "pow", "mexc:NFT": "nft",
    "mexc:Metaverse": "nft", "mexc:Storage": "depin", "mexc:CEX TOKEN": "cex", "mexc:Stablecoins": "stable", "mexc:ZK": "l2", "mexc:SocialFi": "social",
    "mexc:Fan Token": "social",
  };

  /* ============================== the output ============================== */
  const median = (xs) => {
    const s = xs.filter(Number.isFinite).sort((p, q) => p - q);
    return s.length ? s[Math.floor(s.length / 2)] : undefined;
  };
  const round = (v, sig = 6) => {
    if (!Number.isFinite(v)) return undefined;
    if (v === 0) return 0;
    const d = Math.max(0, sig - 1 - Math.floor(Math.log10(Math.abs(v))));
    return Number(v.toFixed(Math.min(d, 12)));
  };
  const int = (v) => (Number.isFinite(v) && v > 0 ? Math.round(v) : undefined);

  const rows = [];
  const mismatched = [];
  for (const a of assets.values()) {
    const present = a.ex.map((e) => e.spot.size > 0 || e.fut || e.margin);
    if (!present.some(Boolean)) continue;
    const r = { s: a.ticker, t: a.type };
    // exchange volume (USD-quoted spot + perpetuals) and exchange price
    const vol = a.px.reduce((sum, p) => sum + (p.v || 0), 0);
    const pxs = [...a.px].sort((p, q) => q.w - p.w);
    const exPrice = pxs.length ? median(pxs.slice(0, 5).map((p) => p.p)) : undefined;
    const exCh = pxs.length ? median(pxs.slice(0, 5).map((p) => p.ch)) : undefined;
    let id = pick.get(a);
    let m = id ? market.get(id) : undefined;
    // a CoinGecko coin whose price is far from the exchanges' price is another coin with the same ticker
    if (m && exPrice && m.current_price) {
      const ratio = exPrice / m.current_price;
      const near = (c) => {
        const q = market.get(c.id)?.current_price;
        return q && exPrice / q <= 1.3 && exPrice / q >= 0.77;
      };
      if (ratio > 1.3 || ratio < 0.77) {
        // another coin with this ticker whose price fits
        const alt = (cgBySymbol.get(a.ticker) ?? []).filter(near).sort((p, q) => (market.get(q.id).market_cap ?? 0) - (market.get(p.id).market_cap ?? 0))[0];
        mismatched.push(`${a.ticker}: ${m.name} ${m.current_price} vs exchanges ${exPrice}${alt ? ` → ${alt.name}` : ""}`);
        id = alt?.id;
        m = alt ? market.get(alt.id) : undefined;
      }
    }
    if (m) {
      r.n = m.name;
      r.id = id;
      r.rk = m.market_cap_rank ?? undefined;
      r.p = round(m.current_price ?? exPrice);
      r.ch = round(m.price_change_percentage_24h ?? exCh, 4);
      r.mc = int(m.market_cap);
      r.fdv = int(m.fully_diluted_valuation);
      r.cs = int(m.circulating_supply);
      r.ms = int(m.max_supply);
      r.ath = round(m.ath);
      r.athc = round(m.ath_change_percentage, 3);
    } else {
      r.n = bestName(a) || a.ticker;
      r.p = round(exPrice);
      r.ch = round(exCh, 4);
    }
    r.v = int(vol);
    if (a.region) r.rg = a.region;
    // categories (crypto only)
    if (a.type === "c") {
      const cats = new Set(id ? cgCats.get(id) ?? [] : []);
      if (!cats.size) for (const t of a.tags) if (EXTAG[t]) cats.add(EXTAG[t]);
      if (cats.size) r.c = [...cats].map((c) => catIds.indexOf(c)).sort((p, q) => p - q);
    } else {
      const prov = ["xstock", "ondo", "bstock", "rstock", "okx-xstock"].filter((p) => a.tags.has(p));
      if (prov.length) r.tk = prov;
    }
    // per exchange: [spotQuotes, margin, futures (leverage, -1 = yes without known leverage), symbols]
    r.x = {};
    a.ex.forEach((e, i) => {
      if (!present[i]) return;
      r.x[i] = [[...e.spot].sort().join(","), e.margin ? 1 : 0, e.fut ? e.lev || -1 : 0, [...e.syms].slice(0, 6).join(",")];
    });
    rows.push(r);
  }

  // order: market cap, then exchange volume
  rows.sort((p, q) => (q.mc ?? 0) - (p.mc ?? 0) || (q.v ?? 0) - (p.v ?? 0));

  const generated = new Date().toISOString();
  const out = { v: 1, generated, exchanges: EXCHANGES, categories: catIds, rows };
  const json = JSON.stringify(out);
  fs.mkdirSync(path.join(root, "public/data"), { recursive: true });
  fs.writeFileSync(path.join(root, "public/data/coin-db.json"), json);

  // summary for the server-rendered page
  const count = (type, kind) =>
    EXCHANGES.map((_, i) =>
      rows.filter((r) => (type === "any" || (type === "tradfi" ? r.t !== "c" : r.t === type)) && r.x[i] && (kind === "spot" ? r.x[i][0] : kind === "margin" ? r.x[i][1] : r.x[i][2]))
        .length,
    );
  const byType = Object.fromEntries(["c", "s", "e", "m", "f"].map((t) => [t, rows.filter((r) => r.t === t).length]));
  const summary = {
    generated,
    total: rows.length,
    byType,
    perExchange: {
      cryptoSpot: count("c", "spot"),
      cryptoMargin: count("c", "margin"),
      cryptoFutures: count("c", "futures"),
      tradfiSpot: count("tradfi", "spot"),
      tradfiFutures: count("tradfi", "futures"),
    },
    onAll: rows.filter((r) => r.t === "c" && EXCHANGES.every((_, i) => r.x[i]?.[0])).length,
    onOne: rows.filter((r) => r.t === "c" && Object.keys(r.x).length === 1).length,
    bytes: json.length,
  };
  const top = rows.filter((r) => r.t === "c").slice(0, 100);
  const ts =
    `// Generated by scripts/coin-db/build.mjs – do not edit. Full data: public/data/coin-db.json\n` +
    `import type { CoinDbSummary, CoinRow } from "./types";\n\n` +
    `export const summary: CoinDbSummary = ${JSON.stringify(summary, null, 2)};\n\n` +
    `/** The 100 largest crypto assets, rendered on the server before the full list loads. */\n` +
    `export const topRows: CoinRow[] = ${JSON.stringify(top)};\n`;
  fs.mkdirSync(path.join(root, "src/data/coin-db"), { recursive: true });
  fs.writeFileSync(path.join(root, "src/data/coin-db/summary.ts"), ts);

  console.log(`\n${rows.length} rows (${JSON.stringify(byType)}), ${(json.length / 1024).toFixed(0)} KB`);
  console.log("per exchange crypto spot/margin/futures:", summary.perExchange.cryptoSpot, summary.perExchange.cryptoMargin, summary.perExchange.cryptoFutures);
  console.log("tradfi spot/futures:", summary.perExchange.tradfiSpot, summary.perExchange.tradfiFutures);
  console.log(`on all 7 (spot): ${summary.onAll}, on one exchange only: ${summary.onOne}`);
  console.log(`price check dropped ${mismatched.length} CoinGecko matches:`, mismatched.slice(0, 40).join(" | "));
  console.log(`crypto with market cap: ${rows.filter((r) => r.t === "c" && r.mc).length} / ${byType.c}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
