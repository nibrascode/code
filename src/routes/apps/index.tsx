import { createFileRoute, redirect } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n-context";
import { localeHref } from "@/lib/locale-path";
import { readLang } from "@/lib/seo";
import type { StudioAppRow } from "@/lib/studio";
import { AppList, homeApps } from "@/components/nibras-app-list";
import { homePath } from "@/lib/locale-path";
import type { Lang } from "@/lib/i18n";
import { SocialIcons, ProfileLinks } from "@/components/site-header";
import "@/components/nibras-home.css";
import { loadStudioBundle } from "@/lib/studio.functions";

export const Route = createFileRoute("/apps/")({
  beforeLoad: ({ location }) => {
    const lang = readLang(location.searchStr);
    if (lang === "az") return;
    throw redirect({ href: localeHref(lang, "/apps"), replace: true });
  },
  loader: () => loadStudioBundle(),
  component: AppsPage,
});

const APPS_TITLE: Record<Lang, string> = { az: "Tətbiqlər", en: "Apps", tr: "Uygulamalar", ar: "التطبيقات", ru: "Приложения" };
const APPS_HOME: Record<Lang, string> = { az: "Ana səhifə", en: "Home", tr: "Ana sayfa", ar: "الرئيسية", ru: "Главная" };
const APPS_ABOUT: Record<Lang, string> = { az: "Haqqında", en: "About", tr: "Hakkında", ar: "حول", ru: "О нас" };
const APPS_CONTACT: Record<Lang, string> = { az: "Əlaqə", en: "Contact", tr: "İletişim", ar: "اتصل بنا", ru: "Контакты" };



export function AppsIndex({ apps }: { apps: readonly StudioAppRow[] | null | undefined }) {
  const { lang } = useI18n();
  const count = homeApps(lang, apps).length;
  return (
    <div className="nch nch-page" dir={lang === "ar" ? "rtl" : "ltr"} lang={lang}>
      <div className="nch-ambient" aria-hidden="true" />
      <div className="nch-shell">
        <section className="nch-sec nch-pop nch-apps-page" id="apps">
          <div className="nch-sec-head">
            <h1 className="nch-page-title"><i aria-hidden="true" />{APPS_TITLE[lang]}</h1>
            <span className="nch-seeall">{count}</span>
          </div>
          <AppList lang={lang} apps={apps} />
        </section>
        <footer className="nch-foot">
          <nav aria-label="Nibras Code">
            <a href={homePath(lang)}>{APPS_HOME[lang]}</a>
            <a href={localeHref(lang, "/about")}>{APPS_ABOUT[lang]}</a>
            <a href={localeHref(lang, "/contact")}>{APPS_CONTACT[lang]}</a>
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

function AppsPage() {
  return <AppsIndex apps={Route.useLoaderData().apps} />;
}
