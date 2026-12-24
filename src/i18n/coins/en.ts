import type { CategoryKey } from "@/data/coin-db/types";
import type { Faq } from "@/data/exchanges";

/**
 * Texts of the coin and stock listing database (`/coin-listings`).
 * `ui` goes to the filter component in the browser, so it holds plain strings only; `{n}`, `{a}` … are filled in there.
 */
export type CoinsUi = {
  searchLabel: string;
  searchPlaceholder: string;
  assetType: string;
  types: { c: string; s: string; e: string; m: string; f: string };
  onExchanges: string;
  notOnExchanges: string;
  markets: string;
  marketNames: { spot: string; margin: string; futures: string };
  marketShort: { spot: string; margin: string; futures: string };
  matchAny: string;
  matchAll: string;
  matchHelp: string;
  categories: string;
  categoryNames: Record<CategoryKey, string>;
  marketCap: string;
  capBuckets: { any: string; mega: string; large: string; mid: string; small: string; micro: string; none: string };
  minExchanges: string;
  minExchangesAny: string;
  minLeverage: string;
  leverageAny: string;
  tokenFamily: string;
  tokenFamilies: { xstock: string; ondo: string; bstock: string; rstock: string; "okx-xstock": string };
  hideStable: string;
  reset: string;
  csv: string;
  share: string;
  copied: string;
  results: string;
  loading: string;
  loadFailed: string;
  showMore: string;
  noResults: string;
  col: { rank: string; asset: string; price: string; change: string; marketCap: string; volume: string; exchanges: string; where: string };
  volumeHelp: string;
  legend: string;
  details: string;
  hideDetails: string;
  detail: {
    spotPairs: string;
    margin: string;
    futures: string;
    upTo: string;
    yes: string;
    no: string;
    symbols: string;
    signUp: string;
    fdv: string;
    circulating: string;
    maxSupply: string;
    ath: string;
    fromAth: string;
    rank: string;
    region: string;
    coingecko: string;
    noMarketData: string;
  };
  presets: string;
  presetList: { label: string; query: string }[];
  filters: string;
  close: string;
  showResults: string;
  moreValues: string;
  lessValues: string;
  moreFilters: string;
  notOn: string;
  exCountOne: string;
  exCountMin: string;
  exCountAll: string;
  removeFilter: string;
  shareShort: string;
  sortBy: string;
  sortNames: Record<
    "mc:-1" | "mc:1" | "volume:-1" | "volume:1" | "change:-1" | "change:1" | "count:-1" | "count:1" | "price:-1" | "price:1" | "name:1" | "name:-1",
    string
  >;
};

/** How many assets the list holds, by type – already formatted. The five types add up to `total`. */
export type CoinCounts = { total: string; crypto: string; shares: string; etfs: string; commodities: string; fx: string };

export type CoinsText = {
  title: (total: string, monthYear: string) => string;
  /** Names the same five types and counts as `lead`. */
  description: (counts: CoinCounts) => string;
  crumbHome: string;
  crumbPage: string;
  /** Short link text in the main navigation. */
  navLabel: string;
  updated: (date: string) => string;
  h1: string;
  lead: (counts: CoinCounts) => string;
  quickAnswer: string;
  answer: (f: { onAll: string; onOne: string; most: string; mostCount: string; mostFutures: string; mostFuturesCount: string }) => string;
  explorerTitle: string;
  explorerText: string;
  statsTitle: string;
  statsText: string;
  statsCols: { exchange: string; cryptoSpot: string; cryptoMargin: string; cryptoFutures: string; tradfiSpot: string; tradfiFutures: string; code: string };
  statsNote: (date: string) => string;
  codeLink: (name: string) => string;
  sourcesTitle: string;
  sources: string[];
  faqTitle: string;
  faqs: (f: { total: string; date: string; onAll: string; most: string; mostCount: string }) => Faq[];
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
  ui: CoinsUi;
};

