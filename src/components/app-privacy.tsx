import { ShieldCheck } from "lucide-react";
import { InfoCard, InfoCards } from "@/components/info-card";

/** Numbered heading + following paragraphs = one card; unnumbered paragraphs each get their own card. */
export function groupPolicy(paragraphs: readonly string[]) {
  const out: { title?: string; body: string[] }[] = [];
  let cur: { title?: string; body: string[] } | null = null;
  for (const p of paragraphs) {
    if (/^\d+\.\s/.test(p)) {
      cur = { title: p, body: [] };
      out.push(cur);
    } else if (cur) cur.body.push(p);
    else out.push({ body: [p] });
  }
  return out;
}
import { ARABIC_PRIVACY } from "@/lib/arabic-privacy";
import { DOCS_PRIVACY } from "@/lib/docs-privacy";
import { PDF_PRIVACY } from "@/lib/pdf-privacy";
import { SCAN_PRIVACY } from "@/lib/scan-privacy";
import { NOTE_PRIVACY } from "@/lib/note-privacy";
import { NOVA_PRIVACY } from "@/lib/nova-privacy";
import { PLANS_PRIVACY } from "@/lib/plans-privacy";
import { QR_PRIVACY } from "@/lib/qr-privacy";
import { SYSTEMX_PRIVACY } from "@/lib/systemx-privacy";
import { MUSHAFUK_PRIVACY } from "@/lib/mushafuk-privacy";
import { TERMINAL_PRIVACY } from "@/lib/terminal-privacy";
import type { Lang } from "@/lib/i18n";
import type { StudioPrivacyRow } from "@/lib/studio";
import { useI18n } from "@/lib/i18n-context";
import { localeHref } from "@/lib/locale-path";

function RichText({ text }: { text: string }) {
  const parts = text.split(/(nibrascode@gmail\.com|nibrascode\.com)/gi);
  return (
    <>
      {parts.map((part, index) => {
        const lower = part.toLowerCase();
        if (lower === "nibrascode@gmail.com") {
          return (
            <a key={index} href="mailto:nibrascode@gmail.com">
              {part}
            </a>
          );
        }
        if (lower === "nibrascode.com") {
          return (
            <a key={index} href="https://nibrascode.com">
              {part}
            </a>
          );
        }
        return <span key={index}>{part}</span>;
      })}
    </>
  );
}

const NAMES: Record<string, string> = {
  "nibras-arabic": "Nibras Arabic",
  "nibras-pdf": "Nibras PDF",
  "nibras-qr": "Nibras QR",
  "nibras-scan": "Nibras Scan",
  "nibras-media-converter": "Nibras Media Converter",
  "nibras-formulas": "Nibras Formulas & Calculator",
  "nibras-mind": "Nibras Mind",
  arbaun: "الأربعون",
  "nibras-tercume": "Quran Tərcümə",
  "nibras-system-x": "Nibras System X",
  "nibras-note": "Nibras Note",
  "nibras-nova": "Nibras Nova Browser",
  "nibras-docs": "Nibras Docs",
  "nibras-plans": "Nibras Plans",
  mushafuk: "Mushafuk – Quran",
  "nibras-terminal": "Nibras Terminal Linux",
};

type Policy = { title: string; updated: string; paragraphs: string[] };

function pending(name: string): Record<Lang, Policy> {
  return {
    az: {
      title: `Məxfilik siyasəti — ${name}`,
      updated: "Tətbiq hələ çıxmayıb",
      paragraphs: [
        `${name} hələ istifadəyə verilməyib. Tam məxfilik siyasəti tətbiq çıxanda bu səhifədə dərc olunacaq.`,
        "O vaxta qədər hesab, reklam izləyicisi və ya ödəniş məlumatı toplanmır, çünki tətbiqin özü hələ yoxdur.",
        "Sualınız varsa, nibrascode@gmail.com ünvanına yazın.",
      ],
    },
    en: {
      title: `Privacy policy — ${name}`,
      updated: "The app is not released yet",
      paragraphs: [
        `${name} is not available yet. The full privacy policy will be published on this page when the app is released.`,
        "Until then there is no account, ad tracking, or payment data, because the app itself does not exist yet.",
        "If you have a question, write to nibrascode@gmail.com.",
      ],
    },
    tr: {
      title: `Gizlilik politikası — ${name}`,
      updated: "Uygulama henüz çıkmadı",
      paragraphs: [
        `${name} henüz kullanıma açılmadı. Tam gizlilik politikası uygulama çıkınca bu sayfada yayımlanacak.`,
        "O zamana kadar hesap, reklam izleyici veya ödeme bilgisi toplanmaz, çünkü uygulamanın kendisi henüz yok.",
        "Sorunuz varsa nibrascode@gmail.com adresine yazın.",
      ],
    },
    ar: {
      title: `سياسة الخصوصية — ${name}`,
      updated: "التطبيق لم يصدر بعد",
      paragraphs: [
        `${name} غير متاح بعد. تُنشر سياسة الخصوصية الكاملة في هذه الصفحة عند إصدار التطبيق.`,
        "إلى ذلك الحين لا يُجمع حساب ولا تتبّع إعلانات ولا بيانات دفع، لأن التطبيق نفسه غير موجود بعد.",
        "إن كان لديك سؤال، اكتب إلى nibrascode@gmail.com.",
      ],
    },
    ru: {
      title: `Политика конфиденциальности — ${name}`,
      updated: "Приложение ещё не вышло",
      paragraphs: [
        `${name} ещё не доступен. Полная политика будет опубликована на этой странице, когда приложение выйдет.`,
        "До тех пор нет аккаунта, рекламного отслеживания и платёжных данных, потому что самого приложения ещё нет.",
        "Если есть вопрос, напишите на nibrascode@gmail.com.",
      ],
    },
  };
}

