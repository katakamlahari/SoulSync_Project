import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Theme } from '../types/database';
import { getTheme, getStoredTheme, setTheme as storeTheme, themeVariables, themes } from '../lib/theme';

interface ThemeContextType {
  theme: Theme;
  themeConfig: ReturnType<typeof getTheme>;
  setTheme: (theme: Theme) => void;
  allThemes: typeof themes;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(getStoredTheme());

  const setTheme = (t: Theme) => {
    setThemeState(t);
    storeTheme(t);
  };

  const themeConfig = getTheme(theme);

  useEffect(() => {
    const root = document.documentElement;
    const vars = themeVariables[theme];

    root.style.setProperty('--app-bg', vars.bg);
    root.style.setProperty('--app-surface', vars.surface);
    root.style.setProperty('--app-text', vars.text);
    root.style.setProperty('--app-accent', vars.accent);
    root.style.setProperty('--app-glow', vars.glow);
    root.style.setProperty('--app-gradient', vars.gradient);
    root.style.setProperty('color-scheme', theme === 'dark' ? 'dark' : 'light');
    root.style.background = vars.bg;
    root.style.backgroundImage = vars.gradient;
    root.style.color = vars.text;
    root.setAttribute('data-theme', theme);
    document.body.style.background = vars.bg;
    document.body.style.color = vars.text;
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, themeConfig, setTheme, allThemes: themes }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
