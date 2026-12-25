import { useContext } from "react";

import { type IThemeContext, themeContext } from "@/context/theme-context";

export function useTheme(): IThemeContext {
  const context = useContext(themeContext);
  if (!context) {
    throw new Error("useTheme, ThemeProvider içerisinde kullanılmalıdır.");
  }
  return context;
}
