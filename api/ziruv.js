// Ziruv: Google Colab-da (Ollama + sabit ngrok ünvanı) işləyən modelə sorğu göndərir və cavabı axınla qaytarır.
// Vercel-də kökdəki api/ qovluğu /api/* sorğularını tutur, ona görə canlı saytda bu funksiya işləyir
// (src/routes/api/ziruv.ts eyni məntiqi lokal/dev üçün saxlayır).
// Lazımi mühit dəyişənləri: ZIRUV_API_BASE_URL (https://affirm-reexamine-sizzling.ngrok-free.dev/v1), ZIRUV_MODEL (ziruv)

export const config = { maxDuration: 120 };

const SYSTEM =
  "Sən Ziruvsan, nibrascode.com saytının köməkçi süni intellektisən. " +
  "İstifadəçi hansı dildə yazırsa, o dildə cavab ver. Cavabların aydın, nəzakətli və faydalı olsun. " +
  "Dəqiq bilmədiyin şeyi uydurma.";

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

export default async function handler(req, res) {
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
  const history = (Array.isArray(body?.messages) ? body.messages : [])
    .filter(
      (m) =>
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim().length > 0,
    )
    .slice(-20)
    .map((m) => ({ role: m.role, content: String(m.content).slice(0, 8000) }));
  if (history.length === 0 || history[history.length - 1].role !== "user") {
    return json(res, { error: "Mesaj boşdur." }, 400);
  }

  let upstream;
  try {
    upstream = await fetch(base + "/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", "ngrok-skip-browser-warning": "true" },
      body: JSON.stringify({
        model,
        stream: true,
        reasoning_effort: "none",
        messages: [{ role: "system", content: SYSTEM }, ...history],
      }),
      signal: AbortSignal.timeout(120000),
    });
  } catch {
    return json(res, { error: "Ziruv modelinə qoşulmaq alınmadı. Colab sessiyasının işlədiyini yoxla." }, 502);
  }
  if (!upstream.ok || !upstream.body) {
    return json(res, { error: "Ziruv modeli cavab vermədi (" + upstream.status + ")." }, 502);
  }

  res.statusCode = 200;
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Accel-Buffering", "no");

  const decoder = new TextDecoder();
  let buf = "";
  const reader = upstream.body.getReader();
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      buf += decoder.decode(value, { stream: true });
      const lines = buf.split("\n");
      buf = lines.pop() ?? "";
      for (const line of lines) {
        const t = line.trim();
        if (!t.startsWith("data:")) continue;
        const data = t.slice(5).trim();
        if (data === "[DONE]") continue;
        try {
          const piece = JSON.parse(data).choices?.[0]?.delta?.content;
          if (piece) res.write(piece);
        } catch {
          /* natamam SSE sətri */
        }
      }
    }
  } catch {
    // bağlantı kəsildi: indiyə qədər gələn mətnlə bitir
  }
  res.end();
}
