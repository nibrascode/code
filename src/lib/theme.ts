/** Site theme: dark is the default; "light" is an opt-in choice kept in localStorage. */
/** New key (v2): the dark design is now the default, so an old saved "light" from the previous site no longer forces light. */
export const THEME_KEY = "nibras_theme_v2";
export type Theme = "dark" | "light";
export const THEME_COLOR: Record<Theme, string> = { dark: "#10203a", light: "#ffffff" };

/**
 * Tiny blocking script for <head>: sets html[data-theme] (and meta theme-color) before first paint
 * so there is no flash. No saved choice, or a saved "light", means light. Only a saved "dark"
 * switches to dark. Existing visitors who already saved "light" stay on light.
 */
export const THEME_INIT_SCRIPT =
  "(function(){try{var dark=localStorage.getItem('" +
  THEME_KEY +
  "')!=='light';var d=document.documentElement;d.setAttribute('data-theme',dark?'dark':'light');var c=dark?'" +
  THEME_COLOR.dark +
  "':'" +
  THEME_COLOR.light +
  "';var s=function(){var m=document.querySelector('meta[name=theme-color]');if(m)m.setAttribute('content',c);var b=document.querySelector('[data-testid=theme-toggle]');if(b){var l=b.getAttribute(dark?'data-label-dark':'data-label-light');if(l){b.setAttribute('aria-label',l);b.setAttribute('title',l)}}};s();document.addEventListener('DOMContentLoaded',s)}catch(e){try{document.documentElement.setAttribute('data-theme','dark')}catch(_){}}})();";

export function readTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
}

export function applyTheme(theme: Theme, persist = true) {
  const root = document.documentElement;
  root.setAttribute("data-theme", theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", THEME_COLOR[theme]);
  if (!persist) return;
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* storage blocked: the choice just lasts for this page view */
  }
}
