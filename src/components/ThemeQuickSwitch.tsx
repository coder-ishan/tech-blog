'use client';

import { useTheme } from '@/contexts/ThemeContext';
import { THEME_LABELS } from '@/lib/themeConfig';

export default function ThemeQuickSwitch() {
  const { alternatives, setTheme } = useTheme();

  const handleThemeClick = (index: 0 | 1) => {
    const selectedTheme = alternatives[index];
    setTheme(selectedTheme);
    // After switching, alternatives will auto-regenerate via context
  };

  const getThemeLabel = (index: 0 | 1) => {
    const theme = alternatives[index];
    const colorLabel = THEME_LABELS.colorScheme[theme.colorScheme]
      .split(' ')[0]; // Get first word (e.g., "Dark" from "Dark Hacker (Matrix)")
    const aestheticLabel = THEME_LABELS.aesthetic[theme.aesthetic]
      .split(' ')[0]; // Get first word

    return `${colorLabel} • ${aestheticLabel}`;
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => handleThemeClick(0)}
        className="theme-quick-switch px-3 py-1.5 rounded-full text-sm font-medium hidden sm:block hover:opacity-80"
        style={{
          backgroundColor: 'var(--color-hover-bg)',
          color: 'var(--color-text-primary)',
          border: `1px solid var(--color-border)`,
          fontFamily: 'var(--font-ui)',
        }}
        aria-label={`Switch to ${THEME_LABELS.colorScheme[alternatives[0].colorScheme]} with ${THEME_LABELS.aesthetic[alternatives[0].aesthetic]}`}
      >
        {getThemeLabel(0)}
      </button>

      <button
        onClick={() => handleThemeClick(1)}
        className="theme-quick-switch px-3 py-1.5 rounded-full text-sm font-medium hidden sm:block hover:opacity-80"
        style={{
          backgroundColor: 'var(--color-hover-bg)',
          color: 'var(--color-text-primary)',
          border: `1px solid var(--color-border)`,
          fontFamily: 'var(--font-ui)',
        }}
        aria-label={`Switch to ${THEME_LABELS.colorScheme[alternatives[1].colorScheme]} with ${THEME_LABELS.aesthetic[alternatives[1].aesthetic]}`}
      >
        {getThemeLabel(1)}
      </button>
    </div>
  );
}
