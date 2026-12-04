// SEO guard: stops mass-produced "template" pages (like the 3 500 Arabic verb pages removed in Dec 2026)
// from reaching the sitemap unnoticed.
//
//   node scripts/seo-guard.mjs                      sitemap check (runs in `npm run build` and `npm test`)
//   node scripts/seo-guard.mjs --update-baseline    accept the current sitemap as the new baseline
//   node scripts/seo-guard.mjs --url http://localhost:4173   also sample real pages: thin / near-duplicate check
//
// Sitemap check (static, fails the build):
//   * a URL pattern listed in `forbidden` (scripts/seo-guard.baseline.json) must not be in the sitemap;
//   * a route pattern (first path segment, locale prefix removed) may not grow by more than MAX_GROWTH
//     URLs compared with the baseline, and a brand-new pattern may not start with more than MAX_GROWTH URLs.
//     Real growth is allowed, but only deliberately: review the pages, then run --update-baseline.
// Sampling check (--url): for every pattern with more than SAMPLE_MIN URLs, fetch up to SAMPLE_N pages.
//   Main-text shorter than MIN_TEXT characters, or pages that share more than MAX_SIMILARITY of their
//   5-word shingles with each other, are template pages -> exit 1 (remove them or give them unique content).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const MAX_GROWTH = 200;
export const SAMPLE_MIN = 50;
export const SAMPLE_N = 8;
export const MIN_TEXT = 600;
export const MAX_SIMILARITY = 0.6;

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const BASELINE = path.join(here, "seo-guard.baseline.json");

