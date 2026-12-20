import type { Lang } from "@/lib/i18n";
import { localeHref } from "@/lib/locale-path";

const PLAY = "https://play.google.com/store/apps/details?id=com.nibrasarabic.app";
const HUAWEI = "https://appgallery.huawei.com/app/C119178497";

const COPY: Record<Lang, { title: string; text: string; open: string }> = {
  az: {
    title: "Ərəb dilini Nibras Arabic ilə öyrənin",
    text: "704 feil keçmiş, indiki və əmr formaları ilə, 28 hərf üçün yazı məşqi, 186 dialoq ifadəsi və 4400 təkrar kartı. Oflayn işləyir, reklamsızdır.",
    open: "Tətbiqə bax",
  },
  en: {
    title: "Learn Arabic with Nibras Arabic",
    text: "704 verbs with past, present and imperative forms, writing practice for 28 letters, 186 dialogue phrases and 4,400 review cards. Works offline, no ads.",
    open: "View app",
  },
  tr: {
    title: "Arapçayı Nibras Arabic ile öğrenin",
    text: "Mazi, muzari ve emir biçimleriyle 704 fiil, 28 harf için yazı alıştırması, 186 diyalog ifadesi ve 4400 tekrar kartı. Çevrimdışı çalışır, reklamsızdır.",
    open: "Uygulamayı gör",
  },
  ar: {
    title: "تعلّم العربية مع Nibras Arabic",
    text: "704 أفعال بصيغ الماضي والمضارع والأمر، وتدريب على كتابة 28 حرفًا، و186 عبارة حوارية، و4400 بطاقة للمراجعة. يعمل دون إنترنت وبلا إعلانات.",
    open: "عرض التطبيق",
  },
  ru: {
    title: "Учите арабский с Nibras Arabic",
    text: "704 глагола в прошедшем, настоящем времени и повелительном наклонении, упражнения на написание 28 букв, 186 диалоговых фраз и 4400 карточек для повторения. Работает офлайн, без рекламы.",
    open: "Открыть приложение",
  },
};

/** Lightweight Nibras Arabic call-to-action for the Arabic learning resource pages. */
export function NibrasArabicCta({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  return (
    <aside className="na-cta" lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} aria-label="Nibras Arabic">
      <img className="na-cta-icon" src="/apps/nibras-arabic-v2.webp" alt="Nibras Arabic" width={56} height={56} loading="lazy" decoding="async" />
      <div className="na-cta-body">
        <p className="na-cta-title">{c.title}</p>
        <p className="na-cta-text">{c.text}</p>
        <div className="na-cta-links">
          <a className="na-cta-btn na-cta-primary" href={localeHref(lang, "/apps/nibras-arabic")}>{c.open}</a>
          <a className="na-cta-btn" href={PLAY} target="_blank" rel="noopener">Google Play</a>
          <a className="na-cta-btn" href={HUAWEI} target="_blank" rel="noopener">Huawei AppGallery</a>
        </div>
      </div>
    </aside>
  );
}
