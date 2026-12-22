import { localeHref } from "@/lib/locale-path";
import type { Lang } from "@/lib/i18n";
import type { StudioAppRow } from "@/lib/studio";
import { STUDIO_APPS, statusStoreLinks, appStatusLabel, appStatus } from "@/lib/apps";
import { effectiveApp, playListed } from "@/lib/app-store";
import { AppGalleryMark } from "@/components/store-marks";

type L = Record<Lang, string>;

const ICON_ALT: L = { en: " app icon", az: " tətbiqinin ikonu", tr: " uygulama simgesi", ar: " — أيقونة التطبيق", ru: " — значок приложения" };

export const OPEN_LABEL: L = { en: "Open", az: "Aç", tr: "Aç", ar: "افتح", ru: "Открыть" };

/** Short one-line subtitles, based on each app's own description in the repo (lead texts). */
const SUBS: Record<string, L> = {
  mushafuk: { en: "Quran reader", az: "Quran oxuyucusu", tr: "Kur’an okuyucu", ar: "قارئ للقرآن", ru: "Читалка Корана" },
  "nibras-arabic": { en: "Learn Arabic easily", az: "Ərəb dilini asan öyrən", tr: "Arapçayı kolayca öğren", ar: "تعلّم العربية بسهولة", ru: "Учите арабский легко" },
  "nibras-nova": { en: "Fast, secure browser", az: "Sürətli, təhlükəsiz brauzer", tr: "Hızlı, güvenli tarayıcı", ar: "متصفح سريع وآمن", ru: "Быстрый и безопасный браузер" },
  "nibras-pdf": { en: "18 PDF tools", az: "18 PDF aləti", tr: "18 PDF aracı", ar: "18 أداة PDF", ru: "18 инструментов PDF" },
  "nibras-tercume": { en: "Quran translation", az: "Quran tərcüməsi", tr: "Kur’an tercümesi", ar: "ترجمة القرآن", ru: "Перевод Корана" },
  "nibras-office": { en: "Offline PDF editor", az: "Oflayn PDF redaktoru", tr: "Çevrimdışı PDF düzenleyici", ar: "محرر PDF بلا إنترنت", ru: "Офлайн-редактор PDF" },
  "majmu-al-fatawa": { en: "35 volumes, offline", az: "35 cild, internetsiz", tr: "35 cilt, çevrimdışı", ar: "35 مجلدًا دون اتصال", ru: "35 томов, без интернета" },
  "nibras-note": { en: "Notebook on your phone", az: "Telefonda yazı dəftəri", tr: "Telefonda bir defter", ar: "دفتر على هاتفك", ru: "Блокнот в телефоне" },
  "nibras-plans": { en: "Plans & reports", az: "Plan və hesabatlar", tr: "Plan ve raporlar", ar: "خطط وتقارير", ru: "Планы и отчёты" },
  "nibras-terminal": { en: "Linux terminal", az: "Linux terminalı", tr: "Linux terminali", ar: "طرفية لينكس", ru: "Linux-терминал" },
  "nibras-media-converter": { en: "Convert video & images", az: "Video və şəkil çevirici", tr: "Video ve görsel dönüştürücü", ar: "محوّل الفيديو والصور", ru: "Конвертер видео и фото" },
  "nibras-formulas": { en: "Calculator & formulas", az: "Kalkulyator və düsturlar", tr: "Hesap makinesi ve formüller", ar: "حاسبة وصيغ", ru: "Калькулятор и формулы" },
  "nibras-mind": { en: "Diagrams & mind maps", az: "Sxemlər və zehn xəritələri", tr: "Şemalar ve zihin haritaları", ar: "مخططات وخرائط ذهنية", ru: "Схемы и интеллект-карты" },
  "nibras-docs": { en: "Write & edit documents", az: "Sənəd yaz və redaktə et", tr: "Belge yaz ve düzenle", ar: "اكتب المستندات وحرّرها", ru: "Пишите и правьте документы" },
  "nibras-qr": { en: "Create, design & scan QR", az: "QR düzəlt, dizayn et, skan et", tr: "QR oluştur, tasarla, tara", ar: "أنشئ وصمّم وامسح QR", ru: "Создавайте и сканируйте QR" },
  arbaun: { en: "Arbaun Nawawi · 50 hadith", az: "Ərbəin Nəvəvi · 50 hədis", tr: "Kırk Hadis – Nevevî · 50 hadis", ar: "الأربعون النووية وزيادات ابن رجب", ru: "Арбаун Навави · 50 хадисов" },
  "nibras-scan": { en: "Document scanner", az: "Sənəd skaneri", tr: "Belge tarayıcı", ar: "ماسح مستندات", ru: "Сканер документов" },
  nibrastube: { en: "Watch & Download", az: "İzlə və yüklə", tr: "İzle ve indir", ar: "شاهد ونزّل", ru: "Смотрите и скачивайте" },
};

