import { useEffect, useMemo, useRef, useState } from "react";
import { localeHref, homePath } from "@/lib/locale-path";
import { groupLocalePath } from "@/lib/group-path";
import { toolsPath } from "@/lib/tools";
import { THEME_KEY, applyTheme } from "@/lib/theme";
import { useI18n } from "@/lib/i18n-context";
import type { Lang } from "@/lib/i18n";
import type { StudioAppRow } from "@/lib/studio";
import { STUDIO_APPS, statusStoreLinks } from "@/lib/apps";
import { PlayMark, AppGalleryMark } from "@/components/store-marks";
import "./nibras-home.css";

type L = Record<Lang, string>;

const T = {
  tagline: { en: "Technology. Simplified.", az: "Texnologiya. Sadələşdirildi.", tr: "Teknoloji. Basitleştirildi.", ar: "التقنية. ببساطة.", ru: "Технологии. Просто." },
  desc1: { en: "Useful apps, smart tools and", az: "Faydalı tətbiqlər, ağıllı alətlər və", tr: "Kullanışlı uygulamalar, akıllı araçlar ve", ar: "تطبيقات مفيدة وأدوات ذكية", ru: "Полезные приложения, умные инструменты" },
  desc2: { en: "digital solutions — all in one place.", az: "rəqəmsal həllər — hamısı bir yerdə.", tr: "dijital çözümler — hepsi tek yerde.", ar: "وحلول رقمية — كلها في مكان واحد.", ru: "и цифровые решения — всё в одном месте." },
  explore: { en: "Explore Apps", az: "Tətbiqlərə bax", tr: "Uygulamaları keşfet", ar: "استكشف التطبيقات", ru: "Смотреть приложения" },
  categories: { en: "Categories", az: "Kateqoriyalar", tr: "Kategoriler", ar: "الفئات", ru: "Категории" },
  popular: { en: "Popular Apps", az: "Populyar tətbiqlər", tr: "Popüler uygulamalar", ar: "التطبيقات الشائعة", ru: "Популярные приложения" },
  seeAll: { en: "See All", az: "Hamısı", tr: "Tümü", ar: "عرض الكل", ru: "Все" },
  download: { en: "Download", az: "Yüklə", tr: "İndir", ar: "تحميل", ru: "Скачать" },
  search: { en: "Search", az: "Axtar", tr: "Ara", ar: "بحث", ru: "Поиск" },
  searchPh: { en: "Search apps, tools, categories…", az: "Tətbiq, alət, kateqoriya axtar…", tr: "Uygulama, araç, kategori ara…", ar: "ابحث عن تطبيقات وأدوات وفئات…", ru: "Поиск приложений, инструментов…" },
  noResults: { en: "No results", az: "Nəticə yoxdur", tr: "Sonuç yok", ar: "لا توجد نتائج", ru: "Ничего не найдено" },
  close: { en: "Close", az: "Bağla", tr: "Kapat", ar: "إغلاق", ru: "Закрыть" },
  home: { en: "Home", az: "Ana səhifə", tr: "Ana sayfa", ar: "الرئيسية", ru: "Главная" },
  apps: { en: "Apps", az: "Tətbiqlər", tr: "Uygulamalar", ar: "التطبيقات", ru: "Приложения" },
  tools: { en: "Tools", az: "Alətlər", tr: "Araçlar", ar: "الأدوات", ru: "Инструменты" },
  about: { en: "About", az: "Haqqında", tr: "Hakkında", ar: "حول", ru: "О нас" },
  contact: { en: "Contact", az: "Əlaqə", tr: "İletişim", ar: "اتصل بنا", ru: "Контакты" },
  privacy: { en: "Privacy", az: "Məxfilik", tr: "Gizlilik", ar: "الخصوصية", ru: "Конфиденциальность" },
  terms: { en: "Terms", az: "Şərtlər", tr: "Koşullar", ar: "الشروط", ru: "Условия" },
  arabicSub: { en: "Learn Arabic easily", az: "Ərəb dilini asan öyrən", tr: "Arapçayı kolayca öğren", ar: "تعلّم العربية بسهولة", ru: "Учите арабский легко" },
  mushafukSub: { en: "Quran reader", az: "Quran oxuyucusu", tr: "Kur’an okuyucu", ar: "قارئ للقرآن", ru: "Читалка Корана" },
  tubeSub: { en: "Watch & Download", az: "İzlə və yüklə", tr: "İzle ve indir", ar: "شاهد ونزّل", ru: "Смотрите и скачивайте" },
  theme: { en: "Toggle theme", az: "Temanı dəyiş", tr: "Temayı değiştir", ar: "تبديل المظهر", ru: "Сменить тему" },
} satisfies Record<string, L>;

