/**
 * Lightweight UI preferences (theme + sound) persisted outside the
 * demo store so they survive `resetDemo()` and are readable
 * synchronously from anywhere (audio engine, boot script parity).
 */

export type ThemeMode = "light" | "dark";

export interface Prefs {
  theme: ThemeMode;
  sound: boolean;
}

const KEY = "grchub.prefs.v1";
const DEFAULTS: Prefs = { theme: "light", sound: true };

let cache: Prefs | null = null;
const listeners = new Set<() => void>();

const read = (): Prefs => {
  if (cache) return cache;
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? (JSON.parse(raw) as Partial<Prefs>) : null;
    cache = {
      theme: parsed?.theme === "dark" ? "dark" : "light",
      sound: parsed?.sound !== false,
    };
  } catch {
    cache = { ...DEFAULTS };
  }
  return cache;
};

const write = (prefs: Prefs) => {
  cache = prefs;
  try {
    localStorage.setItem(KEY, JSON.stringify(prefs));
  } catch {
    /* quota — preferences are non-critical */
  }
  applyTheme(prefs.theme);
  listeners.forEach((fn) => fn());
};

export const applyTheme = (theme: ThemeMode) => {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
};

export const getPrefs = (): Prefs => read();

export const getPref = <K extends keyof Prefs>(k: K): Prefs[K] => read()[k];

export const setPref = <K extends keyof Prefs>(k: K, v: Prefs[K]) => {
  const prefs = read();
  if (prefs[k] === v) return;
  write({ ...prefs, [k]: v });
};

export const togglePref = (k: keyof Prefs) => {
  const prefs = read();
  write({ ...prefs, [k]: !prefs[k] } as Prefs);
};

/** Subscribe to preference changes (React components re-render via useSyncExternalStore). */
export const subscribePrefs = (fn: () => void): (() => void) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

/**
 * Sync the DOM with persisted preferences on boot.
 * `?theme=dark|light` in the URL overrides and persists the theme —
 * handy for demo links and QA screenshots.
 */
export const initPreferences = () => {
  try {
    const forced = new URLSearchParams(window.location.search).get("theme");
    if (forced === "dark" || forced === "light") {
      const prefs = read();
      if (prefs.theme !== forced) {
        write({ ...prefs, theme: forced });
        return;
      }
    }
  } catch {
    /* ignore */
  }
  applyTheme(read().theme);
};
