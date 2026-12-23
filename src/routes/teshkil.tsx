import { useMemo, useState } from "react";
import { createFileRoute, redirect } from "@tanstack/react-router";
import { localeHref } from "@/lib/locale-path";
import { readLang } from "@/lib/seo";
import type { Lang } from "@/lib/i18n";
import { useI18n } from "@/lib/i18n-context";
import { AppCta } from "@/components/app-cta";
import { NextLinks } from "@/components/next-links";

export const Route = createFileRoute("/teshkil")({
  beforeLoad: ({ location }) => {
    const lang = readLang(location.searchStr);
    if (lang === "az") return;
    throw redirect({ href: localeHref(lang, "/teshkil"), replace: true });
  },
  component: TashkeelPage,
});

type Copy = {
  h1: string; lead: string; placeholder: string; tashkeel: string; tatweel: string; alef: string; ya: string; digits: string;
  result: string; copy: string; copied: string; clear: string; sample: string; removed: string;
  words: string; chars: string; nospace: string; arabic: string; marks: string; privacy: string;
};

const COPY: Record<Lang, Copy> = {
  az: { h1: "Ərəb hərəkələrini (təşkil) sil və mətni analiz et", lead: "Ərəb mətnindən hərəkələri (fəthə, kəsrə, dammə, şadda, sükun, tənvin) və tətvili bir kliklə sil, əlif və ya hərflərini normallaşdır. Pulsuz, mətn brauzerdən çıxmır.", placeholder: "Ərəb mətnini bura yapışdırın və ya yazın…", tashkeel: "Hərəkələri sil", tatweel: "Tətvili (ـ) sil", alef: "Əlifləri normallaşdır (أ إ آ ٱ → ا)", ya: "Ya hərfini normallaşdır (ى → ي)", digits: "Rəqəmləri Qərb rəqəmlərinə çevir (١٢٣ → 123)", result: "Nəticə", copy: "Kopyala", copied: "Kopyalandı", clear: "Təmizlə", sample: "Nümunə", removed: "Silinən işarələr", words: "Söz", chars: "Simvol", nospace: "Boşluqsuz simvol", arabic: "Ərəb hərfi", marks: "Hərəkə", privacy: "Bütün əməliyyatlar brauzerinizdə aparılır; mətn heç bir serverə göndərilmir." },
  en: { h1: "Arabic tashkeel (diacritics) remover & text analyzer", lead: "Remove harakat/tashkeel (fatha, kasra, damma, shadda, sukun, tanween) and tatweel from Arabic text in one click, and normalize alef and ya. Free, the text stays in your browser.", placeholder: "Paste or type Arabic text here…", tashkeel: "Remove tashkeel", tatweel: "Remove tatweel (ـ)", alef: "Normalize alef (أ إ آ ٱ → ا)", ya: "Normalize ya (ى → ي)", digits: "Convert digits to Western digits (١٢٣ → 123)", result: "Result", copy: "Copy", copied: "Copied", clear: "Clear", sample: "Sample", removed: "Marks removed", words: "Words", chars: "Characters", nospace: "Characters (no spaces)", arabic: "Arabic letters", marks: "Diacritics", privacy: "Everything runs in your browser; the text is never sent to a server." },
  tr: { h1: "Arapça hareke (teşkil) silici ve metin analizi", lead: "Arapça metinden harekeleri (fetha, kesra, damme, şedde, sükun, tenvin) ve tatvili tek tıkla sil, elif ve ye harflerini normalleştir. Ücretsiz, metin tarayıcıdan çıkmaz.", placeholder: "Arapça metni buraya yapıştırın veya yazın…", tashkeel: "Harekeleri sil", tatweel: "Tatvili (ـ) sil", alef: "Elifleri normalleştir (أ إ آ ٱ → ا)", ya: "Ye harfini normalleştir (ى → ي)", digits: "Rakamları Batı rakamlarına çevir (١٢٣ → 123)", result: "Sonuç", copy: "Kopyala", copied: "Kopyalandı", clear: "Temizle", sample: "Örnek", removed: "Silinen işaretler", words: "Kelime", chars: "Karakter", nospace: "Boşluksuz karakter", arabic: "Arapça harf", marks: "Hareke", privacy: "Tüm işlemler tarayıcınızda yapılır; metin hiçbir sunucuya gönderilmez." },
  ar: { h1: "إزالة التشكيل من النص العربي وتحليل النص", lead: "احذف الحركات (الفتحة والكسرة والضمة والشدة والسكون والتنوين) والتطويل من النص العربي بنقرة واحدة، ووحّد الألف والياء. مجاناً، والنص يبقى في متصفحك.", placeholder: "الصق النص العربي أو اكتبه هنا…", tashkeel: "إزالة التشكيل", tatweel: "إزالة التطويل (ـ)", alef: "توحيد الألف (أ إ آ ٱ ← ا)", ya: "توحيد الياء (ى ← ي)", digits: "تحويل الأرقام إلى أرقام غربية (١٢٣ ← 123)", result: "النتيجة", copy: "نسخ", copied: "تم النسخ", clear: "مسح", sample: "مثال", removed: "العلامات المحذوفة", words: "كلمة", chars: "حرف (رمز)", nospace: "رمز بلا فراغ", arabic: "حرف عربي", marks: "حركة", privacy: "تتم كل العمليات في متصفحك، ولا يُرسل النص إلى أي خادم." },
  ru: { h1: "Удаление огласовок (ташкиль) из арабского текста и анализ текста", lead: "Удалите огласовки (фатха, кясра, дамма, шадда, сукун, танвин) и татвиль из арабского текста одним нажатием, нормализуйте алиф и йа. Бесплатно, текст остаётся в браузере.", placeholder: "Вставьте или введите арабский текст…", tashkeel: "Удалить огласовки", tatweel: "Удалить татвиль (ـ)", alef: "Нормализовать алиф (أ إ آ ٱ → ا)", ya: "Нормализовать йа (ى → ي)", digits: "Перевести цифры в западные (١٢٣ → 123)", result: "Результат", copy: "Копировать", copied: "Скопировано", clear: "Очистить", sample: "Пример", removed: "Удалено знаков", words: "Слова", chars: "Символы", nospace: "Символы без пробелов", arabic: "Арабские буквы", marks: "Огласовки", privacy: "Все операции выполняются в вашем браузере; текст не отправляется на сервер." },
};

