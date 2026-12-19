import { useEffect, useMemo, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { homePath, localeHref, stripLocalePrefix } from "@/lib/locale-path";
import { toolsPath } from "@/lib/tools";
import { THEME_KEY, applyTheme } from "@/lib/theme";
import { useI18n } from "@/lib/i18n-context";
import type { Lang } from "@/lib/i18n";
import { STUDIO_APPS } from "@/lib/apps";
import "./nibras-home.css";

type L = Record<Lang, string>;
const S = {
  search: { en: "Search", az: "Axtar", tr: "Ara", ar: "بحث", ru: "Поиск" },
  searchPh: { en: "Search apps, tools, categories…", az: "Tətbiq, alət, kateqoriya axtar…", tr: "Uygulama, araç, kategori ara…", ar: "ابحث عن تطبيقات وأدوات وفئات…", ru: "Поиск приложений, инструментов…" },
  noResults: { en: "No results", az: "Nəticə yoxdur", tr: "Sonuç yok", ar: "لا توجد نتائج", ru: "Ничего не найдено" },
  close: { en: "Close", az: "Bağla", tr: "Kapat", ar: "إغلاق", ru: "Закрыть" },
  theme: { en: "Toggle theme", az: "Temanı dəyiş", tr: "Temayı değiştir", ar: "تبديل المظهر", ru: "Сменить тему" },
  home: { en: "Home", az: "Ana səhifə", tr: "Ana sayfa", ar: "الرئيسية", ru: "Главная" },
  apps: { en: "Apps", az: "Tətbiqlər", tr: "Uygulamalar", ar: "التطبيقات", ru: "Приложения" },
  tools: { en: "Tools", az: "Alətlər", tr: "Araçlar", ar: "الأدوات", ru: "Инструменты" },
  about: { en: "About", az: "Haqqında", tr: "Hakkında", ar: "حول", ru: "О нас" },
  articles: { en: "Articles", az: "Məqalələr", tr: "Makaleler", ar: "المقالات", ru: "Статьи" },
} satisfies Record<string, L>;

function Icon({ d, size = 24, sw = 2 }: { d: string; size?: number; sw?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}
const P = {
  search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.35-4.35",
  chevR: "M9 6l6 6-6 6",
  close: "M6 6l12 12M18 6 6 18",
};

/** Shared light/dark state: dark unless the visitor explicitly saved "light" (same rule as the homepage). */
function useNchLight() {
  const [light, setLight] = useState(false);
  useEffect(() => {
    const read = () => {
      let saved: string | null = null;
      try { saved = localStorage.getItem(THEME_KEY); } catch { /* ignore */ }
      setLight(saved === "light");
    };
    read();
    const onStorage = () => read();
    window.addEventListener("storage", onStorage);
    window.addEventListener("nch-theme", onStorage);
    return () => { window.removeEventListener("storage", onStorage); window.removeEventListener("nch-theme", onStorage); };
  }, []);
  return light;
}

export function NibrasShellHeader() {
  const { lang } = useI18n();
  const t = (k: keyof typeof S) => S[k][lang] ?? S[k].en;
  const light = useNchLight();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => { if (searchOpen) inputRef.current?.focus(); }, [searchOpen]);

  const toggleTheme = () => {
    const next = light ? "dark" : "light";
    applyTheme(next);
    try { window.dispatchEvent(new Event("nch-theme")); } catch { /* ignore */ }
  };

  const index = useMemo(() => {
    const items: { label: string; href: string }[] = [];
    for (const a of STUDIO_APPS) items.push({ label: a.name, href: localeHref(lang, `/apps/${a.slug}`) });
    items.push({ label: "NibrasTube", href: localeHref(lang, "/NibrasTube") });
    const tools: [string, string][] = [
      [S.apps[lang], localeHref(lang, "/apps")],
      [S.tools[lang], toolsPath(lang)],
      ["Nibras AI", "/ai"],
      ["PDF", localeHref(lang, "/pdf")],
      ["Video", localeHref(lang, "/video")],
      ["Image", localeHref(lang, "/image")],
      ["QR", localeHref(lang, "/qr")],
      ["Audio", localeHref(lang, "/audio")],
      ["Planner", localeHref(lang, "/planner")],
      ["Studio", localeHref(lang, "/studio")],
      [S.articles[lang], lang === "az" ? "/articles" : `/${lang}/articles`],
      [S.about[lang], localeHref(lang, "/about")],
    ];
    for (const [n, h] of tools) items.push({ label: n, href: h });
    return items;
  }, [lang]);
  const q = query.trim().toLowerCase();
  const results = q ? index.filter((i) => i.label.toLowerCase().includes(q)) : index.slice(0, 8);

  return (
    <div className={"nch nch-chrome" + (light ? " is-light" : "")} dir={lang === "ar" ? "rtl" : "ltr"} lang={lang}>
      <div className="nch-shell nch-chrome-head">
        <header className="nch-head">
          <a href={homePath(lang)} className="nch-brand" aria-label="Nibras Code">
            <img src="/home/nb/logo.webp" alt="Nibras Code" width={32} height={31} className="nch-logo" />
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
      </div>
      {searchOpen ? (
        <div className="nch-search" role="dialog" aria-modal="true" aria-label={t("search")} onClick={(e) => { if (e.target === e.currentTarget) setSearchOpen(false); }}>
          <div className="nch-search-panel">
            <div className="nch-search-row">
              <Icon d={P.search} size={20} />
              <input ref={inputRef} value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t("searchPh")} aria-label={t("search")}
                onKeyDown={(e) => { if (e.key === "Escape") setSearchOpen(false); if (e.key === "Enter" && results[0]) window.location.href = results[0].href; }} />
              <button type="button" className="nch-circle nch-search-close" aria-label={t("close")} onClick={() => setSearchOpen(false)}><Icon d={P.close} size={18} /></button>
            </div>
            <ul className="nch-search-list">
              {results.length === 0 ? <li className="nch-search-empty">{t("noResults")}</li> : null}
              {results.map((r) => (
                <li key={r.label + r.href}><a href={r.href}><b>{r.label}</b><Icon d={P.chevR} size={16} /></a></li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function NibrasTabBar() {
  const { lang } = useI18n();
  const t = (k: keyof typeof S) => S[k][lang] ?? S[k].en;
  const light = useNchLight();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const bare = stripLocalePrefix(pathname).path;
  const active = bare === "/" ? "home" : bare === "/apps" || bare.startsWith("/apps/") || bare === "/NibrasTube" ? "apps" : bare === "/about" ? "about" : bare === "/tools" || bare.startsWith("/tools/") ? "tools" : "";
  const cls = (id: string) => "nch-tab" + (active === id ? " is-active" : "");
  return (
    <div className={"nch nch-chrome" + (light ? " is-light" : "")} dir={lang === "ar" ? "rtl" : "ltr"}>
      <nav className="nch-tabbar" aria-label="Main">
        <a href={homePath(lang)} className={cls("home")} aria-current={active === "home" ? "page" : undefined}>
          <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3.2 10.6 11.2 3.7a1.2 1.2 0 0 1 1.6 0l8 6.9c.5.4.2 1.2-.4 1.2H19v7.1a1.6 1.6 0 0 1-1.6 1.6h-3v-5.3a.9.9 0 0 0-.9-.9h-3a.9.9 0 0 0-.9.9v5.3h-3A1.6 1.6 0 0 1 5 18.9v-7.1H3.6c-.6 0-.9-.8-.4-1.2z" /></svg>
          <span>{t("home")}</span>
          {active === "home" ? <i className="nch-tab-ind" aria-hidden="true" /> : null}
        </a>
        <a href={localeHref(lang, "/apps")} className={cls("apps")} aria-current={active === "apps" ? "page" : undefined}>
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="2" /><rect x="13.5" y="3.5" width="7" height="7" rx="2" /><rect x="3.5" y="13.5" width="7" height="7" rx="2" /><rect x="13.5" y="13.5" width="7" height="7" rx="2" /></svg>
          <span>{t("apps")}</span>
          {active === "apps" ? <i className="nch-tab-ind" aria-hidden="true" /> : null}
        </a>
        <a href={toolsPath(lang)} className={cls("tools")} aria-current={active === "tools" ? "page" : undefined}>
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="7.5" width="18" height="12.5" rx="2.6" /><path d="M8.5 7.5V6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1.5M3 12.5h18M10.5 12.5v1.8h3v-1.8" /></svg>
          <span>{t("tools")}</span>
          {active === "tools" ? <i className="nch-tab-ind" aria-hidden="true" /> : null}
        </a>
        <a href={localeHref(lang, "/about")} className={cls("about")} aria-current={active === "about" ? "page" : undefined}>
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 11v5.5" /><circle cx="12" cy="7.8" r="0.6" fill="currentColor" /></svg>
          <span>{t("about")}</span>
          {active === "about" ? <i className="nch-tab-ind" aria-hidden="true" /> : null}
        </a>
      </nav>
    </div>
  );
}
