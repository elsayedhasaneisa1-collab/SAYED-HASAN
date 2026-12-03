/* يقرأ الألوان والخطوط من ملف الإعدادات الرئيسي ويحوّلها إلى CSS Variables */
import { portfolio } from "../config/portfolio.config";

export type ThemeMode = "dark" | "light";

const STORAGE_KEY = "sh-theme";

const paletteEntries = (
  p: typeof portfolio.theme.dark
): Record<string, string> => ({
  "--c-bg": p.bg,
  "--c-soft": p.soft,
  "--c-surface": p.surface,
  "--c-line": p.line,
  "--c-text": p.text,
  "--c-dim": p.dim,
  "--c-primary": p.primary,
  "--c-accent": p.accent,
  "--c-gold": p.gold,
  "--glow-blue": p.glowBlue,
  "--glow-green": p.glowGreen,
});

export function applyTheme(mode: ThemeMode) {
  const root = document.documentElement;
  const palette = mode === "dark" ? portfolio.theme.dark : portfolio.theme.light;
  root.setAttribute("data-theme", mode);
  root.style.setProperty("--t-theme", `${portfolio.theme.transitionMs}ms`);
  Object.entries(paletteEntries(palette)).forEach(([k, v]) =>
    root.style.setProperty(k, v)
  );
}

export function applyTypography() {
  const root = document.documentElement;
  const t = portfolio.typography;
  root.style.setProperty("--f-display", t.display);
  root.style.setProperty("--f-body", t.body);
  root.style.setProperty("--f-mono", t.mono);
  root.style.setProperty("--fs-hero", t.heroSize);
  root.style.setProperty("--fs-section", t.sectionSize);
}

/** الوضع الابتدائي: حفظ المستخدم ← إعدادات الجهاز ← قيمة الإعدادات */
export function initialTheme(): ThemeMode {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "dark" || stored === "light") return stored;
  } catch {
    /* ignore */
  }
  const d = portfolio.theme.default;
  if (d === "system") {
    return window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark";
  }
  return d === "light" ? "light" : "dark";
}

export function persistTheme(mode: ThemeMode) {
  try {
    localStorage.setItem(STORAGE_KEY, mode);
  } catch {
    /* ignore */
  }
}
