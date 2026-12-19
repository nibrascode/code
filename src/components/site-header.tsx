import { useRouterState } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { LanguageSwitch } from "@/components/language-switch";
import { NavMenu } from "@/components/nav-menu";
import { ThemeToggle } from "@/components/theme-toggle";
import { faqPath } from "@/lib/faq";
import { gamePath } from "@/lib/games";
import { useI18n } from "@/lib/i18n-context";
import { homePath, localeHref } from "@/lib/locale-path";
import { groupLocalePath as groupPath } from "@/lib/group-path";
import { SERVICES_LABEL } from "@/components/services-page";
import { BAR_GROUPS } from "@/components/home-bars";
import type { Lang } from "@/lib/i18n";

const NAV: Record<Lang, { tools: string; workspace: string; learn: string; doctor: string }> = {
  az: { tools: "Alətlər", workspace: "İş sahəsi", learn: "Dərslər", doctor: "Sayt yoxla" },
  en: { tools: "Tools", workspace: "Workspace", learn: "Learn", doctor: "Site Doctor" },
  tr: { tools: "Araçlar", workspace: "Çalışma alanı", learn: "Dersler", doctor: "Site kontrolü" },
  ar: { tools: "الأدوات", workspace: "مساحة العمل", learn: "الدروس", doctor: "فحص الموقع" },
  ru: { tools: "Инструменты", workspace: "Рабочая область", learn: "Уроки", doctor: "Проверка сайта" },
};