/**
 * Homepage + Apps page order: Mushafuk first, then Google Play apps, then Huawei-only apps,
 * then apps still in development, and NibrasTube last.
 */
export const APP_ORDER = [
  "mushafuk",
  "nibras-arabic",
  "nibras-nova",
  "nibras-pdf",
  "nibras-tercume",
  "nibras-office",
  "majmu-al-fatawa",
  "nibras-note",
  "nibras-plans",
  "nibras-terminal",
  "nibras-media-converter",
  "nibras-formulas",
  "nibras-mind",
  "nibras-qr",
  "arbaun",
  "nibras-docs",
  "nibras-scan",
  "nibrastube",
] as const;

/* Verified store ratings (Google Play, AZ listing, checked 20 Dec 2026): only Nibras Arabic shows a public rating (5.0, 9 reviews).
   Other listings show no rating of their own. Apps without a public rating show no rating row. */
export const STORE_RATINGS: Record<string, number> = { "nibras-arabic": 5.0 };

/* Each app's own real icon from the repo (NibrasTube: its own icon, not the mockup's generic red play icon). */
const ICONS: Record<string, string> = {
  nibrastube: "/NibrasTube/img/icon-v2-192.webp",
};

export type HomeApp = {
  slug: string;
  name: string;
  icon: string;
  sub: string;
  href: string;
  openHref: string;
  download?: boolean;
  stores: ("play" | "huawei")[];
  rating?: number;
  badge?: string;
};

export function homeApps(lang: Lang, apps: readonly StudioAppRow[] | null | undefined): HomeApp[] {
  const out: HomeApp[] = [];
  for (const slug of APP_ORDER) {
    if (slug === "nibrastube") {
      out.push({
        slug,
        name: "NibrasTube",
        icon: ICONS.nibrastube,
        sub: SUBS.nibrastube[lang],
        href: localeHref(lang, "/NibrasTube"),
        openHref: "/NibrasTube/apk",
        download: true,
        stores: [],
      });
      continue;
    }
    const app = STUDIO_APPS.find((a) => a.slug === slug);
    if (!app) continue;
    const live = apps?.find((a) => a.slug === slug);
    if (live?.visible === false) continue;
    const links = statusStoreLinks(effectiveApp(app).app, live && playListed(slug) === false ? { ...live, play_url: "" } : live);
    const status = appStatus(slug);
    const href = localeHref(lang, `/apps/${slug}`);
    out.push({
      slug,
      name: app.name,
      icon: ICONS[slug] ?? (live?.icon_url || app.icon.replace(/\.(jpg|png)$/, ".webp")),
      sub: SUBS[slug]?.[lang] ?? "",
      href,
      openHref: href,
      stores: links.map((l) => (l.id === "play" ? "play" : "huawei")),
      rating: STORE_RATINGS[slug],
      badge: status !== "ready" ? appStatusLabel(slug, lang) : undefined,
    });
  }
  // Apps added later from NX Studio that are not in the static catalog.
  for (const row of apps ?? []) {
    if (row.visible === false || (APP_ORDER as readonly string[]).includes(row.slug) || STUDIO_APPS.some((a) => a.slug === row.slug)) continue;
    const href = localeHref(lang, `/apps/${row.slug}`);
    const tube = out.pop()!;
    out.push({ slug: row.slug, name: row.name, icon: row.icon_url || "/nibras-icon.png", sub: row.summary, href, openHref: href, stores: [] });
    out.push(tube);
  }
  return out;
}

