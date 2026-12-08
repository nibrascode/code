import { createFileRoute, redirect } from "@tanstack/react-router";
import { ArrowUpRight, Download } from "lucide-react";
import { useI18n } from "@/lib/i18n-context";
import { localeHref } from "@/lib/locale-path";
import { readLang } from "@/lib/seo";
import {
  NIBRASTUBE_COPY,
  NIBRASTUBE_RELEASE,
  nibrasTubeDate,
  nibrasTubeFileUrl,
  nibrasTubeSize,
} from "@/lib/nibrastube";

export const Route = createFileRoute("/NibrasTube")({
  beforeLoad: ({ location }) => {
    const lang = readLang(location.searchStr);
    if (lang === "az") return;
    throw redirect({ href: localeHref(lang, "/NibrasTube"), replace: true });
  },
  head: () => ({ links: [{ rel: "icon", type: "image/webp", href: "/NibrasTube/img/icon-v2-192.webp" }] }),
  component: NibrasTubePage,
});

const SHOTS = ["home-az", "quality", "apps", "settings"] as const;

export function NibrasTubePage() {
  const { lang } = useI18n();
  const c = NIBRASTUBE_COPY[lang] ?? NIBRASTUBE_COPY.en;
  const r = NIBRASTUBE_RELEASE;
  const facts = [
    { k: "", v: c.free },
    { k: c.size, v: nibrasTubeSize("arm64-v8a") },
    { k: c.android, v: `${r.minAndroid}+` },
    { k: c.version, v: r.version },
    { k: c.updated, v: nibrasTubeDate() },
  ];

  return (
    <main className="ns-app ntb" data-slug="nibrastube">
      <header className="ns-head">
        <span className="ns-icon">
          <img src="/NibrasTube/img/icon-v2-192.webp" alt="" width={96} height={96} fetchPriority="high" />
        </span>
        <div className="ns-title">
          <h1 dir="auto">NibrasTube</h1>
          <a className="ns-dev" href={localeHref(lang, "/about")}>
            Nibras Code
          </a>
          <span className="ns-chip">
            {c.eyebrow} · {c.chip}
          </span>
        </div>
      </header>

      <dl className="ns-facts">
        {facts.map((x) => (
          <div key={x.v}>
            <dt>{x.v}</dt>
            <dd>{x.k}</dd>
          </div>
        ))}
      </dl>

      <p className="ns-lead ntb-lead">{c.lead}</p>

      <div className="ns-cta ntb-cta">
        <a className="ns-get" href={nibrasTubeFileUrl("arm64-v8a")} rel="noopener" download>
          <Download className="size-4" />
          {c.get64}
          <small>{nibrasTubeSize("arm64-v8a")}</small>
        </a>
        <a className="ns-get is-alt" href={nibrasTubeFileUrl("armeabi-v7a")} rel="noopener" download>
          <Download className="size-4" />
          {c.get32}
          <small>{nibrasTubeSize("armeabi-v7a")}</small>
        </a>
        <p className="ns-cta-note">
          {c.pick} {c.notGplay}
        </p>
      </div>

      <section className="ns-sec" aria-label={c.shots}>
        <h2>{c.shots}</h2>
        <div className="ns-shots ntb-shots" tabIndex={0}>
          {SHOTS.map((s, k) => (
            <div key={s} className="ns-shot">
              <img
                src={`/NibrasTube/img/${s}.webp`}
                alt={`NibrasTube — ${c.shotLabels[k]}`}
                width={400}
                height={867}
                loading={k < 2 ? "eager" : "lazy"}
                decoding="async"
              />
            </div>
          ))}
        </div>
        <p className="ns-muted">{c.shotsNote}</p>
      </section>

      <section className="ns-sec">
        <h2>NibrasTube</h2>
        {c.about.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <ul className="ns-feats">
          {c.feats.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </section>

      <section className="ns-sec">
        <h2>{c.installH}</h2>
        <ol className="ns-tools">
          {c.steps.map((s) => (
            <li key={s}>
              <span>{s}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="ns-sec">
        <h2>{c.noticeH}</h2>
        <p>{c.notice}</p>
        <details className="ntb-sha">
          <summary>{c.shaH}</summary>
          <p dir="ltr">
            <b>64-bit</b>
            <code>{r.files["arm64-v8a"].sha256}</code>
          </p>
          <p dir="ltr">
            <b>32-bit</b>
            <code>{r.files["armeabi-v7a"].sha256}</code>
          </p>
        </details>
        <p>
          <a className="ns-link" href={localeHref(lang, "/apps")}>
            {c.apps} <ArrowUpRight className="rtl-flip size-3.5" style={{ display: "inline" }} />
          </a>
        </p>
      </section>
    </main>
  );
}
