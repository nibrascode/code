/** Site theme: dark is the default; "light" is an opt-in choice kept in localStorage. */
export const THEME_KEY = "nibras_theme";
export type Theme = "dark" | "light";
export const THEME_COLOR: Record<Theme, string> = { dark: "#10203a", light: "#ffffff" };

/**
 * Tiny blocking script for <head>: sets html[data-theme] (and meta theme-color) before first paint so a
 * saved light choice never flashes dark. Without a saved choice nothing changes (dark stays the default).
 */
export const THEME_INIT_SCRIPT =
  "(function(){try{if(localStorage.getItem('" +
  THEME_KEY +
  "')!=='light')return;var d=document.documentElement;d.setAttribute('data-theme','light');var s=function(){var m=document.querySelector('meta[name=theme-color]');if(m)m.setAttribute('content','" +
  THEME_COLOR.light +
  "')};s();document.addEventListener('DOMContentLoaded',s)}catch(e){}})();";

export function readTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
}

export function applyTheme(theme: Theme, persist = true) {
  const root = document.documentElement;
  if (theme === "light") root.setAttribute("data-theme", "light");
  else root.removeAttribute("data-theme");
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", THEME_COLOR[theme]);
  if (!persist) return;
  try {
    if (theme === "light") localStorage.setItem(THEME_KEY, "light");
    else localStorage.removeItem(THEME_KEY);
  } catch {
    /* storage blocked: the choice just lasts for this page view */
  }
}
