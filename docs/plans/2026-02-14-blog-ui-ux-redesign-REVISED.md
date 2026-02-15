# Blog UI/UX Redesign Implementation Plan (REVISED)

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Implement a dynamic theming system with 60 theme combinations (4 aesthetics × 5 colors × 4 typography) that randomizes on page refresh with user lock capability.

**Architecture:** CSS Variables + React Context pattern. Theme values defined as CSS custom properties, React manages state and applies data attributes to root element, CSS automatically responds to attribute changes. No runtime CSS generation for optimal performance.

**Tech Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS 4, CSS Custom Properties

**Revision Notes:** Added Tasks 0A-0F to create missing blog foundation (Header, Footer, ThemeProvider, etc.) before they're referenced in later tasks.

---

## Task 0A: Create Directory Structure

**Step 1: Create required directories**

Run:
```bash
mkdir -p src/components src/lib src/types src/styles/themes src/contexts
mkdir -p posts
```

**Step 2: Verify directories created**

Run: `ls -la src/`
Expected: See components, lib, types, styles, contexts directories

**Step 3: Commit**

```bash
git add -A
git commit -m "chore: create project directory structure

- Add src/components for React components
- Add src/lib for utilities
- Add src/types for TypeScript types
- Add src/styles/themes for theme CSS
- Add src/contexts for React contexts
- Add posts for blog content

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## Task 0B: Create Basic Blog Posts System

**Files:**
- Create: `src/lib/posts.ts`
- Create: `posts/first-post.md`
- Create: `posts/second-post.md`

**Step 1: Install gray-matter**

Run: `npm install gray-matter`

**Step 2: Create posts utility**

Create `src/lib/posts.ts`:

```typescript
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const postsDirectory = path.join(process.cwd(), 'posts');

export interface PostData {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  readTime: string;
  content?: string;
}

export function getSortedPostsData(): PostData[] {
  // Get file names under /posts
  const fileNames = fs.readdirSync(postsDirectory);
  const allPostsData = fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => {
      // Remove ".md" from file name to get id
      const id = fileName.replace(/\.md$/, '');

      // Read markdown file as string
      const fullPath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');

      // Use gray-matter to parse the post metadata section
      const matterResult = matter(fileContents);

      // Combine the data with the id
      return {
        id,
        title: matterResult.data.title,
        date: matterResult.data.date,
        excerpt: matterResult.data.excerpt,
        readTime: matterResult.data.readTime || '5 min read',
      };
    });

  // Sort posts by date
  return allPostsData.sort((a, b) => {
    if (a.date < b.date) {
      return 1;
    } else {
      return -1;
    }
  });
}

export function getPostData(id: string): PostData {
  const fullPath = path.join(postsDirectory, `${id}.md`);
  const fileContents = fs.readFileSync(fullPath, 'utf8');

  // Use gray-matter to parse the post metadata section
  const matterResult = matter(fileContents);

  // Combine the data with the id
  return {
    id,
    content: matterResult.content,
    title: matterResult.data.title,
    date: matterResult.data.date,
    excerpt: matterResult.data.excerpt,
    readTime: matterResult.data.readTime || '5 min read',
  };
}
```

**Step 3: Create sample blog posts**

Create `posts/first-post.md`:

```markdown
---
title: 'Welcome to My Blog'
date: '2024-01-15'
excerpt: 'An introduction to my personal blog and what you can expect to find here.'
readTime: '3 min read'
---

# Welcome!

This is my first blog post. Stay tuned for more content!
```

Create `posts/second-post.md`:

```markdown
---
title: 'Getting Started with Next.js'
date: '2024-01-20'
excerpt: 'Learn the basics of building modern web applications with Next.js and React.'
readTime: '5 min read'
---

# Getting Started with Next.js

Next.js is a powerful framework for building React applications.
```

**Step 4: Test posts loading**

Run: `npm run build`
Expected: No errors

**Step 5: Commit**

```bash
git add src/lib/posts.ts posts/ package.json package-lock.json
git commit -m "feat: add blog posts system with sample content

