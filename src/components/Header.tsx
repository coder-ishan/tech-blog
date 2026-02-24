'use client';

import Link from 'next/link';
import ThemeToggleButton from './ThemeToggleButton';

const Header = () => {
  return (
    <header
      className="py-4 px-4 sm:px-6 lg:px-8 slide-in-left"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderBottom: `var(--border-width) solid var(--color-border)`,
        boxShadow: '0 2px 8px rgba(0, 255, 65, 0.1)',
      }}
    >
      <div
        className="mx-auto flex justify-between items-center"
        style={{ maxWidth: 'var(--max-width)' }}
      >
        <Link
          href="/"
          className="text-base sm:text-lg font-bold terminal-glitch transition-all"
          style={{
            color: 'var(--color-text-primary)',
            fontFamily: 'var(--font-heading)',
            textShadow: '0 0 4px rgba(0, 255, 65, 0.3)',
          }}
        >
          &gt; coder-ishan-blog_
        </Link>

        <nav className="flex items-center gap-3 sm:gap-4">
          <Link
            href="/"
            className="hover:opacity-70 text-xs sm:text-sm transition-all"
            style={{
              color: 'var(--color-text-secondary)',
              fontFamily: 'var(--font-ui)',
            }}
          >
            [ Home ]
          </Link>
          <Link
            href="/about"
            className="hover:opacity-70 text-xs sm:text-sm transition-all"
            style={{
              color: 'var(--color-text-secondary)',
              fontFamily: 'var(--font-ui)',
            }}
          >
            [ About ]
          </Link>
          <ThemeToggleButton />
        </nav>
      </div>
    </header>
  );
};

export default Header;
