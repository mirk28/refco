/** @type {import('next').NextConfig} */

// Strict security headers. The only third-party code is Google Analytics, and only after the visitor
// has allowed it in the consent banner (src/components/Analytics.tsx).
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    // Every browser feature the site does not use is switched off. `clipboard-write` is left at its
    // default because the "Copy" button for referral codes needs it.
    key: "Permissions-Policy",
    value: [
      "accelerometer=()",
      "autoplay=()",
      "camera=()",
      "display-capture=()",
      "encrypted-media=()",
      "fullscreen=()",
      "geolocation=()",
      "gyroscope=()",
      "magnetometer=()",
      "microphone=()",
      "midi=()",
      "payment=()",
      "picture-in-picture=()",
      "publickey-credentials-get=()",
      "screen-wake-lock=()",
      "usb=()",
      "xr-spatial-tracking=()",
      "browsing-topics=()",
    ].join(", "),
  },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  // Isolation from other origins: no other site can open this one in a shared browsing context,
  // embed its files or be embedded without opting in.
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Embedder-Policy", value: "require-corp" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  { key: "Origin-Agent-Cluster", value: "?1" },
  { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
  // The legacy XSS filter of old browsers is switched off on purpose (it created holes of its own);
  // the Content-Security-Policy below is the protection.
  { key: "X-XSS-Protection", value: "0" },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      // Google Analytics (loaded only after consent): https://developers.google.com/tag-platform/security/guides/csp
      "script-src 'self' 'unsafe-inline' https://*.googletagmanager.com",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: https://*.google-analytics.com https://*.googletagmanager.com",
      "font-src 'self'",
      "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com",
      "media-src 'self'",
      "manifest-src 'self'",
      "worker-src 'self'",
      "object-src 'none'",
      "frame-src 'none'",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join("; "),
  },
];

// Images that other sites and apps show in link previews must be loadable from elsewhere.
const shareableImage = [{ key: "Cross-Origin-Resource-Policy", value: "cross-origin" }];

// Head-to-head pages exist once per pair, in the order of `exchanges` in src/data/exchanges.ts
// (`/binance-vs-okx`). The reverse spelling (`/okx-vs-binance`) is redirected to it, in every language
// (`/es/okx-vs-binance` → `/es/binance-vs-okx`).
// Keep `exchangeSlugs` in the same order as that array and `languageFolders` in step with `locales` in src/i18n/config.ts.
const exchangeSlugs = ["binance", "okx", "bybit", "bitget", "gate", "kucoin", "mexc"];
const languageFolders = ["", "/es", "/pt", "/tr", "/de", "/hi", "/ur", "/ko", "/ar", "/vi", "/bn", "/id", "/uk", "/am", "/my", "/sw", "/fil", "/th", "/ru", "/fr", "/km"];
const reverseVersus = languageFolders.flatMap((folder) =>
  exchangeSlugs.flatMap((a, i) =>
    exchangeSlugs.slice(i + 1).map((b) => ({ source: `${folder}/${b}-vs-${a}`, destination: `${folder}/${a}-vs-${b}`, permanent: true })),
  ),
);

// Some exchanges must not be offered to visitors from the EU (`signupHiddenInEu` in src/data/exchanges/). Pages with a
// sign-up link of such an exchange load /region.css. The pages themselves stay static and the same for everyone; only
// this small file depends on the country, which Vercel puts into the header `x-vercel-ip-country`.
// The list: the 27 member states, plus the parts of Finland and France that belong to the EU and have a code of their own.
export const euCountries = [
  "AT", "BE", "BG", "CY", "CZ", "DE", "DK", "EE", "ES", "FI", "FR", "GR", "HR", "HU", "IE", "IT", "LT", "LU", "LV", "MT", "NL", "PL", "PT", "RO", "SE", "SI", "SK",
  "AX", "GF", "GP", "MF", "MQ", "RE", "YT",
];
const countryHeader = { type: "header", key: "x-vercel-ip-country" };

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  // No page URL ends with "/" (Marko, 2026-12-17; before that they did, since 2026-11-27). Next.js answers every
  // URL with a trailing slash with a permanent (308) redirect to the same URL without it.
  trailingSlash: false,
  images: { formats: ["image/avif", "image/webp"] },
  // Every language has its own root layout (src/app/(en), src/app/es), so the 404 page for unmatched URLs
  // is src/app/global-not-found.tsx.
  experimental: { globalNotFound: true },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Differs by country, so only the visitor's own browser may keep it.
      { source: "/region.css", headers: [{ key: "Cache-Control", value: "private, max-age=3600" }] },
      { source: "/site.js", headers: [{ key: "Cache-Control", value: "public, max-age=0, must-revalidate" }] },
      {
        source: "/logos/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }, ...shareableImage],
      },
      { source: "/opengraph-image", headers: shareableImage },
      { source: "/:slug/opengraph-image", headers: shareableImage },
      // Language versions (`/es/codigo-de-referido-binance/opengraph-image`); `/es/opengraph-image` is matched by the line above.
      { source: "/:locale/:page/opengraph-image", headers: shareableImage },
      { source: "/icon.svg", headers: shareableImage },
      { source: "/go/:slug*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      // Click count (public/site.js, public/besuch/<exchange>.txt): only the request in the log matters; never cached, never indexed.
      { source: "/besuch/:file*", headers: [{ key: "Cache-Control", value: "no-store" }, { key: "X-Robots-Tag", value: "noindex" }] },
      // The full-text file for language models must not show up in search results instead of the pages.
      { source: "/llms-full.txt", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
    ];
  },
  async rewrites() {
    return [
      { source: "/region.css", has: [{ ...countryHeader, value: `(${euCountries.join("|")})` }], destination: "/region/eu.css" },
      // Country unknown (also on every server that is not Vercel, e.g. `next start`): better no link than a wrong one.
      { source: "/region.css", missing: [countryHeader], destination: "/region/eu.css" },
      { source: "/region.css", destination: "/region/world.css" },
    ];
  },
  // Destinations have no trailing slash (trailingSlash: false), so every old URL reaches its page in one redirect.
  async redirects() {
    return [
      // /home was never a page; it goes to the home page (Marko, 2026-12-08).
      { source: "/home", destination: "/", permanent: true },
      { source: "/impressum", destination: "/imprint", permanent: true },
      { source: "/datenschutz", destination: "/privacy", permanent: true },
      { source: "/comparisons", destination: "/compare", permanent: true },
      ...reverseVersus,
    ];
  },
};

export default nextConfig;