type CatId = "education" | "pdf" | "ai" | "dev" | "productivity" | "media";
const CATS: { id: CatId; title: L; sub: L }[] = [
  { id: "education", title: { en: "Education", az: "Təhsil", tr: "Eğitim", ar: "التعليم", ru: "Образование" }, sub: { en: "Learn & Study", az: "Öyrən və çalış", tr: "Öğren ve çalış", ar: "تعلّم وادرس", ru: "Учёба и знания" } },
  { id: "pdf", title: { en: "PDF & Docs", az: "PDF və sənədlər", tr: "PDF ve belgeler", ar: "PDF والمستندات", ru: "PDF и документы" }, sub: { en: "Read & Manage", az: "Oxu və idarə et", tr: "Oku ve yönet", ar: "اقرأ ونظّم", ru: "Чтение и работа" } },
  { id: "ai", title: { en: "AI & Tools", az: "AI və alətlər", tr: "AI ve araçlar", ar: "AI والأدوات", ru: "AI и инструменты" }, sub: { en: "Smart Tools", az: "Ağıllı alətlər", tr: "Akıllı araçlar", ar: "أدوات ذكية", ru: "Умные инструменты" } },
  { id: "dev", title: { en: "Developer Studio", az: "Developer Studio", tr: "Developer Studio", ar: "Developer Studio", ru: "Developer Studio" }, sub: { en: "Code & Build", az: "Kod yaz və qur", tr: "Kod yaz ve geliştir", ar: "اكتب الكود وابنِ", ru: "Код и разработка" } },
  { id: "productivity", title: { en: "Productivity", az: "Məhsuldarlıq", tr: "Verimlilik", ar: "الإنتاجية", ru: "Продуктивность" }, sub: { en: "Plan & Organize", az: "Planla və təşkil et", tr: "Planla ve düzenle", ar: "خطّط ونظّم", ru: "Планы и порядок" } },
  { id: "media", title: { en: "Media", az: "Media", tr: "Medya", ar: "الوسائط", ru: "Медиа" }, sub: { en: "Watch & Enjoy", az: "İzlə və zövq al", tr: "İzle ve keyfini çıkar", ar: "شاهد واستمتع", ru: "Смотрите и наслаждайтесь" } },
];

function catHref(lang: Lang, id: CatId): string {
  switch (id) {
    case "education": return groupLocalePath(lang, "g3");
    case "pdf": return localeHref(lang, "/pdf");
    case "ai": return "/ai";
    case "dev": return localeHref(lang, "/studio");
    case "productivity": return localeHref(lang, "/planner");
    case "media": return localeHref(lang, "/video");
  }
}

