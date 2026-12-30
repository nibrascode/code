import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/ziruv")({
  head: () => ({
    meta: [
      { title: "Ziruv" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ZiruvPage,
});

type Msg = { role: "user" | "assistant"; content: string };

const CSS = `
body .zv-root.zv-root{position:fixed!important;inset:0;z-index:1000!important;overflow:hidden;background:#02060f;color:#fff;font-family:'DM Sans',system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;display:flex;flex-direction:column;isolation:isolate}
.zv-bg{position:absolute;inset:0;z-index:-1;pointer-events:none}
.zv-bg svg{width:100%;height:100%;display:block}
.zv-top{display:flex;justify-content:space-between;align-items:center;padding:max(18px,env(safe-area-inset-top)) 22px 0;flex:0 0 auto}
.zv-round{width:58px;height:58px;border-radius:50%;display:grid;place-items:center;color:#e8eefc;background:radial-gradient(circle at 35% 25%,rgba(120,160,230,.18),rgba(20,35,70,.35) 60%,rgba(8,16,36,.5));border:1px solid rgba(150,185,255,.28);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 6px 24px rgba(0,0,0,.35);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);cursor:pointer;padding:0}
.zv-round svg{width:26px;height:26px}
.zv-main{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0 20px;overflow:hidden}
.zv-hero{display:flex;flex-direction:column;align-items:center;text-align:center;width:100%;margin-top:-4vh}
.zv-icon{outline:none;width:min(92vw,420px);height:auto;display:block;margin-bottom:6px;filter:drop-shadow(0 0 30px rgba(30,110,255,.18))}
.zv-title{margin:0;font-size:clamp(48px,15vw,68px);font-weight:700;letter-spacing:-.02em;line-height:1.05;color:#f4f6fb;text-shadow:0 2px 18px rgba(120,170,255,.15)}
.zv-title span{background:linear-gradient(180deg,#6cc4ff 0%,#2f8dff 55%,#1f6fff 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 0 14px rgba(47,141,255,.45))}
.zv-sub{margin:14px 0 0;font-size:clamp(17px,4.8vw,21px);color:#8f9bb5;font-weight:400}
.zv-line{margin-top:22px;width:64px;height:3px;border-radius:3px;background:linear-gradient(90deg,rgba(40,120,255,0),#3d9bff 50%,rgba(40,120,255,0));box-shadow:0 0 14px 3px rgba(40,130,255,.75),0 0 30px 6px rgba(40,110,255,.35)}
.zv-list{width:100%;max-width:560px;height:100%;overflow-y:auto;display:flex;flex-direction:column;gap:12px;padding:18px 2px 12px;scrollbar-width:none}
.zv-list::-webkit-scrollbar{display:none}
.zv-msg{max-width:82%;padding:12px 16px;border-radius:22px;font-size:16px;line-height:1.45;white-space:pre-wrap;word-wrap:break-word;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
.zv-msg.user{align-self:flex-end;color:#fff;background:linear-gradient(160deg,rgba(70,160,255,.85),rgba(25,95,240,.85));border:1px solid rgba(160,210,255,.45);box-shadow:0 0 22px rgba(40,120,255,.35),inset 0 1px 0 rgba(255,255,255,.25);border-bottom-right-radius:8px}
.zv-msg.assistant{align-self:flex-start;color:#e6ecf8;background:linear-gradient(160deg,rgba(40,60,100,.45),rgba(12,22,46,.6));border:1px solid rgba(140,180,255,.22);box-shadow:inset 0 1px 0 rgba(255,255,255,.08);border-bottom-left-radius:8px}
.zv-bottom{flex:0 0 auto;padding:10px 18px max(22px,calc(env(safe-area-inset-bottom) + 14px));display:flex;justify-content:center}
.zv-form{width:100%;max-width:560px;display:flex;align-items:center;gap:10px;height:76px;padding:0 9px 0 24px;border-radius:999px;background:linear-gradient(180deg,rgba(70,90,130,.32),rgba(18,28,52,.55));border:1px solid rgba(170,195,240,.28);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 10px 40px rgba(0,0,0,.45);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px)}
.zv-form .zv-ico{flex:0 0 auto;width:28px;height:28px;color:#aebbd6}
.zv-input{flex:1 1 auto;min-width:0;background:transparent;border:0;outline:none;resize:none;color:#fff;font:inherit;font-size:19px;line-height:28px;height:28px;padding:0;overflow:hidden}
.zv-input::placeholder{color:#8b97b3}
.zv-send{flex:0 0 auto;width:60px;height:60px;border-radius:50%;border:1px solid rgba(170,215,255,.7);display:grid;place-items:center;cursor:pointer;color:#fff;background:radial-gradient(circle at 35% 28%,#5cc0ff 0%,#2a8bff 40%,#1660f0 100%);box-shadow:0 0 22px rgba(40,130,255,.65),inset 0 1px 0 rgba(255,255,255,.45);padding:0}
.zv-send:disabled{opacity:.85;cursor:default}
.zv-send svg{width:28px;height:28px;margin-left:-2px}
@media (min-width:700px){.zv-top{padding-left:32px;padding-right:32px}.zv-icon{width:440px}}
`;

function Background() {
  return (
    <div className="zv-bg" aria-hidden="true">
      <svg viewBox="0 0 412 915" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="zvBase" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#030814" />
            <stop offset="0.55" stopColor="#02060f" />
            <stop offset="1" stopColor="#04102a" />
          </linearGradient>
          <linearGradient id="zvWaveA" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2a3d66" stopOpacity="0.85" />
            <stop offset="0.6" stopColor="#0d1a38" stopOpacity="0.7" />
            <stop offset="1" stopColor="#050b1c" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="zvWaveB" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#1b2c52" stopOpacity="0.9" />
            <stop offset="1" stopColor="#060d22" stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id="zvEdge" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#5aa8ff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#7cc0ff" stopOpacity="0.9" />
            <stop offset="1" stopColor="#3d7bff" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="zvBottom" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1d4fa8" stopOpacity="0.75" />
            <stop offset="0.5" stopColor="#0b2456" stopOpacity="0.8" />
            <stop offset="1" stopColor="#06122e" stopOpacity="0.9" />
          </linearGradient>
          <radialGradient id="zvGlow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#1f6bff" stopOpacity="0.35" />
            <stop offset="1" stopColor="#1f6bff" stopOpacity="0" />
          </radialGradient>
          <filter id="zvBlur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>
        <rect width="412" height="915" fill="url(#zvBase)" />
        {/* top-left waves */}
        <path d="M0 0 H205 C190 40 150 70 118 100 C80 136 30 150 0 215 Z" fill="url(#zvWaveA)" />
        <path d="M0 0 H150 C140 34 100 60 70 92 C42 122 14 130 0 160 Z" fill="url(#zvWaveB)" opacity="0.8" />
        <path d="M0 250 C40 170 100 150 140 110 C175 76 196 40 206 0" fill="none" stroke="#6fb4ff" strokeOpacity="0.18" strokeWidth="1.2" />
        <path d="M150 0 C140 34 100 60 70 92 C42 122 14 130 0 160" fill="none" stroke="#8cc4ff" strokeOpacity="0.22" strokeWidth="1" />
        <ellipse cx="206" cy="470" rx="200" ry="120" fill="url(#zvGlow)" />
        {/* right wave */}
        <path d="M412 380 C380 420 330 440 300 470 C262 506 250 540 190 575" fill="none" stroke="url(#zvEdge)" strokeWidth="1.4" opacity="0.7" />
        <path d="M412 392 C372 436 330 450 296 486 C250 532 200 560 150 590 L412 560 Z" fill="#0a1d45" opacity="0.35" />
        {/* bottom waves */}
        <path d="M412 640 C360 690 300 700 250 735 C200 770 150 790 120 830 C96 862 80 890 70 915 L412 915 Z" fill="url(#zvBottom)" opacity="0.55" />
        <path d="M412 640 C360 690 300 700 250 735 C200 770 150 790 120 830 C96 862 80 890 70 915" fill="none" stroke="#5aa8ff" strokeOpacity="0.55" strokeWidth="1.3" />
        <path d="M412 800 C360 830 250 840 170 870 C120 888 60 890 0 915 L412 915 Z" fill="#0a2356" opacity="0.55" />
        <path d="M412 800 C360 830 250 840 170 870 C120 888 60 890 0 915" fill="none" stroke="#4f9dff" strokeOpacity="0.45" strokeWidth="1.2" />
        <ellipse cx="330" cy="880" rx="160" ry="60" fill="url(#zvGlow)" opacity="0.8" />
      </svg>
    </div>
  );
}

function ZiruvPage() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages]);

  async function send() {
    const text = input.trim();
    if (!text || busy) return;
    const history: Msg[] = [...messages, { role: "user", content: text }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);
    const setLast = (content: string) =>
      setMessages((prev) => [...prev.slice(0, -1), { role: "assistant", content }]);
    try {
      const res = await fetch("/api/ziruv", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });
      if (!res.ok || !res.body) {
        let msg = "";
        try {
          const data = (await res.json()) as { error?: string };
          if (data.error) msg = data.error;
        } catch { /* JSON deyil */ }
        setLast(msg);
        return;
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setLast(acc);
      }
    } catch {
      setLast("");
    } finally {
      setBusy(false);
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    void send();
  }

  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void send();
    }
  }

  const empty = messages.length === 0;

  return (
    <div className="zv-root">
      <style>{CSS}</style>
      <Background />
      <div className="zv-top">
        <button type="button" className="zv-round" aria-label="Menyu">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
        <button type="button" className="zv-round" aria-label="Ayarlar">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3.2" />
            <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.56V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1.11-1.56 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.56-1.03H3a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 1.56-1.11 1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34h.01a1.7 1.7 0 0 0 1.03-1.56V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1.03 1.56 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87v.01a1.7 1.7 0 0 0 1.56 1.03H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.56 1.03z" />
          </svg>
        </button>
      </div>

      <div className="zv-main">
        {empty ? (
          <div className="zv-hero">
            <img className="zv-icon" src="/ziruv/icon.png" alt="" width={901} height={560} />
            <h1 className="zv-title">
              Adı <span>Ziruv</span>
            </h1>
            <p className="zv-sub">Sorunuzu yazın, ben cevap vereyim.</p>
            <div className="zv-line" />
          </div>
        ) : (
          <div className="zv-list" ref={listRef} aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={"zv-msg " + m.role}>
                {m.content || (busy && i === messages.length - 1 ? "…" : "")}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="zv-bottom">
        <form className="zv-form" onSubmit={onSubmit}>
          <svg className="zv-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 12a8 8 0 0 1-8 8H7l-4 3V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8z" />
            <path d="M8 12h.01M12 12h.01M16 12h.01" strokeWidth="2.6" />
          </svg>
          <textarea
            className="zv-input"
            placeholder="Mesaj yazın..."
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            aria-label="Mesaj yazın..."
          />
          <button type="submit" className="zv-send" disabled={busy || !input.trim()} aria-label="Gönder">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M21.6 2.4 2.9 9.6c-.8.3-.8 1.4 0 1.7l6.6 2.4 2.4 6.6c.3.8 1.4.8 1.7 0l7.2-18.7c.3-.7-.4-1.4-1.2-1.2z" /><path d="m9.5 13.7 5.6-5.6" stroke="#1f6fff" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
}
