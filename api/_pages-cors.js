// @ts-nocheck -- Plain JavaScript module used by Vercel API functions.
// CORS for the static GitHub Pages frontend calling the Vercel API subdomain.
export const PAGES_ORIGINS = ["https://nibrascode.com", "https://www.nibrascode.com"];
export const API_HOST = "api.nibrascode.com";
const ALLOW_METHODS = "GET, HEAD, POST, PUT, PATCH, DELETE, OPTIONS";
const ALLOW_HEADERS =
  "Accept, Authorization, Content-Type, X-API-Key, X-Debug-Key, X-Device-ID, X-Nibras-Books-Only, X-NXS, X-Stats-Key, X-TSS-Context, X-TSS-Raw, X-TSS-Serialized, X-TSR-ServerFn";
const EXPOSE_HEADERS =
  "Content-Disposition, Content-Length, Content-Type, Location, Retry-After, Set-Auth-Token, X-TSS-Context, X-TSS-Raw, X-TSS-Serialized, X-TSR-ServerFn";

export function corsHeaders(origin) {
  if (!PAGES_ORIGINS.includes(origin)) return null;
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Credentials": "true",
    "Access-Control-Allow-Methods": ALLOW_METHODS,
    "Access-Control-Allow-Headers": ALLOW_HEADERS,
    "Access-Control-Expose-Headers": EXPOSE_HEADERS,
    "Access-Control-Max-Age": "600",
    Vary: "Origin",
  };
}

export function isPagesApiRequest(host, origin) {
  return (
    String(host || "")
      .split(":")[0]
      .toLowerCase() === API_HOST && PAGES_ORIGINS.includes(String(origin || ""))
  );
}

export function withPagesCors(handler) {
  return function (req, res) {
    const host = req.headers?.host;
    const origin = req.headers?.origin;
    if (!isPagesApiRequest(host, origin)) return handler.apply(this, arguments);
    const fixed = corsHeaders(origin);
    const lower = new Map(Object.entries(fixed).map(([k, v]) => [k.toLowerCase(), [k, v]]));

    const apply = () => {
      if (res.headersSent) return;
      for (const [k, v] of Object.entries(fixed)) {
        if (k === "Vary") {
          const old = res.getHeader?.("Vary");
          const values = (Array.isArray(old) ? old.join(",") : String(old || ""))
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean);
          if (!values.some((s) => s.toLowerCase() === "origin")) values.push("Origin");
          set.call(res, k, values.join(", "));
        } else set.call(res, k, v);
      }
    };
    const set = res.setHeader;
    res.setHeader = function (name, value) {
      const replacement = lower.get(String(name).toLowerCase());
      if (replacement && String(name).toLowerCase() !== "vary")
        return set.call(this, replacement[0], replacement[1]);
      if (String(name).toLowerCase() === "vary") {
        const parts = (Array.isArray(value) ? value.join(",") : String(value || ""))
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);
        if (!parts.some((s) => s.toLowerCase() === "origin")) parts.push("Origin");
        return set.call(this, name, parts.join(", "));
      }
      return set.apply(this, arguments);
    };
    if (typeof res.removeHeader === "function") {
      const remove = res.removeHeader;
      res.removeHeader = function (name) {
        if (lower.has(String(name).toLowerCase())) return;
        return remove.apply(this, arguments);
      };
    }
    const writeHead = res.writeHead;
    res.writeHead = function (status, ...args) {
      apply();
      for (let i = 0; i < args.length; i++) {
        const h = args[i];
        if (Array.isArray(h)) {
          const next = [];
          for (let j = 0; j < h.length; j++) {
            if (Array.isArray(h[j])) {
              const pair = h[j];
              const rep = lower.get(String(pair[0]).toLowerCase());
              next.push(rep ? [rep[0], rep[1]] : pair);
            } else {
              const name = h[j],
                value = h[++j];
              const rep = lower.get(String(name).toLowerCase());
              next.push(name, rep ? rep[1] : value);
            }
          }
          args[i] = next;
        } else if (h && typeof h === "object") {
          const next = { ...h };
          for (const k of Object.keys(next)) {
            const rep = lower.get(k.toLowerCase());
            if (rep) next[k] = rep[1];
          }
          args[i] = next;
        }
      }
      return writeHead.call(this, status, ...args);
    };
    apply();
    if (req.method === "OPTIONS") {
      res.statusCode = 204;
      res.end();
      return;
    }
    return handler.apply(this, arguments);
  };
}
