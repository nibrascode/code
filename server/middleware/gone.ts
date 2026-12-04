/**
 * 410 Gone for page families that were removed on purpose.
 *
 * `/ereb-dili/feil` and `/ereb-dili/feil/<slug>` (all locales): 704 template
 * verb pages generated from the Nibras Arabic app data. They were removed so
 * the site is not judged by thousands of near-identical pages. 410 (not 404)
 * tells search engines the removal is permanent so they drop the URLs quickly.
 */
interface GoneEvent {
  url: URL;
  req: { method: string };
}

const GONE = /^\/(?:(?:en|tr|ar|ru)\/)?ereb-dili\/feil(?:\/.*)?$/i;

const PAGE = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow"><title>410 — Nibras Code</title></head>
<body style="font-family:system-ui,sans-serif;max-width:32rem;margin:4rem auto;padding:0 1rem">
<h1>410 — This page was removed</h1>
<p>The Arabic verb pages are no longer on Nibras Code. The Nibras Arabic app and the Arabic guides are still here.</p>
<p><a href="/apps/nibras-arabic">Nibras Arabic</a> · <a href="/resources/ereb-dili">Arabic guides</a> · <a href="/">Home</a></p>
</body></html>`;

export default function goneMiddleware(event: GoneEvent, next: () => unknown) {
  const method = (event.req.method ?? "GET").toUpperCase();
  if (method !== "GET" && method !== "HEAD") return next();
  if (!GONE.test(event.url.pathname)) return next();
  return new Response(method === "HEAD" ? null : PAGE, {
    status: 410,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "x-robots-tag": "noindex, nofollow",
      "cache-control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