const PENDING: Record<string, Record<Lang, Policy>> = {
  "nibras-plans": pending("Nibras Plans"),
};

type PolicyTable = Partial<Record<Lang, { title: string; updated: string; paragraphs: readonly string[] }>>;

function pickPolicy(table: PolicyTable | undefined, lang: Lang): Policy | undefined {
  const row = table?.[lang] ?? table?.en;
  if (!row) return undefined;
  return { title: row.title, updated: row.updated, paragraphs: [...row.paragraphs] };
}

export function AppPrivacyView({ slug, rows }: { slug: string; rows: StudioPrivacyRow[] }) {
  const { lang } = useI18n();
  // Nibras PDF / QR / Docs ship policy with the code so the page always matches
  // the released app; studio rows apply to other apps.
  const codePolicy = slug === "nibras-pdf" || slug === "nibras-qr" || slug === "nibras-docs" || slug === "nibras-scan" || slug === "nibras-note" || slug === "nibras-nova" || slug === "nibras-plans" || slug === "mushafuk" || slug === "nibras-terminal" || slug === "nibras-system-x";
  const live = codePolicy ? undefined : rows.find((row) => row.slug === slug && row.lang === lang);
  const bundled: Record<string, PolicyTable> = {
    "nibras-pdf": PDF_PRIVACY,
    "nibras-scan": SCAN_PRIVACY,
    "nibras-note": NOTE_PRIVACY,
    "nibras-nova": NOVA_PRIVACY,
    "nibras-plans": PLANS_PRIVACY,
    mushafuk: MUSHAFUK_PRIVACY,
    "nibras-terminal": TERMINAL_PRIVACY,
    "nibras-docs": DOCS_PRIVACY,
    "nibras-qr": { az: QR_PRIVACY.az, en: QR_PRIVACY.en },
    "nibras-system-x": { az: SYSTEMX_PRIVACY.az, en: SYSTEMX_PRIVACY.en },
  };
  const fallback =
    slug === "nibras-arabic"
      ? ARABIC_PRIVACY
      : (pickPolicy(bundled[slug], lang) ?? pickPolicy(PENDING[slug], lang) ?? null);
  const copy = live
    ? {
        title: live.title,
        updated: live.updated_label,
        paragraphs: live.body
          .split(/\n\s*\n/)
          .map((part) => part.trim())
          .filter(Boolean),
      }
    : fallback;

  return (
    <main className="why-page privacy-page" lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
      <div className="eyebrow">
        <i />
        {NAMES[slug] ?? slug}
      </div>
      <h1>{copy?.title || "Məxfilik siyasəti"}</h1>
      {copy?.updated ? <p className="privacy-updated">{copy.updated}</p> : null}
      <InfoCards>
        {groupPolicy(copy?.paragraphs ?? []).map((g, i) => (
          <InfoCard key={(g.title ?? "") + i} icon={ShieldCheck} title={g.title}>
            {g.body.map((paragraph) => (
              <p key={paragraph}>
                <RichText text={paragraph} />
              </p>
            ))}
          </InfoCard>
        ))}
      </InfoCards>
      {slug === "nibras-scan" || slug === "nibras-nova" ? (
        <p>
          <a href={`/privacy/${slug}-zh.html`} lang="zh-Hans" hrefLang="zh-Hans">
            简体中文版隐私政策 (Chinese privacy policy)
          </a>
        </p>
      ) : null}
      {slug === "nibras-qr" ? (
        <p>
          <a href={localeHref(lang, "/privacy/nibras-qr/delete-account")}>
            {lang === "az" ? "Hesabın silinməsi — Nibras QR" : "Delete your account — Nibras QR"}
          </a>
          {" · "}
          <a href="/zh/privacy/nibras-qr" lang="zh-CN" hrefLang="zh-CN">
            简体中文版隐私政策 (Chinese privacy policy)
          </a>
        </p>
      ) : null}
      {slug === "nibras-system-x" ? (
        <p>
          <a href="/zh/privacy/nibras-system-x" lang="zh-CN" hrefLang="zh-CN">
            简体中文版隐私政策 (Chinese privacy policy)
          </a>
        </p>
      ) : null}
    </main>
  );
}
