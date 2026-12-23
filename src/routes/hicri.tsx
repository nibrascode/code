import { useEffect, useMemo, useState } from "react";
import { createFileRoute, redirect } from "@tanstack/react-router";
import { localeHref } from "@/lib/locale-path";
import { readLang } from "@/lib/seo";
import type { Lang } from "@/lib/i18n";
import { useI18n } from "@/lib/i18n-context";
import { AppCta } from "@/components/app-cta";
import { NextLinks } from "@/components/next-links";

export const Route = createFileRoute("/hicri")({
  beforeLoad: ({ location }) => {
    const lang = readLang(location.searchStr);
    if (lang === "az") return;
    throw redirect({ href: localeHref(lang, "/hicri"), replace: true });
  },
  component: HijriPage,
});

const COPY: Record<Lang, { h1: string; lead: string; g2h: string; h2g: string; today: string; year: string; month: string; day: string; result: string; note: string; bad: string; todayH: string; todayG: string; copy: string; copied: string }> = {
  az: { h1: "Hicri ↔ Miladi tarix çevirici", lead: "Miladi tarixi Hicri təqvimə və Hicri tarixi Miladi təqvimə çevir. Pulsuz, brauzerdə.", g2h: "Miladi → Hicri", h2g: "Hicri → Miladi", today: "Bu gün", year: "İl", month: "Ay", day: "Gün", result: "Nəticə", note: "Ümmül-Qura hesablamasına əsaslanır; yerli rəsmi təqvimdən 1 gün fərqlənə bilər.", bad: "Tarix tapılmadı", todayH: "Bu gün Hicri tarixlə", todayG: "Miladi", copy: "Kopyala", copied: "Kopyalandı" },
  en: { h1: "Hijri ↔ Gregorian date converter", lead: "Convert a Gregorian date to the Hijri calendar and a Hijri date back to Gregorian. Free, in your browser.", g2h: "Gregorian → Hijri", h2g: "Hijri → Gregorian", today: "Today", year: "Year", month: "Month", day: "Day", result: "Result", note: "Based on the Umm al-Qura calculation; may differ by a day from a local official calendar.", bad: "Date not found", todayH: "Today in the Hijri calendar", todayG: "Gregorian", copy: "Copy", copied: "Copied" },
  tr: { h1: "Hicri ↔ Miladi tarih çevirici", lead: "Miladi tarihi Hicri takvime ve Hicri tarihi Miladi takvime çevir. Ücretsiz, tarayıcıda.", g2h: "Miladi → Hicri", h2g: "Hicri → Miladi", today: "Bugün", year: "Yıl", month: "Ay", day: "Gün", result: "Sonuç", note: "Ümmü'l-Kurâ hesabına dayanır; yerel resmî takvimden 1 gün farklı olabilir.", bad: "Tarih bulunamadı", todayH: "Bugünün Hicri tarihi", todayG: "Miladi", copy: "Kopyala", copied: "Kopyalandı" },
  ar: { h1: "محوّل التاريخ الهجري والميلادي", lead: "حوّل التاريخ الميلادي إلى الهجري والتاريخ الهجري إلى الميلادي. مجاناً وفي المتصفح.", g2h: "من الميلادي إلى الهجري", h2g: "من الهجري إلى الميلادي", today: "اليوم", year: "السنة", month: "الشهر", day: "اليوم", result: "النتيجة", note: "يعتمد على تقويم أم القرى؛ قد يختلف بيوم عن التقويم الرسمي المحلي.", bad: "لم يُعثر على التاريخ", todayH: "تاريخ اليوم بالهجري", todayG: "الميلادي", copy: "نسخ", copied: "تم النسخ" },
  ru: { h1: "Конвертер дат хиджры и григорианского календаря", lead: "Переведите григорианскую дату в календарь хиджры и дату хиджры обратно в григорианскую. Бесплатно, в браузере.", g2h: "Григорианская → Хиджра", h2g: "Хиджра → Григорианская", today: "Сегодня", year: "Год", month: "Месяц", day: "День", result: "Результат", note: "По расчёту Умм аль-Кура; может отличаться на день от местного официального календаря.", bad: "Дата не найдена", todayH: "Сегодня по хиджре", todayG: "Григорианская", copy: "Копировать", copied: "Скопировано" },
};
const CAL = "islamic-umalqura";
const partsOf = (d: Date) => {
  const p = new Intl.DateTimeFormat("en-u-ca-" + CAL, { year: "numeric", month: "numeric", day: "numeric", timeZone: "UTC" }).formatToParts(d);
  const g = (t: string) => parseInt(p.find((x) => x.type === t)?.value ?? "0", 10);
  return { y: g("year"), m: g("month"), d: g("day") };
};
/** Finds the Gregorian day whose Umm al-Qura date is y/m/d (search around an estimate). */
function hijriToDate(y: number, m: number, d: number): Date | null {
  const est = Date.UTC(622, 6, 16) + ((y - 1) * 354.367 + (m - 1) * 29.53 + (d - 1)) * 864e5;
  for (let off = -40; off <= 40; off++) {
    const t = new Date(est + off * 864e5);
    const p = partsOf(t);
    if (p.y === y && p.m === m && p.d === d) return t;
  }
  return null;
}
/** The visitor's local calendar day, as a UTC-midnight Date (so UTC formatting keeps the same day). */
function localToday(): Date {
  const n = new Date();
  return new Date(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()));
}
const iso = (d: Date) => d.toISOString().slice(0, 10);
// Names are written out by hand: some browsers ship no Azerbaijani locale data and would
// fall back to English, which also breaks hydration of the server-rendered text.
const H_MONTHS: Record<Lang, string[]> = {
  az: ["Məhərrəm", "Səfər", "Rəbiüləvvəl", "Rəbiülaxır", "Cəmadiyələvvəl", "Cəmadiyəlaxır", "Rəcəb", "Şaban", "Ramazan", "Şəvval", "Zilqədə", "Zilhiccə"],
  en: ["Muharram", "Safar", "Rabi al-Awwal", "Rabi al-Thani", "Jumada al-Ula", "Jumada al-Akhirah", "Rajab", "Shaban", "Ramadan", "Shawwal", "Dhu al-Qadah", "Dhu al-Hijjah"],
  tr: ["Muharrem", "Safer", "Rebiülevvel", "Rebiülahir", "Cemaziyelevvel", "Cemaziyelahir", "Recep", "Şaban", "Ramazan", "Şevval", "Zilkade", "Zilhicce"],
  ar: ["محرم", "صفر", "ربيع الأول", "ربيع الآخر", "جمادى الأولى", "جمادى الآخرة", "رجب", "شعبان", "رمضان", "شوال", "ذو القعدة", "ذو الحجة"],
  ru: ["мухаррам", "сафар", "раби аль-авваль", "раби ас-сани", "джумада аль-уля", "джумада ас-сани", "раджаб", "шаабан", "рамадан", "шавваль", "зуль-каада", "зуль-хиджа"],
};
const G_MONTHS: Record<Lang, string[]> = {
  az: ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avqust", "sentyabr", "oktyabr", "noyabr", "dekabr"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  tr: ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"],
  ar: ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"],
  ru: ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"],
};
const WEEKDAYS: Record<Lang, string[]> = {
  az: ["bazar", "bazar ertəsi", "çərşənbə axşamı", "çərşənbə", "cümə axşamı", "cümə", "şənbə"],
  en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  tr: ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"],
  ar: ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"],
  ru: ["воскресенье", "понедельник", "вторник", "среда", "четверг", "пятница", "суббота"],
};
function fmtHijri(lang: Lang, d: Date) {
  const h = partsOf(d);
  const w = WEEKDAYS[lang][d.getUTCDay()];
  const m = H_MONTHS[lang][h.m - 1];
  if (lang === "en") return `${w}, ${m} ${h.d}, ${h.y} AH`;
  if (lang === "ar") return `${w}، ${h.d} ${m} ${h.y} هـ`;
  if (lang === "ru") return `${w}, ${h.d} ${m} ${h.y} г. х.`;
  if (lang === "tr") return `${h.d} ${m} ${h.y} ${w}`;
  return `${h.d} ${m} ${h.y}, ${w}`;
}
function fmtGregorian(lang: Lang, d: Date) {
  const w = WEEKDAYS[lang][d.getUTCDay()];
  const m = G_MONTHS[lang][d.getUTCMonth()];
  const day = d.getUTCDate();
  const y = d.getUTCFullYear();
  if (lang === "en") return `${w}, ${m} ${day}, ${y}`;
  if (lang === "ar") return `${w}، ${day} ${m} ${y}`;
  if (lang === "ru") return `${w}, ${day} ${m} ${y} г.`;
  if (lang === "tr") return `${day} ${m} ${y} ${w}`;
  return `${day} ${m} ${y}, ${w}`;
}

