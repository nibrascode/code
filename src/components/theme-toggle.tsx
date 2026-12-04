import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useRouterState } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n-context";
import { THEME_COLOR, THEME_KEY, applyTheme, readTheme, type Theme } from "@/lib/theme";

/** Sun/moon button: switches the whole site between the default dark theme and the white (light) theme. */
export function ThemeToggle() {
  const { t } = useI18n();
  const [theme, setTheme] = useState<Theme>("dark");
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    setTheme(readTheme());
    const onStorage = (event: StorageEvent) => {
      if (event.key !== THEME_KEY) return;
      applyTheme(event.newValue === "light" ? "light" : "dark", false);
      setTheme(readTheme());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  // Client navigation can re-render <head>; keep theme-color in step with the active theme.
  useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", THEME_COLOR[readTheme()]);
  }, [pathname, theme]);

  const next: Theme = theme === "light" ? "dark" : "light";
  const label = t(next === "light" ? "theme_to_light" : "theme_to_dark");
  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label={label}
      title={label}
      data-testid="theme-toggle"
      onClick={() => {
        applyTheme(next);
        setTheme(next);
      }}
    >
      {theme === "light" ? <Moon aria-hidden="true" /> : <Sun aria-hidden="true" />}
    </button>
  );
}
