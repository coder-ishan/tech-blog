export type Aesthetic = 'minimal' | 'vibrant' | 'editorial' | 'technical';

export type ColorScheme =
  | 'dark-hacker'
  | 'dracula'
  | 'nord'
  | 'solarized'
  | 'tokyo-night';

export type Typography =
  | 'full-terminal'
  | 'hybrid'
  | 'accent'
  | 'variable';

export interface Theme {
  aesthetic: Aesthetic;
  colorScheme: ColorScheme;
  typography: Typography;
}

export interface ThemeContextValue {
  currentTheme: Theme;
  setTheme: (theme: Theme) => void;
  randomizeTheme: () => void;
  lockTheme: (locked: boolean) => void;
  isLocked: boolean;
  alternatives: [Theme, Theme];
  regenerateAlternatives: () => void;
}