const SAMPLE = "بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ. اَلْعِلْمُ نُـــورٌ، وَالْجَهْلُ ظَلَامٌ. قَرَأْتُ ١٢ كِتَاباً عَلَى مَكْتَبَتِي.";

// Harakat / tashkeel, superscript alef, Quranic annotation signs and extended Arabic marks.
const TASHKEEL = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E8\u06EA-\u06ED\u08D3-\u08E1\u08E3-\u08FF]/gu;
const TATWEEL = /\u0640/gu;
const ARABIC_LETTERS = /[\u0621-\u063A\u0641-\u064A\u066E-\u06D3\u06FA-\u06FC\u0750-\u077F\u08A0-\u08C9]/gu;

type Opts = { tashkeel: boolean; tatweel: boolean; alef: boolean; ya: boolean; digits: boolean };

export function cleanArabic(text: string, o: Opts) {
  let out = text.normalize("NFC");
  const before = Array.from(out).length;
  if (o.tashkeel) out = out.replace(TASHKEEL, "");
  if (o.tatweel) out = out.replace(TATWEEL, "");
  const removed = before - Array.from(out).length;
  if (o.alef) out = out.replace(/[\u0623\u0625\u0622\u0671]/gu, "\u0627");
  if (o.ya) out = out.replace(/\u0649/gu, "\u064A");
  if (o.digits) out = out.replace(/[\u0660-\u0669]/gu, (d) => String(d.charCodeAt(0) - 0x0660)).replace(/[\u06F0-\u06F9]/gu, (d) => String(d.charCodeAt(0) - 0x06f0));
  return { out, removed };
}

function stats(text: string) {
  return {
    words: text.trim() ? text.trim().split(/\s+/).length : 0,
    chars: Array.from(text).length,
    nospace: Array.from(text.replace(/\s/g, "")).length,
    arabic: text.match(ARABIC_LETTERS)?.length ?? 0,
    marks: text.match(TASHKEEL)?.length ?? 0,
  };
}

