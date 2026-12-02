import { useCallback, useEffect, useState } from "react";

export type Theme = "light" | "dark";

// index.html applies the saved or system theme before first paint, using the same key.
const STORAGE_KEY = "theme";
const darkQuery = () => window.matchMedia("(prefers-color-scheme: dark)");

const readSaved = (): Theme | null => {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === "light" || saved === "dark" ? saved : null;
  } catch {
    return null;
  }
};

const applyTheme = (theme: Theme) => {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
};

/**
 * Dark mode follows the visitor's system setting until they pick a theme with the
 * nav toggle. Picking the theme that matches the system clears the saved choice,
 * so the site follows the system again.
 */
export const useTheme = () => {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.classList.contains("dark") ? "dark" : "light",
  );

  useEffect(() => {
    const query = darkQuery();
    const onSystemChange = () => {
      if (readSaved()) return;
      const next: Theme = query.matches ? "dark" : "light";
      applyTheme(next);
      setTheme(next);
    };
    query.addEventListener("change", onSystemChange);
    return () => query.removeEventListener("change", onSystemChange);
  }, []);

  const toggleTheme = useCallback(() => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    applyTheme(next);
    setTheme(next);
    try {
      const system: Theme = darkQuery().matches ? "dark" : "light";
      if (next === system) window.localStorage.removeItem(STORAGE_KEY);
      else window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage blocked: the choice lasts for this page view only.
    }
  }, [theme]);

  return { theme, toggleTheme };
};
