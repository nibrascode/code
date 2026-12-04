/**
 * Permanent (301) slash normalization so Google consolidates to the
 * slashless canonical used in <link rel="canonical">.
 *
 * `/nibrasnova` is a static GitHub-style site that only serves with a
 * trailing slash, so that one path is the opposite: add the slash.
 * The homepage `/` is left as-is.
 */
interface SlashEvent {
  url: URL;
  req: { method: string };
}

function redirect(to: string) {
  return new Response(null, {
    status: 301,
    headers: { location: to, "cache-control": "public, max-age=86400" },
  });
}

export default function trailingSlashMiddleware(event: SlashEvent, next: () => unknown) {
  const method = (event.req.method ?? "GET").toUpperCase();
  if (method !== "GET" && method !== "HEAD") return next();
  const path = event.url.pathname;
  const qs = event.url.search;
  if (path === "/nibrasnova") return redirect(`/nibrasnova/${qs}`);
  if (path === "/" || path === "/nibrasnova/" || path.startsWith("/nibrasnova/")) return next();
  if (!path.endsWith("/")) return next();
  const dest = `${path.replace(/\/+$/, "")}${qs}`;
  return redirect(dest);
}
