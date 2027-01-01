#!/usr/bin/env node
// Pre-render the TanStack Start site as static files for GitHub Pages.
import fs from "node:fs";
import path from "node:path";
import net from "node:net";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.join(root, ".output", "public");
const out = path.join(root, ".pages-site");
const SITE = "https://nibrascode.com";
const vercel = JSON.parse(fs.readFileSync(path.join(root, "vercel.json"), "utf8"));
const GONE = /^\/(?:(?:en|tr|ar|ru)\/)?ereb-dili\/feil(?:\/.*)?$/i;
const escapeHtml = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
const escapeRe = (s) => s.replace(/[^a-zA-Z0-9_/ ]/g, (c) => String.fromCharCode(92) + c);
function decode(s) {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
}

function compileRule(rule) {
  const groups = [];
  let re = "^";
  const s = rule.source;
  for (let i = 0; i < s.length;) {
    const m = s.slice(i).match(/^(:([A-Za-z_][A-Za-z0-9_]*)(?:\(([^)]*)\))?([*?+])?)/);
    if (!m) {
      re += escapeRe(s[i++]);
      continue;
    }
    groups.push(m[2]);
    if (m[3] !== undefined) {
      const pattern = m[3].split("|").map(escapeRe).join("|");
      if (m[4] === "?" && re.endsWith("/")) re = re.slice(0, -1) + "(?:/(" + pattern + "))?";
      else re += "(" + pattern + ")";
    } else if (m[4] === "*") {
      if (re.endsWith("/")) re = re.slice(0, -1);
      re += "(?:/(.*))?";
    } else re += "([^/]+)";
    i += m[0].length;
  }
  return { ...rule, regex: new RegExp(re + "$"), groups };
}

const rules = (vercel.redirects ?? [])
  .filter((r) => !r.has?.some((h) => h.type === "host" && h.value === "www.nibrascode.com"))
  .map(compileRule);

function configuredRedirect(p) {
  for (const r of rules) {
    const m = decode(p).match(r.regex);
    if (!m) continue;
    const values = Object.fromEntries(r.groups.map((g, i) => [g, m[i + 1] ?? ""]));
    const d = r.destination.replace(/:([A-Za-z_][A-Za-z0-9_]*)\*?/g, (all, n) =>
      n in values ? values[n] : all,
    );
    return d.startsWith("/") ? d.replace(/\/{2,}/g, "/") : d;
  }
  return null;
}

function key(raw, base = SITE + "/") {
  let u;
  try {
    u = new URL(String(raw).replace(/&amp;/g, "&"), base);
  } catch {
    return null;
  }
  if (u.origin !== SITE && u.hostname !== "www.nibrascode.com") return null;
  let p = u.pathname;
  if (p.startsWith("//")) return null;
  if (p.length > 1) p = p.replace(/\/+$/, "") || "/";
  if (p === "/nibrasnova") p += "/";
  return p;
}

function targetFile(p) {
  const d = decode(p);
  if (d.includes("\0") || d.split("/").some((x) => x === ".." || x === "."))
    throw new Error("Unsafe path: " + p);
  if (d === "/") return "index.html";
  const clean = d.replace(/^\/+/, "").replace(/\/+$/, "");
  if (clean.endsWith(".html")) return clean;
  if (fs.existsSync(path.join(source, clean, "index.html"))) return clean + "/index.html";
  return clean + ".html";
}

function write(rel, content) {
  const file = path.join(out, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}
function walk(dir, fn) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) walk(f, fn);
    else if (e.isFile()) fn(f);
  }
}

function redirectHtml(dest) {
  const d = escapeHtml(dest);
  const js = JSON.stringify(dest).replace(/</g, "\\u003c");
  return (
    '<!doctype html><html><head><meta charset="utf-8"><title>Redirecting — Nibras Code</title>' +
    '<link rel="canonical" href="' +
    escapeHtml(new URL(dest, SITE).href) +
    '">' +
    "<script>(function(){var d=new URL(" +
    js +
    ",location.href);if(!d.hash)d.hash=location.hash;location.replace(d.href)})()<\/script>" +
    '<noscript><meta http-equiv="refresh" content="0;url=' +
    d +
    '"></noscript></head>' +
    '<body><a href="' +
    d +
    '">Continue</a></body></html>\n'
  );
}