export function HijriPage() {
  const { lang } = useI18n();
  const c = COPY[lang] ?? COPY.en;
  // Start from the UTC day for identical server/client HTML, then switch to the visitor's local day.
  const [today, setToday] = useState(() => new Date(new Date().toISOString().slice(0, 10) + "T00:00:00Z"));
  useEffect(() => setToday(localToday()), []);
  const todayIso = iso(today);
  const [g, setG] = useState<string | null>(null);
  const gVal = g ?? todayIso;
  const th = partsOf(today);
  const [hState, setH] = useState<{ y: number; m: number; d: number } | null>(null);
  const h = hState ?? th;
  const [copied, setCopied] = useState<"g" | "h" | null>(null);
  const fmtH = (d: Date) => fmtHijri(lang, d);
  const fmtG = (d: Date) => fmtGregorian(lang, d);
  const gRes = useMemo(() => { const d = new Date(gVal + "T00:00:00Z"); return isNaN(+d) ? c.bad : fmtH(d); }, [gVal, lang]);
  const hRes = useMemo(() => { const d = hijriToDate(h.y, h.m, h.d); return d ? fmtG(d) : c.bad; }, [h, lang]);
  const months = H_MONTHS[lang];
  const copyText = async (text: string, which: "g" | "h") => {
    try { await navigator.clipboard.writeText(text); setCopied(which); setTimeout(() => setCopied(null), 1500); } catch { /* clipboard unavailable */ }
  };
  const box = "rounded-2xl border border-white/10 bg-white/[0.03] p-4 space-y-3";
  const inp = "rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm";
  const copyBtn = "rounded-xl border border-white/15 px-3 py-1.5 text-xs hover:bg-white/10";
  return (
    <main className="files-page mx-auto w-full max-w-3xl px-4 pt-28 pb-16 md:px-6" dir={lang === "ar" ? "rtl" : "ltr"}>
      <h1 className="font-display text-2xl font-bold tracking-tight md:text-3xl">{c.h1}</h1>
      <p className="mt-1 mb-6 text-sm text-muted">{c.lead}</p>
      <section className="mb-4 rounded-2xl border border-[#2f6bff]/40 bg-[#2f6bff]/10 p-4" aria-live="polite">
        <p className="text-xs uppercase tracking-wide text-muted">{c.todayH}</p>
        <p className="mt-1 font-display text-xl font-bold md:text-2xl" data-testid="hijri-today">{fmtH(today)}</p>
        <p className="mt-1 text-sm text-muted">{c.todayG}: {fmtG(today)}</p>
      </section>
      <section className={box + " mb-4"}>
        <h2 className="font-semibold">{c.g2h}</h2>
        <div className="flex flex-wrap gap-2"><input type="date" aria-label={c.g2h} className={inp} value={gVal} onChange={(e) => setG(e.target.value)} />
          <button type="button" className={inp} onClick={() => setG(todayIso)}>{c.today}</button></div>
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-lg" data-testid="hijri-out">{gRes}</p>
          <button type="button" className={copyBtn} onClick={() => copyText(gRes, "g")}>{copied === "g" ? c.copied : c.copy}</button>
        </div>
      </section>
      <section className={box}>
        <h2 className="font-semibold">{c.h2g}</h2>
        <div className="flex flex-wrap gap-2 text-sm">
          <label className="grid gap-1">{c.day}<input type="number" min={1} max={30} className={inp + " w-20"} value={h.d} onChange={(e) => setH({ ...h, d: +e.target.value })} /></label>
          <label className="grid gap-1">{c.month}<select className={inp} value={h.m} onChange={(e) => setH({ ...h, m: +e.target.value })}>{months.map((n, i) => <option key={i} value={i + 1}>{i + 1}. {n}</option>)}</select></label>
          <label className="grid gap-1">{c.year}<input type="number" min={1300} max={1600} className={inp + " w-24"} value={h.y} onChange={(e) => setH({ ...h, y: +e.target.value })} /></label>
          <button type="button" className={inp + " self-end"} onClick={() => setH(th)}>{c.today}</button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-lg" data-testid="gregorian-out">{hRes}</p>
          <button type="button" className={copyBtn} onClick={() => copyText(hRes, "h")}>{copied === "h" ? c.copied : c.copy}</button>
        </div>
      </section>
      <p className="mt-4 mb-6 text-xs text-subtle">{c.note}</p>
      <NextLinks
        links={[
          { href: "/qr", label: { az: "QR kod generatoru", en: "QR code generator", tr: "QR kod oluşturucu", ar: "مولّد رموز QR", ru: "Генератор QR-кодов" } },
          { href: "/teshkil", label: { az: "Ərəb hərəkələrini sil", en: "Remove Arabic tashkeel", tr: "Arapça hareke sil", ar: "إزالة التشكيل", ru: "Удалить огласовки" } },
          { href: "/soz-sayi", label: { az: "Söz sayı", en: "Word count", tr: "Kelime sayısı", ar: "عدد الكلمات", ru: "Количество слов" } },
        ]}
      />
      <AppCta app="mushafuk" lang={lang} />
    </main>
  );
}
