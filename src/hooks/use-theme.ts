import { useCallback, useEffect, useState } from "react";

export type Theme = "light" | "dark" | "holiday";

// index.html applies the saved or system theme before first paint, using the same
// key and the same season window. Keep the two in sync.
const STORAGE_KEY = "theme";
const darkQuery = () => window.matchMedia("(prefers-color-scheme: dark)");

/**
 * The Holiday theme is offered from Nov 20 through Jan 6. Outside that window the
 * switch shows only sun and moon, and a saved "holiday" choice shows as dark.
 * ?theme=holiday previews it any time of year.
 */
export const isHolidaySeason = (date = new Date()) => {
  const month = date.getMonth(); // 0 = Jan
  const day = date.getDate();
  return (month === 10 && day >= 20) || month === 11 || (month === 0 && day <= 6);
};

const previewTheme = (): Theme | null => {
  try {
    const value = new URLSearchParams(window.location.search).get("theme");
    return value === "light" || value === "dark" || value === "holiday" ? value : null;
  } catch {
    return null;
  }
};

export const holidayAvailable = () => isHolidaySeason() || previewTheme() === "holiday";

const readSaved = (): Theme | null => {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === "light" || saved === "dark" || saved === "holiday" ? saved : null;
  } catch {
    return null;
  }
};

const systemTheme = (): Theme => (darkQuery().matches ? "dark" : "light");

const applyTheme = (theme: Theme) => {
  const root = document.documentElement;
  // Holiday is a dark theme: it keeps .dark (paper mats, hairlines, shadows) and
  // .holiday swaps the palette for the deep blue slate.
  root.classList.toggle("dark", theme !== "light");
  root.classList.toggle("holiday", theme === "holiday");
  root.style.colorScheme = theme === "light" ? "light" : "dark";
};

const currentTheme = (): Theme => {
  const root = document.documentElement;
  if (root.classList.contains("holiday")) return "holiday";
  return root.classList.contains("dark") ? "dark" : "light";
};

/**
 * Light and dark follow the visitor's system setting until they pick a theme in
 * the nav. Picking the theme that matches the system clears the saved choice, so
 * the site follows the system again. Holiday is always a saved choice.
 */
export const useTheme = () => {
  const [theme, setThemeState] = useState<Theme>(currentTheme);

  useEffect(() => {
    const query = darkQuery();
    const onSystemChange = () => {
      if (readSaved() || previewTheme()) return;
      const next = systemTheme();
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
      if (next === systemTheme()) window.localStorage.removeItem(STORAGE_KEY);
      else window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage blocked: the choice lasts for this page view only.
    }
  }, []);

  return { theme, setTheme, holidayAvailable: holidayAvailable() };
};
