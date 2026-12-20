import { BookOpen, Info } from "lucide-react";
import { InfoCard, InfoCards, splitSentences } from "@/components/info-card";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { NIBRAS_PDF_GUIDE, type PdfGuideSection } from "@/lib/nibras-pdf-guide";
import { RESURSLAR, type ResursPage } from "@/lib/resurslar";
import { articlesForTopic, type ResourceArticle } from "@/lib/resource-topics";
import { RU_RESOURCES, type RuResource } from "@/lib/ru-resources";
import type { Lang } from "@/lib/i18n";
import { useI18n } from "@/lib/i18n-context";
import { localeHref } from "@/lib/locale-path";
import { NibrasArabicCta } from "@/components/nibras-arabic-cta";

const BACK = { az: "Resurslar", en: "Resources", tr: "Kaynaklar", ar: "موارد", ru: "Ресурсы" } as const;
const MORE = { az: "Digər yazılar", en: "Other articles", tr: "Diğer yazılar", ar: "مقالات أخرى", ru: "Другие статьи" } as const;

function plainTitle(title: string) {
  return title.replace(/ — Nibras Code$/, "");
}

function ArticleBody({
  title,
  paragraphs,
  steps,
  sections,
  backLabel,
  moreLabel,
  others,
  to,
  topic,
  after,
}: {
  title: string;
  paragraphs: readonly string[];
  steps?: readonly string[];
  sections?: readonly PdfGuideSection[];
  backLabel: string;
  moreLabel: string;
  others: readonly { slug: string; title: string }[];
  to: "/resurslar/$slug" | "/ru/resources/$slug" | "/resources/$topic/$article";
  topic?: string;
  after?: React.ReactNode;
}) {
  const { lang } = useI18n();
  return (
    <main className="why-page">
      <div className="why-glow" aria-hidden="true" />
      <p className="eyebrow">
        <i />
        <Link to="/resources">{backLabel}</Link>
      </p>
      <h1>{title}</h1>
      {paragraphs.length ? (
        <InfoCards>
          {paragraphs.flatMap((paragraph, pi) =>
            splitSentences(paragraph).map((sentence, i) => (
              <InfoCard key={`p-${pi}-${i}`} icon={Info}>
                <p>{sentence}</p>
              </InfoCard>
            )),
          )}
        </InfoCards>
      ) : null}
      {steps ? (
        <ol className="lib-steps">
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      ) : null}
      {sections?.length ? (
        <InfoCards>
          {sections.flatMap((section) => {
            const sentences = section.paragraphs.flatMap((paragraph) => splitSentences(paragraph));
            const cards = sentences.length ? sentences : [""];
            return cards.map((sentence, i) => (
              <InfoCard key={`${section.title}-${i}`} icon={BookOpen} title={section.title}>
                {sentence ? <p>{sentence}</p> : null}
                {section.points && i === cards.length - 1 ? (
                  <ol className="lib-steps">
                    {section.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ol>
                ) : null}
              </InfoCard>
            ));
          })}
        </InfoCards>
      ) : null}
      {after}
      <section>
        <h2>{moreLabel}</h2>
        <ul className="lib-list">
          {others.map((item) => (
            <li key={item.slug}>
              {topic ? (
                <Link to="/resources/$topic/$article" params={{ topic, article: item.slug }}>
                  {item.title}
                  <ArrowUpRight className="rtl-flip size-4" />
                </Link>
              ) : to === "/ru/resources/$slug" ? (
                <Link to="/ru/resources/$slug" params={{ slug: item.slug }}>
                  {item.title}
                  <ArrowUpRight className="rtl-flip size-4" />
                </Link>
              ) : (
                <a href={localeHref(lang, `/resurslar/${item.slug}`)}>
                  {item.title}
                  <ArrowUpRight className="rtl-flip size-4" />
                </a>
              )}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

export function ResursPageView({
  page,
  title,
  paragraphs,
}: {
  page?: ResursPage;
  title?: string;
  paragraphs?: readonly string[];
}) {
  const { lang } = useI18n();
  const guide = page?.slug === "nibras-pdf" && !paragraphs ? NIBRAS_PDF_GUIDE[lang] : null;
  const seo = page?.seo[lang];
  const heading = title || guide?.title || (lang === "az" ? page?.title : seo ? plainTitle(seo.title) : page?.title) || "";
  const shown = paragraphs ?? guide?.lead ?? (lang === "az" || !seo ? page?.paragraphs : [seo.description]) ?? [];
  return (
    <ArticleBody
      title={heading}
      paragraphs={shown}
      steps={paragraphs || lang !== "az" || guide ? undefined : page?.steps}
      sections={guide?.sections}
      backLabel={BACK[lang]}
      moreLabel={lang === "az" && page?.slug === "pdf" ? "PDF haqqında yazılar" : MORE[lang]}
      others={RESURSLAR.filter((item) => item.slug !== page?.slug).map((item) => ({
        slug: item.slug,
        title: lang === "az" ? item.title : plainTitle(item.seo[lang].title),
      }))}
      to="/resurslar/$slug"
    />
  );
}

export function ResourceArticleView({ article, lang }: { article: ResourceArticle; lang: Lang }) {
  const siblings = articlesForTopic(article.topic).filter((item) => item.slug !== article.slug);
  return (
    <ArticleBody
      title={article.title[lang]}
      paragraphs={article.paragraphs[lang]}
      steps={article.steps?.[lang]}
      backLabel={BACK[lang]}
      moreLabel={MORE[lang]}
      others={siblings.map((item) => ({ slug: item.slug, title: item.title[lang] }))}
      to="/resources/$topic/$article"
      topic={article.topic}
      after={article.topic === "ereb-dili" ? <NibrasArabicCta lang={lang} /> : null}
    />
  );
}
export function RuResourcePage({
  page,
  title,
  paragraphs,
}: {
  page?: RuResource;
  title?: string;
  paragraphs?: readonly string[];
}) {
  const guide = page?.slug === "nibras-pdf" && !paragraphs ? NIBRAS_PDF_GUIDE.ru : null;
  return (
    <ArticleBody
      title={title || guide?.title || page?.title || ""}
      paragraphs={paragraphs ?? guide?.lead ?? page?.paragraphs ?? []}
      steps={paragraphs || guide ? undefined : page?.steps}
      sections={guide?.sections}
      backLabel="Ресурсы"
      moreLabel={page?.slug === "pdf" ? "Статьи о PDF" : "Другие статьи о PDF"}
      others={RU_RESOURCES.filter((item) => item.slug !== page?.slug)}
      to="/ru/resources/$slug"
    />
  );
}