const SAME: L = { en: "Nibras Code", az: "Nibras Code", tr: "Nibras Code", ar: "Nibras Code", ru: "Nibras Code" };
const SLIDES: { title: L; tag: L; d1: L; d2: L }[] = [
  { title: SAME, tag: T.tagline, d1: T.desc1, d2: T.desc2 },
  {
    title: SAME,
    tag: { en: "Apps for everyone.", az: "Hər kəs üçün tətbiqlər.", tr: "Herkes için uygulamalar.", ar: "تطبيقات للجميع.", ru: "Приложения для всех." },
    d1: { en: "Quran, Arabic, PDF, notes and", az: "Quran, ərəb dili, PDF, qeydlər və", tr: "Kur’an, Arapça, PDF, notlar ve", ar: "القرآن والعربية وPDF والملاحظات", ru: "Коран, арабский, PDF, заметки и" },
    d2: { en: "more — free Android apps.", az: "daha çoxu — pulsuz Android tətbiqləri.", tr: "daha fazlası — ücretsiz Android uygulamaları.", ar: "والمزيد — تطبيقات أندرويد مجانية.", ru: "многое другое — бесплатные Android-приложения." },
  },
  {
    title: SAME,
    tag: { en: "Tools in your browser.", az: "Alətlər brauzerinizdə.", tr: "Araçlar tarayıcınızda.", ar: "أدوات في متصفحك.", ru: "Инструменты в браузере." },
    d1: { en: "PDF, image, video and QR tools —", az: "PDF, şəkil, video və QR alətləri —", tr: "PDF, resim, video ve QR araçları —", ar: "أدوات PDF والصور والفيديو وQR —", ru: "Инструменты PDF, фото, видео и QR —" },
    d2: { en: "no upload, files stay on device.", az: "yükləmə yoxdur, fayl cihazda qalır.", tr: "yükleme yok, dosya cihazda kalır.", ar: "بدون رفع، يبقى الملف على جهازك.", ru: "без загрузки, файл остаётся на устройстве." },
  },
];

