import { createFileRoute } from "@tanstack/react-router";
import { runZiruv } from "../../../api/_ziruv-core.js";

// Ziruv: Google Colab-da işləyən Ollama modelinə (OpenAI-uyğun /v1) sorğu göndərir və cavabı axınla qaytarır.
// Canlı saytda kökdəki api/ziruv.js işləyir; bu marşrut lokal/dev üçündür və eyni api/_ziruv-core.js məntiqini işlədir.
// Lazımi mühit dəyişənləri: ZIRUV_API_BASE_URL (məs. https://affirm-reexamine-sizzling.ngrok-free.dev/v1), ZIRUV_MODEL (məs. ziruv)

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

  let body: { messages?: InMsg[]; webSearch?: unknown };
  try {
    body = (await request.json()) as { messages?: InMsg[]; webSearch?: unknown };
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
  const webSearch = body.webSearch !== false;

  const encoder = new TextEncoder();
  let controllerRef: ReadableStreamDefaultController<Uint8Array> | null = null;
  const pending: string[] = [];
  const write = (s: string) => {
    if (controllerRef) controllerRef.enqueue(encoder.encode(s));
    else pending.push(s);
  };

  // İlk çıxışa qədər gözlə: modelə qoşulma xətası JSON kimi qaytarılsın.
  let resolveFirst: () => void = () => {};
  const firstWrite = new Promise<void>((r) => (resolveFirst = r));
  const writeAndSignal = (s: string) => {
    write(s);
    resolveFirst();
  };

  let done = false;
  const run = runZiruv({ base, model, history, webSearch, write: writeAndSignal }).then(
    (r: { ok: boolean; status?: number; error?: string }) => {
      done = true;
      resolveFirst();
      return r;
    },
  );
  await firstWrite;
  const result = await Promise.race([run, Promise.resolve(null)]);
  if (result && !result.ok && pending.length === 0 && !done) {
    return json({ error: result.error }, result.status ?? 502);
  }
  if (result && !result.ok) return json({ error: result.error }, result.status ?? 502);

  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      controllerRef = controller;
      for (const s of pending) controller.enqueue(encoder.encode(s));
      pending.length = 0;
      run.finally(() => {
        try {
          controller.close();
        } catch {
          /* bağlıdır */
        }
      });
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
