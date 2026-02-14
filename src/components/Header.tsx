'use client';

import Link from 'next/link';
import { useState } from 'react';
import ThemeToggleButton from './ThemeToggleButton';
import ThemeQuickSwitch from './ThemeQuickSwitch';
import ThemeSettings from './ThemeSettings';

const Header = () => {
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <>
      <header
        className="py-4 px-8"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderBottom: `var(--border-width) solid var(--color-border)`,
        }}
      >
        <div
          className="container mx-auto flex justify-between items-center"
          style={{ maxWidth: 'var(--max-width)' }}
        >
          <Link
            href="/"
            className="text-2xl font-bold hover:opacity-80"
            style={{
              color: 'var(--color-text-primary)',
              fontFamily: 'var(--font-heading)',
            }}
          >
            MyBlog
          </Link>

          <nav className="flex items-center gap-4">
            <ThemeQuickSwitch />

            <button
              onClick={() => setSettingsOpen(true)}
              className="text-xl hover:opacity-70"
              aria-label="Open theme settings"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              ⚙
            </button>

            <Link
              href="/about"
              className="hover:opacity-70"
              style={{
                color: 'var(--color-text-secondary)',
                fontFamily: 'var(--font-ui)',
              }}
            >
              About
            </Link>

            <ThemeToggleButton />
          </nav>
        </div>
      </header>

      <ThemeSettings isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </>
  );
};

export default Header;
