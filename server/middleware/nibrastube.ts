/**
 * NibrasTube download page helpers.
 *
 *  - `/nibrastube` (any casing) → 301 to the canonical `/NibrasTube`
 *    (also `/en/nibrastube` → `/en/NibrasTube`, and so on for tr, ar, ru).
 *  - `/NibrasTube/apk` and `/nibrastube/apk` → 302 straight to the latest 64-bit APK,
 *    so opening the link starts the download. 302 (not 301) on purpose: the target
 *    changes with every release. The file name comes from src/data/nibrastube-release.json,
 *    the one place that holds the current version.
 *  - The APK itself is a static file in public/NibrasTube/ (headers in vercel.json).
 */
import release from "../../src/data/nibrastube-release.json";

interface TubeEvent {
  url: URL;
  req: { method: string };
}

const PAGE = /^\/(?:(en|tr|ar|ru)\/)?nibrastube$/i;
const APK = /^\/nibrastube\/apk$/i;

function redirect(status: 301 | 302, to: string, cache: string) {
  return new Response(null, { status, headers: { location: to, "cache-control": cache } });
}

export default function nibrasTubeMiddleware(event: TubeEvent, next: () => unknown) {
  const method = (event.req.method ?? "GET").toUpperCase();
  if (method !== "GET" && method !== "HEAD") return next();
  const path = event.url.pathname.replace(/\/+$/, "");
  const qs = event.url.search;
  if (APK.test(path)) {
    const file = release.files[release.latest as keyof typeof release.files].name;
    return redirect(302, `/NibrasTube/${file}`, "public, max-age=0, must-revalidate");
  }
  const m = path.match(PAGE);
  if (!m) return next();
  const canonical = `${m[1] ? `/${m[1].toLowerCase()}` : ""}/NibrasTube`;
  if (path === canonical && event.url.pathname === canonical) return next();
  return redirect(301, `${canonical}${qs}`, "public, max-age=3600");
}
