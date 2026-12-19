import { NibrasHome } from "@/components/nibras-home";
import { DeviceCheck } from "@/components/device-check";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Fragment, useState } from "react";
import { ArrowUpRight, BadgeCheck, Download, RefreshCw, Shield, Zap } from "lucide-react";
import { AppSuggest } from "@/components/app-suggest";
import { LanguageSwitch } from "@/components/language-switch";
import { NavMenu } from "@/components/nav-menu";
import { ThemeToggle } from "@/components/theme-toggle";
import { StoreMark } from "@/components/store-marks";
import { SiteLegal } from "@/components/site-header";
import { SERVICES_LABEL } from "@/components/services-page";
import { BAR, BAR_GROUPS, BarGroupView } from "@/components/home-bars";
import { groupLocalePath } from "@/lib/group-path";
import { faqPath } from "@/lib/faq";
import { homePath, localeHref } from "@/lib/locale-path";
import { SEARCH, searchPath, searchTopicPath } from "@/lib/search-pages";
import { gamePath, GAME_COPY, GAME_VERSION, GAMES } from "@/lib/games";
import { GameIcon } from "@/components/game-icons";
import { useI18n } from "@/lib/i18n-context";
import { statusText, type StudioAppRow } from "@/lib/studio";
import { appStatus, appStatusLabel, statusStoreLinks, STUDIO_APPS } from "@/lib/apps";
import { effectiveApp, playListed } from "@/lib/app-store";
import { loadHomeApps } from "@/lib/studio.functions";
import { NIBRASTUBE_COPY, NIBRASTUBE_RELEASE, nibrasTubeSize } from "@/lib/nibrastube";
import type { Lang, TKey } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  loader: () => loadHomeApps(),
  component: Home,
});


const APK_HELP: Record<Lang, string> = { az: "APK qurulmur? Həll yolları", en: "APK won't install? Fixes", tr: "APK kurulmuyor mu? Çözümler", ar: "لا يُثبَّت APK؟ الحلول", ru: "APK не ставится? Решения" };



const CARDS: {
  slug: "nibras-arabic" | "nibras-pdf" | "nibras-qr" | "nibras-docs" | "nibras-plans" | "nibras-office" | "nibras-note" | "nibras-scan" | "nibras-nova" | "majmu-al-fatawa" | "nibras-terminal" | "nibras-tercume" | "nibras-media-converter" | "nibras-formulas" | "mushafuk" | "nibras-mind";
  name: string;
  icon: string;
  desc: TKey;
  chips: readonly [TKey, TKey, TKey];
}[] = [
  {
    slug: "mushafuk",
    name: "Mushafuk – Quran",
    icon: "/apps/mushafuk.webp",
    desc: "mushafuk_lead",
    chips: ["mushafuk_f1", "mushafuk_f2", "mushafuk_f3"],
  },
  {
    slug: "nibras-tercume",
    name: "Quran Tərcümə",
    icon: "/apps/nibras-tercume-v2.webp",
    desc: "tercume_lead",
    chips: ["tercume_f1", "tercume_f2", "tercume_f3"],
  },
  {
    slug: "nibras-arabic",
    name: "Nibras Arabic",
    icon: "/apps/nibras-arabic-v2.webp",
    desc: "nx_ar_d",
    chips: ["nx_ar_1", "nx_ar_2", "nx_ar_3"],
  },
  {
    slug: "nibras-pdf",
    name: "Nibras PDF",
    icon: "/apps/nibras-pdf.webp",
    desc: "nx_pdf_d",
    chips: ["nx_pdf_1", "nx_pdf_2", "nx_pdf_3"],
  },
  {
    slug: "nibras-office",
    name: "PDF Reader & Editor – Nibras",
    icon: "/apps/nibras-office.webp",
    desc: "office_lead",
    chips: ["office_f1", "office_f2", "office_f3"],
  },
  {
    slug: "nibras-qr",
    name: "Nibras QR",
    icon: "/apps/nibras-qr-v2.webp",
    desc: "nx_qr_d",
    chips: ["nx_qr_1", "nx_qr_2", "nx_qr_3"],
  },
  {
    slug: "nibras-docs",
    name: "Nibras Docs",
    icon: "/apps/nibras-docs.webp",
    desc: "nx_docs_d",
    chips: ["nx_docs_1", "nx_docs_2", "nx_docs_3"],
  },
  {
    slug: "nibras-plans",
    name: "Nibras Plans",
    icon: "/apps/nibras-plans.webp",
    desc: "nx_plans_d",
    chips: ["nx_plans_1", "nx_plans_2", "nx_plans_3"],
  },
  {
    slug: "nibras-scan",
    name: "Nibras Scan",
    icon: "/apps/nibras-scan.webp",
    desc: "nx_scan_d",
    chips: ["nx_scan_1", "nx_scan_2", "nx_scan_3"],
  },
  {
    slug: "nibras-note",
    name: "Nibras Note",
    icon: "/apps/nibras-note.webp",
    desc: "nx_note_d",
    chips: ["nx_note_1", "nx_note_2", "nx_note_3"],
  },
  {
    slug: "nibras-nova",
    name: "Nibras Nova Browser",
    icon: "/apps/nibras-nova.webp",
    desc: "nx_nova_d",
    chips: ["nx_nova_1", "nx_nova_2", "nx_nova_3"],
  },

  {
    slug: "majmu-al-fatawa",
    name: "مجموع الفتاوى - ابن تيمية",
    icon: "/apps/majmu-al-fatawa.webp",
    desc: "fatawa_lead",
    chips: ["fatawa_f1", "fatawa_f2", "fatawa_f3"],
  },
  {
    slug: "nibras-terminal",
    name: "Nibras Terminal Linux",
    icon: "/apps/nibras-terminal.webp",
    desc: "terminal_lead",
    chips: ["terminal_f1", "terminal_f2", "terminal_f3"],
  },
    {
    slug: "nibras-media-converter",
    name: "Nibras Media Converter",
    icon: "/apps/nibras-media-converter.webp",
    desc: "media_lead",
    chips: ["media_f1", "media_f2", "media_f3"],
  },
  {
    slug: "nibras-formulas",
    name: "Nibras Formulas & Calculator",
    icon: "/apps/nibras-formulas.webp",
    desc: "formulas_lead",
    chips: ["formulas_f1", "formulas_f2", "formulas_f3"],
  },
    {
    slug: "nibras-mind",
    name: "Nibras Mind",
    icon: "/apps/nibras-mind.webp",
    desc: "mind_lead",
    chips: ["mind_f1", "mind_f2", "mind_f3"],
  },
];