function PlayMono({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="currentColor" d="M3.6 2.3c-.3.3-.5.8-.5 1.4v16.6c0 .6.2 1.1.5 1.4l.1.1 9.3-9.3v-.2L3.7 2.2l-.1.1zm12.4 6.6L6.8 4.1l7.6 7.6 2.9-2.9-1.3-.8zm2.1 1.2-2.4 2.4 2.4 2.4 2.9-1.6c.9-.5.9-1.7 0-2.2l-2.9-1.6zm-3.7 3.7-7.6 7.6 9.2-5.2 1.3-.8-2.9-1.6z" />
    </svg>
  );
}

function Star({ fill = 1, idx = 0, slug }: { fill?: number; idx?: number; slug: string }) {
  const id = "nch-star-" + slug + "-" + idx;
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="nch-star">
      {fill < 1 ? (
        <defs>
          <linearGradient id={id}>
            <stop offset={fill} stopColor="currentColor" />
            <stop offset={fill} stopColor="rgba(138, 99, 255, 0.25)" />
          </linearGradient>
        </defs>
      ) : null}
      <path fill={fill < 1 ? "url(#" + id + ")" : "currentColor"} d="M12 2.4l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.2l-5.9 3.3 1.3-6.6L2.5 9.3l6.6-.8z" />
    </svg>
  );
}

function RatingRow({ app }: { app: HomeApp }) {
  const r = app.rating;
  if (r == null) return null;
  return (
    <span className="nch-rating" aria-label={r.toFixed(1) + " / 5"}>
      {[0, 1, 2, 3, 4].map((i) => <Star key={i} idx={i} slug={app.slug} fill={Math.max(0, Math.min(1, r - i))} />)}
      <em>{r.toFixed(1)}</em>
    </span>
  );
}

/** Single purple pill; inside it small white icons show where the app is available. */
export function OpenButton({ app, lang }: { app: HomeApp; lang: Lang }) {
  const label = OPEN_LABEL[lang];
  const stores = app.stores.length ? app.stores.join(" + ").replace("play", "Google Play").replace("huawei", "Huawei AppGallery") : "";
  return (
    <a
      className={"nch-open" + (app.stores.length > 1 ? " is-two" : "")}
      href={app.openHref}
      {...(app.download ? { download: "" } : {})}
      aria-label={app.name + " — " + label + (stores ? " (" + stores + ")" : "")}
    >
      {app.stores.includes("play") ? <PlayMono className="nch-open-mark" /> : null}
      {app.stores.includes("huawei") ? <AppGalleryMark className="nch-open-mark" /> : null}
      {app.stores.length === 0 ? (
        <svg className="nch-open-mark" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4v12M6.5 10.5 12 16l5.5-5.5M5 20h14" /></svg>
      ) : null}
      <span>{label}</span>
    </a>
  );
}

export function AppCard({ app, lang }: { app: HomeApp; lang: Lang }) {
  return (
    <div className="nch-app" data-app={app.slug}>
      <a className="nch-app-main" href={app.href}>
        <img src={app.icon} alt={app.name + ICON_ALT[lang]} className="nch-app-icon" width={66} height={66} loading="lazy" decoding="async" />
        <span className="nch-app-text">
          <b dir="auto">{app.name}{app.badge ? <i className="nch-app-badge">{app.badge}</i> : null}</b>
          <small>{app.sub}</small>
          <RatingRow app={app} />
        </span>
      </a>
      <OpenButton app={app} lang={lang} />
    </div>
  );
}

export function AppList({ lang, apps }: { lang: Lang; apps: readonly StudioAppRow[] | null | undefined }) {
  return (
    <div className="nch-apps">
      {homeApps(lang, apps).map((app) => <AppCard key={app.slug} app={app} lang={lang} />)}
    </div>
  );
}
