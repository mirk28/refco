"use client";

import { Fragment, useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import type { AssetType, CategoryKey, CoinDb, CoinRow, ExchangeListing } from "@/data/coin-db/types";
import { assetTypes, categoryKeys } from "@/data/coin-db/types";
import type { CoinsUi } from "@/i18n/coins/en";

/*
 * The filter and table of the coin and stock listing database. The server renders it with the 100 largest coins;
 * in the browser it loads the full list (`/data/coin-db.json`, same origin) and keeps every filter in the address,
 * so a filter combination can be bookmarked and shared.
 */

type Market = "spot" | "margin" | "futures";
const markets: Market[] = ["spot", "margin", "futures"];
type Cap = "any" | "mega" | "large" | "mid" | "small" | "micro" | "none";
const caps: Cap[] = ["any", "mega", "large", "mid", "small", "micro", "none"];
type SortKey = "mc" | "name" | "price" | "change" | "volume" | "count";
type Tok = "xstock" | "ondo" | "bstock" | "rstock" | "okx-xstock";
const toks: Tok[] = ["xstock", "ondo", "bstock", "rstock", "okx-xstock"];
const levels = [0, 10, 20, 50, 75, 100, 125, 150, 200];
const PAGE = 100;

type Filters = {
  q: string;
  type: AssetType[];
  ex: string[];
  not: string[];
  mk: Market[];
  match: "any" | "all";
  cat: CategoryKey[];
  cap: Cap;
  minex: number;
  maxex: number;
  lev: number;
  tok: Tok[];
  hs: boolean;
  sort: SortKey;
  dir: 1 | -1;
};

const defaults: Filters = { q: "", type: [], ex: [], not: [], mk: [], match: "any", cat: [], cap: "any", minex: 0, maxex: 0, lev: 0, tok: [], hs: false, sort: "mc", dir: -1 };

export type ExplorerExchange = { slug: string; name: string; href: string };

type Props = {
  ui: CoinsUi;
  exchanges: ExplorerExchange[];
  initialRows: CoinRow[];
  total: number;
  dataUrl: string;
  numberLocale: string;
};

/* ---------------------------------- address ---------------------------------- */

const list = <T extends string>(v: string | null, allowed: readonly T[]) => (v ? (v.split(",").filter((x) => (allowed as readonly string[]).includes(x)) as T[]) : []);

function readFilters(search: string, slugs: string[]): Filters {
  const p = new URLSearchParams(search);
  const n = (k: string) => Math.max(0, Math.min(999, Number.parseInt(p.get(k) ?? "0", 10) || 0));
  const sort = p.get("sort") as SortKey | null;
  return {
    q: p.get("q") ?? "",
    type: list(p.get("type"), assetTypes),
    ex: list(p.get("ex"), slugs),
    not: list(p.get("not"), slugs),
    mk: list(p.get("mk"), markets),
    match: p.get("match") === "all" ? "all" : "any",
    cat: list(p.get("cat"), categoryKeys),
    cap: (caps as string[]).includes(p.get("cap") ?? "") ? (p.get("cap") as Cap) : "any",
    minex: n("minex"),
    maxex: n("maxex"),
    lev: n("lev"),
    tok: list(p.get("tok"), toks),
    hs: p.get("hs") === "1",
    sort: sort && ["mc", "name", "price", "change", "volume", "count"].includes(sort) ? sort : "mc",
    dir: p.get("dir") === "asc" ? 1 : -1,
  };
}

function writeFilters(f: Filters): string {
  const p = new URLSearchParams();
  if (f.q) p.set("q", f.q);
  if (f.type.length) p.set("type", f.type.join(","));
  if (f.ex.length) p.set("ex", f.ex.join(","));
  if (f.not.length) p.set("not", f.not.join(","));
  if (f.mk.length) p.set("mk", f.mk.join(","));
  if (f.match === "all") p.set("match", "all");
  if (f.cat.length) p.set("cat", f.cat.join(","));
  if (f.cap !== "any") p.set("cap", f.cap);
  if (f.minex) p.set("minex", String(f.minex));
  if (f.maxex) p.set("maxex", String(f.maxex));
  if (f.lev) p.set("lev", String(f.lev));
  if (f.tok.length) p.set("tok", f.tok.join(","));
  if (f.hs) p.set("hs", "1");
  if (f.sort !== "mc") p.set("sort", f.sort);
  if (f.dir === 1) p.set("dir", "asc");
  return p.toString().replace(/%2C/g, ",");
}

/* ---------------------------------- matching --------------------------------- */

const has = (l: ExchangeListing | undefined, m: Market) => Boolean(l && (m === "spot" ? l[0] : m === "margin" ? l[1] : l[2]));
/** Listed on this exchange with every selected market (any market when none is selected). */
const qualifies = (l: ExchangeListing | undefined, mk: Market[]) => Boolean(l) && (mk.length === 0 || mk.every((m) => has(l, m)));

function capOf(mc: number | undefined): Cap {
  if (!mc) return "none";
  if (mc >= 1e10) return "mega";
  if (mc >= 1e9) return "large";
  if (mc >= 1e8) return "mid";
  if (mc >= 1e7) return "small";
  return "micro";
}

function matches(r: CoinRow, f: Filters, slugIndex: Record<string, number>, stableIdx: number, q: string): boolean {
  if (f.type.length && !f.type.includes(r.t)) return false;
  if (q) {
    const s = r.s.toLowerCase();
    if (!s.startsWith(q) && !r.n.toLowerCase().includes(q) && !Object.values(r.x).some((l) => l[3].toLowerCase().split(",").includes(q))) return false;
  }
  const ok = (i: number) => qualifies(r.x[i], f.mk);
  if (f.ex.length) {
    const hits = f.ex.map((s) => ok(slugIndex[s]));
    if (f.match === "all" ? !hits.every(Boolean) : !hits.some(Boolean)) return false;
  } else if (f.mk.length && !Object.keys(r.x).some((i) => ok(Number(i)))) return false;
  if (f.not.some((s) => ok(slugIndex[s]))) return false;
  if (f.cat.length && !(r.c ?? []).some((c) => f.cat.includes(categoryKeys[c]))) return false;
  if (f.hs && (r.c ?? []).includes(stableIdx)) return false;
  if (f.cap !== "any" && capOf(r.mc) !== f.cap) return false;
  if (f.minex || f.maxex) {
    const n = Object.keys(r.x).filter((i) => ok(Number(i))).length;
    if (f.minex && n < f.minex) return false;
    if (f.maxex && n > f.maxex) return false;
  }
  if (f.lev) {
    const idx = f.ex.length ? f.ex.map((s) => slugIndex[s]) : Object.keys(r.x).map(Number);
    if (!idx.some((i) => (r.x[i]?.[2] ?? 0) >= f.lev)) return false;
  }
  if (f.tok.length && !(r.tk ?? []).some((t) => f.tok.includes(t as Tok))) return false;
  return true;
}

const countOf = (r: CoinRow) => Object.keys(r.x).length;

function sorter(f: Filters) {
  const d = f.dir;
  const val = (r: CoinRow): number | string | undefined => {
    switch (f.sort) {
      case "name":
        return r.n.toLowerCase();
      case "price":
        return r.p;
      case "change":
        return r.ch;
      case "volume":
        return r.v;
      case "count":
        return countOf(r);
      default:
        return r.mc;
    }
  };
  return (a: CoinRow, b: CoinRow) => {
    const x = val(a);
    const y = val(b);
    // rows without a value go last in both directions
    if (x === undefined && y === undefined) return (b.v ?? 0) - (a.v ?? 0);
    if (x === undefined) return 1;
    if (y === undefined) return -1;
    if (typeof x === "string" && typeof y === "string") return x.localeCompare(y) * d;
    if (x === y) return (b.v ?? 0) - (a.v ?? 0);
    return ((x as number) - (y as number)) * d;
  };
}

/* --------------------------------- component -------------------------------- */

const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));

