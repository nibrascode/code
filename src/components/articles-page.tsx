import { Fragment } from "react";
import { homePath, localeHref } from "@/lib/locale-path";
import { useI18n } from "@/lib/i18n-context";
import type { Lang } from "@/lib/i18n";
import {
  ARTICLES_UI,
  articlePath,
  articlesPath,
  formatArticleDate,
  sortedArticles,
  type Article,
  type Rich,
} from "@/data/articles";
import { SocialIcons, ProfileLinks } from "@/components/site-header";
import "./nibras-home.css";

function Arrow({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function Shell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <div className="nch nch-page" dir={lang === "ar" ? "rtl" : "ltr"} lang={lang}>
      <div className="nch-ambient" aria-hidden="true" />
      <div className="nch-shell">
        {children}
        <footer className="nch-foot">
          <nav aria-label="Nibras Code">
            <a href={homePath(lang)}>{ARTICLES_UI.back[lang]}</a>
            <a href={localeHref(lang, "/apps")}>{lang === "az" ? "Tətbiqlər" : lang === "tr" ? "Uygulamalar" : lang === "ar" ? "التطبيقات" : lang === "ru" ? "Приложения" : "Apps"}</a>
            <a href={localeHref(lang, "/about")}>{lang === "az" ? "Haqqında" : lang === "tr" ? "Hakkında" : lang === "ar" ? "حول" : lang === "ru" ? "О нас" : "About"}</a>
          </nav>
          <div className="nch-foot-social"><SocialIcons /></div>
          <ProfileLinks />
          <p>© 2026 Nibras Code</p>
          <p className="nch-foot-llms"><a href="/llms.txt">llms.txt</a></p>
        </footer>
      </div>
    </div>
  );
}

export function ArticleCards({ lang, items }: { lang: Lang; items: Article[] }) {
  return (
    <div className="nch-arts">
      {items.map((a) => (
        <a key={a.slug} className="nch-art" href={articlePath(lang, a.slug)}>
          <span className="nch-art-body">
            <span className="nch-art-meta"><em>{a.category[lang]}</em><time dateTime={a.date}>{formatArticleDate(a.date, lang)}</time></span>
            <b>{a.title[lang]}</b>
            <small>{a.excerpt[lang]}</small>
          </span>
          <span className="nch-art-go" aria-hidden="true"><Arrow /></span>
        </a>
      ))}
    </div>
  );
}

export function ArticlesIndexView() {
  const { lang } = useI18n();
  return (
    <Shell lang={lang}>
      <section className="nch-sec nch-articles">
        <div className="nch-sec-head">
          <h1 className="nch-page-title"><i aria-hidden="true" />{ARTICLES_UI.all[lang]}</h1>
        </div>
        <p className="nch-page-lead">{ARTICLES_UI.allLead[lang]}</p>
        <ArticleCards lang={lang} items={sortedArticles()} />
      </section>
    </Shell>
  );
}

function RichText({ value, lang }: { value: Rich; lang: Lang }) {
  if (typeof value === "string") return <>{value}</>;
  return (
    <>
      {value.map((part, i) =>
        typeof part === "string" ? (
          <Fragment key={i}>{part}</Fragment>
        ) : /^https?:\/\//.test(part.href) ? (
            <a key={i} href={part.href} target="_blank" rel="noopener noreferrer">{part.t}</a>
          ) : (
            <a key={i} href={localeHref(lang, part.href)}>{part.t}</a>
        ),
      )}
    </>
  );
}

export function ArticleView({ article }: { article: Article }) {
  const { lang } = useI18n();
  const others = sortedArticles().filter((a) => a.slug !== article.slug).slice(0, 3);
  return (
    <Shell lang={lang}>
      <nav className="nch-crumbs" aria-label="Breadcrumb">
        <a href={homePath(lang)}>{ARTICLES_UI.back[lang]}</a>
        <span aria-hidden="true">/</span>
        <a href={articlesPath(lang)}>{ARTICLES_UI.all[lang]}</a>
      </nav>
      <article className="nch-article">
        <div className="nch-art-meta"><em>{article.category[lang]}</em><time dateTime={article.date}>{formatArticleDate(article.date, lang)}</time></div>
        <h1>{article.title[lang]}</h1>
        <p className="nch-article-lead">{article.excerpt[lang]}</p>
        {article.body[lang].map((block, i) => {
          if (block.type === "h") return <h2 key={i}>{block.text}</h2>;
          if (block.type === "ul") return <ul key={i}>{block.items.map((it, j) => <li key={j}><RichText value={it} lang={lang} /></li>)}</ul>;
          return <p key={i}><RichText value={block.text} lang={lang} /></p>;
        })}
      </article>
      <section className="nch-sec nch-articles">
        <div className="nch-sec-head">
          <h2><i aria-hidden="true" />{ARTICLES_UI.more[lang]}</h2>
          <a href={articlesPath(lang)} className="nch-seeall">{ARTICLES_UI.seeAll[lang]}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg></a>
        </div>
        <ArticleCards lang={lang} items={others} />
      </section>
    </Shell>
  );
}
