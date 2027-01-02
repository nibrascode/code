import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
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
.zv-round{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;color:#e8eefc;background:radial-gradient(circle at 35% 25%,rgba(120,160,230,.18),rgba(20,35,70,.35) 60%,rgba(8,16,36,.5));border:1px solid rgba(150,185,255,.28);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 6px 24px rgba(0,0,0,.35);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);cursor:pointer;padding:0}
.zv-round svg{width:18px;height:18px}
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
.zv-msg.assistant{white-space:normal}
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
.zv-md p{margin:0 0 8px;white-space:pre-wrap}
.zv-md p:last-child{margin-bottom:0}
.zv-md ul,.zv-md ol{margin:4px 0 8px;padding-left:22px}
.zv-md li{margin:2px 0}
.zv-md h1,.zv-md h2,.zv-md h3,.zv-md h4{margin:8px 0 6px;font-size:1.05em;font-weight:700;color:#f2f6ff}
.zv-md a{color:#7cc0ff;text-decoration:underline;text-underline-offset:2px;word-break:break-all}
.zv-md code{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:.92em;background:rgba(120,160,230,.16);padding:1px 5px;border-radius:6px}
.zv-md pre{margin:6px 0 8px;padding:10px 12px;border-radius:12px;background:rgba(4,10,24,.7);overflow-x:auto;white-space:pre}
.zv-md pre code{background:none;padding:0}
.zv-md strong{font-weight:700;color:#fff}
.zv-status{display:inline-flex;align-items:center;gap:8px;color:#a9bce0;font-size:15px}
.zv-status::before{content:"";width:8px;height:8px;border-radius:50%;background:#3d9bff;box-shadow:0 0 10px 2px rgba(61,155,255,.7);animation:zvPulse 1.1s ease-in-out infinite}
@keyframes zvPulse{0%,100%{opacity:.35}50%{opacity:1}}
.zv-sources{margin-top:10px;padding-top:8px;border-top:1px solid rgba(140,180,255,.18);font-size:14px}
.zv-sources .zv-src-title{font-weight:700;color:#cfe0ff;margin-bottom:4px}
.zv-sources ol{margin:0;padding-left:20px}
.zv-sources li{margin:3px 0}
.zv-sources a{color:#7cc0ff;text-decoration:none;word-break:break-word}
.zv-overlay{position:absolute;inset:0;z-index:5;background:rgba(2,6,15,.35)}
.zv-panel{position:absolute;z-index:6;top:calc(max(18px,env(safe-area-inset-top)) + 50px);min-width:220px;padding:8px;border-radius:18px;display:flex;flex-direction:column;gap:4px;background:linear-gradient(160deg,rgba(40,60,100,.62),rgba(10,20,42,.82));border:1px solid rgba(150,185,255,.28);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 14px 40px rgba(0,0,0,.5);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px)}
.zv-panel.left{left:16px;animation:zvSlideL .18s ease-out}
.zv-panel.right{right:16px;animation:zvSlideR .18s ease-out}
@keyframes zvSlideL{from{opacity:0;transform:translateX(-14px)}to{opacity:1;transform:none}}
@keyframes zvSlideR{from{opacity:0;transform:translateX(14px)}to{opacity:1;transform:none}}
.zv-panel button,.zv-panel a{display:flex;align-items:center;justify-content:space-between;gap:14px;width:100%;padding:11px 14px;border:0;border-radius:12px;background:transparent;color:#e8eefc;font:inherit;font-size:16px;text-align:left;text-decoration:none;cursor:pointer}
.zv-panel button:hover,.zv-panel a:hover,.zv-panel button:active,.zv-panel a:active{background:rgba(120,160,230,.16)}
.zv-switch{flex:0 0 auto;width:42px;height:24px;border-radius:999px;background:rgba(120,140,180,.35);position:relative;transition:background .15s}
.zv-switch::after{content:"";position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:transform .15s}
.zv-switch.on{background:linear-gradient(160deg,#4aa8ff,#1f6fff)}
.zv-switch.on::after{transform:translateX(18px)}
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


const STATUS_MARK = String.fromCharCode(0x1e);
const STATUS_RE = new RegExp(STATUS_MARK + "([^" + STATUS_MARK + "]*)" + STATUS_MARK + "\\n?", "g");

function splitStatus(raw: string): { status: string; text: string } {
  let status = "";
  const text = raw.replace(STATUS_RE, (_m, s: string) => {
    status = s;
    return "";
  });
  const open = text.indexOf(STATUS_MARK);
  return { status, text: open >= 0 ? text.slice(0, open) : text };
}

function safeHref(url: string): string | null {
  const u = url.trim();
  return /^https?:\/\//i.test(u) ? u : null;
}

function renderInline(text: string, keyBase: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(\*\*([^*]+)\*\*)|(`([^`]+?)`)|(\[([^\]]+)\]\(([^)\s]+)\))|(https?:\/\/[^\s<>()]+[^\s<>().,;:!?])|(\*([^*\n]+)\*)/g;
  let last = 0;
  let k = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const key = keyBase + "-" + k++;
    if (m[2] !== undefined) out.push(<strong key={key}>{renderInline(m[2], key)}</strong>);
    else if (m[4] !== undefined) out.push(<code key={key}>{m[4]}</code>);
    else if (m[6] !== undefined) {
      const href = safeHref(m[7]);
      out.push(href ? <a key={key} href={href} target="_blank" rel="noopener noreferrer">{m[6]}</a> : m[6]);
    } else if (m[8] !== undefined) out.push(<a key={key} href={m[8]} target="_blank" rel="noopener noreferrer">{m[8]}</a>);
    else if (m[10] !== undefined) out.push(<em key={key}>{m[10]}</em>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function Markdown({ text }: { text: string }) {
  const lines = text.replace(/\r/g, "").split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  let para: string[] = [];
  const flush = () => {
    if (para.length) {
      const idx = blocks.length;
      blocks.push(<p key={"p" + idx}>{renderInline(para.join("\n"), "p" + idx)}</p>);
      para = [];
    }
  };
  while (i < lines.length) {
    const line = lines[i];
    if (line.trim().startsWith("```")) {
      flush();
      const buf: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) buf.push(lines[i++]);
      i++;
      blocks.push(<pre key={"c" + blocks.length}><code>{buf.join("\n")}</code></pre>);
      continue;
    }
    const h = line.match(/^\s{0,3}(#{1,4})\s+(.*)$/);
    if (h) {
      flush();
      blocks.push(<h3 key={"h" + blocks.length}>{renderInline(h[2], "h" + blocks.length)}</h3>);
      i++;
      continue;
    }
    if (/^\s*([-*•]|\d+[.)])\s+/.test(line)) {
      flush();
      const ordered = /^\s*\d+[.)]\s+/.test(line);
      const items: string[] = [];
      while (i < lines.length && /^\s*([-*•]|\d+[.)])\s+/.test(lines[i]) && /^\s*\d+[.)]\s+/.test(lines[i]) === ordered) {
        items.push(lines[i].replace(/^\s*([-*•]|\d+[.)])\s+/, ""));
        i++;
      }
      const key = "l" + blocks.length;
      const lis = items.map((it, j) => <li key={j}>{renderInline(it, key + "-" + j)}</li>);
      blocks.push(ordered ? <ol key={key}>{lis}</ol> : <ul key={key}>{lis}</ul>);
      continue;
    }
    if (!line.trim()) {
      flush();
      i++;
      continue;
    }
    para.push(line);
    i++;
  }
  flush();
  return <div className="zv-md">{blocks}</div>;
}

function AssistantContent({ raw, pending }: { raw: string; pending: boolean }) {
  const { status, text } = splitStatus(raw);
  const body = text.replace(/^\n+/, "");
  if (!body) {
    if (status) return <span className="zv-status">{status}</span>;
    return <>{pending ? "…" : ""}</>;
  }
  const idx = body.search(/\n*\*\*Mənbələr\*\*\s*\n/);
  const main = idx >= 0 ? body.slice(0, idx) : body;
  const srcBlock = idx >= 0 ? body.slice(idx) : "";
  const srcs: { title: string; url: string }[] = [];
  if (srcBlock) {
    const re = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(srcBlock))) srcs.push({ title: m[1], url: m[2] });
  }
  return (
    <>
      <Markdown text={main.trim()} />
      {srcs.length > 0 && (
        <div className="zv-sources">
          <div className="zv-src-title">Mənbələr</div>
          <ol>
            {srcs.map((s, j) => (
              <li key={j}>
                <a href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </div>
      )}
    </>
  );
}

function ZiruvPage() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [panel, setPanel] = useState<"menu" | "settings" | null>(null);
  const [webSearch, setWebSearch] = useState(true);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      if (localStorage.getItem("ziruv-web-search") === "off") setWebSearch(false);
    } catch { /* localStorage yoxdur */ }
  }, []);

  function toggleWebSearch() {
    setWebSearch((v) => {
      try {
        localStorage.setItem("ziruv-web-search", v ? "off" : "on");
      } catch { /* localStorage yoxdur */ }
      return !v;
    });
  }

  function clearChat() {
    if (busy) return;
    setMessages([]);
    setPanel(null);
  }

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
    const OFFLINE_MSG = "Ziruv hazırda oflayndır, bir az sonra yenidən cəhd edin.";
    try {
      const res = await fetch("https://affirm-reexamine-sizzling.ngrok-free.dev/api/ziruv", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "ngrok-skip-browser-warning": "1",
        },
        body: JSON.stringify({ messages: history, webSearch }),
      });
      if (!res.ok || !res.body) {
        let msg = "";
        try {
          const data = (await res.json()) as { error?: string };
          if (data.error) msg = data.error;
        } catch { /* JSON deyil */ }
        setLast(msg || OFFLINE_MSG);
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
      if (!acc.trim()) setLast(OFFLINE_MSG);
    } catch {
      setLast(OFFLINE_MSG);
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
        <button type="button" className="zv-round" aria-label="Menyu" aria-expanded={panel === "menu"} onClick={() => setPanel((p) => (p === "menu" ? null : "menu"))}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
        <button type="button" className="zv-round" aria-label="Ayarlar" aria-expanded={panel === "settings"} onClick={() => setPanel((p) => (p === "settings" ? null : "settings"))}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3.2" />
            <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.56V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1.11-1.56 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.56-1.03H3a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 1.56-1.11 1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34h.01a1.7 1.7 0 0 0 1.03-1.56V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1.03 1.56 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87v.01a1.7 1.7 0 0 0 1.56 1.03H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.56 1.03z" />
          </svg>
        </button>
      </div>

      {panel && <div className="zv-overlay" onClick={() => setPanel(null)} aria-hidden="true" />}
      {panel === "menu" && (
        <div className="zv-panel left" role="menu" aria-label="Menyu">
          <button type="button" role="menuitem" onClick={clearChat}>Yeni söhbət</button>
          <a role="menuitem" href="https://nibrascode.com">Ana səhifə</a>
        </div>
      )}
      {panel === "settings" && (
        <div className="zv-panel right" role="menu" aria-label="Ayarlar">
          <button type="button" role="menuitem" onClick={clearChat}>Söhbəti təmizlə</button>
          <button type="button" role="menuitemcheckbox" aria-checked={webSearch} onClick={toggleWebSearch}>
            <span>İnternetdə axtarış</span>
            <span className={"zv-switch" + (webSearch ? " on" : "")} aria-hidden="true" />
          </button>
        </div>
      )}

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
                {m.role === "assistant" ? (
                  <AssistantContent raw={m.content} pending={busy && i === messages.length - 1} />
                ) : (
                  m.content
                )}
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
