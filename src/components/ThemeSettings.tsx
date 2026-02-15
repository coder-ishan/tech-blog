'use client';

import { useTheme } from '@/contexts/ThemeContext';
import { THEME_LABELS } from '@/lib/themeConfig';
import type { Aesthetic, ColorScheme, Typography } from '@/types/theme';

interface ThemeSettingsProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ThemeSettings({ isOpen, onClose }: ThemeSettingsProps) {
  const { currentTheme, setTheme, randomizeTheme, lockTheme, isLocked } = useTheme();

  if (!isOpen) return null;

  const handleAestheticChange = (aesthetic: Aesthetic) => {
    setTheme({ ...currentTheme, aesthetic });
  };

  const handleColorChange = (colorScheme: ColorScheme) => {
    setTheme({ ...currentTheme, colorScheme });
  };

  const handleTypographyChange = (typography: Typography) => {
    setTheme({ ...currentTheme, typography });
  };

  const handleReset = () => {
    setTheme({
      aesthetic: 'technical',
      colorScheme: 'dark-hacker',
      typography: 'hybrid',
    });
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="theme-settings-backdrop fixed inset-0 z-40"
        style={{
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          backdropFilter: 'blur(4px)',
        }}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Settings Panel */}
      <div
        className="theme-settings-panel fixed right-0 top-0 h-full w-full sm:w-96 z-50 overflow-y-auto"
        style={{
          backgroundColor: 'var(--color-surface)',
          color: 'var(--color-text-primary)',
          borderLeft: `var(--border-width) solid var(--color-border)`,
          boxShadow: 'var(--shadow)',
        }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="theme-settings-title"
      >
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2
              id="theme-settings-title"
              className="text-2xl font-bold"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              ⚙ Theme Settings
            </h2>
            <button
              onClick={onClose}
              className="text-2xl hover:opacity-70"
              aria-label="Close settings"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              ✕
            </button>
          </div>

          {/* Aesthetic Dropdown */}
          <div className="mb-6">
            <label
              className="block mb-2 font-semibold"
              style={{ fontFamily: 'var(--font-ui)' }}
            >
              Aesthetic Style
            </label>
            <select
              value={currentTheme.aesthetic}
              onChange={(e) => handleAestheticChange(e.target.value as Aesthetic)}
              className="w-full p-3 rounded"
              style={{
                backgroundColor: 'var(--color-bg)',
                color: 'var(--color-text-primary)',
                border: `1px solid var(--color-border)`,
                fontFamily: 'var(--font-body)',
              }}
            >
              {Object.entries(THEME_LABELS.aesthetic).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          {/* Color Scheme Dropdown */}
          <div className="mb-6">
            <label
              className="block mb-2 font-semibold"
              style={{ fontFamily: 'var(--font-ui)' }}
            >
              Color Scheme
            </label>
            <select
              value={currentTheme.colorScheme}
              onChange={(e) => handleColorChange(e.target.value as ColorScheme)}
              className="w-full p-3 rounded"
              style={{
                backgroundColor: 'var(--color-bg)',
                color: 'var(--color-text-primary)',
                border: `1px solid var(--color-border)`,
                fontFamily: 'var(--font-body)',
              }}
            >
              {Object.entries(THEME_LABELS.colorScheme).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          {/* Typography Dropdown */}
          <div className="mb-6">
            <label
              className="block mb-2 font-semibold"
              style={{ fontFamily: 'var(--font-ui)' }}
            >
              Typography
            </label>
            <select
              value={currentTheme.typography}
              onChange={(e) => handleTypographyChange(e.target.value as Typography)}
              className="w-full p-3 rounded"
              style={{
                backgroundColor: 'var(--color-bg)',
                color: 'var(--color-text-primary)',
                border: `1px solid var(--color-border)`,
                fontFamily: 'var(--font-body)',
              }}
            >
              {Object.entries(THEME_LABELS.typography).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          {/* Lock Theme Checkbox */}
          <div className="mb-6 p-4 rounded" style={{ backgroundColor: 'var(--color-hover-bg)' }}>
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={isLocked}
                onChange={(e) => lockTheme(e.target.checked)}
                className="mr-3 w-5 h-5"
                style={{ accentColor: 'var(--color-primary)' }}
              />
              <div>
                <div className="font-semibold" style={{ fontFamily: 'var(--font-ui)' }}>
                  Lock this theme
                </div>
                <div
                  className="text-sm mt-1"
                  style={{ color: 'var(--color-text-secondary)', fontFamily: 'var(--font-body)' }}
                >
                  Prevents random changes on refresh
                </div>
              </div>
            </label>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={randomizeTheme}
              className="flex-1 py-3 px-4 rounded font-semibold hover:opacity-80"
              style={{
                backgroundColor: 'var(--color-primary)',
                color: 'var(--color-bg)',
                fontFamily: 'var(--font-ui)',
              }}
            >
              🎲 Randomize
            </button>
            <button
              onClick={handleReset}
              className="flex-1 py-3 px-4 rounded font-semibold"
              style={{
                backgroundColor: 'var(--color-hover-bg)',
                color: 'var(--color-text-primary)',
                border: `1px solid var(--color-border)`,
                fontFamily: 'var(--font-ui)',
              }}
            >
              🔄 Reset
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
