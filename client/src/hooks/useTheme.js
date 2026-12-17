import { useCallback, useEffect, useState } from 'react';

export const THEME_STORAGE_KEY = 'theme';
export const DARK_THEME = 'dark';
export const LIGHT_THEME = 'light';
const COLOR_SCHEME_QUERY = '(prefers-color-scheme: dark)';

function isValidTheme(value) {
  return value === DARK_THEME || value === LIGHT_THEME;
}

export function getStoredTheme() {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isValidTheme(stored) ? stored : null;
  } catch {
    return null;
  }
}

export function getSystemTheme() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return DARK_THEME;
  }
  return window.matchMedia(COLOR_SCHEME_QUERY).matches ? DARK_THEME : LIGHT_THEME;
}

export function resolveInitialTheme() {
  const stored = getStoredTheme();
  if (stored) {
    return stored;
  }
  if (typeof document !== 'undefined') {
    const domTheme = document.documentElement.dataset.theme;
    if (isValidTheme(domTheme)) {
      return domTheme;
    }
  }
  return getSystemTheme();
}

function applyThemeToDocument(theme) {
  if (typeof document === 'undefined') {
    return;
  }
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
}

function persistTheme(theme) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage errors in restricted environments
  }
}

/**
 * Manages Light/Dark theme state, DOM attribute synchronization,
 * localStorage persistence, and OS prefers-color-scheme tracking.
 */
export function useTheme() {
  const [theme, setThemeState] = useState(resolveInitialTheme);

  useEffect(() => {
    applyThemeToDocument(theme);
  }, [theme]);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined;
    }

    const mediaQuery = window.matchMedia(COLOR_SCHEME_QUERY);
    const handleChange = (event) => {
      if (getStoredTheme() !== null) {
        return;
      }
      const nextTheme = event.matches ? DARK_THEME : LIGHT_THEME;
      applyThemeToDocument(nextTheme);
      setThemeState(nextTheme);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  const setTheme = useCallback((nextTheme) => {
    if (!isValidTheme(nextTheme)) {
      return;
    }
    persistTheme(nextTheme);
    applyThemeToDocument(nextTheme);
    setThemeState(nextTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((current) => {
      const nextTheme = current === DARK_THEME ? LIGHT_THEME : DARK_THEME;
      persistTheme(nextTheme);
      applyThemeToDocument(nextTheme);
      return nextTheme;
    });
  }, []);

  return {
    theme,
    isDark: theme === DARK_THEME,
    setTheme,
    toggleTheme,
  };
}
