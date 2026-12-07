import { useCallback, useEffect, useState } from 'react';

export type ThemeMode = 'dark' | 'light';

const THEME_KEY = 'cw_theme';

function resolveInitialTheme(): ThemeMode {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === 'light' || saved === 'dark') return saved;
  return 'light';
}

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(resolveInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    const metaTheme = document.getElementById('metaThemeColor');

    if (theme === 'light') {
      root.classList.remove('dark');
      root.classList.add('light');
      metaTheme?.setAttribute('content', '#eef3ef');
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
      metaTheme?.setAttribute('content', '#131315');
    }
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return { theme, toggleTheme };
}
