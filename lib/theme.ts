/** Dark by default; the visitor's choice is saved under this key. */
export const THEME_STORAGE_KEY = "theme";

export type Theme = "light" | "dark";

/**
 * Runs in <head> before the first paint, so a saved light theme never flashes dark.
 * Kept tiny and dependency-free: it is inlined into every page as a string.
 */
export const themeScript = `(function(){try{document.documentElement.classList.toggle("dark",localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)})!=="light")}catch(e){}})()`;

export function readTheme(): Theme {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

/** Applies a theme to <html>, optionally saving it. */
export function applyTheme(theme: Theme, save = false) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  if (!save) return;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {}
}