export function TashkeelPage() {
  const { lang } = useI18n();
  const c = COPY[lang] ?? COPY.en;
  const [text, setText] = useState("");
  const [opts, setOpts] = useState<Opts>({ tashkeel: true, tatweel: true, alef: false, ya: false, digits: false });
  const [copied, setCopied] = useState(false);
  const { out, removed } = useMemo(() => cleanArabic(text, opts), [text, opts]);
  const s = useMemo(() => stats(out), [out]);
  const copy = async () => {
    try { await navigator.clipboard.writeText(out); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch { /* clipboard unavailable */ }
  };
  const inp = "rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm";
  const btn = "rounded-xl border border-white/15 px-3 py-2 text-sm hover:bg-white/10 disabled:opacity-40";
  const toggle = (k: keyof Opts, label: string) => (
    <label key={k} className="flex cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-sm">
      <input type="checkbox" checked={opts[k]} onChange={(e) => setOpts({ ...opts, [k]: e.target.checked })} className="size-4 accent-[#2f6bff]" />
      <span>{label}</span>
    </label>
  );
  const cells = [
    [c.words, s.words],
    [c.chars, s.chars],
    [c.nospace, s.nospace],
    [c.arabic, s.arabic],
    [c.marks, s.marks],
    [c.removed, removed],
  ] as const;
  return (
    <main className="files-page mx-auto w-full max-w-3xl px-4 pt-28 pb-16 md:px-6" dir={lang === "ar" ? "rtl" : "ltr"}>
      <header className="mb-6">
        <h1 className="font-display text-2xl font-bold tracking-tight md:text-3xl">{c.h1}</h1>
        <p className="mt-1 text-sm text-muted">{c.lead}</p>
      </header>
      <textarea
        dir="auto"
        lang="ar"
        aria-label={c.h1}
        data-testid="tashkeel-input"
        className="mb-3 min-h-40 w-full rounded-2xl border border-white/15 bg-white/5 p-4 text-base leading-loose"
        placeholder={c.placeholder}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="mb-4 grid gap-2 sm:grid-cols-2">
        {toggle("tashkeel", c.tashkeel)}
        {toggle("tatweel", c.tatweel)}
        {toggle("alef", c.alef)}
        {toggle("ya", c.ya)}
        {toggle("digits", c.digits)}
      </div>
      <div className="mb-3 flex flex-wrap gap-2">
        <button type="button" className={btn} onClick={() => setText(SAMPLE)}>{c.sample}</button>
        <button type="button" className={btn} onClick={() => setText("")} disabled={!text}>{c.clear}</button>
      </div>
      <section className="mb-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{c.result}</h2>
          <button type="button" data-testid="tashkeel-copy" className="rounded-xl bg-[#2f6bff] px-4 py-2 text-sm font-semibold text-white disabled:opacity-40" onClick={copy} disabled={!out}>
            {copied ? c.copied : c.copy}
          </button>
        </div>
        <textarea dir="auto" lang="ar" readOnly aria-label={c.result} data-testid="tashkeel-output" className={inp + " min-h-32 w-full p-3 text-base leading-loose"} value={out} />
      </section>
      <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {cells.map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-white/10 bg-white/5 px-3 py-4 text-center">
            <div className="font-display text-2xl font-bold">{value}</div>
            <div className="mt-1 text-xs text-muted">{label}</div>
          </div>
        ))}
      </div>
      <p className="mb-6 text-xs text-subtle">{c.privacy}</p>
      <NextLinks
        links={[
          { href: "/hicri", label: { az: "Hicri tarix çevirici", en: "Hijri date converter", tr: "Hicri tarih çevirici", ar: "محوّل التاريخ الهجري", ru: "Конвертер дат хиджры" } },
          { href: "/soz-sayi", label: { az: "Söz sayı", en: "Word count", tr: "Kelime sayısı", ar: "عدد الكلمات", ru: "Количество слов" } },
          { href: "/qr", label: { az: "QR kod generatoru", en: "QR code generator", tr: "QR kod oluşturucu", ar: "مولّد رموز QR", ru: "Генератор QR-кодов" } },
        ]}
      />
      <AppCta app="arabic" lang={lang} />
    </main>
  );
}
