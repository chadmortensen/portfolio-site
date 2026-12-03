import { useCallback, useEffect, useState } from "react";

export type Theme = "light" | "dark";

// index.html applies the saved or system theme before first paint, using the same
// key and the same season window. Keep the two in sync.
const STORAGE_KEY = "theme";
const darkQuery = () => window.matchMedia("(prefers-color-scheme: dark)");

/**
 * Nov 20 through Jan 6, dark mode also gets .holiday on <html>, which turns on
 * the faint snow (HolidaySnow.tsx). ?snow=1 previews it any time of year.
 */
export const isHolidaySeason = (date = new Date()) => {
  const month = date.getMonth(); // 0 = Jan
  const day = date.getDate();
  return (month === 10 && day >= 20) || month === 11 || (month === 0 && day <= 6);
};

const snowPreview = () => {
  try {
    return new URLSearchParams(window.location.search).get("snow") === "1";
  } catch {
    return false;
  }
};

const readSaved = (): Theme | null => {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    // "holiday" was briefly a third theme; it is dark mode now.
    if (saved === "holiday") return "dark";
    return saved === "light" || saved === "dark" ? saved : null;
  } catch {
    return null;
  }
};

const applyTheme = (theme: Theme) => {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.classList.toggle("holiday", theme === "dark" && (isHolidaySeason() || snowPreview()));
  root.style.colorScheme = theme;
};

/**
 * Dark mode follows the visitor's system setting until they pick a theme with the
 * nav switch. Picking the theme that matches the system clears the saved choice,
 * so the site follows the system again.
 */
export const useTheme = () => {
  const [theme, setThemeState] = useState<Theme>(() =>
    document.documentElement.classList.contains("dark") ? "dark" : "light",
  );

  useEffect(() => {
    const query = darkQuery();
    const onSystemChange = () => {
      if (readSaved()) return;
      const next: Theme = query.matches ? "dark" : "light";
      applyTheme(next);
      setThemeState(next);
    };
    query.addEventListener("change", onSystemChange);
    return () => query.removeEventListener("change", onSystemChange);
  }, []);

  const setTheme = useCallback((next: Theme) => {
    applyTheme(next);
    setThemeState(next);
    try {
      const system: Theme = darkQuery().matches ? "dark" : "light";
      if (next === system) window.localStorage.removeItem(STORAGE_KEY);
      else window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage blocked: the choice lasts for this page view only.
    }
  }, []);

  return { theme, setTheme };
};