export function SiteHeader() {
  const { t, lang } = useI18n();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const home = homePath(lang);
  const isHome = pathname === "/" || pathname === home || pathname === `${home}/`;
  const nav = NAV[lang];

  return (
    <header className="site-header is-scrolled">
      <div className="site-header-inner">
        <div className="brand-cluster">
          <a href={home} className="brand-mark" aria-label="Nibras Code">
            <img src="/nibras-icon.png" alt="" className="brand-icon" />
            <span className="brand-word">Nibras Code</span>
          </a>
          {isHome ? (
            <a href={localeHref(lang, "/about")} className="nav-link about-link">
              {t("nav_about")}
            </a>
          ) : null}
        </div>

        <div className="header-actions">
          <div className="header-links">
            <a href={groupPath(lang, "g1")} className="back-link" data-testid="nav-tools">
              {nav.tools}
            </a>{" "}
            <a href={localeHref(lang, "/apps")} className="back-link">
              {t("b_nav_apps")}
            </a>{" "}
            <a href={localeHref(lang, "/studio")} className="back-link" data-testid="nav-studio">
              Studio
            </a>{" "}
            <a href={localeHref(lang, "/workspace")} className="back-link">
              {nav.workspace}
            </a>{" "}
            <a href={localeHref(lang, "/learn")} className="back-link">
              {nav.learn}
            </a>{" "}
            <a href={localeHref(lang, "/doctor")} className="back-link">
              {nav.doctor}
            </a>{" "}
            <a href={localeHref(lang, "/qr")} className="back-link qr-nav-link">
              {t("nav_qr")}
            </a>{" "}
            <a href={localeHref(lang, "/unutma")} className="back-link">
              {t("remind_btn")}
            </a>{" "}
            <a href={localeHref(lang, "/contact")} className="back-link">
              {t("nx_nav_contact")}
            </a>
            {!isHome ? (
              <a href={home} className="back-link">
                <ArrowLeft className="rtl-flip size-3.5" />
                {t("b_nav_home")}
              </a>
            ) : null}
          </div>{" "}
          <ThemeToggle />{" "}
          <LanguageSwitch />
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const { t, lang } = useI18n();
  return (
    <footer className="site-footer">
      <nav className="footer-panels" aria-label="Nibras Code">
        <a className="footer-faq" href={localeHref(lang, "/services")}>
          {SERVICES_LABEL[lang]}
        </a>{" "}
        <NavMenu section="resources" />{" "}
        <NavMenu section="guides" />{" "}
        <NavMenu section="programming" />{" "}
        <a className="footer-faq" href={faqPath(lang)}>
          {t("faq_nav")}
        </a>{" "}
        <a className="footer-faq" href={gamePath(lang)}>
          {lang === "ar" ? "ألعاب" : lang === "ru" ? "Игры" : lang === "en" ? "Games" : "Oyunlar"}
        </a>{" "}
        {(["g1", "g2", "g3"] as const).map((group) => (
          <a key={group} className="footer-faq" href={groupPath(lang, group)}>
            {BAR_GROUPS[group][lang]}
          </a>
        ))}{" "}
        <a className="footer-faq" href={localeHref(lang, "/why")}>
          {t("why_btn")}
        </a>{" "}
        <a className="footer-faq" href={localeHref(lang, "/apps")}>
          {t("b_nav_apps")}
        </a>{" "}
        <a className="footer-faq" href={localeHref(lang, "/apps/mushafuk")}>
          Mushafuk
        </a>{" "}
        <a className="footer-faq" href={localeHref(lang, "/apps/nibras-tercume")}>
          Quran Tərcümə
        </a>
      </nav>{" "}
      <div className="footer-end">
        <span className="footer-domain">{t("footer_domain")}</span>{" "}
        <span className="footer-year">©2026</span>
      </div>{" "}
      <SiteLegal />
    </footer>
  );
}

const LEGAL: Record<Lang, { about: string; contact: string; privacy: string; terms: string; trust: string }> = {
  az: { about: "Haqqımızda", contact: "Əlaqə", privacy: "Məxfilik", terms: "İstifadə şərtləri", trust: "Şəffaflıq" },
  en: { about: "About", contact: "Contact", privacy: "Privacy", terms: "Terms", trust: "Transparency" },
  tr: { about: "Hakkımızda", contact: "İletişim", privacy: "Gizlilik", terms: "Kullanım şartları", trust: "Şeffaflık" },
  ar: { about: "من نحن", contact: "تواصل", privacy: "الخصوصية", terms: "شروط الاستخدام", trust: "الشفافية" },
  ru: { about: "О нас", contact: "Контакт", privacy: "Конфиденциальность", terms: "Условия", trust: "Прозрачность" },
};

export function SocialIcons() {
  return (
    <span className="social-icons">
      <a href="mailto:nibrascode@gmail.com" aria-label="Gmail">
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <path fill="#4caf50" d="M45 16.2 35 23.7V40h7a3 3 0 0 0 3-3V16.2z" />
          <path fill="#1e88e5" d="M3 16.2 13 23.7V40H6a3 3 0 0 1-3-3V16.2z" />
          <path fill="#e53935" d="m35 11.2-11 8.25-11-8.25L12 17l1 6.7 11 8.25 11-8.25 1-6.7z" />
          <path fill="#c62828" d="M3 12.3V16.2l10 7.5V11.2L9.9 8.9A4.3 4.3 0 0 0 7.3 8C4.9 8 3 9.9 3 12.3z" />
          <path fill="#fbc02d" d="M45 12.3V16.2l-10 7.5V11.2l3.1-2.3A4.3 4.3 0 0 1 40.7 8C43.1 8 45 9.9 45 12.3z" />
        </svg>
      </a>{" "}
      <a href="https://www.youtube.com/@NibrasCode" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#FF0033" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8z" />
          <path fill="#fff" d="M9.8 15.5v-7l6.2 3.5z" />
        </svg>
      </a>{" "}
      <a className="social-github" href="https://github.com/nibrascode" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path fill="currentColor" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.84 1.25 1.84 1.25 1.072 1.834 2.809 1.305 3.495.998.108-.776.417-1.306.76-1.605-2.665-.3-5.466-1.334-5.466-5.93 0-1.31.465-2.381 1.235-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.3 1.23.957-.266 1.983-.399 3.006-.404 1.02.005 2.047.138 3.006.404 2.289-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.914 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.104.823 1.902 0 1.372-.012 2.482-.012 2.822 0 .321.22.694.825.576C20.565 22.092 24 17.595 24 12.297c0-6.627-5.373-12-12-12" />
        </svg>
      </a>{" "}
      <a className="social-linkedin" href="https://www.linkedin.com/in/mahir-aliyev-b06625444/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#0A66C2" d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
        </svg>
      </a>{" "}
      <a className="social-play" href="https://play.google.com/store/apps/dev?id=7472654955642618926" target="_blank" rel="noopener noreferrer" aria-label="Google Play" title="Google Play">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#00C3FF" d="M3.6 1.8c-.3.3-.5.8-.5 1.4v17.6c0 .6.2 1.1.5 1.4l.1.1 9.9-9.9v-.2L3.7 1.7l-.1.1z" />
          <path fill="#FFCE00" d="m16.8 15.6-3.3-3.3v-.2l3.3-3.3.1.1 3.9 2.2c1.1.6 1.1 1.7 0 2.3l-3.9 2.2z" />
          <path fill="#FF3A44" d="m16.9 15.5-3.4-3.4-9.9 9.9c.4.4 1 .4 1.7 0l11.6-6.5" />
          <path fill="#00E676" d="M16.9 8.7 5.3 2.1c-.7-.4-1.3-.3-1.7 0l9.9 9.9 3.4-3.3z" />
        </svg>
      </a>
    </span>
  );
}

const PROFILE_LINKS = [
  ["Dev.to", "https://dev.to/nibrascode"],
  ["Medium", "https://medium.com/@nibrascode"],
  ["Hashnode", "https://nibrascode.hashnode.dev"],
  ["Product Hunt", "https://www.producthunt.com/@nibrascode"],
] as const;

export function ProfileLinks() {
  return (
    <nav className="profile-links" aria-label="Nibras Code profiles">
      {PROFILE_LINKS.map(([name, href], i) => (
        <span key={name}>
          {i > 0 ? <span className="profile-links-sep" aria-hidden="true"> · </span> : null}
          <a href={href} target="_blank" rel="noopener noreferrer me">{name}</a>
        </span>
      ))}
    </nav>
  );
}

export function SiteLegal() {
  const { lang } = useI18n();
  const copy = LEGAL[lang];
  return (
    <div className="site-legal">
      <SocialIcons />{" "}
      <ProfileLinks />{" "}
      <nav aria-label={copy.contact}>
        <a href={localeHref(lang, "/about")}>{copy.about}</a>{" "}
        <a href={localeHref(lang, "/contact")}>{copy.contact}</a>{" "}
        <a href={localeHref(lang, "/privacy")}>{copy.privacy}</a>{" "}
        <a href={localeHref(lang, "/terms")}>{copy.terms}</a>{" "}
        <a href={localeHref(lang, "/trust")}>{copy.trust}</a>{" "}
        <a href="/llms.txt">llms.txt</a>
      </nav>
    </div>
  );
}
