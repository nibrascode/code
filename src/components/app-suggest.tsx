import { useRouterState } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n-context";
import { localeHref, stripLocalePrefix } from "@/lib/locale-path";

const CARDS = [
  { slug: "mushafuk", name: "Mushafuk – Quran", icon: "/apps/mushafuk.webp" },
  { slug: "nibras-tercume", name: "Quran Tərcümə", icon: "/apps/nibras-tercume-v2.webp" },
  { slug: "nibras-arabic", name: "Nibras Arabic", icon: "/apps/nibras-arabic-v2.webp" },
  { slug: "nibras-pdf", name: "Nibras PDF", icon: "/apps/nibras-pdf.webp" },
  { slug: "nibras-docs", name: "Nibras Docs", icon: "/apps/nibras-docs.webp" },
  { slug: "nibras-plans", name: "Nibras Plans", icon: "/apps/nibras-plans.webp" },
  { slug: "nibras-note", name: "Nibras Note", icon: "/apps/nibras-note.webp" },
  { slug: "nibras-nova", name: "Nibras Nova Browser", icon: "/apps/nibras-nova.webp" },
  { slug: "nibras-scan", name: "Nibras Scan", icon: "/apps/nibras-scan.webp" },
  { slug: "nibras-terminal", name: "Nibras Terminal Linux", icon: "/apps/nibras-terminal.webp" },
] as const;

const LABEL = {
  az: "Tövsiyə",
  en: "Suggested",
  tr: "Öneri",
  ar: "اقتراح",
  ru: "Рекомендуем",
} as const;

export function AppSuggest() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const { lang } = useI18n();
  const here = stripLocalePrefix(pathname).path;
  if (pathname.startsWith("/nx-studio")) return null;
  // Mövzuya uyğun tövsiyə: PDF/sənəd/şəkil səhifələrində Nibras PDF, ərəb dili səhifələrində Nibras Arabic.
  const PDF_CTX = /^\/(pdf|resurslar\/pdf|resources\/pdf|guides\/pdf|image|erase|scan|faq\/nibras-pdf|nece\/.*pdf|movzu\/.*pdf)/;
  // Ərəb dili öyrənmə səhifələri (/resources/ereb-dili*, /movzu|topics|konular|mawadi|temy ərəb dili başlanğıcı).
  const ARABIC_CTX = /^\/(?:resources\/ereb-dili(?:\/|$)|(movzu\/ereb-dili|topics\/where-start-learning-arabic|konular\/arapca|mawadi\/mn-ayn-tbda|temy\/chego-nachat-izuchat-arabskiy))/;
  const preferred = ARABIC_CTX.test(here) ? "nibras-arabic" : PDF_CTX.test(here) || /pdf/i.test(here) ? "nibras-pdf" : null;
  const pool = preferred ? [...CARDS].sort((a, b) => (a.slug === preferred ? -1 : b.slug === preferred ? 1 : 0)) : CARDS;
  const card = pool.find((item) => !here.startsWith(`/apps/${item.slug}`));
  if (!card) return null;

  return (
    <aside className="app-suggest">
      <a href={localeHref(lang, `/apps/${card.slug}`)}>
        <img src={card.icon} alt="" width={34} height={34} loading="lazy" decoding="async" />
        <b>{card.name}</b>{" "}
        <small>{LABEL[lang]}</small>{" "}
        <svg className="suggest-bot" viewBox="0 0 16 18" aria-hidden="true">
          <circle cx="8" cy="1.15" r="1.05" fill="#c9b6ff" />
          <path d="M8 2.1v2.2" stroke="#9fd6ff" strokeWidth="1" strokeLinecap="round" />
          <rect x="3.1" y="4.4" width="9.8" height="8.6" rx="3" fill="#e7eefc" />
          <rect x="5.1" y="7.1" width="5.8" height="1.35" rx="0.65" fill="#8ea6cc" />
          <rect x="4.15" y="12.7" width="2.5" height="2.55" rx="0.8" fill="#c5d2ea" />
          <rect x="9.35" y="12.7" width="2.5" height="2.55" rx="0.8" fill="#c5d2ea" />
        </svg>
      </a>
    </aside>
  );
}
