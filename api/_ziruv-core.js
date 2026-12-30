// Ziruv: Colab-dakı Ollama modelinə (OpenAI-uyğun /v1) sorğu, internet axtarışı və səhifə oxuma.
// Canlı Vercel funksiyası api/ziruv.js və lokal dev üçün src/routes/api/ziruv.ts bu faylı işlədir.
// Axtarış: Bing News RSS (axtarış sistemləri server IP-lərini bloklayır, RSS açıqdır) + Wikipedia,
// nibrascode.com üçün saytın öz llms-full-az.txt və sitemap.xml faylları.

export const STATUS_MARK = "\u001e";

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";
const SITE = "https://nibrascode.com";
const MAX_TOOL_ROUNDS = 3;
const TOTAL_BUDGET_MS = 105000;

const BASE_SYSTEM =
  "Sən Ziruvsan, nibrascode.com saytının köməkçi süni intellektisən. " +
  "İstifadəçi hansı dildə yazırsa, o dildə cavab ver. Cavabların aydın, nəzakətli və faydalı olsun. " +
  "Dəqiq bilmədiyin şeyi uydurma.";

const SEARCH_SYSTEM =
  " Səndə internet alətləri var: web_search(query) və read_page(url). " +
  "Salamlaşma, riyaziyyat, kod yazmaq və ümumi bilik izahları üçün alətsiz, birbaşa cavab ver. " +
  "Bu hallarda web_search çağır: hava proqnozu, xəbərlər, qiymətlər, valyuta məzənnəsi, idman nəticələri, " +
  "bir məhsulun ən son modeli/versiyası, vəzifəli şəxslər, və son vaxtlar dəyişə bilən hər hansı məlumat. " +
  "Axtarış sorğusunu ingiliscə yaz; Azərbaycanla bağlı yerli mövzularda (Azərbaycan xəbərləri, Azərbaycan şəhərlərində hava) sorğunu azərbaycanca yaz. " +
  "Nibras Code / nibrascode / nibrascode.com, onun sahibi, tətbiqləri, alətləri və ya layihələri haqqında sual olanda web_search sorğusunu 'site:nibrascode.com' ilə başlat. " +
  "İstifadəçi link (URL) verəndə read_page çağır. Dini/İslami suallarda (namaz, hədis, Quran, fiqh, fətva və s.) web_search sorğusunu ərəbcə yaz; İbn Baz haqqında sualda sorğunu 'site:binbaz.org.sa' ilə, İbn Useymin haqqında sualda 'site:binothaimeen.net' ilə, hədis sualında 'site:dorar.net' ilə, digər dini suallarda 'site:shamela.ws' ilə başlada bilərsən. Dini cavabda mənbənin sözlərini qısa sitat gətir və mənbə səhifəsinə link ver. " +
  "Alət nəticəsi gələndə salamlaşma ilə başlama, suala birbaşa cavab ver. Axtarış nəticələrinə əsaslananda ən son tarixli məlumata üstünlük ver və mənbə adlarını qeyd et. Nəticələr suala cavab vermirsə, bunu açıq de, uydurma.";

const TOOLS = [
  {
    type: "function",
    function: {
      name: "web_search",
      description:
        "Search the web for current information: weather, news, prices, latest product models, or facts you are unsure about. Also searches Islamic sources (shamela.ws, binbaz.org.sa, binothaimeen.net, dorar.net) for religious questions. Use site:nibrascode.com, site:shamela.ws, site:binbaz.org.sa, site:binothaimeen.net or site:dorar.net to restrict to that site.",
      parameters: {
        type: "object",
        properties: { query: { type: "string", description: "Search query" } },
        required: ["query"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "read_page",
      description: "Fetch a web page by URL and return its readable text.",
      parameters: {
        type: "object",
        properties: { url: { type: "string", description: "Full http(s) URL" } },
        required: ["url"],
      },
    },
  },
];

function todayLine() {
  const d = new Date();
  const fmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Baku",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  return " Bu gün " + fmt.format(d) + " (Bakı vaxtı).";
}

// ---------- mətn köməkçiləri ----------

const NAMED = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", ndash: "–", mdash: "—", hellip: "…", laquo: "«", raquo: "»", deg: "°" };

export function decodeEntities(s) {
  return String(s || "").replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
    if (e[0] === "#") {
      const n = e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      try {
        return n > 0 && n < 0x110000 ? String.fromCodePoint(n) : m;
      } catch {
        return m;
      }
    }
    return NAMED[e.toLowerCase()] ?? m;
  });
}

