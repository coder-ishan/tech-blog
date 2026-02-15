import { Aesthetic, ColorScheme, Typography } from '@/types/theme';

export const AESTHETICS: Aesthetic[] = [
  'minimal',
  'vibrant',
  'editorial',
  'technical',
];

export const COLOR_SCHEMES: ColorScheme[] = [
  'dark-hacker',
  'dracula',
  'nord',
  'solarized',
  'tokyo-night',
];

export const TYPOGRAPHIES: Typography[] = [
  'full-terminal',
  'hybrid',
  'accent',
  'variable',
];

export const THEME_LABELS = {
  aesthetic: {
    minimal: 'Minimal & Modern',
    vibrant: 'Vibrant & Creative',
    editorial: 'Professional & Editorial',
    technical: 'Technical & Developer-focused',
  },
  colorScheme: {
    'dark-hacker': 'Dark Hacker (Matrix)',
    'dracula': 'Dracula/Monokai',
    'nord': 'Nord/Arctic',
    'solarized': 'Solarized',
    'tokyo-night': 'Tokyo Night',
  },
  typography: {
    'full-terminal': 'Full Terminal',
    'hybrid': 'Hybrid Modern',
    'accent': 'Accent Only',
    'variable': 'Variable Mix',
  },
};

export const DEFAULT_THEME = {
  aesthetic: 'technical' as Aesthetic,
  colorScheme: 'dark-hacker' as ColorScheme,
  typography: 'hybrid' as Typography,
};
