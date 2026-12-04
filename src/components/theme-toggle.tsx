import { useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { useRouterState } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n-context";
import { THEME_COLOR, THEME_KEY, applyTheme, readTheme } from "@/lib/theme";

function syncToggle(btn: HTMLElement | null) {
  if (!btn) return;
  const theme = readTheme();
  const label = btn.getAttribute(theme === "dark" ? "data-label-dark" : "data-label-light");
  if (label) {
    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", label);
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", THEME_COLOR[theme]);
}

/** Sun/moon button: switches the whole site between the default light theme and the dark theme. */
export function ThemeToggle() {
  const { t } = useI18n();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const toDark = t("theme_to_dark");
  const toLight = t("theme_to_light");

  useEffect(() => {
    syncToggle(document.querySelector<HTMLElement>("[data-testid=theme-toggle]"));
    const onStorage = (event: StorageEvent) => {
      if (event.key !== THEME_KEY) return;
      applyTheme(event.newValue === "dark" ? "dark" : "light", false);
      syncToggle(document.querySelector<HTMLElement>("[data-testid=theme-toggle]"));
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [pathname, toDark, toLight]);

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label={toDark}
      title={toDark}
      data-testid="theme-toggle"
      data-label-light={toDark}
      data-label-dark={toLight}
      onClick={(event) => {
        applyTheme(readTheme() === "light" ? "dark" : "light");
        syncToggle(event.currentTarget);
      }}
    >
      <Sun aria-hidden="true" className="theme-icon-sun" />
      <Moon aria-hidden="true" className="theme-icon-moon" />
    </button>
  );
}