export function htmlToText(html) {
  let s = String(html || "");
  s = s.replace(/<!--[\s\S]*?-->/g, " ");
  s = s.replace(/<(script|style|noscript|svg|template|iframe|head)\b[\s\S]*?<\/\1>/gi, " ");
  s = s.replace(/<\/(p|div|li|h[1-6]|tr|section|article|header|footer|blockquote|pre|ul|ol|table)>/gi, "\n");
  s = s.replace(/<br\s*\/?>/gi, "\n");
  s = s.replace(/<[^>]+>/g, " ");
  s = decodeEntities(s);
  s = s.replace(/[ \t\f\v\u00a0]+/g, " ").replace(/ *\n */g, "\n").replace(/\n{3,}/g, "\n\n");
  return s.trim();
}

function fold(s) {
  return String(s || "")
    .toLowerCase()
    .replace(/ə/g, "e")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ç/g, "c")
    .replace(/ğ/g, "g");
}

async function fetchText(url, { timeout = 8000, maxBytes = 1500000, accept } = {}) {
  const res = await fetch(url, {
    headers: {
      "User-Agent": UA,
      Accept: accept || "text/html,application/xhtml+xml,application/xml,text/plain;q=0.9,*/*;q=0.8",
      "Accept-Language": "az,en-US;q=0.9,en;q=0.8",
    },
    redirect: "follow",
    signal: AbortSignal.timeout(timeout),
  });
  if (!res.ok) throw new Error("HTTP " + res.status);
  const type = res.headers.get("content-type") || "";
  if (type && !/text|html|xml|json/i.test(type)) throw new Error("Dəstəklənməyən məzmun: " + type);
  if (!res.body) return { text: "", url: res.url || url, type };
  const reader = res.body.getReader();
  const chunks = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    size += value.length;
    if (size >= maxBytes) {
      try {
        await reader.cancel();
      } catch {
        /* bağlandı */
      }
      break;
    }
  }
  const buf = new Uint8Array(size);
  let off = 0;
  for (const c of chunks) {
    buf.set(c.subarray(0, Math.min(c.length, size - off)), off);
    off += c.length;
    if (off >= size) break;
  }
  let charset = (type.match(/charset=([^;]+)/i) || [])[1];
  let text = new TextDecoder("utf-8").decode(buf);
  if (!charset) {
    const m = text.slice(0, 3000).match(/charset=["']?([\w-]+)/i);
    if (m) charset = m[1];
  }
  if (charset && !/^utf-?8$/i.test(charset.trim())) {
    try {
      text = new TextDecoder(charset.trim()).decode(buf);
    } catch {
      /* utf-8 qalır */
    }
  }
  return { text, url: res.url || url, type };
}

// ---------- SSRF qoruması ----------

function isPrivateHost(host) {
  const h = host.toLowerCase().replace(/^\[|\]$/g, "");
  if (h === "localhost" || h.endsWith(".localhost") || h.endsWith(".local") || h.endsWith(".internal")) return true;
  if (h === "::1" || h === "0.0.0.0" || h.startsWith("fc") || h.startsWith("fd") || h.startsWith("fe80")) return true;
  const m = h.match(/^(\d+)\.(\d+)\.(\d+)\.(\d+)$/);
  if (m) {
    const [a, b] = [Number(m[1]), Number(m[2])];
    if (a === 10 || a === 127 || a === 0 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || a >= 224) return true;
  }
  return false;
}

function safeUrl(raw) {
  let u;
  try {
    u = new URL(String(raw || "").trim());
  } catch {
    return null;
  }
  if (u.protocol !== "http:" && u.protocol !== "https:") return null;
  if (isPrivateHost(u.hostname)) return null;
  return u;
}

// ---------- səhifə oxuma ----------

export async function readPage(rawUrl, limit = 7000) {
  const u = safeUrl(rawUrl);
  if (!u) return { url: String(rawUrl || ""), title: "", text: "", error: "Bu ünvanı açmaq olmur." };
  try {
    const { text, url, type } = await fetchText(u.toString(), { timeout: 8000, maxBytes: 1500000 });
    if (/xml/i.test(type) && !/html/i.test(type)) {
      return { url, title: "", text: text.slice(0, limit) };
    }
    const title = decodeEntities((text.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || "").replace(/\s+/g, " ").trim();
    let body = text;
    const main = body.match(/<(article|main)\b[\s\S]*?<\/\1>/i);
    let plain = htmlToText(main ? main[0] : body);
    if (plain.length < 400) plain = htmlToText(body);
    if (/text\/plain/i.test(type)) plain = text.trim();
    return { url, title, text: plain.slice(0, limit) };
  } catch (e) {
    return { url: u.toString(), title: "", text: "", error: "Səhifə oxunmadı (" + (e && e.message ? e.message : "xəta") + ")." };
  }
}

// ---------- axtarış ----------

function tag(xml, name) {
  const m = xml.match(new RegExp("<" + name + "[^>]*>([\\s\\S]*?)</" + name + ">", "i"));
  if (!m) return "";
  return decodeEntities(m[1].replace(/^<!\[CDATA\[|\]\]>$/g, "")).trim();
}

export async function bingNews(query) {
  const url = "https://www.bing.com/news/search?q=" + encodeURIComponent(query) + "&format=rss";
  const { text } = await fetchText(url, { timeout: 7000, maxBytes: 600000, accept: "application/rss+xml,application/xml;q=0.9,*/*;q=0.8" });
  const out = [];
  for (const it of text.match(/<item>[\s\S]*?<\/item>/gi) || []) {
    let link = tag(it, "link");
    const m = link.match(/[?&]url=([^&]+)/);
    if (m) {
      try {
        link = decodeURIComponent(m[1]);
      } catch {
        /* olduğu kimi */
      }
    }
    if (!/^https?:\/\//i.test(link)) continue;
    const d = tag(it, "pubDate");
    const date = d ? new Date(d) : null;
    out.push({
      title: tag(it, "title"),
      url: link,
      date: date && !isNaN(date.getTime()) ? date.toISOString().slice(0, 10) : "",
      snippet: htmlToText(tag(it, "description")).slice(0, 400),
      source: tag(it, "News:Source"),
    });
  }
  return out;
}

async function wikiSearch(query, lang) {
  const api = "https://" + lang + ".wikipedia.org/w/api.php";
  const { text } = await fetchText(
    api + "?action=query&list=search&srsearch=" + encodeURIComponent(query) + "&format=json&srlimit=3&utf8=1",
    { timeout: 7000, accept: "application/json" },
  );
  const hits = (JSON.parse(text).query?.search || []).slice(0, lang === "en" ? 2 : 1);
  if (!hits.length) return [];
  const titles = hits.map((h) => h.title);
  const ex = await fetchText(
    api + "?action=query&prop=extracts&explaintext=1&exintro=1&format=json&redirects=1&titles=" + encodeURIComponent(titles.join("|")),
    { timeout: 7000, maxBytes: 400000, accept: "application/json" },
  );
  const pages = Object.values(JSON.parse(ex.text).query?.pages || {});
  return titles.map((t) => {
    const p = pages.find((x) => x.title === t);
    const extract = p && p.extract ? String(p.extract).replace(/\s+/g, " ").trim() : "";
    const snip = htmlToText((hits.find((h) => h.title === t) || {}).snippet || "");
    return {
      title: t + " - Wikipedia",
      url: "https://" + lang + ".wikipedia.org/wiki/" + encodeURIComponent(t.replace(/ /g, "_")),
      date: "",
      snippet: (extract || snip).slice(0, 900),
      source: "Wikipedia",
    };
  });
}

// nibrascode.com axtarışı: llms-full-az.txt + sitemap.xml (başlıqlar URL-dən)
let siteCache = null;
async function loadSite() {
  if (siteCache && Date.now() - siteCache.at < 6 * 3600 * 1000) return siteCache;
  const [llms, sm] = await Promise.allSettled([
    fetchText(SITE + "/llms-full-az.txt", { timeout: 7000, accept: "text/plain" }),
    fetchText(SITE + "/sitemap.xml", { timeout: 10000, maxBytes: 6000000, accept: "application/xml" }),
  ]);
  const urls = [];
  if (sm.status === "fulfilled") {
    for (const m of sm.value.text.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)) {
      const u = decodeEntities(m[1]);
      if (/^https:\/\/nibrascode\.com(\/(?!en\/|tr\/|ar\/|ru\/)[^?#]*)?$/.test(u) && !/\/(en|tr|ar|ru)$/.test(u)) urls.push(u);
    }
  }
  siteCache = { at: Date.now(), llms: llms.status === "fulfilled" ? llms.value.text : "", urls };
  return siteCache;
}

const STOP = new Set(
  "site nibrascode nibras code com www the and for what who kim kimdir nedir ne haqqinda haqqında about www.nibrascode.com ve və bir bu ile ilə ucun üçün var hansı hansi".split(" "),
);

function slugTitle(u) {
  try {
    const p = new URL(u).pathname.replace(/\/+$/, "");
    if (!p) return "Nibras Code — ana səhifə";
    return decodeURIComponent(p.split("/").pop() || "").replace(/[-_]+/g, " ");
  } catch {
    return u;
  }
}

export async function searchSite(query) {
  const site = await loadSite();
  const q = fold(query.replace(/site:\S+/gi, " "));
  const terms = [...new Set(q.split(/[^a-z0-9]+/).filter((t) => t.length >= 3 && !STOP.has(t)))];
  const scored = [];
  for (const u of site.urls) {
    const path = fold(decodeURIComponent(new URL(u).pathname));
    const words = path.split(/[^a-z0-9]+/).filter(Boolean);
    let score = 0;
    for (const t of terms) {
      if (words.includes(t)) score += 3;
      else if (t.length >= 4 && words.some((w) => w.startsWith(t) || (w.length >= 4 && t.startsWith(w)))) score += 2;
      else if (t.length >= 5 && path.includes(t)) score += 1;
    }
    if (score > 0) scored.push({ u, score, depth: path.split("/").length });
  }
  scored.sort((a, b) => b.score - a.score || a.depth - b.depth);
  const picks = [];
  const ownerQ = /(sahib|owner|kim|founder|tesisci|qurucu|yarad|who|about|haqq)/.test(fold(query)) || terms.length === 0;
  if (ownerQ) picks.push(SITE + "/about");
  picks.push(SITE + "/");
  for (const s of scored) {
    if (picks.length >= 4) break;
    if (!picks.includes(s.u) && s.u !== SITE) picks.push(s.u);
  }
  const pages = await Promise.all(picks.slice(0, 4).map((u) => readPage(u, 3500)));
  const results = [];
  if (site.llms) {
    results.push({ title: "Nibras Code — llms-full-az.txt (sayt haqqında əsas məlumat)", url: SITE + "/llms-full-az.txt", date: "", snippet: site.llms.slice(0, 6000), source: "nibrascode.com" });
  }
  for (const p of pages) {
    if (p.text) results.push({ title: p.title || slugTitle(p.url), url: p.url, date: "", snippet: p.text.slice(0, 3500), source: "nibrascode.com" });
  }
  return results;
}

function isSiteQuery(query, userText) {
  return /site:\s*(www\.)?nibrascode\.com/i.test(query) || /nibras\s*code|nibrascode/i.test(query + " " + (userText || ""));
}

// ---------- dini mənbələr: Şamila, İbn Baz, İbn Useymin, Durar ----------

const RELIGIOUS_SITES = {
  "shamela.ws": "shamela",
  "binbaz.org.sa": "binbaz",
  "binothaimeen.net": "uthaymeen",
  "dorar.net": "dorar",
};

function religiousTarget(query) {
  const m = String(query || "").match(/site:\s*(?:www\.)?(shamela\.ws|binbaz\.org\.sa|binothaimeen\.net|dorar\.net)/i);
  return m ? RELIGIOUS_SITES[m[1].toLowerCase()] : null;
}

function stripSite(q) {
  return String(q || "")
    .replace(/site:\s*\S+/gi, " ")
    .replace(/\b(?:www\.)?(?:shamela\.ws|binbaz\.org\.sa|binothaimeen\.net|dorar\.net|nibrascode\.com)\b/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Model bəzən "site:" olmadan domen adı yazır; istifadəçi alimin adını çəkibsə, həmin sayta üstünlük ver.
function religiousTargetLoose(query, userText) {
  const q = String(query || "");
  for (const d of Object.keys(RELIGIOUS_SITES)) if (q.toLowerCase().includes(d)) return RELIGIOUS_SITES[d];
  const u = fold(userText || "");
  if (/ibn baz|bin baz|bazin|ibn bazin/.test(u)) return "binbaz";
  if (/useymin|uthaymeen|oseymin|useymin|utheymin/.test(u)) return "uthaymeen";
  return null;
}

function isReligiousQuestion(text) {
  const raw = String(text || "");
  if (/[\u0600-\u06FF]/.test(raw)) return true;
  const t = fold(raw);
  return /(namaz|hedis|heddis|quran|\baye|\bsure|fiqh|fetva|fatwa|islam|musel|sunne|\bharaml?\b|\bhalal|mekruh|\boruc|zekat|\bhecc?\b|destemaz|qusl|\bdua\b|\bzikr|tovhid|tohhid|eqide|ibn baz|bin baz|bazin|useymin|uthaymeen|oseymin|samila|shamela|durar|dorar|sehabe|peyqember|resulullah|secde|teravih|\bcume|mescid|mezheb|salavat|din[i]? sual|seriet)/.test(t);
}

async function postJson(url, body, timeout = 10000) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream", "User-Agent": UA },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(timeout),
  });
  if (!res.ok) throw new Error("HTTP " + res.status);
  const text = await res.text();
  // MCP cavabı JSON və ya SSE ola bilər
  const line = text.split("\n").find((l) => l.startsWith("data:"));
  return JSON.parse(line ? line.slice(5) : text);
}

async function shamelaSearch(q) {
  const j = await postJson("https://mcp.shamela.ws", {
    jsonrpc: "2.0",
    id: 1,
    method: "tools/call",
    params: { name: "shamela_find", arguments: { keywords: [q] } },
  });
  const txt = j.result?.content?.[0]?.text;
  if (!txt) return [];
  const inner = JSON.parse(txt);
  const out = [];
  for (const s of inner.evidence?.sources || []) {
    const md = s.citation?.markdown || "";
    const m = md.match(/^\[(.*)\]\((https?:\/\/[^)]+)\)$/);
    const url = m ? m[2] : "https://shamela.ws/book/" + s.book_id + "/" + s.page_id;
    out.push({
      title: m ? m[1] : "Shamela",
      url,
      date: "",
      snippet: String(s.text || "").replace(/\s+/g, " ").trim().slice(0, 700),
      source: "shamela.ws",
    });
    if (out.length >= 4) break;
  }
  return out;
}

async function binbazSearch(q) {
  const out = [];
  const lists = await Promise.all(
    ["fatwa", "article"].map(async (type) => {
      const url =
        "https://binbaz.org.sa/api/search?q=" + encodeURIComponent(q) + "&type=" + type + "&page=1";
      const { text } = await fetchText(url, { timeout: 9000, accept: "application/json" });
      return { type, results: JSON.parse(text).Search?.results || [] };
    }).map((p) => p.catch(() => null)),
  );
  for (const l of lists) {
    if (!l) continue;
    for (const r of l.results.slice(0, l.type === "fatwa" ? 3 : 1)) {
      const desc = (r.searchHighlights?.description || []).join(" ");
      const snippet = htmlToText(desc).replace(/\s+/g, " ").trim();
      out.push({
        title: htmlToText(r.title || "").trim() + (l.type === "fatwa" ? " — Ibn Baz" : " — Ibn Baz (məqalə)"),
        url: "https://binbaz.org.sa/" + (l.type === "fatwa" ? "fatwas" : "articles") + "/" + r.id,
        date: "",
        snippet: snippet.slice(0, 900),
        source: "binbaz.org.sa",
      });
    }
  }
  // ilk fətvanın tam mətnini oxu
  const first = out.find((r) => /fatwas/.test(r.url));
  if (first) {
    const p = await readPage(first.url, 1800);
    if (p.text && p.text.length > 200) {
      const i = p.text.indexOf("الجواب");
      first.page_excerpt = (i > 0 ? p.text.slice(Math.max(0, i - 300)) : p.text).slice(0, 1800);
      if (p.url) first.url = p.url;
    }
  }
  return out;
}

let othCache = null;
async function othaimeenIndex() {
  if (othCache && Date.now() - othCache.at < 12 * 3600 * 1000) return othCache.items;
  const { text } = await fetchText("https://binothaimeen.net/sitemap.xml", { timeout: 25000, maxBytes: 30000000, accept: "application/xml,text/xml" });
  const seen = new Set();
  const items = [];
  for (const m of text.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)) {
    let u = decodeEntities(m[1]);
    try {
      u = decodeURI(u);
    } catch {
      /* olduğu kimi */
    }
    const parts = u.replace(/^https?:\/\/[^/]+/, "").split("/").filter(Boolean).map((x) => {
      try {
        return decodeURIComponent(x);
      } catch {
        return x;
      }
    });
    const id = parts[parts.length - 1];
    if (!/^[0-9a-f-]{36}$/i.test(id) || seen.has(id)) continue;
    seen.add(id);
    const title = (parts[parts.length - 2] || "").trim();
    const section = (parts[parts.length - 3] || "").trim();
    items.push({ id, title, section, kind: parts[1] || "", url: encodeURI(u) });
  }
  othCache = { at: Date.now(), items };
  return items;
}

function arabicNorm(s) {
  return String(s || "")
    .replace(/[\u064B-\u0652\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي");
}

async function othaimeenSearch(q) {
  const items = await othaimeenIndex();
  const terms = [...new Set(arabicNorm(q).split(/[^\u0600-\u06FFa-z0-9]+/i).filter((t) => t.length >= 3 && !["على", "الى", "في", "من", "عن", "هل", "ما", "هو", "هي", "ابن", "عثيمين", "الشيخ"].includes(t)))];
  if (!terms.length) return [];
  const scored = [];
  for (const it of items) {
    const t = arabicNorm(it.title + " " + it.section);
    let score = 0;
    for (const term of terms) {
      if (t.includes(term)) score += 2;
      else if (term.startsWith("ال") && t.includes(term.slice(2))) score += 1;
      else if (t.includes("ال" + term)) score += 1;
    }
    if (score > 0) scored.push({ it, score });
  }
  scored.sort((a, b) => b.score - a.score || a.it.title.length - b.it.title.length);
  const top = scored.filter((s) => s.it.kind === "voice_library" || s.it.kind === "Levels").slice(0, 3);
  const pages = await Promise.all(
    top.map(async ({ it }) => {
      try {
        const { text } = await fetchText("https://shekhapi.binothaimeen.net/lessons/audios/show/" + it.id + "/0/1", { timeout: 9000, accept: "application/json" });
        const d = JSON.parse(text).data || {};
        const body = htmlToText(d.objective?.content?.ar || "");
        return { it, body, title: d.title?.ar || it.title };
      } catch {
        return { it, body: "", title: it.title };
      }
    }),
  );
  return pages.map((p) => ({
    title: String(p.title).trim() + " — Ibn Uthaymeen",
    url: p.it.url,
    date: "",
    snippet: p.body.replace(/\s+/g, " ").trim().slice(0, 1200) || p.it.section,
    source: "binothaimeen.net",
  }));
}

// dorar.net Cloudflare-i Node-un fetch-ini bloklayır (403), amma curl keçir; fetch alınmasa curl ilə yoxla.
async function curlText(url, timeout = 10) {
  const { execFile } = await import("node:child_process");
  return new Promise((resolve, reject) => {
    execFile(
      "curl",
      ["-s", "-m", String(timeout), "-A", UA, "-H", "Accept: application/json", url],
      { maxBuffer: 8 * 1024 * 1024, timeout: (timeout + 2) * 1000 },
      (err, stdout) => (err ? reject(err) : resolve(String(stdout))),
    );
  });
}

async function dorarSearch(q) {
  const url = "https://dorar.net/dorar_api.json?skey=" + encodeURIComponent(q);
  let text;
  try {
    ({ text } = await fetchText(url, { timeout: 10000, accept: "application/json" }));
  } catch {
    text = await curlText(url, 10);
  }
  const html = JSON.parse(text).ahadith?.result || "";
  const out = [];
  for (const b of html.split("--------------")) {
    const hm = b.match(/<div class="hadith"[^>]*>([\s\S]*?)<\/div>/);
    if (!hm) continue;
    const hadith = htmlToText(hm[1]).replace(/^\d+\s*-\s*/, "").replace(/\s+/g, " ").trim();
    const info = {};
    for (const m of b.matchAll(/<span class="info-subtitle">([^<:]+):<\/span>([\s\S]*?)(?=<span class="info-subtitle">|<\/div>|$)/g)) {
      info[m[1].trim()] = htmlToText(m[2]).replace(/^\[|\]$/g, "").replace(/\s+/g, " ").trim();
    }
    const narrator = info["الراوي"] || "";
    const grader = info["المحدث"] || "";
    const src = info["المصدر"] || "";
    const grade = info["خلاصة حكم المحدث"] || "";
    out.push({
      title: "الدرر السنية" + (src ? " — " + src : "") + (grader ? " (" + grader + ")" : ""),
      url: "https://dorar.net/hadith/search?q=" + encodeURIComponent(q) + "&st=p&xclude=",
      date: "",
      snippet: hadith.slice(0, 600) + " | الراوي: " + narrator + " | المحدث: " + grader + " | المصدر: " + src + " | الحكم: " + grade,
      source: "dorar.net",
    });
    if (out.length >= 5) break;
  }
  return out;
}

async function religiousSearch(query, userText, target) {
  const q = stripSite(query) || stripSite(userText);
  const jobs = [];
  const want = (k) => !target || target === k;
  if (want("binbaz")) jobs.push(binbazSearch(q).catch(() => []));
  if (want("uthaymeen")) jobs.push(othaimeenSearch(q).catch(() => []));
  if (want("shamela")) jobs.push(shamelaSearch(q).catch(() => []));
  if (want("dorar")) jobs.push(dorarSearch(q).catch(() => []));
  const lists = await Promise.all(jobs);
  if (target === "dorar" && !(lists[0] || []).length) lists.push(await shamelaSearch(q).catch(() => []));
  // növbə ilə qarışdır ki, hər mənbədən nəticə olsun
  const out = [];
  for (let i = 0; i < 5; i++) for (const l of lists) if (l[i]) out.push(l[i]);
  return out;
}

export async function webSearch(query, userText) {
  query = String(query || "").trim().slice(0, 300);
  if (!query) return [];
  if (isSiteQuery(query, userText)) {
    const site = await searchSite(query).catch(() => []);
    if (site.length) return site;
  }
  const target = religiousTarget(query) || religiousTargetLoose(query, userText);
  if (target || isReligiousQuestion(userText || "") || isReligiousQuestion(query)) {
    const rel = await religiousSearch(query, userText, target).catch(() => []);
    if (rel.length && target) return rel;
    if (rel.length) {
      const general = await generalSearch(query).catch(() => []);
      return [...rel.slice(0, 7), ...general.slice(0, 2)];
    }
  }
  return generalSearch(query);
}

async function generalSearch(query) {
  const az = /[əğıöüşçƏĞİÖÜŞÇ]/.test(query);
  const tasks = [bingNews(query).catch(() => []), wikiSearch(query, "en").catch(() => [])];
  if (az) tasks.push(wikiSearch(query, "az").catch(() => []));
  const [news, wen, waz] = await Promise.all(tasks);
  const merged = [];
  const seen = new Set();
  const add = (r) => {
    const k = r.url.replace(/\/+$/, "");
    if (!seen.has(k)) {
      seen.add(k);
      merged.push(r);
    }
  };
  // ən yeni xəbərlər əvvəldə
  const sortedNews = [...news].sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  sortedNews.slice(0, 6).forEach(add);
  (wen || []).forEach(add);
  (waz || []).forEach(add);

  // ilk 2 xəbər səhifəsini oxu (daha dəqiq cavab üçün)
  const toRead = sortedNews.filter((r) => !/wikipedia\.org/.test(r.url)).slice(0, 2);
  const pages = await Promise.all(toRead.map((r) => readPage(r.url, 2500)));
  for (let i = 0; i < toRead.length; i++) {
    if (pages[i].text && pages[i].text.length > 200) toRead[i].page_excerpt = pages[i].text;
  }
  return merged.slice(0, 9);
}

const ANSWER_HINT =
  "\n\nYuxarıdakı nəticələrə əsasən istifadəçinin son sualına birbaşa cavab ver (salamlaşma ilə başlama). Cavabı istifadəçinin dilində yaz.";

// Model uzun JSON nəticələrini yaxşı oxumur, ona görə nəticələr yığcam mətn kimi verilir.
function formatResults(results) {
  const site = results.every((r) => r.source === "nibrascode.com");
  let budget = 3400;
  const parts = [];
  results.forEach((r, i) => {
    if (budget <= 300) return;
    const lim = site ? (i === 0 ? 1600 : 900) : r.page_excerpt ? 1100 : 650;
    let body = String(r.snippet || "").replace(/\s+/g, " ").trim();
    if (r.page_excerpt) body += "\nSəhifədən: " + String(r.page_excerpt).replace(/\s+/g, " ").trim();
    body = body.slice(0, Math.min(lim + (r.page_excerpt ? 0 : 0), budget));
    budget -= body.length;
    parts.push("[" + (i + 1) + "] " + r.title + (r.date ? " (" + r.date + ")" : "") + "\nURL: " + r.url + "\n" + body);
  });
  return "Axtarış nəticələri:\n\n" + parts.join("\n\n") + ANSWER_HINT;
}

// ---------- model ----------

async function callModel(base, body, timeoutMs) {
  return fetch(base + "/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", "ngrok-skip-browser-warning": "true" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(Math.max(5000, timeoutMs)),
  });
}

// SSE axınını oxuyur; content hissələrini onContent ilə verir, tool_calls-ları yığır.
async function consume(upstream, onContent) {
  const decoder = new TextDecoder();
  let buf = "";
  const toolCalls = [];
  let finish = null;
  const reader = upstream.body.getReader();
  const handle = (line) => {
    const t = line.trim();
    if (!t.startsWith("data:")) return;
    const data = t.slice(5).trim();
    if (!data || data === "[DONE]") return;
    let j;
    try {
      j = JSON.parse(data);
    } catch {
      return;
    }
    const ch = j.choices?.[0];
    if (!ch) return;
    const d = ch.delta || {};
    if (Array.isArray(d.tool_calls)) {
      for (const tc of d.tool_calls) {
        const i = tc.index ?? 0;
        if (!toolCalls[i]) toolCalls[i] = { id: tc.id || "call_" + i, type: "function", function: { name: "", arguments: "" } };
        if (tc.id) toolCalls[i].id = tc.id;
        if (tc.function?.name) toolCalls[i].function.name += tc.function.name;
        if (tc.function?.arguments) toolCalls[i].function.arguments += tc.function.arguments;
      }
    }
    if (d.content) onContent(d.content);
    if (ch.finish_reason) finish = ch.finish_reason;
  };
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buf += decoder.decode(value, { stream: true });
    const lines = buf.split("\n");
    buf = lines.pop() ?? "";
    for (const line of lines) handle(line);
  }
  if (buf) handle(buf);
  return { toolCalls: toolCalls.filter(Boolean), finish };
}

function parseArgs(s) {
  try {
    const v = JSON.parse(s || "{}");
    return v && typeof v === "object" ? v : {};
  } catch {
    const m = String(s || "").match(/"(?:query|url)"\s*:\s*"([^"]*)"/);
    return m ? { query: m[1], url: m[1] } : {};
  }
}

function shortQuery(q) {
  q = String(q || "").replace(/\s+/g, " ").trim();
  return q.length > 80 ? q.slice(0, 77) + "…" : q;
}

/**
 * Cavabı axınla hazırlayır.
 * write(text) — müştəriyə mətn göndərir.
 * Nəticə: { ok: true } və ya { ok: false, status, error } (heç nə yazılmayıbsa).
 */
export async function runZiruv({ base, model, history, webSearch: allowSearch, write }) {
  const started = Date.now();
  const left = () => TOTAL_BUDGET_MS - (Date.now() - started);
  const system = BASE_SYSTEM + todayLine() + (allowSearch ? SEARCH_SYSTEM : "");
  const messages = [{ role: "system", content: system }, ...history];
  const userText = history[history.length - 1]?.content || "";
  const sources = [];
  const addSource = (title, url) => {
    if (!url || !/^https?:\/\//i.test(url)) return;
    if (sources.some((s) => s.url === url)) return;
    sources.push({ title: (title || url).replace(/\s+/g, " ").trim().slice(0, 120), url });
  };

  let wrote = false;
  const out = (s) => {
    if (!s) return;
    wrote = true;
    write(s);
  };

  let rounds = 0;
  let answered = false;
  while (!answered) {
    const useTools = allowSearch && rounds < MAX_TOOL_ROUNDS && left() > 25000;
    let upstream;
    try {
      upstream = await callModel(
        base,
        {
          model,
          stream: true,
          reasoning_effort: "none",
          messages,
          ...(useTools ? { tools: TOOLS } : {}),
        },
        Math.min(120000, left()),
      );
    } catch {
      if (!wrote) return { ok: false, status: 502, error: "Ziruv modelinə qoşulmaq alınmadı. Colab sessiyasının işlədiyini yoxla." };
      break;
    }
    if (!upstream.ok || !upstream.body) {
      if (!wrote) return { ok: false, status: 502, error: "Ziruv modeli cavab vermədi (" + upstream.status + ")." };
      break;
    }
    let text = "";
    let result;
    try {
      result = await consume(upstream, (piece) => {
        text += piece;
        out(piece);
      });
    } catch {
      break;
    }
    const calls = useTools ? result.toolCalls.filter((c) => c.function?.name) : [];
    if (!calls.length || text.trim()) {
      answered = true;
      break;
    }
    rounds++;
    messages.push({ role: "assistant", content: "", tool_calls: calls });
    for (const c of calls) {
      const args = parseArgs(c.function.arguments);
      let content;
      if (c.function.name === "web_search") {
        const q = String(args.query || args.q || userText);
        out(STATUS_MARK + "🔎 Axtarılır: " + shortQuery(q.replace(/site:\s*/i, "")) + STATUS_MARK + "\n");
        let results = [];
        try {
          results = await webSearch(q, userText);
        } catch {
          results = [];
        }
        for (const r of results) addSource(r.title, r.url);
        content = results.length
          ? formatResults(results)
          : "Axtarış nəticə vermədi.";
      } else if (c.function.name === "read_page") {
        const url = String(args.url || "");
        let host = url;
        try {
          host = new URL(url).hostname;
        } catch {
          /* olduğu kimi */
        }
        out(STATUS_MARK + "📄 Səhifə oxunur: " + shortQuery(host) + STATUS_MARK + "\n");
        const p = await readPage(url, 7000);
        if (p.text) addSource(p.title, p.url);
        content = p.text
          ? "Səhifə: " + (p.title || "") + " (" + p.url + ")\n" + p.text.slice(0, 7000) + ANSWER_HINT
          : p.error || "Səhifə boşdur.";
      } else {
        content = "Naməlum alət.";
      }
      messages.push({ role: "tool", tool_call_id: c.id, content: String(content).slice(0, 24000) });
    }
  }

  if (sources.length && wrote) {
    const list = sources
      .slice(0, 6)
      .map((s) => "- [" + s.title.replaceAll("[", "").replaceAll("]", "") + "](" + s.url + ")")
      .join("\n");
    out("\n\n**Mənbələr**\n" + list);
  }
  return { ok: true, wrote };
}
