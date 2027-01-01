import { withPagesCors } from "./_pages-cors.js";
// Ziruv: Google Colab-da (Ollama + sabit ngrok ünvanı) işləyən modelə sorğu göndərir və cavabı axınla qaytarır.
// İnternet axtarışı və səhifə oxuma məntiqi: api/_ziruv-core.js
// Vercel-də kökdəki api/ qovluğu /api/* sorğularını tutur, ona görə canlı saytda bu funksiya işləyir
// (src/routes/api/ziruv.ts eyni məntiqi lokal/dev üçün saxlayır).
// Lazımi mühit dəyişənləri: ZIRUV_API_BASE_URL (https://affirm-reexamine-sizzling.ngrok-free.dev/v1), ZIRUV_MODEL (ziruv)

import { runZiruv } from "./_ziruv-core.js";

export const config = { maxDuration: 120 };

function json(res, body, status) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(body));
}

async function readBody(req) {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === "string") return JSON.parse(req.body);
    if (Buffer.isBuffer(req.body)) return JSON.parse(req.body.toString("utf8"));
    return req.body;
  }
  const chunks = [];
  for await (const c of req) chunks.push(c);
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

export function cleanHistory(messages) {
  return (Array.isArray(messages) ? messages : [])
    .filter(
      (m) =>
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim().length > 0,
    )
    .slice(-20)
    .map((m) => ({ role: m.role, content: String(m.content).slice(0, 8000) }));
}

async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return json(res, { error: "Yalnız POST." }, 405);
  }
  const base = (process.env.ZIRUV_API_BASE_URL || "").trim().replace(/\/+$/, "");
  const model = (process.env.ZIRUV_MODEL || "").trim();
  if (!base || !model) {
    return json(res, { error: "Ziruv hazırda qoşulu deyil. Colab notebook-unu işə salıb yenidən yoxla." }, 503);
  }

  let body;
  try {
    body = await readBody(req);
  } catch {
    return json(res, { error: "Yanlış sorğu." }, 400);
  }
  const history = cleanHistory(body?.messages);
  if (history.length === 0 || history[history.length - 1].role !== "user") {
    return json(res, { error: "Mesaj boşdur." }, 400);
  }
  const webSearch = body?.webSearch !== false;

  let started = false;
  const write = (s) => {
    if (!started) {
      started = true;
      res.statusCode = 200;
      res.setHeader("Content-Type", "text/plain; charset=utf-8");
      res.setHeader("Cache-Control", "no-store");
      res.setHeader("X-Accel-Buffering", "no");
    }
    res.write(s);
  };

  const result = await runZiruv({ base, model, history, webSearch, write });
  if (!result.ok) return json(res, { error: result.error }, result.status);
  if (!started) write("");
  res.end();
}

export default withPagesCors(handler);