function Icon({ d, size = 24, sw = 2 }: { d: string; size?: number; sw?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

const P = {
  search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.35-4.35",
  arrowR: "M5 12h14M13 6l6 6-6 6",
  chevR: "M9 6l6 6-6 6",
  download: "M12 4v12M6.5 10.5 12 16l5.5-5.5M5 20h14",
  close: "M6 6l12 12M18 6 6 18",
};

function Star({ fill = 1, idx = 0 }: { fill?: number; idx?: number }) {
  const id = "nch-star-" + idx + "-" + Math.round(fill * 100);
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

/* Verified store ratings (Google Play, AZ listing, checked 20 Dec 2026). Apps without a public rating show no rating row. */
const STORE_RATINGS: Record<string, number> = { "nibras-arabic": 5.0 };

function storeLinksFor(slug: string, apps: StudioAppRow[] | undefined) {
  const app = STUDIO_APPS.find((a) => a.slug === slug);
  if (!app) return [];
  const live = apps?.find((a) => a.slug === slug) ?? null;
  return statusStoreLinks(app, live);
}

function DownloadButtons({ slug, apps, lang, fallbackHref, fallbackDownload }: { slug: string; apps: StudioAppRow[] | undefined; lang: Lang; fallbackHref: string; fallbackDownload?: boolean }) {
  const label = T.download[lang];
  const links = storeLinksFor(slug, apps);
  if (!links.length) {
    return (
      <div className="nch-stores">
        <a className="nch-open" href={fallbackHref} {...(fallbackDownload ? { download: "" } : {})}>
          <Icon d={P.download} size={15} sw={2.1} />
          <span>{label}</span>
        </a>
      </div>
    );
  }
  return (
    <div className={"nch-stores" + (links.length > 1 ? " is-multi" : "")}>
      {links.map((l) => (
        <a key={l.id} className={"nch-open is-" + l.id} href={l.href} target="_blank" rel="noopener noreferrer" aria-label={l.label + " — " + label}>
          {l.id === "play" ? <PlayMark className="nch-store-mark" /> : <AppGalleryMark className="nch-store-mark" />}
          <span>{label}</span>
        </a>
      ))}
    </div>
  );
}

function RatingRow({ slug }: { slug: string }) {
  const r = STORE_RATINGS[slug];
  if (r == null) return null;
  return (
    <span className="nch-rating" aria-label={r.toFixed(1) + " / 5"}>
      {[0, 1, 2, 3, 4].map((i) => <Star key={i} idx={i} fill={Math.max(0, Math.min(1, r - i))} />)}
      <em>{r.toFixed(1)}</em>
    </span>
  );
}

export function NibrasHome({ apps }: { apps: StudioAppRow[] }) {
  const { lang } = useI18n();
  const t = (k: keyof typeof T) => T[k][lang] ?? T[k].en;
  const [slide, setSlide] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [light, setLight] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const touchX = useRef<number | null>(null);

  // The mockup is dark; the homepage opens dark unless the visitor explicitly saved "light".
  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch { /* ignore */ }
    setLight(saved === "light");
    const onStorage = (e: StorageEvent) => { if (e.key === THEME_KEY) setLight(e.newValue === "light"); };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (searchOpen) inputRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    if (slide === 0) return;
    const id = window.setTimeout(() => setSlide((s) => (s + 1) % SLIDES.length), 6000);
    return () => window.clearTimeout(id);
  }, [slide]);

  const toggleTheme = () => {
    const next = light ? "dark" : "light";
    applyTheme(next);
    setLight(next === "light");
  };

  const appsHref = localeHref(lang, "/apps");
  const arabic = apps?.find((a) => a.slug === "nibras-arabic");
  const arabicVisible = arabic?.visible !== false;
  const mushafukVisible = apps?.find((a) => a.slug === "mushafuk")?.visible !== false;

  const index = useMemo(() => {
    const items: { label: string; sub: string; href: string; keys: string }[] = [];
    for (const c of CATS) items.push({ label: c.title[lang], sub: c.sub[lang], href: catHref(lang, c.id), keys: c.title.en + " " + c.sub.en });
    const appList: [string, string, string][] = [
      ["Nibras Arabic", T.arabicSub[lang], "/apps/nibras-arabic"],
      ["NibrasTube", T.tubeSub[lang], "/NibrasTube"],
      ["Mushafuk – Quran", "", "/apps/mushafuk"],
      ["Quran Tərcümə", "", "/apps/nibras-tercume"],
      ["Nibras PDF", "", "/apps/nibras-pdf"],
      ["PDF Reader & Editor – Nibras", "", "/apps/nibras-office"],
      ["Nibras QR", "", "/apps/nibras-qr"],
      ["Nibras Docs", "", "/apps/nibras-docs"],
      ["Nibras Plans", "", "/apps/nibras-plans"],
      ["Nibras Scan", "", "/apps/nibras-scan"],
      ["Nibras Note", "", "/apps/nibras-note"],
      ["Nibras Nova Browser", "", "/apps/nibras-nova"],
      ["Nibras Terminal Linux", "", "/apps/nibras-terminal"],
      ["Nibras Media Converter", "", "/apps/nibras-media-converter"],
      ["Nibras Formulas & Calculator", "", "/apps/nibras-formulas"],
      ["Nibras Mind", "", "/apps/nibras-mind"],
    ];
    for (const [n, s, p] of appList) {
      const slug = p.split("/").pop();
      if (apps?.some((a) => a.slug === slug && a.visible === false)) continue;
      items.push({ label: n, sub: s, href: localeHref(lang, p), keys: n });
    }
    const toolList: [string, string][] = [
      [T.tools[lang], toolsPath(lang)],
      ["Nibras AI", "/ai"],
      ["PDF", localeHref(lang, "/pdf")],
      ["Video", localeHref(lang, "/video")],
      ["Image", localeHref(lang, "/image")],
      ["QR", localeHref(lang, "/qr")],
      ["Audio", localeHref(lang, "/audio")],
      ["Planner", localeHref(lang, "/planner")],
      ["Studio", localeHref(lang, "/studio")],
      [T.about[lang], localeHref(lang, "/about")],
      [T.contact[lang], localeHref(lang, "/contact")],
    ];
    for (const [n, h] of toolList) items.push({ label: n, sub: "", href: h, keys: n });
    return items;
  }, [lang, apps]);

  const q = query.trim().toLowerCase();
  const results = q ? index.filter((i) => (i.keys + " " + i.label + " " + i.sub).toLowerCase().includes(q)) : index.slice(0, 8);

  const s = SLIDES[slide];
  const rtl = lang === "ar";

  return (
    <div className={"nch" + (light ? " is-light" : "")} dir={rtl ? "rtl" : "ltr"} lang={lang}>
      <div className="nch-ambient" aria-hidden="true" />
      <div className="nch-shell">
        <header className="nch-head">
          <a href={homePath(lang)} className="nch-brand" aria-label="Nibras Code">
            <img src="/home/nb/logo.webp" alt="" width={32} height={31} className="nch-logo" />
            <span>Nibras Code</span>
          </a>
          <div className="nch-head-actions">
            <button type="button" className="nch-circle" aria-label={t("search")} onClick={() => setSearchOpen(true)}>
              <Icon d={P.search} size={21} sw={2.1} />
            </button>
            <button type="button" className="nch-circle" aria-label={t("theme")} aria-pressed={light} onClick={toggleTheme} data-testid="nch-theme-toggle">
              {light ? (
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" /></svg>
              ) : (
                <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.6 14.6A8.6 8.6 0 0 1 9.4 3.4a.6.6 0 0 0-.8-.75A9.6 9.6 0 1 0 21.35 15.4a.6.6 0 0 0-.75-.8z" /></svg>
              )}
            </button>
          </div>
        </header>

        <section
          className="nch-hero"
          aria-roledescription="carousel"
          onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            if (touchX.current == null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            if (Math.abs(dx) > 40) {
              const fwd = rtl ? dx > 0 : dx < 0;
              setSlide((v) => (v + (fwd ? 1 : -1) + SLIDES.length) % SLIDES.length);
            }
          }}
        >
          <img src="/home/nb/hero-art2.webp" alt="" className="nch-hero-art" aria-hidden="true" />
          <div className="nch-hero-copy" key={slide}>
            <h1 className="nch-hero-title">{s.title[lang]}</h1>
            <p className="nch-hero-tag">{s.tag[lang]}</p>
            <p className="nch-hero-desc">{s.d1[lang]}<br />{s.d2[lang]}</p>
            <a className="nch-cta" href={appsHref}>
              <span>{t("explore")}</span>
              <Icon d={P.arrowR} size={19} sw={2} />
            </a>
          </div>
          <div className="nch-dots" role="tablist" aria-label="Slides">
            {SLIDES.map((_, i) => (
              <button key={i} type="button" role="tab" aria-selected={i === slide} aria-label={"Slide " + (i + 1)} className={"nch-dot" + (i === slide ? " is-active" : "")} onClick={() => setSlide(i)} />
            ))}
          </div>
        </section>

        <section className="nch-sec" id="categories">
          <div className="nch-sec-head">
            <h2><i aria-hidden="true" />{t("categories")}</h2>
            <a href={appsHref} className="nch-seeall">{t("seeAll")}<Icon d={P.chevR} size={16} sw={2} /></a>
          </div>
          <div className="nch-cats">
            {CATS.map((c) => (
              <a key={c.id} href={catHref(lang, c.id)} className={c.id === "dev" ? "nch-cat is-dev" : "nch-cat"}>
                <span className="nch-cat-icon"><img src={"/home/nb/cat-" + c.id + ".webp"} alt="" /></span>
                <span className="nch-cat-text">
                  <b>{c.title[lang]}</b>
                  <small>{c.sub[lang]}</small>
                </span>
                <span className="nch-cat-go" aria-hidden="true"><Icon d={P.arrowR} size={15} sw={2} /></span>
              </a>
            ))}
          </div>
        </section>

        <section className="nch-sec nch-pop" id="popular">
          <div className="nch-sec-head">
            <h2><i aria-hidden="true" />{t("popular")}</h2>
            <a href={appsHref} className="nch-seeall">{t("seeAll")}<Icon d={P.chevR} size={16} sw={2} /></a>
          </div>
          <div className="nch-apps">
            {mushafukVisible ? (
              <div className="nch-app">
                <a className="nch-app-main" href={localeHref(lang, "/apps/mushafuk")}>
                  <img src="/apps/mushafuk.webp" alt="" className="nch-app-icon" width={66} height={66} />
                  <span className="nch-app-text">
                    <b>Mushafuk – Quran</b>
                    <small>{t("mushafukSub")}</small>
                  </span>
                </a>
                <DownloadButtons slug="mushafuk" apps={apps} lang={lang} fallbackHref={localeHref(lang, "/apps/mushafuk")} />
              </div>
            ) : null}
            {arabicVisible ? (
              <div className="nch-app">
                <a className="nch-app-main" href={localeHref(lang, "/apps/nibras-arabic")}>
                  <img src="/home/nb/app-arabic.webp" alt="" className="nch-app-icon" width={66} height={66} />
                  <span className="nch-app-text">
                    <b>Nibras Arabic</b>
                    <small>{t("arabicSub")}</small>
                    <RatingRow slug="nibras-arabic" />
                  </span>
                </a>
                <DownloadButtons slug="nibras-arabic" apps={apps} lang={lang} fallbackHref={localeHref(lang, "/apps/nibras-arabic")} />
              </div>
            ) : null}
            <div className="nch-app">
              <a className="nch-app-main" href={localeHref(lang, "/NibrasTube")}>
                <img src="/home/nb/app-tube.webp" alt="" className="nch-app-icon" width={66} height={66} />
                <span className="nch-app-text">
                  <b>NibrasTube</b>
                  <small>{t("tubeSub")}</small>
                </span>
              </a>
              <DownloadButtons slug="nibrastube" apps={apps} lang={lang} fallbackHref="/NibrasTube/apk" fallbackDownload />
            </div>
          </div>
        </section>

        <footer className="nch-foot">
          <nav aria-label="Nibras Code">
            <a href={localeHref(lang, "/about")}>{t("about")}</a>
            <a href={localeHref(lang, "/contact")}>{t("contact")}</a>
            <a href={localeHref(lang, "/privacy")}>{t("privacy")}</a>
            <a href={localeHref(lang, "/terms")}>{t("terms")}</a>
          </nav>
          <p>© 2026 Nibras Code</p>
        </footer>
      </div>

      <nav className="nch-tabbar" aria-label="Main">
        <a href={homePath(lang)} className="nch-tab is-active" aria-current="page">
          <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3.2 10.6 11.2 3.7a1.2 1.2 0 0 1 1.6 0l8 6.9c.5.4.2 1.2-.4 1.2H19v7.1a1.6 1.6 0 0 1-1.6 1.6h-3v-5.3a.9.9 0 0 0-.9-.9h-3a.9.9 0 0 0-.9.9v5.3h-3A1.6 1.6 0 0 1 5 18.9v-7.1H3.6c-.6 0-.9-.8-.4-1.2z" /></svg>
          <span>{t("home")}</span>
          <i className="nch-tab-ind" aria-hidden="true" />
        </a>
        <a href={appsHref} className="nch-tab">
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="2" /><rect x="13.5" y="3.5" width="7" height="7" rx="2" /><rect x="3.5" y="13.5" width="7" height="7" rx="2" /><rect x="13.5" y="13.5" width="7" height="7" rx="2" /></svg>
          <span>{t("apps")}</span>
        </a>
        <a href={toolsPath(lang)} className="nch-tab">
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="7.5" width="18" height="12.5" rx="2.6" /><path d="M8.5 7.5V6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1.5M3 12.5h18M10.5 12.5v1.8h3v-1.8" /></svg>
          <span>{t("tools")}</span>
        </a>
        <a href={localeHref(lang, "/about")} className="nch-tab">
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 11v5.5" /><circle cx="12" cy="7.8" r="0.6" fill="currentColor" /></svg>
          <span>{t("about")}</span>
        </a>
      </nav>

      {searchOpen ? (
        <div className="nch-search" role="dialog" aria-modal="true" aria-label={t("search")} onClick={(e) => { if (e.target === e.currentTarget) setSearchOpen(false); }}>
          <div className="nch-search-panel">
            <div className="nch-search-row">
              <Icon d={P.search} size={20} />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("searchPh")}
                aria-label={t("search")}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setSearchOpen(false);
                  if (e.key === "Enter" && results[0]) window.location.href = results[0].href;
                }}
              />
              <button type="button" className="nch-circle nch-search-close" aria-label={t("close")} onClick={() => setSearchOpen(false)}><Icon d={P.close} size={18} /></button>
            </div>
            <ul className="nch-search-list">
              {results.length === 0 ? <li className="nch-search-empty">{t("noResults")}</li> : null}
              {results.map((r) => (
                <li key={r.label + r.href}>
                  <a href={r.href}><b>{r.label}</b>{r.sub ? <small>{r.sub}</small> : null}<Icon d={P.chevR} size={16} /></a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </div>
  );
}
