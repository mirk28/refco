// Which visitors get the style sheet that hides the sign-up links of `signupHiddenInEu` exchanges (next.config.mjs).
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import nextConfig, { euCountries } from "../next.config.mjs";

const rules = await nextConfig.rewrites();
const matches = (rule, headers) =>
  (rule.has ?? []).every((h) => h.key in headers && new RegExp(`^${h.value}$`).test(headers[h.key])) &&
  (rule.missing ?? []).every((h) => !(h.key in headers));
const served = (headers) => rules.find((r) => r.source === "/region.css" && matches(r, headers)).destination;
const from = (country) => served({ "x-vercel-ip-country": country });

test("every EU member state gets the style sheet that hides the links", () => {
  const members = "AT BE BG CY CZ DE DK EE ES FI FR GR HR HU IE IT LT LU LV MT NL PL PT RO SE SI SK".split(" ");
  assert.equal(members.length, 27);
  for (const c of members) assert.equal(from(c), "/region/eu.css", c);
  for (const c of euCountries) assert.equal(from(c), "/region/eu.css", c);
});

test("visitors from outside the EU keep the links", () => {
  for (const c of ["US", "GB", "CH", "NO", "TR", "VN", "KR", "AE", "BR", "UA"]) assert.equal(from(c), "/region/world.css", c);
});

test("an unknown country is treated like the EU, and /region.css itself is not a file", () => {
  assert.equal(served({}), "/region/eu.css");
  assert.ok(!existsSync("public/region.css"), "a file of this name would win over the rules");
  for (const f of ["eu", "world"]) assert.ok(existsSync(`public/region/${f}.css`));
});