const globalCsp = vercel.headers
  .find((h) => h.source === "/(.*)")
  ?.headers.find((h) => h.key.toLowerCase() === "content-security-policy")?.value;

function addMeta(html, csp, robots) {
  let tags = "";
  // GitHub Pages cannot send custom headers; preserve the policy as a meta tag.
  if (csp && !/<meta[^>]+http-equiv=["']?Content-Security-Policy/i.test(html)) {
    const policy = csp
      .split(";")
      .map((x) => x.trim())
      .filter((x) => x && !/^frame-ancestors\b/i.test(x))
      .map((d) =>
        /^(connect-src|img-src|media-src)\s/.test(d) ? d + " https://api.nibrascode.com" : d,
      )
      .join("; ");
    tags += '<meta http-equiv="Content-Security-Policy" content="' + escapeHtml(policy) + '">';
    if (!/<meta[^>]+name=["']referrer/i.test(html))
      tags += '<meta name="referrer" content="strict-origin-when-cross-origin">';
  }
  if (robots && /noindex/i.test(robots) && !/<meta[^>]+name=["']robots["'][^>]*noindex/i.test(html))
    tags += '<meta name="robots" content="' + escapeHtml(robots) + '">';
  tags += '<script src="/__grok/pages-api.js"></script>';
  tags += '<script src="/__grok/pages-compat.js" defer><\/script>';
  const head = html.match(/<head[^>]*>/i);
  if (!head || head.index === undefined) return html;
  let at = head.index + head[0].length;
  const end = html.indexOf("</head>", at);
  const charset = /<meta\s+charset=["']?utf-8["']?\s*\/?>/i.exec(
    html.slice(at, end < 0 ? html.length : end),
  );
  if (charset) {
    const before = html.slice(at, at + charset.index);
    if (!/<script\b/i.test(before)) at += charset.index + charset[0].length;
  }
  return html.slice(0, at) + tags + html.slice(at);
}

async function main() {
  const started = Date.now();
  fs.rmSync(out, { recursive: true, force: true });
  fs.cpSync(source, out, { recursive: true });
  const port = await new Promise((resolve, reject) => {
    const s = net.createServer();
    s.on("error", reject);
    s.listen(0, "127.0.0.1", () => {
      const p = s.address().port;
      s.close(() => resolve(p));
    });
  });
  const base = "http://127.0.0.1:" + port;
  const server = spawn(process.execPath, [path.join(root, ".output", "server", "index.mjs")], {
    cwd: root,
    env: {
      ...process.env,
      HOST: "127.0.0.1",
      PORT: String(port),
      NITRO_HOST: "127.0.0.1",
      NITRO_PORT: String(port),
    },
    stdio: ["ignore", "inherit", "inherit"],
  });
  const request = (p, method = "GET") =>
    fetch(base + p, {
      method,
      redirect: "manual",
      headers: {
        Accept: "text/html,application/xhtml+xml",
        "Accept-Encoding": "identity",
        "X-Forwarded-Host": "nibrascode.com",
        "X-Forwarded-Proto": "https",
      },
      signal: AbortSignal.timeout(60000),
    });

  try {
    let ready = false;
    for (let i = 0; i < 100 && server.exitCode === null; i++) {
      try {
        const r = await request("/robots.txt");
        await r.arrayBuffer();
        ready = true;
        break;
      } catch {
        await new Promise((r) => setTimeout(r, 200));
      }
    }
    if (!ready) throw new Error("Static export server did not start");

    const queue = [],
      seen = new Set(),
      sitemap = new Set(),
      missing = [],
      failures = [];
    const processed = new Set();
    let cursor = 0,
      rendered = 0,
      redirects = 0;

    function enqueue(raw, baseUrl = SITE + "/") {
      if (!raw || /^(?:mailto:|tel:|javascript:|data:|blob:|#)/i.test(raw)) return;
      const p = key(raw, baseUrl);
      if (!p || seen.has(p)) return;
      const d = decode(p);
      if (
        d === "/api" ||
        d.startsWith("/api/") ||
        d.startsWith("/_server") ||
        d.startsWith("/_build/")
      )
        return;
      seen.add(p);
      queue.push(p);
    }
    enqueue("/");
    for (const f of fs.readdirSync(source).filter((f) => /^sitemap.*\.xml$/.test(f))) {
      const xml = fs.readFileSync(path.join(source, f), "utf8");
      const links = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
      links.push(...[...xml.matchAll(/<xhtml:link\b[^>]*\bhref="([^"]+)"/g)].map((m) => m[1]));
      for (const loc of links) {
        const p = key(loc.trim());
        if (p && !p.endsWith(".xml")) {
          sitemap.add(p);
          enqueue(p);
        }
      }
    }
    const tree = fs.readFileSync(path.join(root, "src", "routeTree.gen.ts"), "utf8");
    const routes = new Set();
    for (const m of tree.matchAll(/^\s*\| '(\/[^']*)'$/gm))
      if (!m[1].includes("$")) routes.add(m[1]);
    if (!routes.size) throw new Error("Could not read routes from src/routeTree.gen.ts");
    for (const p of routes) enqueue(p);

    for (const r of rules) {
      const candidates = [];
      if (!r.source.includes(":")) candidates.push(r.source);
      else if (r.source.includes(":lang(en|tr|ar|ru)") && !r.source.includes(":rest*")) {
        for (const l of ["en", "tr", "ar", "ru"])
          candidates.push(r.source.replace(":lang(en|tr|ar|ru)", l));
      } else if (r.source.startsWith("/:prefix(|en/|tr/|ar/|ru/)")) {
        for (const l of ["", "en/", "tr/", "ar/", "ru/"])
          candidates.push(r.source.replace(":prefix(|en/|tr/|ar/|ru/)", l));
      } else if (r.source.endsWith("/:file(index.html)?")) {
        candidates.push(r.source.replace("/:file(index.html)?", "/index.html"));
      }
      for (const p of candidates) enqueue(p);
    }

    function collectLinks(html, p) {
      for (const tag of html.matchAll(/<(a|link)\b[^>]*>/gi)) {
        const t = tag[0];
        if (tag[1].toLowerCase() === "link" && !/\brel=["'](?:alternate|canonical)["']/i.test(t))
          continue;
        const h = t.match(/\shref\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
        if (h) enqueue(h[1] ?? h[2], SITE + p);
      }
    }
    function saveRedirect(p, location) {
      const dest = location.startsWith(base) ? location.slice(base.length) || "/" : location;
      // Configured file-like URLs (such as .apk downloads) are handled by 404.html,
      // because GitHub Pages only resolves extensionless URLs to .html files.
      if (/\.[^/]+$/.test(p) && !p.endsWith(".html") && configuredRedirect(p)) {
        enqueue(dest, SITE + p);
        return;
      }
      const rel = targetFile(p);
      write(rel, redirectHtml(dest));
      processed.add(rel);
      redirects++;
      enqueue(dest, SITE + p);
    }

    async function processPage(p) {
      const d = decode(p);
      if (GONE.test(d)) return;
      const configured = configuredRedirect(p);
      if (configured) return saveRedirect(p, configured);
      const local = path.join(source, d.replace(/^\/+/, ""));
      const isPublicFile = d !== "/" && fs.existsSync(local) && fs.statSync(local).isFile();
      if (isPublicFile && !d.endsWith(".html")) return;

      let res, html;
      for (let attempt = 1; ; attempt++) {
        try {
          res = await request(p);
          html = await res.text();
          if (res.status < 500 || attempt === 3) break;
        } catch (e) {
          if (attempt === 3) throw e;
        }
        await new Promise((r) => setTimeout(r, 300 * attempt));
      }

      if (res.status >= 300 && res.status < 400) {
        const loc = res.headers.get("location");
        if (!loc) throw new Error("Redirect without location: " + p);
        const normalized = loc.startsWith(base) ? loc.slice(base.length) || "/" : loc;
        if (!(normalized.startsWith("/") && key(normalized) === p))
          return saveRedirect(p, normalized);
        res = await request(normalized);
        html = await res.text();
      }
      if (res.status === 404 || res.status === 410) {
        missing.push(p);
        return;
      }
      if (!res.ok) throw new Error(p + " returned HTTP " + res.status);
      if (!(res.headers.get("content-type") || "").includes("text/html")) return;
      collectLinks(html, p);
      const rel = isPublicFile ? d.replace(/^\/+/, "") : targetFile(p);
      write(
        rel,
        addMeta(
          html,
          res.headers.get("content-security-policy") || globalCsp,
          res.headers.get("x-robots-tag"),
        ),
      );
      processed.add(rel);
      rendered++;
      if (rendered % 500 === 0)
        console.log(
          "Rendered " +
            rendered +
            " pages; queued " +
            queue.length +
            "; " +
            Math.round((Date.now() - started) / 1000) +
            "s",
        );
    }

    let active = 0;
    await Promise.all(
      Array.from({ length: 4 }, async () => {
        while (cursor < queue.length || active > 0) {
          if (cursor >= queue.length) {
            await new Promise((r) => setTimeout(r, 20));
            continue;
          }
          const p = queue[cursor++];
          active++;
          try {
            await processPage(p);
          } catch (e) {
            failures.push(p + ": " + (e?.message || e));
          } finally {
            active--;
          }
        }
      }),
    );

    walk(source, (f) => {
      const rel = path.relative(source, f).split(path.sep).join("/");
      if (rel.endsWith(".html") && !processed.has(rel))
        write(rel, addMeta(fs.readFileSync(f, "utf8"), globalCsp, null));
    });

    const manifest = await request("/__grok/manifest.webmanifest");
    if (manifest.ok)
      write("__grok/manifest.webmanifest", Buffer.from(await manifest.arrayBuffer()));

    const install = await request("/?install=1&platform=ios");
    if (install.ok) write("__grok/install/ios.html", await install.text());

    // Legacy ?lang= URLs, collected from the original server middleware.
    const legacy = {};
    const jobs = [];
    for (const lang of ["en", "tr", "ar", "ru"]) {
      legacy[lang] = {};
      for (const p of seen) {
        if (
          !/^\/(?:en|tr|ar|ru)(?:\/|$)/.test(p) &&
          !decode(p).includes(".") &&
          !GONE.test(decode(p)) &&
          !configuredRedirect(p)
        )
          jobs.push([lang, p]);
      }
    }
    let ji = 0;
    await Promise.all(
      Array.from({ length: 8 }, async () => {
        while (ji < jobs.length) {
          const [lang, p] = jobs[ji++];
          const r = await request(p + "?lang=" + lang, "HEAD");
          await r.arrayBuffer();
          const loc = r.headers.get("location");
          if (r.status >= 300 && r.status < 400 && loc)
            legacy[lang][decode(p)] = loc.startsWith(base) ? loc.slice(base.length) : loc;
        }
      }),
    );
    write("__grok/legacy-lang.json", JSON.stringify(legacy));
    write(
      "__grok/pages-compat.js",
      [
        "(function(){",
        "var u=new URL(location.href);",
        "if((u.searchParams.get('install')==='1'||u.searchParams.get('install')==='true')&&(u.searchParams.get('platform')||'').toLowerCase()==='ios'){location.replace('/__grok/install/ios');return;}",
        "var lang=u.searchParams.get('lang');",
        "if(['en','tr','ar','ru'].indexOf(lang)<0)return;",
        "fetch('/__grok/legacy-lang.json').then(function(r){return r.json()}).then(function(map){",
        "var p=u.pathname;try{p=decodeURIComponent(p)}catch(e){}",
        "if(p.length>1)p=p.replace(/\\/+$/,'');",
        "var d=map[lang]&&map[lang][p];if(!d)return;",
        "u.searchParams.delete('lang');var n=new URL(d,location.origin);",
        "u.searchParams.forEach(function(v,k){n.searchParams.append(k,v)});",
        "location.replace(n.pathname+n.search+location.hash);",
        "}).catch(function(){});",
        "})();",
      ].join("\n"),
    );

    const compatRules = JSON.stringify(
      rules.map((r) => ({ pattern: r.regex.source, groups: r.groups, destination: r.destination })),
    ).replace(/</g, "\\u003c");
    write(
      "404.html",
      '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>404 — Nibras Code</title><script>(function(){var rules=' +
        compatRules +
        ";var p=location.pathname;try{p=decodeURIComponent(p)}catch(e){}" +
        "if(/^\\/(?:(?:en|tr|ar|ru)\\/)?ereb-dili\\/feil(?:\\/.*)?$/i.test(p))return;" +
        'for(var i=0;i<rules.length;i++){var r=rules[i],m=p.match(new RegExp(r.pattern));if(!m)continue;var v={};r.groups.forEach(function(g,j){v[g]=m[j+1]||""});' +
        "var d=r.destination.replace(/:([A-Za-z_][A-Za-z0-9_]*)\\*?/g,function(a,n){return Object.prototype.hasOwnProperty.call(v,n)?v[n]:a});" +
        'if(d.charAt(0)==="/")d=d.replace(/\\/{2,}/g,"/");location.replace(d+(d.indexOf("?")<0?location.search:"")+location.hash);return;}' +
        '})()<\/script></head><body style="font-family:system-ui,sans-serif;max-width:36rem;margin:4rem auto;padding:0 1rem"><h1>404 — Nibras Code</h1><p>This page could not be found.</p><p><a href="/">Home</a> · <a href="/en">English</a></p></body></html>\n',
    );

    // Nitro's Node build can reference SSR-only stylesheets. Use the matching
    // browser stylesheet from the client build, and fail if any asset is absent.
    const clientAssets = fs.readdirSync(path.join(out, "assets"));
    const assetReplacements = new Map();
    const missingAssets = new Set();
    walk(out, (file) => {
      if (!file.endsWith(".html")) return;
      let html = fs.readFileSync(file, "utf8");
      let changed = false;
      html = html.replace(
        /(?<=["'(=\s])\/assets\/([A-Za-z0-9_.+@-]+\.(?:css|js|mjs|png|webp|jpg|svg|woff2?|wasm|ico))(?=["'?#)\s])/g,
        (all, name) => {
          if (assetReplacements.has(name)) {
            changed = true;
            return "/assets/" + assetReplacements.get(name);
          }
          if (fs.existsSync(path.join(out, "assets", name))) return all;
          if (name.endsWith(".css")) {
            const m = name.match(/^(.+)-[A-Za-z0-9_-]{8}\.css$/);
            const candidates = m
              ? clientAssets.filter((a) => {
                  const n = a.match(/^(.+)-[A-Za-z0-9_-]{8}\.css$/);
                  return n && n[1] === m[1];
                })
              : [];
            if (candidates.length === 1) {
              assetReplacements.set(name, candidates[0]);
              changed = true;
              return "/assets/" + candidates[0];
            }
          }
          missingAssets.add(all);
          return all;
        },
      );
      if (changed) fs.writeFileSync(file, html);
    });
    if (assetReplacements.size)
      console.log("Replaced server-only stylesheets:", Object.fromEntries(assetReplacements));
    if (missingAssets.size)
      throw new Error("Missing static assets: " + [...missingAssets].join(", "));

    write("__grok/pages-api.js", fs.readFileSync(path.join(root, "scripts", "pages-api.js")));
    write("CNAME", "nibrascode.com\n");
    write(".nojekyll", "");

    let bytes = 0,
      files = 0;
    const large = [];
    walk(out, (f) => {
      const size = fs.statSync(f).size;
      bytes += size;
      files++;
      if (size >= 100 * 1024 * 1024) large.push(path.relative(out, f));
    });
    const missingSitemap = missing.filter((p) => sitemap.has(p));
    console.log(
      JSON.stringify(
        {
          rendered,
          redirects,
          sitemap: sitemap.size,
          missing: missing.length,
          missingSitemap,
          failures,
          files,
          megabytes: Math.round(bytes / 1048576),
          seconds: Math.round((Date.now() - started) / 1000),
        },
        null,
        2,
      ),
    );
    if (missing.length) console.log("Pages not found:", missing.slice(0, 80).join(" "));
    if (failures.length) throw new Error(failures.length + " pages failed to render");
    if (!fs.existsSync(path.join(out, "index.html"))) throw new Error("Homepage missing");
    if (missingSitemap.length > Math.max(5, sitemap.size * 0.01))
      throw new Error("Too many sitemap pages are missing");
    if (large.length) throw new Error("Files exceed GitHub limit: " + large.join(", "));
    if (bytes > 1000 * 1000 * 1000) throw new Error("Site exceeds GitHub Pages 1 GB limit");
  } finally {
    server.kill("SIGTERM");
  }
}

main().then(
  () => process.exit(0),
  (e) => {
    console.error(e);
    process.exit(1);
  },
);
