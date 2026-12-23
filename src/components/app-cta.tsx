import type { Lang } from "@/lib/i18n";
import { localeHref } from "@/lib/locale-path";

type L = Record<Lang, string>;

export type AppCtaKind = "qr" | "mushafuk" | "arabic";

type Store = { href: string; label: L; external?: boolean };

const PLAY: L = { az: "Google Play", en: "Google Play", tr: "Google Play", ar: "Google Play", ru: "Google Play" };
const HUAWEI: L = { az: "Huawei AppGallery", en: "Huawei AppGallery", tr: "Huawei AppGallery", ar: "Huawei AppGallery", ru: "Huawei AppGallery" };
const PAGE: L = { az: "Tətbiq səhifəsi", en: "App page", tr: "Uygulama sayfası", ar: "صفحة التطبيق", ru: "Страница приложения" };

const APPS: Record<AppCtaKind, { icon: string; name: string; title: L; text: L; stores: Store[] }> = {
  qr: {
    icon: "/apps/nibras-qr-v2.jpg",
    name: "Nibras QR",
    title: {
      az: "QR kodları telefonda da yarat və oxu: Nibras QR",
      en: "Create and scan QR codes on your phone too: Nibras QR",
      tr: "QR kodları telefonunda da oluştur ve tara: Nibras QR",
      ar: "أنشئ رموز QR وامسحها على هاتفك أيضاً: Nibras QR",
      ru: "Создавайте и сканируйте QR-коды и на телефоне: Nibras QR",
    },
    text: {
      az: "Nibras QR Android tətbiqi link, Wi-Fi və vizit kartı QR kodlarını telefonda hazırlayır və skan edir.",
      en: "The Nibras QR Android app creates and scans link, Wi-Fi and contact-card QR codes on your phone.",
      tr: "Nibras QR Android uygulaması bağlantı, Wi-Fi ve kartvizit QR kodlarını telefonda oluşturur ve tarar.",
      ar: "تطبيق Nibras QR لأندرويد ينشئ رموز QR للروابط وWi-Fi وبطاقات العمل ويمسحها على هاتفك.",
      ru: "Android-приложение Nibras QR создаёт и сканирует QR-коды ссылок, Wi-Fi и визиток на телефоне.",
    },
    stores: [
      { href: "/apps/nibras-qr", label: PAGE },
      { href: "https://appgallery.huawei.com/app/C120002599", label: HUAWEI, external: true },
    ],
  },
  mushafuk: {
    icon: "/apps/mushafuk.jpg",
    name: "Mushafuk – Quran",
    title: {
      az: "Quranı telefonunda oxu: Mushafuk – Quran",
      en: "Read the Quran on your phone: Mushafuk – Quran",
      tr: "Kur'an'ı telefonunda oku: Mushafuk – Quran",
      ar: "اقرأ القرآن على هاتفك: مصحفك – Mushafuk",
      ru: "Читайте Коран на телефоне: Mushafuk – Quran",
    },
    text: {
      az: "Mushafuk – Quran Android tətbiqi ilə Quranı telefonunda oxu.",
      en: "Read the Quran on your phone with the Mushafuk – Quran Android app.",
      tr: "Mushafuk – Quran Android uygulamasıyla Kur'an'ı telefonunda oku.",
      ar: "اقرأ القرآن على هاتفك مع تطبيق مصحفك – Mushafuk لأندرويد.",
      ru: "Читайте Коран на телефоне в Android-приложении Mushafuk – Quran.",
    },
    stores: [
      { href: "https://play.google.com/store/apps/details?id=com.nibras.mushafuk", label: PLAY, external: true },
      { href: "https://appgallery.huawei.com/app/C119644671", label: HUAWEI, external: true },
      { href: "/apps/mushafuk", label: PAGE },
    ],
  },
  arabic: {
    icon: "/apps/nibras-arabic-v2.jpg",
    name: "Nibras Arabic",
    title: {
      az: "Ərəb dilini öyrən: Nibras Arabic",
      en: "Learn Arabic: Nibras Arabic",
      tr: "Arapça öğren: Nibras Arabic",
      ar: "تعلّم العربية: Nibras Arabic",
      ru: "Учите арабский: Nibras Arabic",
    },
    text: {
      az: "Nibras Arabic — əlifba, xətt məşqi, fellər, sözlər və dialoqlarla ərəb dili öyrədən pulsuz Android tətbiqi. Google Play-də 5.0★.",
      en: "Nibras Arabic is a free Android app for learning Arabic with the alphabet, handwriting practice, verbs, words and dialogues. Rated 5.0★ on Google Play.",
      tr: "Nibras Arabic; alfabe, el yazısı alıştırması, fiiller, kelimeler ve diyaloglarla Arapça öğreten ücretsiz bir Android uygulamasıdır. Google Play'de 5.0★.",
      ar: "Nibras Arabic تطبيق أندرويد مجاني لتعلّم العربية: الحروف وتدريب الخط والأفعال والكلمات والحوارات. تقييمه 5.0★ على Google Play.",
      ru: "Nibras Arabic — бесплатное Android-приложение для изучения арабского: алфавит, прописи, глаголы, слова и диалоги. Оценка 5.0★ в Google Play.",
    },
    stores: [
      { href: "https://play.google.com/store/apps/details?id=com.nibrasarabic.app", label: PLAY, external: true },
      { href: "https://appgallery.huawei.com/app/C119178497", label: HUAWEI, external: true },
      { href: "/apps/nibras-arabic", label: PAGE },
    ],
  },
};

/** App promo banner shown under a mini-tool. Only Nibras Arabic carries a rating (verified 5.0★). */
export function AppCta({ app, lang }: { app: AppCtaKind; lang: Lang }) {
  const a = APPS[app];
  return (
    <aside className="mt-8 flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:flex-row sm:items-center" data-testid={"app-cta-" + app} aria-label={a.name}>
      <img src={a.icon} alt={a.name} width={64} height={64} loading="lazy" className="size-14 shrink-0 rounded-2xl" />
      <div className="min-w-0 flex-1">
        <p className="font-semibold">{a.title[lang]}</p>
        <p className="mt-1 text-sm text-muted">{a.text[lang]}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {a.stores.map((s, i) => (
            <a
              key={s.href}
              href={s.external ? s.href : localeHref(lang, s.href)}
              {...(s.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={i === 0 ? "rounded-xl bg-[#2f6bff] px-3 py-2 text-sm font-semibold text-white" : "rounded-xl border border-white/15 px-3 py-2 text-sm hover:bg-white/10"}
            >
              {s.label[lang]}
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
}
