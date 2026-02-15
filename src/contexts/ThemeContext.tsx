'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { Theme, ThemeContextValue } from '@/types/theme';
import {
  getInitialTheme,
  applyThemeToDOM,
  generateAlternatives,
  generateRandomTheme,
  saveTheme,
  clearTheme,
  isThemeLocked,
} from '@/lib/themeUtils';

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeContextProvider({ children }: { children: ReactNode }) {
  const [currentTheme, setCurrentTheme] = useState<Theme>(getInitialTheme);
  const [isLocked, setIsLocked] = useState<boolean>(false);
  const [alternatives, setAlternatives] = useState<[Theme, Theme]>([
    generateRandomTheme(),
    generateRandomTheme(),
  ]);

  // Initialize theme on mount
  useEffect(() => {
    const locked = isThemeLocked();
    setIsLocked(locked);

    const theme = getInitialTheme();
    setCurrentTheme(theme);
    applyThemeToDOM(theme);

    // Generate alternatives
    setAlternatives(generateAlternatives(theme));
  }, []);

  // Apply theme to DOM whenever it changes
  useEffect(() => {
    applyThemeToDOM(currentTheme);
  }, [currentTheme]);

  const setTheme = (theme: Theme) => {
    setCurrentTheme(theme);
    if (isLocked) {
      saveTheme(theme);
    }
    // Regenerate alternatives when theme changes
    setAlternatives(generateAlternatives(theme));
  };

  const randomizeTheme = () => {
    const newTheme = generateRandomTheme();
    setTheme(newTheme);
  };

  const lockTheme = (locked: boolean) => {
    setIsLocked(locked);
    if (locked) {
      saveTheme(currentTheme);
    } else {
      clearTheme();
    }
  };

  const regenerateAlternatives = () => {
    setAlternatives(generateAlternatives(currentTheme));
  };

  return (
    <ThemeContext.Provider
      value={{
        currentTheme,
        setTheme,
        randomizeTheme,
        lockTheme,
        isLocked,
        alternatives,
        regenerateAlternatives,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeContextProvider');
  }
  return context;
}
