import { createCsrfMiddleware, createStart } from "@tanstack/react-start";

const csrfMiddleware = createCsrfMiddleware({
  filter: (ctx) => ctx.handlerType === "serverFn",
  secFetchSite: (value, ctx) => {
    if (value === "same-origin") return true;
    const url = new URL(ctx.request.url);
    const host = ctx.request.headers.get("host") ?? url.host;
    const origin = ctx.request.headers.get("origin");
    return (
      host === "api.nibrascode.com" &&
      (origin === "https://nibrascode.com" || origin === "https://www.nibrascode.com")
    );
  },
  origin: (value, ctx) => {
    const url = new URL(ctx.request.url);
    if (value === url.origin) return true;
    const host = ctx.request.headers.get("host") ?? url.host;
    return (
      host === "api.nibrascode.com" &&
      (value === "https://nibrascode.com" || value === "https://www.nibrascode.com")
    );
  },
});

export const startInstance = createStart(() => ({
  requestMiddleware: [csrfMiddleware],
}));
