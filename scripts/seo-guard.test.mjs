import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { checkSitemap, countPatterns, judgeSamples, mainText, patternOf, readLocs } from "./seo-guard.mjs";

const U = (p) => `https://nibrascode.com${p}`;
const many = (prefix, n) => Array.from({ length: n }, (_, i) => U(`${prefix}/item-${i}`));

test("patternOf strips the locale and groups by first segment", () => {
  assert.equal(patternOf(U("/en/tools/color")), "tools/*");
  assert.equal(patternOf(U("/apps")), "apps");
  assert.equal(patternOf(U("/")), "/");
});

test("a pattern that grows by more than 200 URLs fails", () => {
  const locs = [...many("/verbs", 705), ...many("/tools", 10)];
  const { errors } = checkSitemap(locs, { forbidden: [], patterns: { "tools/*": 10 } });
  assert.equal(errors.length, 1);
  assert.match(errors[0], /verbs\/\*/);
});

test("small, deliberate growth passes (with a warning when large)", () => {
  const locs = many("/tools", 80);
  const { errors, warnings } = checkSitemap(locs, { forbidden: [], patterns: { "tools/*": 10 } });
  assert.equal(errors.length, 0);
  assert.equal(warnings.length, 1);
});

test("forbidden patterns cannot come back, in any locale", () => {
  const locs = [U("/en/ereb-dili/feil/abc"), U("/apps")];
  const { errors } = checkSitemap(locs, { forbidden: ["ereb-dili/feil"], patterns: {} });
  assert.equal(errors.length, 1);
});

test("thin and near-duplicate template pages are caught", () => {
  const thin = Array.from({ length: 6 }, (_, i) => `short page number ${i}`);
  assert.ok(judgeSamples(thin).problems.length >= 1);
  const boiler = "the quick brown fox jumps over the lazy dog and keeps running through the green field every single morning ".repeat(12);
  const dup = Array.from({ length: 6 }, (_, i) => `${boiler} unique word${i}`);
  assert.ok(judgeSamples(dup).problems.some((p) => /similar/.test(p)));
});

test("real, different pages pass", () => {
  const words = (seed) => Array.from({ length: 220 }, (_, i) => `p${seed}word${i}`).join(" ");
  const texts = Array.from({ length: 6 }, (_, i) => words(i + 1));
  assert.deepEqual(judgeSamples(texts).problems, []);
});

test("mainText ignores nav, footer and scripts", () => {
  const html = "<body><nav>menu menu</nav><main><h1>Title</h1><p>Body text</p><script>x()</script></main><footer>foot</footer></body>";
  assert.equal(mainText(html), "Title Body text");
});

test("the committed sitemap passes the committed baseline", () => {
  const locs = readLocs(fs.readFileSync(new URL("../public/sitemap.xml", import.meta.url), "utf8"));
  const baseline = JSON.parse(fs.readFileSync(new URL("./seo-guard.baseline.json", import.meta.url), "utf8"));
  assert.deepEqual(checkSitemap(locs, baseline).errors, []);
  assert.ok(Object.keys(countPatterns(locs)).length > 10);
});

test("mainText counts the page guide shown outside <main>", () => {
  const html = '<body><main><h1>Alət</h1></main><div class="page-guide-wrap"><section class="page-guide"><p>Bələdçi mətni</p></section></div><footer>Alt</footer></body>';
  const text = mainText(html);
  assert.ok(text.includes("Bələdçi mətni"));
  assert.ok(!text.includes("Alt"));
});