/** Short trust line shown as a pill above the hero headline. */
const HERO_PILL: Record<Lang, string> = {
  az: "Reklamsız · hesabsız · fayl cihazda qalır",
  en: "No ads · no account · files stay on your device",
  tr: "Reklamsız · hesapsız · dosya cihazda kalır",
  ar: "بلا إعلانات · بلا حساب · الملف يبقى على جهازك",
  ru: "Без рекламы · без аккаунта · файл остаётся на устройстве",
};

/** NibrasTube is not in the app stores: it is offered on the homepage as a direct Android APK download. */
const TUBE_HOME: Record<Lang, { chips: readonly [string, string, string]; download: string; note: string }> = {
  az: { chips: ["Video yükləmə", "Yalnız səs", "4K-ya qədər"], download: "APK yüklə", note: "Marketlərdə yoxdur: yalnız nibrascode.com-dan birbaşa APK kimi yüklənir." },
  en: { chips: ["Video download", "Audio only", "Up to 4K"], download: "Download APK", note: "Not in the app stores: downloaded directly from nibrascode.com as an APK only." },
  tr: { chips: ["Video indirme", "Yalnızca ses", "4K’ya kadar"], download: "APK indir", note: "Mağazalarda yoktur: yalnızca nibrascode.com’dan doğrudan APK olarak indirilir." },
  ar: { chips: ["تنزيل الفيديو", "الصوت فقط", "حتى 4K"], download: "تنزيل APK", note: "ليس في المتاجر: يُنزَّل مباشرة من nibrascode.com كملف APK فقط." },
  ru: { chips: ["Скачивание видео", "Только звук", "До 4K"], download: "Скачать APK", note: "Нет в магазинах приложений: скачивается напрямую с nibrascode.com только как APK." },
};

const TOOLS_HEAD: Record<Lang, string> = {
  az: "Brauzerdə işləyir, fayl serverə getmir",
  en: "Runs in your browser, files are not uploaded",
  tr: "Tarayıcıda çalışır, dosya sunucuya gitmez",
  ar: "تعمل في المتصفح، ولا تُرفع الملفات إلى الخادم",
  ru: "Работает в браузере, файл не уходит на сервер",
};

function Logo({ className }: { className?: string }) {
  return <img src="/nibras-icon.webp" alt="" width={54} height={28} decoding="async" className={className} />;
}

