import { useRouterState } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n-context";
import { localeHref, stripLocalePrefix } from "@/lib/locale-path";
import type { Lang } from "@/lib/i18n";

type Link = { href: string; label: string };
type Block = { title: string; links: Link[] };

const PDF_TOOL_PAGES = /^\/pdf\/(compress|merge|crop|split)$/;
const PDF_GUIDE_PAGES = new Set(["/resurslar/pdf-sixisdirmak", "/resurslar/pdf-birlesdirmek", "/ru/resources/szhat-pdf", "/ru/resources/obedinit-pdf"]);

const PDF_LINKS: Record<Lang, Block> = {
  az: {
    title: "PDF alətləri və bələdçilər",
    links: [
      { href: "/pdf/compress", label: "PDF sıxışdırmaq — PDF sıx aləti" },
      { href: "/pdf/merge", label: "PDF birləşdirmək — PDF birləşdir aləti" },
      { href: "/pdf/crop", label: "PDF kəsmək — PDF kəs aləti" },
      { href: "/pdf/split", label: "PDF bölmək" },
      { href: "/resurslar/pdf-sixisdirmak", label: "PDF faylını necə sıxışdırmaq olar?" },
      { href: "/resurslar/pdf-birlesdirmek", label: "PDF fayllarını necə birləşdirmək olar?" },
      { href: "/articles/oflayn-pdf-redakte-birlesdirme-kesme", label: "Oflayn PDF redaktəsi, birləşdirmə və kəsmə" },
      { href: "/pdf", label: "Bütün PDF alətləri" },
      { href: "/apps/nibras-pdf", label: "Nibras PDF Android tətbiqi" },
    ],
  },
  en: {
    title: "PDF tools and guides",
    links: [
      { href: "/pdf/compress", label: "Compress PDF" },
      { href: "/pdf/merge", label: "Merge PDF" },
      { href: "/pdf/crop", label: "Crop PDF" },
      { href: "/pdf/split", label: "Split PDF" },
      { href: "/resurslar/pdf-sixisdirmak", label: "How to compress a PDF" },
      { href: "/resurslar/pdf-birlesdirmek", label: "How to merge PDF files" },
      { href: "/articles/oflayn-pdf-redakte-birlesdirme-kesme", label: "Offline PDF editing, merging and cropping" },
      { href: "/pdf", label: "All PDF tools" },
      { href: "/apps/nibras-pdf", label: "Nibras PDF Android app" },
    ],
  },
  tr: {
    title: "PDF araçları ve rehberler",
    links: [
      { href: "/pdf/compress", label: "PDF sıkıştırma" },
      { href: "/pdf/merge", label: "PDF birleştirme" },
      { href: "/pdf/crop", label: "PDF kırpma" },
      { href: "/pdf/split", label: "PDF bölme" },
      { href: "/resurslar/pdf-sixisdirmak", label: "PDF nasıl sıkıştırılır?" },
      { href: "/resurslar/pdf-birlesdirmek", label: "PDF dosyaları nasıl birleştirilir?" },
      { href: "/articles/oflayn-pdf-redakte-birlesdirme-kesme", label: "Çevrimdışı PDF düzenleme, birleştirme ve kırpma" },
      { href: "/pdf", label: "Tüm PDF araçları" },
      { href: "/apps/nibras-pdf", label: "Nibras PDF Android uygulaması" },
    ],
  },
  ar: {
    title: "أدوات PDF وأدلة",
    links: [
      { href: "/pdf/compress", label: "ضغط PDF" },
      { href: "/pdf/merge", label: "دمج PDF" },
      { href: "/pdf/crop", label: "قص PDF" },
      { href: "/pdf/split", label: "تقسيم PDF" },
      { href: "/resurslar/pdf-sixisdirmak", label: "كيف تضغط ملف PDF؟" },
      { href: "/resurslar/pdf-birlesdirmek", label: "كيف تدمج ملفات PDF؟" },
      { href: "/articles/oflayn-pdf-redakte-birlesdirme-kesme", label: "تحرير PDF ودمجه وقصّه دون إنترنت" },
      { href: "/pdf", label: "كل أدوات PDF" },
      { href: "/apps/nibras-pdf", label: "تطبيق Nibras PDF لأندرويد" },
    ],
  },
  ru: {
    title: "PDF-инструменты и руководства",
    links: [
      { href: "/pdf/compress", label: "Сжать PDF" },
      { href: "/pdf/merge", label: "Объединить PDF" },
      { href: "/pdf/crop", label: "Обрезать PDF" },
      { href: "/pdf/split", label: "Разделить PDF" },
      { href: "/ru/resources/szhat-pdf", label: "Как сжать PDF" },
      { href: "/ru/resources/obedinit-pdf", label: "Как объединить PDF" },
      { href: "/articles/oflayn-pdf-redakte-birlesdirme-kesme", label: "Офлайн-редактирование, объединение и обрезка PDF" },
      { href: "/pdf", label: "Все PDF-инструменты" },
      { href: "/apps/nibras-pdf", label: "Приложение Nibras PDF для Android" },
    ],
  },
};

const RU_TEXT_LINKS: Record<string, Block> = {
  "/tools/character-count": {
    title: "Похожие текстовые инструменты",
    links: [
      { href: "/ru/tools/word-count", label: "Счётчик слов: слова, символы без пробелов, строки" },
      { href: "/ru/schetchik-slov", label: "Подсчёт слов и время чтения" },
      { href: "/ru/tools/reading-time", label: "Время чтения" },
      { href: "/ru/tools/word-frequency", label: "Частота слов" },
      { href: "/ru/tools", label: "Все инструменты" },
    ],
  },
  "/tools/word-count": {
    title: "Похожие текстовые инструменты",
    links: [
      { href: "/ru/tools/character-count", label: "Счётчик символов: количество символов и лимит 160" },
      { href: "/ru/schetchik-slov", label: "Подсчёт слов и время чтения" },
      { href: "/ru/tools", label: "Все инструменты" },
    ],
  },
  "/soz-sayi": {
    title: "Похожие текстовые инструменты",
    links: [
      { href: "/ru/tools/character-count", label: "Счётчик символов: количество символов и лимит 160" },
      { href: "/ru/tools/word-count", label: "Счётчик слов" },
    ],
  },
};

/** Contextual internal links for PDF tools/guides and the Russian character counter cluster. */
export function ContextLinks() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { lang } = useI18n();
  const here = stripLocalePrefix(pathname).path.replace(/\/$/, "") || "/";
  let block: Block | null = null;
  if (PDF_TOOL_PAGES.test(here) || PDF_GUIDE_PAGES.has(here) || here === "/resources/szhat-pdf" || here === "/resources/obedinit-pdf") {
    block = PDF_LINKS[lang];
  } else if (lang === "ru" && RU_TEXT_LINKS[here]) {
    block = RU_TEXT_LINKS[here];
  }
  if (!block) return null;
  const self = pathname.replace(/\/$/, "");
  const links = block.links.filter((l) => localeHref(lang, l.href) !== self && l.href !== here);
  if (!links.length) return null;
  return (
    <div className="page-guide-wrap">
      <nav className="page-guide context-links" lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} aria-label={block.title}>
        <h2>{block.title}</h2>
        <ul className="lib-list">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href.startsWith("/ru/") ? l.href : localeHref(lang, l.href)}>{l.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
