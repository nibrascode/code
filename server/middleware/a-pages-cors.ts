import { corsHeaders, isPagesApiRequest } from "../../api/_pages-cors.js";

interface CorsEvent {
  url: URL;
  req: Request;
}

export default async function pagesCorsMiddleware(
  event: CorsEvent,
  next: () => unknown | Promise<unknown>,
) {
  const path = event.url.pathname;
  if (!path.startsWith("/_serverFn/") && !path.startsWith("/api/")) return next();
  const host = event.req.headers.get("host") ?? event.url.host;
  const origin = event.req.headers.get("origin") ?? "";
  if (!isPagesApiRequest(host, origin)) return next();
  const cors = corsHeaders(origin)!;
  if (event.req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  const result = await next();
  if (!(result instanceof Response)) return result;
  const headers = new Headers(result.headers);
  for (const [k, v] of Object.entries(cors)) {
    if (k === "Vary") headers.append(k, v);
    else headers.set(k, v);
  }
  return new Response(result.body, {
    status: result.status,
    statusText: result.statusText,
    headers,
  });
}