/** Splits "Headline — tail" so the tail can carry the accent gradient. */
function splitHeadline(text: string): [string, string] {
  const at = text.indexOf(" — ");
  if (at < 0) return [text, ""];
  return [text.slice(0, at), text.slice(at + 3)];
}

const XETA_LINKS = ["apk-qurulmur", "paket-etibarsizdir", "play-protect-bloklayir", "xapk-qurulmur", "yaddas-catmir", "telefon-uygun-deyil"] as const;

const HERO_ORDER = ["nibras-arabic", "nibras-pdf", "nibras-office", "nibras-qr", "nibras-docs", "nibras-plans", "nibras-scan", "nibras-note", "nibras-nova", "majmu-al-fatawa", "nibras-terminal", "nibras-tercume", "nibras-media-converter", "nibras-formulas", "mushafuk", "nibras-mind"];

export function HomeView({ apps }: { apps: StudioAppRow[] }) {
  return <NibrasHome apps={apps} />;
}

// Previous homepage (kept for reference).
export function LegacyHomeView({ apps }: { apps: StudioAppRow[] }) {
  const { t, lang } = useI18n();
  const [gamesOpen, setGamesOpen] = useState(false);
  const rows = apps;
  const labels = { soon: t("soon"), building: t("nx_docs_stage") };
  const cards = CARDS.flatMap((card) => {
    const live = rows?.find((row) => row.slug === card.slug);
    if (live?.visible === false) return [];
    return [{ card, live }];
  });
  const extras = (rows ?? []).filter(
    (row) => row.visible !== false && !CARDS.some((card) => card.slug === row.slug),
  );
  const [headA, headB] = splitHeadline(t("nx_kicker"));
  // Hero-dakı üst-üstə kartlar #30-dan əvvəlki sıra ilə qalır; siyahının başı (Mushafuk, Quran Tərcümə) ayrıdır.
  const stack = HERO_ORDER.flatMap((slug) => cards.filter((item) => item.card.slug === slug)).slice(0, 3);

  return (
    <main className="nx gx">
      <div className="gx-orbs" aria-hidden="true">
        <i className="gx-orb is-blue" />
        <i className="gx-orb is-violet" />
        <i className="gx-orb is-cyan" />
      </div>

      <header className="gx-nav">
        <Link to={homePath(lang)} className="gx-brand" aria-label="Nibras Code">
          <Logo />{" "}
          <span>Nibras Code</span>
        </Link>{" "}
        <nav className="gx-links">
          <a href={groupLocalePath(lang, "g1")} data-testid="home-nav-tools">{BAR_GROUPS.g1[lang]}</a>{" "}
          <a href={localeHref(lang, "/apps")}>{t("b_nav_apps")}</a>{" "}
          <a href={localeHref(lang, "/about")}>{t("nav_about")}</a>{" "}
          <a href={localeHref(lang, "/unutma")}>{t("remind_btn")}</a>{" "}
          <a href={localeHref(lang, "/contact")}>{t("nx_nav_contact")}</a>
        </nav>{" "}
        <div className="gx-nav-end">
          <ThemeToggle />{" "}
          <LanguageSwitch />
        </div>
      </header>

      <section className="gx-hero">
        <div className="gx-hero-copy nx-hero-copy">
          <p className="gx-pill">
            <b aria-hidden="true" />
            {HERO_PILL[lang]}
          </p>{" "}
          <h1 className="gx-title">
            {headB ? `${headA} —` : headA}
            {headB ? (
              <>
                {" "}
                <span>{headB}</span>
              </>
            ) : null}
          </h1>{" "}
          <p className="gx-lead">{t("nx_lead")}</p>{" "}
          <p className="gx-note">{t("nx_no_ads")}</p>{" "}
          <div className="gx-actions">
            <a className="gx-btn is-primary" href={localeHref(lang, "/apps")}>
              {t("b_hero_cta")}
              <ArrowUpRight className="size-4" />
            </a>{" "}
            <a href={localeHref(lang, "/services")} className="gx-btn">
              {SERVICES_LABEL[lang]}
              <ArrowUpRight className="size-4" />
            </a>{" "}
            <a href={localeHref(lang, "/about")} className="gx-btn">
              {t("nav_about")}
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>{" "}
        <div className="gx-stack" aria-hidden="true">
          {stack.map(({ card, live }, index) => {
            const badge = appStatusLabel(card.slug, lang);
            return (
              <div key={card.slug} className={`gx-glass gx-float is-${index + 1}`}>
                <span className="gx-row">
                  <img src={live?.icon_url || card.icon} alt="" width={46} height={46} loading="lazy" decoding="async" />
                  <span>
                    <b>{card.name}</b>
                    <small>{card.chips.map((chip) => t(chip)).join(" · ")}</small>
                  </span>
                </span>
                <span className="gx-bar"><i style={{ width: `${86 - index * 18}%` }} /></span>
                {badge ? <em className="gx-tag">{badge}</em> : null}
              </div>
            );
          })}
        </div>
      </section>

      <section className="gx-section" id="apps">
        <p className="gx-eyebrow">{t("nx_apps_k")}</p>{" "}
        <div className="gx-bento">
          {cards.map(({ card, live }, index) => {
            const badge = appStatusLabel(card.slug, lang);
            const soon = appStatus(card.slug) !== "ready" && appStatus(card.slug) !== "beta";
            const built = STUDIO_APPS.find((item) => item.slug === card.slug);
            const stores = built && !soon ? statusStoreLinks(effectiveApp(built).app, live && playListed(card.slug) === false ? { ...live, play_url: "" } : live) : [];
            return (
              <div key={card.slug} className={`gx-glass gx-app${soon ? " is-soon" : " is-ready"}${index === 0 ? " is-wide" : ""}`}>
                <a href={localeHref(lang, `/apps/${card.slug}`)} className="gx-app-main">
                  <img src={live?.icon_url || card.icon} alt="" width={56} height={56} loading="lazy" decoding="async" />{" "}
                  <b className="gx-app-name">{card.name}</b>{" "}
                  <span className="gx-chips">
                    {card.chips.map((chip) => (
                      <Fragment key={chip}><em>{t(chip)}</em>{" "}</Fragment>
                    ))}
                  </span>{" "}
                  {badge ? <><em className="gx-tag">{badge}</em>{" "}</> : null}
                  <ArrowUpRight className="gx-go" />
                </a>{" "}
                {stores.length ? (
                  <span className="gx-stores">
                    {stores.map((store) => (
                      <Fragment key={store.id}><a
                        className={`gx-store gx-store-${store.id} store-keep-colors`}
                        href={store.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <StoreMark kind={store.id} />
                        {store.label}
                      </a>{" "}</Fragment>
                    ))}
                  </span>
                ) : null}
              </div>
            );
          })}
          <div className="gx-glass gx-app is-ready" data-app="nibrastube">
            <a href={localeHref(lang, "/NibrasTube")} className="gx-app-main">
              <img src="/NibrasTube/img/icon-v2-192.webp" alt="" width={56} height={56} loading="lazy" decoding="async" />{" "}
              <b className="gx-app-name">NibrasTube</b>{" "}
              <span className="gx-chips">
                {TUBE_HOME[lang].chips.map((chip) => (
                  <Fragment key={chip}><em>{chip}</em>{" "}</Fragment>
                ))}
              </span>{" "}
              <em className="gx-tag">{NIBRASTUBE_COPY[lang].chip} · {NIBRASTUBE_COPY[lang].eyebrow}</em>{" "}
              <span className="gx-chips gx-tube-note">{TUBE_HOME[lang].note}</span>{" "}
              <ArrowUpRight className="gx-go" />
            </a>{" "}
            <span className="gx-stores">
              <a className="gx-store gx-store-apk" href="/NibrasTube/apk" download>
                <Download className="size-4" aria-hidden="true" />
                {TUBE_HOME[lang].download}
                <small>v{NIBRASTUBE_RELEASE.version} · {nibrasTubeSize("arm64-v8a")}</small>
              </a>{" "}
            </span>
          </div>{" "}
          {extras.map((row) => (
            <Fragment key={row.slug}><a href={localeHref(lang, `/apps/${row.slug}`)} className="gx-glass gx-app">
              <span className="gx-app-main">
                <img src={row.icon_url || "/nibras-icon.webp"} alt="" width={56} height={56} loading="lazy" decoding="async" />{" "}
                <b className="gx-app-name">{row.name}</b>{" "}
                {statusText(row.status, null, labels) ? (
                  <><em className="gx-tag">{statusText(row.status, null, labels)}</em>{" "}</>
                ) : null}
                <ArrowUpRight className="gx-go" />
              </span>
            </a>{" "}</Fragment>
          ))}
        </div>
      </section>

      <section className="gx-section">
        <p className="gx-eyebrow">{BAR_GROUPS.g1[lang]}</p>{" "}
        <h2 className="gx-h2">{TOOLS_HEAD[lang]}</h2>{" "}
        <div className="gx-tools nx-bars">
          <BarGroupView lang={lang} group="g1" />{" "}
          <BarGroupView lang={lang} group="g2" />{" "}
          <BarGroupView lang={lang} group="g3" />
        </div>
      </section>

      <section className="gx-section gx-play" aria-label={GAME_COPY.heading[lang]}>
        <button
          type="button"
          className={`gx-glass gx-play-card${gamesOpen ? " is-open" : ""}`}
          aria-expanded={gamesOpen}
          onClick={() => setGamesOpen((open) => !open)}
        >
          <span className="nx-play-mark" aria-hidden="true">
            <i />
            <i className="is-gold" />
            <i />
            <i className="is-green" />
          </span>{" "}
          <span>
            <em className="gx-tag">{GAME_VERSION}</em>{" "}
            <b>{GAME_COPY.heading[lang]}</b>
          </span>
        </button>
        {gamesOpen ? (
          <div className="game-icon-grid">
            {GAMES.map((game) => (
              <a key={game.slug} href={gamePath(lang, game.slug)} aria-label={game.name[lang]}>
                <GameIcon slug={game.slug} />
              </a>
            ))}
          </div>
        ) : null}
      </section>

      <section className="gx-section gx-apk">
        <p className="gx-eyebrow">{APK_HELP[lang]}</p>{" "}
        <DeviceCheck lang={lang} />
        <nav className="faq-links" aria-label={APK_HELP[lang]}>
          {XETA_LINKS.map((slug) => {
            const item = SEARCH.xeta.items.find((entry) => entry.slug === slug);
            if (!item) return null;
            return (
              <Fragment key={slug}><a href={searchTopicPath(lang, "xeta", slug)}>
                {item.piece[lang].title}
              </a>{" "}</Fragment>
            );
          })}
        </nav>
      </section>

      <section className="gx-section">
        <p className="gx-eyebrow">{t("nx_why_k")}</p>{" "}
        <h2 className="gx-h2">
          {t("nx_why_a")} <span>{t("nx_why_b")}</span>
        </h2>{" "}
        <p className="gx-lead">{t("nx_why_p")}</p>{" "}
        <ul className="gx-why">
          <li className="gx-glass">
            <i><Zap /></i>{" "}
            <b>{t("nx_w1t")}</b>{" "}
            <span>{t("nx_w1d")}</span>
          </li>{" "}
          <li className="gx-glass">
            <i><Shield /></i>{" "}
            <b>{t("nx_w2t")}</b>{" "}
            <span>{t("nx_w2d")}</span>
          </li>{" "}
          <li className="gx-glass">
            <i><BadgeCheck /></i>{" "}
            <b>{t("nx_w3t")}</b>{" "}
            <span>{t("nx_w3d")}</span>
          </li>{" "}
          <li className="gx-glass">
            <i><RefreshCw /></i>{" "}
            <b>{t("nx_w4t")}</b>{" "}
            <span>{t("nx_w4d")}</span>
          </li>
        </ul>{" "}
        <aside className="gx-glass gx-who">
          <p className="gx-eyebrow">{t("nx_who_k")}</p>{" "}
          <p>{t("nx_who_1")}</p>{" "}
          <p>{t("nx_who_2")}</p>{" "}
          <p>{t("nx_who_3")}</p>{" "}
          <p className="nx-verse" lang="ar" dir="rtl">
            {t("remind_verse")}
          </p>
        </aside>
      </section>

      <footer className="gx-foot">
        <nav className="nx-foot-extra">
          <NavMenu section="resources" />{" "}
          <NavMenu section="guides" />
          <a className="footer-faq" href={searchPath(lang, "movzu")}>
            {SEARCH.movzu.heading[lang]}
          </a>{" "}
          <a className="footer-faq" href={faqPath(lang)}>
            {t("faq_nav")}
          </a>{" "}
          <a className="footer-faq" href={gamePath(lang)}>
            {lang === "ar" ? "ألعاب" : lang === "ru" ? "Игры" : lang === "en" ? "Games" : "Oyunlar"}
          </a>{" "}
          <NavMenu section="programming" />{" "}
          <a className="footer-faq" href={localeHref(lang, "/unknown")}>
            {BAR.unknown[lang]}
          </a>
        </nav>{" "}
        <AppSuggest />{" "}
        <SiteLegal />{" "}
        <p className="nx-copy">© 2026 Nibras Code. {t("nx_rights")}</p>
      </footer>
    </main>
  );
}

function Home() {
  return <HomeView apps={Route.useLoaderData().apps} />;
}