export function CoinExplorer({ ui, exchanges, initialRows, total, dataUrl, numberLocale }: Props) {
  const slugs = useMemo(() => exchanges.map((e) => e.slug), [exchanges]);
  const slugIndex = useMemo(() => Object.fromEntries(slugs.map((s, i) => [s, i])), [slugs]);
  const stableIdx = categoryKeys.indexOf("stable");

  const [rows, setRows] = useState<CoinRow[]>(initialRows);
  const [status, setStatus] = useState<"initial" | "loading" | "ready" | "failed">("initial");
  const [f, setF] = useState<Filters>(defaults);
  const [limit, setLimit] = useState(PAGE);
  const [open, setOpen] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // filters from the address, then the full list
  useEffect(() => {
    setF(readFilters(window.location.search, slugs));
    setStatus("loading");
    fetch(dataUrl)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((db: CoinDb) => {
        setRows(db.rows);
        setStatus("ready");
      })
      .catch(() => setStatus("failed"));
    const onPop = () => setF(readFilters(window.location.search, slugs));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [dataUrl, slugs]);

  const update = useCallback((patch: Partial<Filters>) => {
    setF((prev) => {
      const next = { ...prev, ...patch };
      const qs = writeFilters(next);
      window.history.replaceState(null, "", `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`);
      return next;
    });
    setLimit(PAGE);
  }, []);

  const toggle = <T,>(arr: T[], v: T) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  const result = useMemo(() => {
    const q = f.q.trim().toLowerCase();
    return rows.filter((r) => matches(r, f, slugIndex, stableIdx, q)).sort(sorter(f));
  }, [rows, f, slugIndex, stableIdx]);

  /* ---- number formats ---- */
  const fmt = useMemo(() => {
    const compact = new Intl.NumberFormat(numberLocale, { style: "currency", currency: "USD", notation: "compact", maximumFractionDigits: 2 });
    const big = new Intl.NumberFormat(numberLocale, { style: "currency", currency: "USD", maximumFractionDigits: 2 });
    const small = new Intl.NumberFormat(numberLocale, { style: "currency", currency: "USD", maximumSignificantDigits: 4 });
    const plain = new Intl.NumberFormat(numberLocale, { notation: "compact", maximumFractionDigits: 2 });
    const pct = new Intl.NumberFormat(numberLocale, { maximumFractionDigits: 2, minimumFractionDigits: 2, signDisplay: "exceptZero" });
    return {
      money: (v?: number) => (v === undefined ? "–" : compact.format(v)),
      price: (v?: number) => (v === undefined ? "–" : v >= 1 ? big.format(v) : small.format(v)),
      num: (v?: number) => (v === undefined ? "–" : plain.format(v)),
      pct: (v?: number) => (v === undefined || !Number.isFinite(v) ? "–" : `${pct.format(v)}%`),
    };
  }, [numberLocale]);

  /* ---- CSV ---- */
  const downloadCsv = () => {
    const esc = (v: unknown) => {
      const s = v === undefined || v === null ? "" : String(v);
      return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    const head = ["ticker", "name", "type", "rank", "price_usd", "change_24h_pct", "market_cap_usd", "volume_24h_usd", "categories"];
    for (const e of exchanges) head.push(`${e.slug}_spot`, `${e.slug}_margin`, `${e.slug}_futures_max_leverage`);
    const lines = [head.join(",")];
    for (const r of result) {
      const cells: unknown[] = [r.s, r.n, ui.types[r.t], r.rk, r.p, r.ch, r.mc, r.v, (r.c ?? []).map((c) => ui.categoryNames[categoryKeys[c]]).join("; ")];
      exchanges.forEach((_, i) => {
        const l = r.x[i];
        cells.push(l?.[0] ?? "", l?.[1] ? "yes" : "", l?.[2] ? (l[2] > 0 ? l[2] : "yes") : "");
      });
      lines.push(cells.map(esc).join(","));
    }
    const blob = new Blob([`﻿${lines.join("\n")}`], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "coin-listings.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard refused: the address bar still holds the link */
    }
  };

  const sortBy = (k: SortKey) => update(f.sort === k ? { dir: f.dir === 1 ? -1 : 1 } : { sort: k, dir: k === "name" ? 1 : -1 });
  const ariaSort = (k: SortKey) => (f.sort === k ? (f.dir === 1 ? "ascending" : "descending") : undefined);
  const sortMark = (k: SortKey) => (f.sort === k ? (f.dir === 1 ? " ▲" : " ▼") : "");
  const isTradfi = f.type.length > 0 && f.type.every((t) => t !== "c");
  const shown = result.slice(0, limit);
  const colCount = 7;

  /* ---- counts next to every filter value: the result if that value were also picked ---- */
  const counts = useMemo(() => {
    const q = f.q.trim().toLowerCase();
    const pass = (g: Filters) => rows.filter((r) => matches(r, g, slugIndex, stableIdx, q));
    const tally = <K extends string | number>(list: CoinRow[], keys: (r: CoinRow) => K[]) => {
      const m = new Map<K, number>();
      for (const r of list) for (const k of keys(r)) m.set(k, (m.get(k) ?? 0) + 1);
      return m;
    };
    const qual = (r: CoinRow, i: number) => qualifies(r.x[i], f.mk);
    const type = tally(pass({ ...f, type: [] }), (r) => [r.t]);
    const mk = new Map(markets.map((m) => [m, pass({ ...f, mk: f.mk.includes(m) ? f.mk : [...f.mk, m] }).length]));
    const ex = tally(pass({ ...f, ex: [] }), (r) => slugs.map((_, i) => i).filter((i) => qual(r, i)));
    const notBase = pass({ ...f, not: [] });
    const not = new Map(slugs.map((s, i) => [i, notBase.filter((r) => !qual(r, i) && f.not.every((n) => !qual(r, slugIndex[n]))).length]));
    const cat = tally(pass({ ...f, cat: [] }), (r) => r.c ?? []);
    const tok = tally(pass({ ...f, tok: [] }), (r) => (r.tk ?? []) as string[]);
    const cap = tally(pass({ ...f, cap: "any" }), (r) => [capOf(r.mc)]);
    const exn = tally(pass({ ...f, minex: 0, maxex: 0 }), (r) => [Object.keys(r.x).filter((i) => qual(r, Number(i))).length]);
    const levBase = pass({ ...f, lev: 0 });
    const lev = new Map(
      levels.map((l) => [
        l,
        l === 0
          ? levBase.length
          : levBase.filter((r) => (f.ex.length ? f.ex.map((s) => slugIndex[s]) : Object.keys(r.x).map(Number)).some((i) => (r.x[i]?.[2] ?? 0) >= l)).length,
      ]),
    );
    return { type, mk, ex, not, cat, tok, cap, exn, lev };
  }, [rows, f, slugIndex, stableIdx, slugs]);
  const exAtLeast = (n: number) => [...counts.exn].reduce((a, [k, v]) => (k >= n ? a + v : a), 0);
  const num = (v: number | undefined) => (v ?? 0).toLocaleString(numberLocale);

  /* ---- active filters as removable chips ---- */
  const exName = (s: string) => exchanges.find((e) => e.slug === s)?.name ?? s;
  const exCountLabel = (a: number, b: number) => (a === 1 && b === 1 ? ui.exCountOne : a === 7 ? ui.exCountAll : fill(ui.exCountMin, { n: a }));
  const chips: { key: string; label: string; off: Partial<Filters> }[] = [
    ...(f.q.trim() ? [{ key: "q", label: `“${f.q.trim()}”`, off: { q: "" } }] : []),
    ...f.type.map((t) => ({ key: `type-${t}`, label: ui.types[t], off: { type: f.type.filter((x) => x !== t) } })),
    ...f.mk.map((m) => ({ key: `mk-${m}`, label: ui.marketNames[m], off: { mk: f.mk.filter((x) => x !== m) } })),
    ...f.ex.map((s) => ({ key: `ex-${s}`, label: exName(s), off: { ex: f.ex.filter((x) => x !== s) } })),
    ...(f.match === "all" && f.ex.length > 1 ? [{ key: "match", label: ui.matchAll, off: { match: "any" as const } }] : []),
    ...f.not.map((s) => ({ key: `not-${s}`, label: fill(ui.notOn, { x: exName(s) }), off: { not: f.not.filter((x) => x !== s) } })),
    ...f.cat.map((c) => ({ key: `cat-${c}`, label: ui.categoryNames[c], off: { cat: f.cat.filter((x) => x !== c) } })),
    ...f.tok.map((t) => ({ key: `tok-${t}`, label: ui.tokenFamilies[t], off: { tok: f.tok.filter((x) => x !== t) } })),
    ...(f.cap !== "any" ? [{ key: "cap", label: `${ui.marketCap}: ${ui.capBuckets[f.cap]}`, off: { cap: "any" as Cap } }] : []),
    ...(f.minex || f.maxex ? [{ key: "exn", label: `${ui.minExchanges}: ${exCountLabel(f.minex, f.maxex)}`, off: { minex: 0, maxex: 0 } }] : []),
    ...(f.lev ? [{ key: "lev", label: `${ui.minLeverage}: ≥ ${f.lev}x`, off: { lev: 0 } }] : []),
    ...(f.hs ? [{ key: "hs", label: ui.hideStable, off: { hs: false } }] : []),
  ];
  const activeCount = chips.filter((c) => c.key !== "q").length;

  /* ---- mobile drawer ---- */
  const [drawer, setDrawer] = useState(false);
  const [moreCats, setMoreCats] = useState(false);
  useEffect(() => {
    if (!drawer) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawer(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [drawer]);

  const check = (key: string, label: ReactNode, n: number | undefined, checked: boolean, onChange: () => void, extra?: ReactNode, variant?: string) => (
    <label key={key} className={`cdb-opt${variant ? ` ${variant}` : ""}${!checked && !n ? " zero" : ""}`}>
      <input type="checkbox" checked={checked} onChange={onChange} />
      <span className="cdb-box" aria-hidden="true" />
      {extra}
      <span className="cdb-opt-name">{label}</span>
      {n === undefined ? null : <span className="cdb-opt-n">{num(n)}</span>}
    </label>
  );
  const radio = (name: string, key: string, label: ReactNode, n: number | undefined, checked: boolean, onChange: () => void) => (
    <label key={key} className={`cdb-opt${!checked && !n ? " zero" : ""}`}>
      <input type="radio" name={name} checked={checked} onChange={onChange} />
      <span className="cdb-box cdb-round" aria-hidden="true" />
      <span className="cdb-opt-name">{label}</span>
      {n === undefined ? null : <span className="cdb-opt-n">{num(n)}</span>}
    </label>
  );
  const logo = (slug: string) => (
    <span className="cdb-logo" aria-hidden="true">
      <img src={`/logos/${slug}.svg`} alt="" width={18} height={18} loading="lazy" />
    </span>
  );
  const catOrder = [...categoryKeys].sort((a, b) => (counts.cat.get(categoryKeys.indexOf(b)) ?? 0) - (counts.cat.get(categoryKeys.indexOf(a)) ?? 0));
  const CAT_SHOWN = 8;
  /** One logo slot per exchange, always in the same order, so the columns line up from row to row. */
  const slots = (r: CoinRow, kind: "spot" | "futures") => {
    const label: string[] = [];
    const cells = exchanges.map((e, i) => {
      const l = r.x[i];
      const on = kind === "spot" ? has(l, "spot") : has(l, "futures");
      if (!on) return <span key={e.slug} className="cdb-slot" />;
      const margin = kind === "spot" && has(l, "margin");
      const lev = kind === "futures" && l && l[2] > 0 ? fill(ui.detail.upTo, { n: l[2] }) : "";
      const text = `${e.name}${margin ? ` + ${ui.marketNames.margin}` : ""}${lev ? ` (${lev})` : ""}`;
      label.push(text);
      return (
        <span key={e.slug} className={`cdb-slot on${margin ? " m" : ""}`} title={text}>
          <img src={`/logos/${e.slug}.svg`} alt="" width={16} height={16} loading="lazy" />
        </span>
      );
    });
    return (
      <span className="cdb-slots" role="img" aria-label={`${ui.marketNames[kind]}: ${label.join(", ") || "–"}`}>
        {cells}
      </span>
    );
  };

  const sortOptions: [SortKey, 1 | -1][] = [
    ["mc", -1],
    ["volume", -1],
    ["change", -1],
    ["change", 1],
    ["count", -1],
    ["count", 1],
    ["price", -1],
    ["price", 1],
    ["name", 1],
    ["name", -1],
    ["mc", 1],
    ["volume", 1],
  ];

  return (
    <div className="cdb">
      <aside className={`cdb-side${drawer ? " open" : ""}`} id="cdb-filters" aria-label={ui.filters}>
        <div className="cdb-side-head">
          <strong>{ui.filters}</strong>
          <button type="button" className="cdb-side-close" onClick={() => setDrawer(false)} aria-label={ui.close}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        <details className="cdb-group" open>
          <summary>
            <h3>{ui.assetType}</h3>
          </summary>
          <div className="cdb-opts">
            {assetTypes.map((t) => check(t, ui.types[t], counts.type.get(t), f.type.includes(t), () => update({ type: toggle(f.type, t) })))}
          </div>
        </details>

        <details className="cdb-group" open>
          <summary>
            <h3>{ui.markets}</h3>
          </summary>
          <div className="cdb-opts">
            {markets.map((m) =>
              check(m, ui.marketNames[m], counts.mk.get(m), f.mk.includes(m), () => update({ mk: toggle(f.mk, m) }), <span className="cdb-mkicon">{ui.marketShort[m]}</span>),
            )}
          </div>
        </details>

        <details className="cdb-group" open>
          <summary>
            <h3>{ui.onExchanges}</h3>
          </summary>
          <div className="cdb-opts">
            {exchanges.map((e, i) =>
              check(e.slug, e.name, counts.ex.get(i), f.ex.includes(e.slug), () => update({ ex: toggle(f.ex, e.slug), not: f.not.filter((s) => s !== e.slug) }), logo(e.slug)),
            )}
          </div>
          {f.ex.length > 1 ? (
            <div className="cdb-seg" role="radiogroup" aria-label={ui.matchHelp}>
              {(["any", "all"] as const).map((m) => (
                <button key={m} type="button" role="radio" aria-checked={f.match === m} onClick={() => update({ match: m })}>
                  {m === "any" ? ui.matchAny : ui.matchAll}
                </button>
              ))}
            </div>
          ) : null}
        </details>

        {isTradfi ? (
          <details className="cdb-group" open>
            <summary>
              <h3>{ui.tokenFamily}</h3>
            </summary>
            <div className="cdb-opts">{toks.map((t) => check(t, ui.tokenFamilies[t], counts.tok.get(t), f.tok.includes(t), () => update({ tok: toggle(f.tok, t) })))}</div>
          </details>
        ) : (
          <details className="cdb-group" open>
            <summary>
              <h3>{ui.categories}</h3>
            </summary>
            <div className="cdb-opts">
              {catOrder
                .filter((c, i) => moreCats || i < CAT_SHOWN || f.cat.includes(c))
                .map((c) => check(c, ui.categoryNames[c], counts.cat.get(categoryKeys.indexOf(c)), f.cat.includes(c), () => update({ cat: toggle(f.cat, c) })))}
            </div>
            {catOrder.length > CAT_SHOWN ? (
              <button type="button" className="cdb-more" onClick={() => setMoreCats(!moreCats)}>
                {moreCats ? ui.lessValues : ui.moreValues}
              </button>
            ) : null}
          </details>
        )}

        <details className="cdb-group" open={f.cap !== "any" || undefined}>
          <summary>
            <h3>{ui.marketCap}</h3>
          </summary>
          <div className="cdb-opts">
            {caps.map((c) => radio("cdb-cap", c, ui.capBuckets[c], c === "any" ? undefined : counts.cap.get(c), f.cap === c, () => update({ cap: c })))}
          </div>
        </details>

        <details className="cdb-group" open={f.not.length > 0 || undefined}>
          <summary>
            <h3>{ui.notOnExchanges}</h3>
          </summary>
          <div className="cdb-opts">
            {exchanges.map((e, i) =>
              check(e.slug, e.name, counts.not.get(i), f.not.includes(e.slug), () => update({ not: toggle(f.not, e.slug), ex: f.ex.filter((s) => s !== e.slug) }), logo(e.slug), "cdb-opt-not"),
            )}
          </div>
        </details>

        <details className="cdb-group" open={f.minex > 0 || f.maxex > 0 || undefined}>
          <summary>
            <h3>{ui.minExchanges}</h3>
          </summary>
          <div className="cdb-opts">
            {radio("cdb-exn", "any", ui.minExchangesAny, undefined, !f.minex && !f.maxex, () => update({ minex: 0, maxex: 0 }))}
            {radio("cdb-exn", "1", ui.exCountOne, counts.exn.get(1), f.minex === 1 && f.maxex === 1, () => update({ minex: 1, maxex: 1 }))}
            {[2, 3, 4, 5, 6].map((n) => radio("cdb-exn", String(n), fill(ui.exCountMin, { n }), exAtLeast(n), f.minex === n && !f.maxex, () => update({ minex: n, maxex: 0 })))}
            {radio("cdb-exn", "7", ui.exCountAll, counts.exn.get(7), f.minex === 7, () => update({ minex: 7, maxex: 0 }))}
          </div>
        </details>

        <details className="cdb-group" open={f.lev > 0 || undefined}>
          <summary>
            <h3>{ui.minLeverage}</h3>
          </summary>
          <div className="cdb-opts">
            {levels.map((l) => radio("cdb-lev", String(l), l ? `≥ ${l}x` : ui.leverageAny, l ? counts.lev.get(l) : undefined, f.lev === l, () => update({ lev: l })))}
          </div>
        </details>

        <details className="cdb-group" open>
          <summary>
            <h3>{ui.moreFilters}</h3>
          </summary>
          <div className="cdb-opts">{check("hs", ui.hideStable, undefined, f.hs, () => update({ hs: !f.hs }))}</div>
        </details>

        <button type="button" className="cdb-side-done" onClick={() => setDrawer(false)}>
          {fill(ui.showResults, { n: num(result.length) })}
        </button>
      </aside>
      {drawer ? <div className="cdb-veil" onClick={() => setDrawer(false)} aria-hidden="true" /> : null}

      <div className="cdb-main">
        <div className="cdb-search">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM20 20l-4-4" />
          </svg>
          <label htmlFor="cdb-q" className="sr-only">
            {ui.searchLabel}
          </label>
          <input id="cdb-q" type="search" value={f.q} placeholder={ui.searchPlaceholder} onChange={(e) => update({ q: e.target.value })} autoComplete="off" spellCheck={false} />
        </div>

        <ul className="cdb-presets" aria-label={ui.presets}>
          {ui.presetList.map((p) => (
            <li key={p.query}>
              <a
                href={`?${p.query}`}
                onClick={(ev) => {
                  ev.preventDefault();
                  update(readFilters(`?${p.query}`, slugs));
                }}
              >
                {p.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="cdb-bar">
          <button type="button" className="cdb-filter-btn" onClick={() => setDrawer(true)} aria-controls="cdb-filters" aria-expanded={drawer}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0M14 4v4M8 10v4M16 16v4" />
            </svg>
            {ui.filters}
            {activeCount ? <b>{activeCount}</b> : null}
          </button>
          <div className="cdb-status" aria-live="polite">
            <strong>{fill(ui.results, { n: num(result.length), total: num(status === "ready" ? rows.length : total) })}</strong>
            {status === "loading" ? <span className="muted"> · {ui.loading}</span> : null}
            {status === "failed" ? <span className="muted"> · {ui.loadFailed}</span> : null}
          </div>
          <div className="cdb-bar-end">
            <button type="button" className="cdb-icon-btn" onClick={copyLink} title={ui.share}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
              </svg>
              <span>{copied ? ui.copied : ui.shareShort}</span>
            </button>
            <button type="button" className="cdb-icon-btn" onClick={downloadCsv} disabled={status !== "ready"} title={ui.csv}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
              </svg>
              <span>CSV</span>
            </button>
            <label className="cdb-sort">
              <span className="sr-only">{ui.sortBy}</span>
              <select value={`${f.sort}:${f.dir}`} onChange={(e) => {
                const [k, d] = e.target.value.split(":");
                update({ sort: k as SortKey, dir: Number(d) === 1 ? 1 : -1 });
              }}>
                {sortOptions.map(([k, d]) => (
                  <option key={`${k}:${d}`} value={`${k}:${d}`}>
                    {ui.sortNames[`${k}:${d}` as keyof CoinsUi["sortNames"]]}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {chips.length ? (
          <div className="cdb-chips">
            {chips.map((c) => (
              <button key={c.key} type="button" className="cdb-chip" onClick={() => update(c.off)} aria-label={fill(ui.removeFilter, { x: c.label })}>
                {c.label}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            ))}
            <button type="button" className="cdb-chip-reset" onClick={() => update({ ...defaults, sort: f.sort, dir: f.dir })}>
              {ui.reset}
            </button>
          </div>
        ) : null}

        <p className="small cdb-legend">
          {exchanges.map((e) => (
            <span key={e.slug} className="cdb-legend-ex">
              {/* same order as the logo slots in the table */}
              <img src={`/logos/${e.slug}.svg`} alt="" width={14} height={14} />
              {e.name}
            </span>
          ))}
          <span className="cdb-legend-ex muted">
            <span className="cdb-dot" aria-hidden="true" />
            {ui.legend}
          </span>
        </p>

      <div className="table-wrap cdb-table-wrap">
        <table className="cdb-table">
          <thead>
            <tr>
              <th scope="col" aria-sort={ariaSort("mc")} className="num">
                <button type="button" onClick={() => sortBy("mc")}>{ui.col.rank}{sortMark("mc")}</button>
              </th>
              <th scope="col" aria-sort={ariaSort("name")}>
                <button type="button" onClick={() => sortBy("name")}>{ui.col.asset}{sortMark("name")}</button>
              </th>
              <th scope="col" aria-sort={ariaSort("price")} className="num">
                <button type="button" onClick={() => sortBy("price")}>{ui.col.price}{sortMark("price")}</button>
              </th>
              <th scope="col" aria-sort={ariaSort("change")} className="num">
                <button type="button" onClick={() => sortBy("change")}>{ui.col.change}{sortMark("change")}</button>
              </th>
              <th scope="col" aria-sort={ariaSort("mc")} className="num">
                <button type="button" onClick={() => sortBy("mc")}>{ui.col.marketCap}{sortMark("mc")}</button>
              </th>
              <th scope="col" aria-sort={ariaSort("volume")} className="num" title={ui.volumeHelp}>
                <button type="button" onClick={() => sortBy("volume")}>{ui.col.volume}{sortMark("volume")}</button>
              </th>
              <th scope="col" aria-sort={ariaSort("count")} className="cdb-ex">
                <button type="button" onClick={() => sortBy("count")}>{ui.col.where}{sortMark("count")}</button>
              </th>
            </tr>
          </thead>
          <tbody>
            {shown.map((r) => {
              const key = `${r.t}:${r.s}`;
              const isOpen = open === key;
              return (
                <Fragment key={key}>
                  <tr className={isOpen ? "open" : undefined}>
                    <td className="num muted">{r.rk ?? ""}</td>
                    <th scope="row" className="cdb-asset">
                      <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : key)} title={isOpen ? ui.hideDetails : ui.details}>
                        <span className="cdb-sym">{r.s}</span>
                        <span className="cdb-name">{r.n}</span>
                      </button>
                      <span className="cdb-tags">
                        {r.t !== "c" ? <span className="cdb-tag cdb-tag-type">{ui.types[r.t]}</span> : null}
                        {(r.c ?? []).slice(0, 2).map((c) => (
                          <span key={c} className="cdb-tag">
                            {ui.categoryNames[categoryKeys[c]]}
                          </span>
                        ))}
                      </span>
                    </th>
                    <td className="num">{fmt.price(r.p)}</td>
                    <td className={`num ${r.ch === undefined ? "" : r.ch >= 0 ? "up" : "down"}`}>{fmt.pct(r.ch)}</td>
                    <td className="num">{fmt.money(r.mc)}</td>
                    <td className="num">{fmt.money(r.v)}</td>
                    <td className="cdb-ex">
                      <span className="cdb-lines">
                        <span className="cdb-line">
                          <span className="cdb-line-k" title={`${ui.marketNames.spot} / ${ui.marketNames.margin}`}>
                            {ui.marketShort.spot}/{ui.marketShort.margin}
                          </span>
                          {slots(r, "spot")}
                        </span>
                        <span className="cdb-line">
                          <span className="cdb-line-k" title={ui.marketNames.futures}>
                            {ui.marketShort.futures}
                          </span>
                          {slots(r, "futures")}
                        </span>
                      </span>
                    </td>
                  </tr>
                  {isOpen ? (
                    <tr className="cdb-detail">
                      <td colSpan={colCount}>
                        <Detail r={r} ui={ui} exchanges={exchanges} fmt={fmt} />
                      </td>
                    </tr>
                  ) : null}
                </Fragment>
              );
            })}
            {shown.length === 0 ? (
              <tr>
                <td colSpan={colCount} className="muted">
                  {ui.noResults}
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>

      {result.length > limit ? (
        <p style={{ textAlign: "center", marginTop: 16 }}>
          <button type="button" className="btn btn-secondary" onClick={() => setLimit(limit + PAGE)}>
            {fill(ui.showMore, { n: Math.min(PAGE, result.length - limit) })}
          </button>
        </p>
      ) : null}
      </div>
    </div>
  );
}

type Fmt = { money: (v?: number) => string; price: (v?: number) => string; num: (v?: number) => string; pct: (v?: number) => string };

function Detail({ r, ui, exchanges, fmt }: { r: CoinRow; ui: CoinsUi; exchanges: ExplorerExchange[]; fmt: Fmt }) {
  const d = ui.detail;
  const facts: [string, string][] = [];
  if (r.t === "c") {
    if (r.rk) facts.push([d.rank, `#${r.rk}`]);
    if (r.fdv) facts.push([d.fdv, fmt.money(r.fdv)]);
    if (r.cs) facts.push([d.circulating, `${fmt.num(r.cs)} ${r.s}`]);
    if (r.ms) facts.push([d.maxSupply, `${fmt.num(r.ms)} ${r.s}`]);
    if (r.ath) facts.push([d.ath, `${fmt.price(r.ath)} (${fmt.pct(r.athc)} ${d.fromAth})`]);
  } else {
    if (r.rg) facts.push([d.region, r.rg]);
    if (r.tk?.length) facts.push([ui.tokenFamily, r.tk.map((t) => ui.tokenFamilies[t as Tok] ?? t).join(", ")]);
  }
  return (
    <div className="cdb-detail-inner">
      {facts.length ? (
        <dl className="cdb-facts">
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
          {r.id ? (
            <div>
              <dt>CoinGecko</dt>
              <dd>
                <a href={`https://www.coingecko.com/en/coins/${r.id}`} target="_blank" rel="noopener nofollow">
                  {d.coingecko}
                </a>
              </dd>
            </div>
          ) : null}
        </dl>
      ) : r.t === "c" ? (
        <p className="small muted">{d.noMarketData}</p>
      ) : null}
      <ul className="cdb-exlist">
        {exchanges.map((e, i) => {
          const l = r.x[i];
          if (!l) return null;
          return (
            <li key={e.slug}>
              <strong>{e.name}</strong>
              <span>
                {d.spotPairs}: {l[0] ? l[0].split(",").join(", ") : d.no}
              </span>
              <span>
                {d.margin}: {l[1] ? d.yes : d.no}
              </span>
              <span>
                {d.futures}: {l[2] > 0 ? fill(d.upTo, { n: l[2] }) : l[2] === -1 ? d.yes : d.no}
              </span>
              <span className="small muted">
                {d.symbols}: {l[3].split(",").join(", ")}
              </span>
              <a href={e.href} className="small">
                {d.signUp} →
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