export const en: CoinsText = {
  title: (total, monthYear) => `Crypto Exchange Coin List: ${total} Coins & Stocks by Exchange (${monthYear})`,
  description: ({ total, crypto, shares, etfs, commodities, fx }) =>
    `Which exchange lists which coin? Filter ${total} assets – ${crypto} crypto assets, ${shares} shares, ${etfs} ETFs, ${commodities} commodities and ${fx} FX markets – across Binance, OKX, Bybit, Bitget, Gate, KuCoin and MEXC: spot, margin and futures, with price, market cap and category.`,
  crumbHome: "Home",
  crumbPage: "Coin & stock listings",
  navLabel: "Coin list",
  updated: (date) => `Data updated ${date}`,
  h1: "Which exchange lists which coin? Every coin and stock on 7 exchanges",
  lead: ({ total, crypto, shares, etfs, commodities, fx }) =>
    `One searchable list of the ${total} assets you can trade on Binance, OKX, Bybit, Bitget, Gate, KuCoin and MEXC: ${crypto} crypto assets, ${shares} shares, ${etfs} ETFs, ${commodities} commodities and ${fx} FX markets. Filter by exchange, by market (spot, margin, futures), by category and by market cap, and combine the filters any way you like.`,
  quickAnswer: "Quick answer",
  answer: ({ onAll, onOne, most, mostCount, mostFutures, mostFuturesCount }) =>
    `${onAll} crypto assets have a spot market on all seven exchanges; ${onOne} are listed on a single exchange only. ${most} lists the most crypto assets for spot trading (${mostCount}), ${mostFutures} has the most crypto futures (${mostFuturesCount}). Pick exchanges and markets below to see exactly where a coin trades.`,
  explorerTitle: "Search and filter all listings",
  explorerText:
    "Choose exchanges and markets, then decide whether an asset must be listed on any of them or on all of them. “Not on” hides what an exchange already lists – useful to find coins that are only on one platform. With several markets selected, an exchange counts only if it has all of them for that asset. Every filter combination has its own address, so you can bookmark or share it.",
  statsTitle: "How many coins each exchange lists",
  statsText:
    "Counted from the exchanges’ own public market lists: a coin counts once per exchange, however many trading pairs it has there. Shares, ETFs, commodities and FX markets are counted separately (tokenized shares on spot, perpetual contracts on futures).",
  statsCols: {
    exchange: "Exchange",
    cryptoSpot: "Crypto spot",
    cryptoMargin: "Crypto margin",
    cryptoFutures: "Crypto futures",
    tradfiSpot: "Tokenized stocks (spot)",
    tradfiFutures: "Stock & TradFi futures",
    code: "Referral code",
  },
  statsNote: (date) => `Market lists read from the exchanges’ public APIs on ${date}. MEXC publishes no margin pairs in its public API, so its margin column stays empty.`,
  codeLink: (name) => `${name} referral code`,
  sourcesTitle: "Where the data comes from",
  sources: [
    "Listings: the public market lists of Binance, OKX, Bybit, Bitget, Gate, KuCoin and MEXC – only pairs and contracts that were open for trading. Delisted, suspended and pre-market pairs are left out; leveraged tokens (BTC3L, ETH5S …) are not counted as coins.",
    "Futures: USDT- and USDC-margined perpetuals and coin-margined contracts. The leverage shown is the exchange’s published maximum for that contract; Binance publishes it only to logged-in users, so its futures show without a number.",
    "Price, market cap, FDV, supply, all-time high and categories of crypto assets: CoinGecko. A coin is matched by ticker and name; when two coins share a ticker, the larger one is shown unless the exchange names the other.",
    "Shares: tokenized shares (xStocks, Ondo Global Markets, Binance bStocks, OKX xStocks, Bitget rStocks) and share perpetuals are grouped under the company’s ticker. Company names and the ETF flag come from the Nasdaq Trader symbol directory; price and change come from the exchanges’ own markets.",
    "24h volume is the sum of the USD-quoted spot pairs and perpetual contracts on the seven exchanges, not the worldwide volume.",
  ],
  faqTitle: "Questions about coin listings",
  faqs: ({ total, date, onAll, most, mostCount }) => [
    {
      q: "How do I find out which exchange lists a coin?",
      a: `Type the coin’s name or ticker into the search field. Each row shows the seven exchanges with three boxes – S for spot, M for margin, F for futures – filled where the coin trades. Open the row to see the trading pairs, the maximum futures leverage and the symbol on every exchange. The list holds ${total} assets and was updated on ${date}.`,
    },
    {
      q: "Which coins can I trade on every exchange?",
      a: `${onAll} crypto assets have a spot market on all seven exchanges. Select all seven exchanges, choose “Spot” and set the match to “all selected” – or use the ready-made filter “Listed on all 7 exchanges”.`,
    },
    {
      q: "Which exchange has the most coins?",
      a: `${most} lists the most crypto assets for spot trading (${mostCount}). The table “How many coins each exchange lists” compares spot, margin and futures for all seven exchanges.`,
    },
    {
      q: "Can I trade stocks like Tesla or Nvidia on a crypto exchange?",
      a: "Several of these exchanges list tokenized shares on spot (xStocks such as TSLAX, Ondo tokens such as TSLAON, Binance’s bStocks such as TSLAB, OKX’s XTSLA and Bitget’s rStocks such as rTSLA) and perpetual futures that track a share’s price. These are not shares held in your name: they are tokens or contracts that follow the price, and they are not offered in every country. Set the asset type to “Shares” or “ETFs” to see them.",
    },
    {
      q: "What is the difference between spot, margin and futures here?",
      a: "Spot means you can buy and sell the coin itself. Margin means you can trade it on the spot market with borrowed funds. Futures means the exchange has a perpetual or dated futures contract on it, usually with leverage; the number shown is the highest leverage the exchange allows for that contract.",
    },
    {
      q: "How current are prices and listings?",
      a: `The list is a snapshot of the exchanges’ market lists and of CoinGecko’s market data from ${date}. Prices move every second and exchanges list and delist coins every week, so check the exchange before you trade.`,
    },
  ],
  ctaTitle: "Found where your coin trades?",
  ctaText: "Open your account with a verified referral code and get the new-user bonus and fee discount of that exchange.",
  ctaButton: "See the referral codes",
  ui: {
    searchLabel: "Search",
    searchPlaceholder: "Coin, ticker or company – e.g. BTC, Solana, Tesla",
    assetType: "Asset type",
    types: { c: "Crypto", s: "Shares", e: "ETFs", m: "Commodities", f: "FX & indices" },
    onExchanges: "Listed on",
    notOnExchanges: "Not on",
    markets: "Market",
    marketNames: { spot: "Spot", margin: "Margin", futures: "Futures" },
    marketShort: { spot: "S", margin: "M", futures: "F" },
    matchAny: "any selected",
    matchAll: "all selected",
    matchHelp: "Must be listed on",
    categories: "Category",
    categoryNames: {
      l1: "Layer 1",
      l2: "Layer 2 & ZK",
      defi: "DeFi",
      meme: "Meme",
      ai: "AI",
      gaming: "Gaming",
      nft: "NFT & metaverse",
      rwa: "Real-world assets",
      stable: "Stablecoins",
      cex: "Exchange tokens",
      privacy: "Privacy",
      depin: "DePIN & storage",
      infra: "Infrastructure & oracles",
      payments: "Payments",
      lst: "Liquid staking",
      pow: "Proof of work",
      social: "SocialFi & fan tokens",
    },
    marketCap: "Market cap",
    capBuckets: { any: "Any", mega: "Over $10B", large: "$1B – $10B", mid: "$100M – $1B", small: "$10M – $100M", micro: "Under $10M", none: "Not known" },
    minExchanges: "Number of exchanges",
    minExchangesAny: "Any number",
    minLeverage: "Futures leverage",
    leverageAny: "Any",
    tokenFamily: "Stock token",
    tokenFamilies: { xstock: "xStocks (…X)", ondo: "Ondo (…ON)", bstock: "Binance bStocks (…B)", rstock: "Bitget rStocks (r…)", "okx-xstock": "OKX (X…)" },
    hideStable: "Hide stablecoins",
    reset: "Reset filters",
    csv: "Download CSV",
    share: "Copy link to this filter",
    copied: "Link copied",
    results: "{n} of {total} assets",
    loading: "Loading the full list …",
    loadFailed: "The full list could not be loaded – showing the 100 largest coins.",
    showMore: "Show {n} more",
    noResults: "No asset matches these filters.",
    col: { rank: "#", asset: "Asset", price: "Price", change: "24h", marketCap: "Market cap", volume: "Volume 24h", exchanges: "Exch.", where: "Exchanges" },
    volumeHelp: "on the 7 exchanges",
    legend: "S/M = spot (dot = margin too) · F = futures",
    details: "Details",
    hideDetails: "Hide",
    detail: {
      spotPairs: "Spot pairs",
      margin: "Margin",
      futures: "Futures",
      upTo: "up to {n}x",
      yes: "yes",
      no: "–",
      symbols: "Symbols",
      signUp: "Referral code",
      fdv: "Fully diluted valuation",
      circulating: "Circulating supply",
      maxSupply: "Max. supply",
      ath: "All-time high",
      fromAth: "from all-time high",
      rank: "Market-cap rank",
      region: "Market",
      coingecko: "CoinGecko page",
      noMarketData: "No market data from CoinGecko for this asset.",
    },
    presets: "Ready-made filters",
    presetList: [
      { label: "Listed on all 7 exchanges", query: "ex=binance,okx,bybit,bitget,gate,kucoin,mexc&mk=spot&match=all" },
      { label: "Only on one exchange", query: "minex=1&maxex=1" },
      { label: "Futures on Bybit, not on Binance", query: "ex=bybit&mk=futures&not=binance" },
      { label: "Meme coins with futures", query: "cat=meme&mk=futures" },
      { label: "AI coins on Binance spot", query: "cat=ai&ex=binance&mk=spot" },
      { label: "Margin on Binance and OKX", query: "ex=binance,okx&mk=margin&match=all" },
      { label: "Tokenized stocks (spot)", query: "type=s,e&mk=spot" },
      { label: "Stock perpetuals", query: "type=s,e&mk=futures" },
      { label: "Gold, oil & commodities", query: "type=m" },
      { label: "100x leverage or more", query: "lev=100" },
    ],
    filters: "Filters",
    close: "Close",
    showResults: "Show {n} results",
    moreValues: "Show more",
    lessValues: "Show less",
    moreFilters: "More",
    notOn: "Not on {x}",
    exCountOne: "Only one",
    exCountMin: "{n} or more",
    exCountAll: "All 7",
    removeFilter: "Remove filter: {x}",
    shareShort: "Copy link",
    sortBy: "Sort by",
    sortNames: {
      "mc:-1": "Largest market cap",
      "mc:1": "Smallest market cap",
      "volume:-1": "Highest volume",
      "volume:1": "Lowest volume",
      "change:-1": "Top gainers 24h",
      "change:1": "Top losers 24h",
      "count:-1": "Most exchanges",
      "count:1": "Fewest exchanges",
      "price:-1": "Highest price",
      "price:1": "Lowest price",
      "name:1": "Name A–Z",
      "name:-1": "Name Z–A",
    },
  },
};