export function readLocs(xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

/** `https://nibrascode.com/en/tools/foo` -> `tools/*` ; `/en/apps` -> `apps` ; `/` -> `/`. */
export function patternOf(loc) {
  const p = new URL(loc).pathname.replace(/^\/(?:en|tr|ar|ru)(?=\/|$)/, "");
  const seg = p.split("/").filter(Boolean);
  if (!seg.length) return "/";
  return seg.length > 1 ? `${seg[0]}/*` : seg[0];
}

export function countPatterns(locs) {
  const counts = {};
  for (const loc of locs) {
    const k = patternOf(loc);
    counts[k] = (counts[k] ?? 0) + 1;
  }
  return counts;
}

export function checkSitemap(locs, baseline, maxGrowth = MAX_GROWTH) {
  const errors = [];
  const warnings = [];
  const counts = countPatterns(locs);
  for (const bad of baseline.forbidden ?? []) {
    const hit = locs.filter((l) => new URL(l).pathname.replace(/^\/(?:en|tr|ar|ru)(?=\/)/, "").startsWith(`/${bad}`));
    if (hit.length) errors.push(`forbidden pattern "${bad}" is in the sitemap (${hit.length} URLs, e.g. ${hit[0]})`);
  }
  for (const [k, n] of Object.entries(counts)) {
    const before = baseline.patterns?.[k] ?? 0;
    if (n - before > maxGrowth) {
      errors.push(
        `pattern "${k}" grew from ${before} to ${n} URLs (+${n - before}, limit +${maxGrowth}). ` +
          `Check the pages are real, unique content, then run: node scripts/seo-guard.mjs --update-baseline`,
      );
    } else if (n - before > maxGrowth / 4) {
      warnings.push(`pattern "${k}" grew by ${n - before} URLs (${before} -> ${n})`);
    }
  }
  return { errors, warnings, counts };
}

// ---- sampling (thin / near-duplicate) ----
/** Səhifə bələdçisi <main>-dən kənarda göstərilir; onu da mətnə qatırıq. */
export function guideText(html) {
  const at = html.search(/<div class="page-guide-wrap"/i);
  if (at < 0) return "";
  const rest = html.slice(at);
  const end = rest.search(/<footer[\s>]|<\/body>/i);
  return end < 0 ? rest : rest.slice(0, end);
}

export function mainText(html) {
  const found = html.match(/<main[\s>][\s\S]*?<\/main>/i)?.[0];
  const main = found ? `${found} ${guideText(html)}` : (html.match(/<body[\s>][\s\S]*?<\/body>/i)?.[0] ?? html);
  return main
    .replace(/<(script|style|noscript|svg|nav|header|footer)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;|&amp;|&quot;|&#x27;|&lt;|&gt;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function shingles(text, n = 5) {
  const w = text.toLowerCase().split(/\s+/).filter(Boolean);
  const set = new Set();
  for (let i = 0; i + n <= w.length; i++) set.add(w.slice(i, i + n).join(" "));
  return set;
}

export function jaccard(a, b) {
  if (!a.size || !b.size) return 0;
  let inter = 0;
  for (const x of a) if (b.has(x)) inter++;
  return inter / (a.size + b.size - inter);
}

export function judgeSamples(texts, minText = MIN_TEXT, maxSim = MAX_SIMILARITY) {
  const problems = [];
  const lens = texts.map((t) => t.length).sort((x, y) => x - y);
  const median = lens[Math.floor(lens.length / 2)] ?? 0;
  if (median < minText) problems.push(`median main text is ${median} characters (minimum ${minText})`);
  const sh = texts.map((t) => shingles(t));
  let sum = 0;
  let pairs = 0;
  for (let i = 0; i < sh.length; i++) for (let j = i + 1; j < sh.length; j++) { sum += jaccard(sh[i], sh[j]); pairs++; }
  const sim = pairs ? sum / pairs : 0;
  if (sim > maxSim) problems.push(`pages are ${(sim * 100).toFixed(0)}% similar to each other (maximum ${(maxSim * 100).toFixed(0)}%)`);
  return { problems, median, sim };
}

async function sample(locs, base) {
  const byPattern = new Map();
  for (const loc of locs) {
    const k = patternOf(loc);
    if (!byPattern.has(k)) byPattern.set(k, []);
    byPattern.get(k).push(loc);
  }
  const errors = [];
  for (const [k, list] of byPattern) {
    if (list.length <= SAMPLE_MIN) continue;
    // one locale at a time keeps the similarity honest (translations are not duplicates)
    const az = list.filter((l) => !/\/(?:en|tr|ar|ru)(?:\/|$)/.test(new URL(l).pathname));
    const pool = az.length >= SAMPLE_N ? az : list;
    const picks = pool.filter((_, i) => i % Math.max(1, Math.floor(pool.length / SAMPLE_N)) === 0).slice(0, SAMPLE_N);
    const texts = [];
    for (const loc of picks) {
      const res = await fetch(base + new URL(loc).pathname, { headers: { "user-agent": "seo-guard" } });
      if (res.status !== 200) { errors.push(`${k}: ${loc} -> HTTP ${res.status}`); continue; }
      texts.push(mainText(await res.text()));
    }
    if (texts.length < 2) continue;
    const { problems, median, sim } = judgeSamples(texts);
    console.log(`[seo-guard] ${k}: ${list.length} URLs, sampled ${texts.length}, median text ${median}, similarity ${(sim * 100).toFixed(0)}%`);
    for (const p of problems) errors.push(`${k}: ${p}`);
  }
  return errors;
}

async function main() {
  const args = process.argv.slice(2);
  const xml = fs.readFileSync(path.join(root, "public/sitemap.xml"), "utf8");
  const locs = readLocs(xml);
  const baseline = fs.existsSync(BASELINE) ? JSON.parse(fs.readFileSync(BASELINE, "utf8")) : { forbidden: [], patterns: {} };
  if (args.includes("--update-baseline")) {
    baseline.patterns = countPatterns(locs);
    fs.writeFileSync(BASELINE, JSON.stringify(baseline, null, 2) + "\n");
    console.log(`[seo-guard] baseline updated: ${locs.length} URLs, ${Object.keys(baseline.patterns).length} patterns`);
    return;
  }
  const { errors, warnings, counts } = checkSitemap(locs, baseline);
  const urlIdx = args.indexOf("--url");
  if (urlIdx >= 0) errors.push(...(await sample(locs, args[urlIdx + 1].replace(/\/$/, ""))));
  for (const w of warnings) console.warn(`[seo-guard] warning: ${w}`);
  if (errors.length) {
    for (const e of errors) console.error(`[seo-guard] ERROR: ${e}`);
    process.exit(1);
  }
  console.log(`[seo-guard] OK — ${locs.length} sitemap URLs, ${Object.keys(counts).length} patterns`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main();