- Create posts utility with gray-matter
- Add getSortedPostsData and getPostData functions
- Create two sample blog posts
- Install gray-matter dependency

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## Task 0C: Create Basic Header Component

**Files:**
- Create: `src/components/Header.tsx`

**Step 1: Write basic Header component**

Create `src/components/Header.tsx`:

```typescript
import Link from 'next/link';

const Header = () => {
  return (
    <header className="border-b py-4 px-8">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold">
          MyBlog
        </Link>
        <nav className="flex items-center gap-4">
          <Link href="/about" className="hover:underline">
            About
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
```

**Step 2: Test component compilation**

Run: `npm run build`
Expected: No TypeScript errors

**Step 3: Commit**

```bash
git add src/components/Header.tsx
git commit -m "feat: add basic Header component

- Create Header with logo and navigation
- Include About link
- Will be enhanced with theme controls later

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## Task 0D: Create Basic Footer Component

**Files:**
- Create: `src/components/Footer.tsx`

**Step 1: Write basic Footer component**

Create `src/components/Footer.tsx`:

```typescript
const Footer = () => {
  return (
    <footer className="border-t py-4 px-8 mt-8">
      <div className="container mx-auto text-center text-gray-600">
        <p>&copy; {new Date().getFullYear()} MyBlog. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
```

**Step 2: Test component compilation**

Run: `npm run build`
Expected: No TypeScript errors

**Step 3: Commit**

```bash
git add src/components/Footer.tsx
git commit -m "feat: add basic Footer component

- Create Footer with copyright notice
- Will be enhanced with theme variables later

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## Task 0E: Create Basic ThemeProvider Component

**Files:**
- Create: `src/components/ThemeProvider.tsx`

**Step 1: Install next-themes**

Run: `npm install next-themes`

**Step 2: Write basic ThemeProvider component**

Create `src/components/ThemeProvider.tsx`:

```typescript
'use client';

import { ThemeProvider as NextThemesProvider } from 'next-themes';
import { type ThemeProviderProps } from 'next-themes/dist/types';

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
```

**Step 3: Test component compilation**

Run: `npm run build`
Expected: No TypeScript errors

**Step 4: Commit**

```bash
git add src/components/ThemeProvider.tsx package.json package-lock.json
git commit -m "feat: add basic ThemeProvider component

- Wrap next-themes for dark mode support
- Will be enhanced with custom theme context later

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## Task 0F: Create Basic BlogPostCard Component

**Files:**
- Create: `src/components/BlogPostCard.tsx`

**Step 1: Write basic BlogPostCard component**

Create `src/components/BlogPostCard.tsx`:

```typescript
import Link from 'next/link';

type BlogPostCardProps = {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  readTime: string;
};

const BlogPostCard = ({ id, title, date, excerpt, readTime }: BlogPostCardProps) => {
  return (
    <Link
      href={`/posts/${id}`}
      className="block mb-8 p-6 border rounded-lg hover:shadow-lg transition-shadow"
    >
      <h2 className="text-2xl font-bold mb-2">{title}</h2>
      <div className="flex items-center text-gray-600 mb-2">
        <span>{new Date(date).toLocaleDateString()}</span>
        <span className="mx-2">&middot;</span>
        <span>{readTime}</span>
      </div>
      <p className="text-gray-700">{excerpt}</p>
    </Link>
  );
};

export default BlogPostCard;
```

**Step 2: Test component compilation**

Run: `npm run build`
Expected: No TypeScript errors

**Step 3: Commit**

```bash
git add src/components/BlogPostCard.tsx
git commit -m "feat: add basic BlogPostCard component

- Display post title, date, excerpt, read time
- Link to individual post page
- Will be enhanced with theme variables later

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## Task 0G: Create ThemeToggleButton Component

**Files:**
- Create: `src/components/ThemeToggleButton.tsx`

**Step 1: Write ThemeToggleButton component**

Create `src/components/ThemeToggleButton.tsx`:

```typescript
'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

const ThemeToggleButton = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="p-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700"
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? '🌞' : '🌙'}
    </button>
  );
};

export default ThemeToggleButton;
```

**Step 2: Test component compilation**

Run: `npm run build`
Expected: No TypeScript errors

**Step 3: Commit**

```bash
git add src/components/ThemeToggleButton.tsx
git commit -m "feat: add ThemeToggleButton component

- Toggle between light and dark mode
- Uses next-themes for theme management
- Prevents hydration mismatch

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## Task 0H: Update Layout with Basic Components

**Files:**
- Modify: `src/app/layout.tsx`

**Step 1: Update layout to include Header and Footer**

Modify `src/app/layout.tsx`:

```typescript
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "My Personal Blog",
  description: "A blog created with Next.js and Tailwind CSS.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
```

**Step 2: Update home page to display blog posts**

Modify `src/app/page.tsx`:

```typescript
import { getSortedPostsData } from '@/lib/posts';
import BlogPostCard from '@/components/BlogPostCard';

export default function Home() {
  const allPostsData = getSortedPostsData();

  return (
    <section className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">Blog</h1>
      <div>
        {allPostsData.map(({ id, date, title, excerpt, readTime }) => (
          <BlogPostCard
            key={id}
            id={id}
            date={date}
            title={title}
            excerpt={excerpt}
            readTime={readTime}
          />
        ))}
      </div>
    </section>
  );
}
```

**Step 3: Test in dev mode**

Run: `npm run dev`
Expected:
- Blog displays with Header and Footer
- Two blog posts visible
- Dark mode toggle works

**Step 4: Commit**

```bash
git add src/app/layout.tsx src/app/page.tsx
git commit -m "feat: integrate basic blog components in layout

- Add Header and Footer to layout
- Wrap app with ThemeProvider
- Display blog posts on home page
- Basic blog foundation complete

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## Task 1: Setup Theme Types and Configuration

**Files:**
- Create: `src/types/theme.ts`
- Create: `src/lib/themeConfig.ts`

**Step 1: Write type definitions**

Create `src/types/theme.ts`:

```typescript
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
```

**Step 2: Create theme configuration**

Create `src/lib/themeConfig.ts`:

```typescript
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
```

**Step 3: Verify TypeScript compilation**

Run: `npm run build`
Expected: No TypeScript errors

**Step 4: Commit**

```bash
git add src/types/theme.ts src/lib/themeConfig.ts
git commit -m "feat: add theme types and configuration

- Define Aesthetic, ColorScheme, Typography types
- Create theme configuration with all options
- Add theme labels for UI display
- Define default theme

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## Task 2: Create Theme Utility Functions

**Files:**
- Create: `src/lib/themeUtils.ts`

**Step 1: Write utility functions**

Create `src/lib/themeUtils.ts`:

```typescript
import { Theme } from '@/types/theme';
import { AESTHETICS, COLOR_SCHEMES, TYPOGRAPHIES, DEFAULT_THEME } from './themeConfig';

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
```

**Step 2: Verify TypeScript compilation**

Run: `npm run build`
Expected: No TypeScript errors

**Step 3: Commit**

```bash
git add src/lib/themeUtils.ts
git commit -m "feat: add theme utility functions

- Random theme generation
- Theme comparison and validation
- Alternative theme generation (ensures uniqueness)
- localStorage persistence helpers
- DOM application function
- Initial theme loading logic

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

_[Continue with remaining tasks from original plan: Task 3 onwards - CSS variables, ThemeContext, components, etc.]_

**Note:** Tasks 3-20 from the original plan remain unchanged. The key changes are:
- Added Tasks 0A-0H to create the blog foundation
- These tasks create all components BEFORE they're referenced in later tasks
- Ensures smooth execution without missing dependencies
