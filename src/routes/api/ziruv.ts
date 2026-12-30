import { createFileRoute } from "@tanstack/react-router";

// Ziruv: Google Colab-da işləyən Ollama modelinə (OpenAI-uyğun /v1) sorğu göndərir və cavabı axınla qaytarır.
// Lazımi mühit dəyişənləri: ZIRUV_API_BASE_URL (məs. https://affirm-reexamine-sizzling.ngrok-free.dev/v1), ZIRUV_MODEL (məs. ziruv)

const SYSTEM =
  "Sən Ziruvsan, nibrascode.com saytının köməkçi süni intellektisən. " +
  "İstifadəçi hansı dildə yazırsa, o dildə cavab ver. Cavabların aydın, nəzakətli və faydalı olsun. " +
  "Dəqiq bilmədiyin şeyi uydurma.";

type InMsg = { role?: unknown; content?: unknown };

function json(body: unknown, status: number) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}

async function handlePost(request: Request): Promise<Response> {
  const base = (process.env.ZIRUV_API_BASE_URL || "").trim().replace(/\/+$/, "");
  const model = (process.env.ZIRUV_MODEL || "").trim();
  if (!base || !model) {
    return json({ error: "Ziruv hazırda qoşulu deyil. Colab notebook-unu işə salıb yenidən yoxla." }, 503);
  }

  let body: { messages?: InMsg[] };
  try {
    body = (await request.json()) as { messages?: InMsg[] };
  } catch {
    return json({ error: "Yanlış sorğu." }, 400);
  }
  const history = (Array.isArray(body.messages) ? body.messages : [])
    .filter(
      (m) =>
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim().length > 0,
    )
    .slice(-20)
    .map((m) => ({ role: m.role as string, content: String(m.content).slice(0, 8000) }));
  if (history.length === 0 || history[history.length - 1].role !== "user") {
    return json({ error: "Mesaj boşdur." }, 400);
  }

  let upstream: Response;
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
    return json({ error: "Ziruv modelinə qoşulmaq alınmadı. Colab sessiyasının işlədiyini yoxla." }, 502);
  }
  if (!upstream.ok || !upstream.body) {
    return json({ error: "Ziruv modeli cavab vermədi (" + upstream.status + ")." }, 502);
  }

  // OpenAI SSE axınını sadə mətn axınına çevir
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  let buf = "";
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const reader = upstream.body!.getReader();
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
              const j = JSON.parse(data) as { choices?: { delta?: { content?: string } }[] };
              const piece = j.choices?.[0]?.delta?.content;
              if (piece) controller.enqueue(encoder.encode(piece));
            } catch { /* natamam SSE sətri */ }
          }
        }
      } catch {
        // bağlantı kəsildi: indiyə qədər gələn mətnlə bitir
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Accel-Buffering": "no",
    },
  });
}

export const Route = createFileRoute("/api/ziruv")({
  server: {
    handlers: {
      POST: ({ request }) => handlePost(request),
    },
  },
});
