import { createFileRoute, redirect } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { StoreMark } from "@/components/store-marks";
import { STUDIO_APPS, appStatusLabel, statusStoreLinks, type AppSlug } from "@/lib/apps";
import { effectiveApp, playListed } from "@/lib/app-store";
import { useI18n } from "@/lib/i18n-context";
import { localeHref } from "@/lib/locale-path";
import { readLang } from "@/lib/seo";
import { NIBRASTUBE_COPY } from "@/lib/nibrastube";
import { statusText, type StudioAppRow } from "@/lib/studio";
import { loadStudioBundle } from "@/lib/studio.functions";

export const Route = createFileRoute("/apps/")({
  beforeLoad: ({ location }) => {
    const lang = readLang(location.searchStr);
    if (lang === "az") return;
    throw redirect({ href: localeHref(lang, "/apps"), replace: true });
  },
  loader: () => loadStudioBundle(),
  component: AppsPage,
});

const ORDER: AppSlug[] = ["mushafuk", "nibras-tercume", "nibras-arabic", "nibras-docs", "nibras-office", "nibras-pdf", "nibras-qr", "majmu-al-fatawa", "nibras-scan", "nibras-note", "nibras-nova", "nibras-plans", "nibras-terminal", "nibras-media-converter", "nibras-formulas", "nibras-mind"];


export function AppsIndex({ apps }: { apps: readonly StudioAppRow[] | null | undefined }) {
  const { t, lang } = useI18n();
  const rows = apps;
  const labels = { soon: t("soon"), building: t("nx_docs_stage") };
  const extras = (rows ?? []).filter(
    (row) => row.visible !== false && !ORDER.includes(row.slug as AppSlug),
  );

  return (
    <main className="why-page">
      <div className="why-glow" aria-hidden="true" />
      <p className="eyebrow">
        <i />
        {t("nx_apps_k")}
      </p>
      <h1>{t("nx_apps_h")}</h1>
      <div className="app-stack">
        {ORDER.map((slug) => {
          const app = STUDIO_APPS.find((item) => item.slug === slug);
          if (!app) return null;
          const live = rows?.find((row) => row.slug === slug);
          if (live?.visible === false) return null;
          const badge = appStatusLabel(slug, lang);
          const stores = statusStoreLinks(effectiveApp(app).app, live && playListed(slug) === false ? { ...live, play_url: "" } : live);
          return (
            <div key={slug} className="app-row-slot">
              <a href={localeHref(lang, `/apps/${slug}`)} className="app-row">
                <img src={live?.icon_url || app.icon.replace(/\.(jpg|png)$/, ".webp")} alt="" width={56} height={56} loading="lazy" decoding="async" />
                <span>
                  {badge ? <em>{badge}</em> : null}
                  <b>{app.name}</b>
                  <p>{t(app.leadKey)}</p>
                </span>
                <ArrowUpRight className="rtl-flip size-4" />
              </a>
              {stores.length ? (
                <span className="nx-card-stores">
                  {stores.map((store) => (
                    <a key={store.id} href={store.href} target="_blank" rel="noopener noreferrer" className={`store-keep-colors gx-store-${store.id}`}>
                      <StoreMark kind={store.id} />
                      {store.label}
                    </a>
                  ))}
                </span>
              ) : null}
            </div>
          );
        })}
        <a href={localeHref(lang, "/NibrasTube")} className="app-row">
          <img src="/NibrasTube/img/icon-v2-192.webp" alt="" width={56} height={56} loading="lazy" decoding="async" />
          <span>
            <em>{NIBRASTUBE_COPY[lang].chip}</em>
            <b>NibrasTube</b>
            <p>{NIBRASTUBE_COPY[lang].lead}</p>
          </span>
          <ArrowUpRight className="rtl-flip size-4" />
        </a>
        {extras.map((row) => {
          const badge = statusText(row.status, null, labels);
          return (
            <a key={row.slug} href={localeHref(lang, `/apps/${row.slug}`)} className="app-row">
              <img src={row.icon_url || "/nibras-icon.png"} alt="" />
              <span>
                {badge ? <em>{badge}</em> : null}
                <b>{row.name}</b>
                <p>{row.summary}</p>
              </span>
              <ArrowUpRight className="rtl-flip size-4" />
            </a>
          );
        })}
      </div>
    </main>
  );
}

function AppsPage() {
  return <AppsIndex apps={Route.useLoaderData().apps} />;
}
