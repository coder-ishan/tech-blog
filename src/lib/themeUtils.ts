import { Theme } from '@/types/theme';
import { AESTHETICS, COLOR_SCHEMES, TYPOGRAPHIES } from './themeConfig';

const STORAGE_KEY_THEME = 'theme-settings';
const STORAGE_KEY_LOCKED = 'theme-locked';

export function randomPick<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

export function generateRandomTheme(): Theme {
  return {
    aesthetic: randomPick(AESTHETICS),
    colorScheme: randomPick(COLOR_SCHEMES),
    typography: randomPick(TYPOGRAPHIES),
  };
}

export function themesMatch(theme1: Theme, theme2: Theme): boolean {
  return (
    theme1.aesthetic === theme2.aesthetic &&
    theme1.colorScheme === theme2.colorScheme &&
    theme1.typography === theme2.typography
  );
}

export function generateAlternatives(currentTheme: Theme): [Theme, Theme] {
  const alt1 = generateRandomTheme();
  let alt2 = generateRandomTheme();

  // Ensure all 3 themes are different
  while (themesMatch(alt2, alt1) || themesMatch(alt2, currentTheme)) {
    alt2 = generateRandomTheme();
  }

  return [alt1, alt2];
}

export function loadTheme(): Theme | null {
  if (typeof window === 'undefined') return null;

  try {
    const isLocked = localStorage.getItem(STORAGE_KEY_LOCKED) === 'true';
    if (!isLocked) return null;

    const saved = localStorage.getItem(STORAGE_KEY_THEME);
    if (!saved) return null;

    return JSON.parse(saved) as Theme;
  } catch {
    return null;
  }
}

export function saveTheme(theme: Theme): void {
  if (typeof window === 'undefined') return;

  try {
    localStorage.setItem(STORAGE_KEY_THEME, JSON.stringify(theme));
    localStorage.setItem(STORAGE_KEY_LOCKED, 'true');
  } catch {
    // Silently fail if localStorage is unavailable
  }
}

export function clearTheme(): void {
  if (typeof window === 'undefined') return;

  try {
    localStorage.removeItem(STORAGE_KEY_LOCKED);
  } catch {
    // Silently fail if localStorage is unavailable
  }
}

export function isThemeLocked(): boolean {
  if (typeof window === 'undefined') return false;

  try {
    return localStorage.getItem(STORAGE_KEY_LOCKED) === 'true';
  } catch {
    return false;
  }
}

export function applyThemeToDOM(theme: Theme): void {
  if (typeof document === 'undefined') return;

  const root = document.documentElement;
  root.setAttribute('data-aesthetic', theme.aesthetic);
  root.setAttribute('data-color-scheme', theme.colorScheme);
  root.setAttribute('data-typography', theme.typography);
}

export function getInitialTheme(): Theme {
  const saved = loadTheme();
  return saved || generateRandomTheme();
}
