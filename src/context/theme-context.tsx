"use client";

import { createContext, useEffect, useState } from "react";

import { ContrastIcon, MoonIcon, SunIcon } from "lucide-react";

import type { IWrapperProps, TIcon } from "@/types";

const STORAGE_KEY = "theme" as const;

type TTheme = "dark" | "light" | "system";

export interface IThemeContext {
  Icon: TIcon;
  cycleToNextTheme: () => void;
  setTheme: (theme: TTheme) => void;
}

export const themeContext = createContext<IThemeContext | undefined>(undefined);

const themeCycles: Record<TTheme, { nextTheme: TTheme; Icon: TIcon }> = {
  system: { nextTheme: "dark", Icon: ContrastIcon },
  dark: { nextTheme: "light", Icon: SunIcon },
  light: { nextTheme: "system", Icon: MoonIcon },
};

const disableTransitions = [
  "[&_*]:!transition-none",
  "[&_*::before]:!transition-none",
  "[&_*::after]:!transition-none",
] as const;

function resolveTheme(theme: TTheme): "dark" | "light" {
  if (theme === "system") {
    const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    return isDark ? "dark" : "light";
  }
  return theme;
}

function isValidTheme(value: string | null): value is TTheme {
  return value === "dark" || value === "light" || value === "system";
}

const store = {
  getTheme(): TTheme {
    try {
      const theme = localStorage.getItem(STORAGE_KEY);
      return isValidTheme(theme) ? theme : "system";
    } catch {
      return "system";
    }
  },
  saveTheme(theme: TTheme): void {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {}
  },
};

export function ThemeProvider({ children }: Pick<IWrapperProps, "children">) {
  const [theme, setTheme] = useState<TTheme>("system");

  useEffect(() => {
    const savedTheme = store.getTheme();
    applyTheme(savedTheme);
    // oxlint-disable-next-line react/set-state-in-effect
    setTheme(savedTheme);
  }, []);

  useEffect(() => {
    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    function handleChange(event: MediaQueryListEvent) {
      if (theme !== "system") return;
      document.documentElement.classList.toggle("dark", event.matches);
    }
    mql.addEventListener("change", handleChange);
    return () => {
      mql.removeEventListener("change", handleChange);
    };
  }, [theme]);

  function applyTheme(theme: TTheme): void {
    const root = document.documentElement;
    root.classList.add(...disableTransitions);

    const resolvedTheme = resolveTheme(theme);
    root.classList.toggle("dark", resolvedTheme === "dark");

    // Wait two frames so the browser can render the new theme before
    // re-enabling transitions, preventing unwanted animations.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        root.classList.remove(...disableTransitions);
      });
    });
  }

  function cycleToNextTheme(): void {
    const { nextTheme } = themeCycles[theme];
    applyTheme(nextTheme);

    store.saveTheme(nextTheme);
    setTheme(nextTheme);
  }

  return (
    <themeContext.Provider
      value={{ Icon: themeCycles[theme].Icon, cycleToNextTheme, setTheme: applyTheme }}>
      {children}
    </themeContext.Provider>
  );
}
