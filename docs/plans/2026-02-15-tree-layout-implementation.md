# Tree-Style Blog Card Layout Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Implement tree-style terminal blog card layout with command prompt aesthetics, single-line truncated excerpts, and compact spacing.

**Architecture:** Replace current vertical card layout with flat terminal-style design using command prompt (`>`), tree characters (`└─`), and horizontal dividers. Uses CSS truncation for excerpts and custom terminal cursor.

**Tech Stack:** Next.js, React, TypeScript, Tailwind CSS, CSS Modules

---

## Task 1: Add Terminal Card CSS Styles

**Files:**
- Create: `src/styles/terminal-cards.css`
- Modify: `src/app/globals.css:6` (add import)

**Step 1: Create terminal card styles file**

Create `src/styles/terminal-cards.css`:

```css
/* Terminal-style blog card layout */

.terminal-prompt-card {
  display: block;
  text-decoration: none;
  transition: all 0.3s ease;
  cursor: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><text y="14" style="font-size:14px;font-family:monospace;fill:rgb(0,255,65)">█</text></svg>') 8 8, pointer;
  padding: 0.75rem 0;
}

.terminal-prompt-card:hover {
  background-color: rgba(0, 255, 65, 0.05);
  padding-left: 0.5rem;
  padding-right: 0.5rem;
  margin-left: -0.5rem;
  margin-right: -0.5rem;
}

.terminal-prompt-card:hover .divider {
  opacity: 0.5;
}

/* Prompt line - command row */
.prompt-line {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
  line-height: 1.6;
  margin-bottom: 0.25rem;
}

.prompt {
  color: var(--color-primary);
  font-family: var(--font-ui);
  font-weight: bold;
  flex-shrink: 0;
}

.title {
  color: var(--color-text-primary);
  font-family: var(--font-ui);
  flex-grow: 1;
  font-size: 0.875rem; /* text-sm */
}

@media (min-width: 640px) {
  .title {
    font-size: 1rem; /* text-base */
  }
}

.metadata {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  flex-shrink: 0;
}

.badge {
  color: var(--color-text-secondary);
  font-family: var(--font-ui);
  font-size: 0.75rem; /* text-xs */
}

@media (min-width: 640px) {
  .badge {
    font-size: 0.875rem; /* text-sm */
  }
}

/* Excerpt line - tree style */
.excerpt-line {
  display: flex;
  gap: 0.5rem;
  line-height: 1.6;
  margin-bottom: 0.5rem;
}

.tree-char {
  color: var(--color-text-secondary);
  font-family: var(--font-ui);
  flex-shrink: 0;
}

.excerpt-text {
  color: var(--color-text-secondary);
  font-family: var(--font-body);
  font-size: 0.75rem; /* text-xs */
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
  min-width: 0;
}

@media (min-width: 640px) {
  .excerpt-text {
    font-size: 0.875rem; /* text-sm */
  }
}

/* Divider line */
.divider {
  color: var(--color-border);
  opacity: 0.3;
  font-family: var(--font-ui);
  font-size: 0.75rem;
  line-height: 1;
  user-select: none;
  transition: opacity 0.3s ease;
  overflow: hidden;
  white-space: nowrap;
}
```

**Step 2: Import terminal card styles in globals.css**

Add import after existing imports in `src/app/globals.css`:

```css
@import '../styles/animations.css';
@import '../styles/terminal-cards.css';
```

**Step 3: Verify styles load**

Action: Check browser dev tools for CSS errors
Expected: No errors, new classes available

**Step 4: Commit CSS foundation**

```bash
git add src/styles/terminal-cards.css src/app/globals.css
git commit -m "feat: add terminal-style blog card CSS

- Create terminal-cards.css with tree layout styles
- Add custom terminal cursor
- Implement hover effects with subtle glow
- Add responsive typography (text-xs/sm/base)
- Include excerpt truncation with ellipsis

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## Task 2: Update BlogPostCard Component

**Files:**
- Modify: `src/components/BlogPostCard.tsx:1-60`

**Step 1: Rewrite BlogPostCard with tree layout**

Replace entire `src/components/BlogPostCard.tsx`:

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
  // Format date to YYYY-MM-DD
  const formattedDate = new Date(date).toISOString().split('T')[0];

  // Generate divider based on screen width (using a long default)
  const divider = '─'.repeat(60);

  return (
    <Link href={`/posts/${id}`} className="terminal-prompt-card">
      <div className="prompt-line">
        <span className="prompt">&gt;</span>
        <span className="title">{title}</span>
        <span className="metadata">
          <span className="badge">[{formattedDate}]</span>
          <span className="badge">[{readTime}]</span>
        </span>
      </div>

      <div className="excerpt-line">
        <span className="tree-char">└─</span>
        <span className="excerpt-text">{excerpt}</span>
      </div>

      <div className="divider">{divider}</div>
    </Link>
  );
};

export default BlogPostCard;
```

**Step 2: Check component in browser**

Action: Start dev server (`npm run dev`), navigate to `localhost:3000`
Expected: Cards render with tree layout, truncated excerpts

**Step 3: Test responsive behavior**

Action: Resize browser window to mobile width (< 640px)
Expected:
- Title font-size reduces to text-sm
- Badges reduce to text-xs
- Layout remains intact

**Step 4: Test hover interaction**

Action: Hover over blog cards
Expected:
- Subtle green background tint appears
- Terminal cursor displays
- Divider opacity increases
- No jerky movements

**Step 5: Commit component update**

```bash
git add src/components/BlogPostCard.tsx
git commit -m "feat: implement tree-style blog card layout

- Replace vertical layout with terminal command prompt style
- Add > prompt, tree characters, and divider
- Implement single-line truncated excerpts
- Format date to ISO format (YYYY-MM-DD)
- Apply terminal-prompt-card CSS classes

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## Task 3: Update Page Container Spacing

**Files:**
- Modify: `src/app/page.tsx:20`

**Step 1: Reduce card spacing in page.tsx**

Change `space-y-6` to `space-y-4` in `src/app/page.tsx`:

```typescript
      <div className="space-y-4">
        {allPostsData.map(({ id, date, title, excerpt, readTime }, index) => (
```

**Step 2: Verify increased density**

Action: Check homepage in browser
Expected: Less vertical space between cards, more posts visible

**Step 3: Commit spacing update**

```bash
git add src/app/page.tsx
git commit -m "feat: reduce blog card spacing for density

- Change space-y-6 to space-y-4
- Increases posts visible without scrolling
- Aligns with compact terminal aesthetic

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## Task 4: Visual Testing & Refinement

**Files:**
- Review: All modified files

**Step 1: Cross-browser testing**

Test in Chrome, Firefox, Safari:
- Terminal cursor displays correctly
- Truncation works properly
- Hover effects are consistent
- Animations are smooth

**Step 2: Mobile testing**

Test on mobile device or responsive mode:
- Cards remain readable at small sizes
- Metadata wraps gracefully if needed
- Touch targets are adequate
- Terminal cursor works on touch devices

**Step 3: Accessibility check**

Verify:
- Focus states visible on keyboard navigation
- Color contrast meets WCAG AA (green text on dark bg)
- Screen reader announces cards properly
- Semantic HTML structure maintained

**Step 4: Dark/Light mode testing**

Toggle theme and verify:
- Terminal green adapts correctly
- Divider visibility in both modes
- Hover effects work in both themes
- Text remains readable

**Step 5: Animation check**

Verify:
- Cards fade in with stagger effect
- No animation jank or flicker
- Transitions are smooth (0.3s)
- Boot sequence feels professional

---

## Task 5: Documentation & Cleanup

**Files:**
- Create: `docs/components/BlogPostCard.md` (optional)
- Review: All commits

**Step 1: Review all changes**

Action: `git log --oneline -5`
Expected: Clean commit history with descriptive messages

**Step 2: Test final build**

```bash
npm run build
npm run start
```

Expected: Production build succeeds, no console errors

**Step 3: Screenshot for documentation** (optional)

Action: Take screenshots of:
- Desktop view with multiple cards
- Mobile view
- Hover state
- Dark/light mode comparison

**Step 4: Update any relevant docs** (optional)

If component docs exist, update with new layout structure.

**Step 5: Final verification commit** (if needed)

If any final tweaks were made, commit them:

```bash
git add .
git commit -m "chore: final refinements to tree layout

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

---

## Success Criteria

✅ Blog cards display tree-style layout with `>` prompt
✅ Excerpts truncate to single line with ellipsis
✅ Divider separates each card clearly
✅ Terminal cursor appears on hover
✅ Hover shows subtle green tint (0.05 opacity)
✅ Spacing reduced to `space-y-4` for density
✅ Typography scales responsively (text-xs → text-sm → text-base)
✅ Animations work smoothly with stagger effect
✅ Works in dark and light modes
✅ Accessible via keyboard and screen readers

---

## Rollback Plan

If issues arise:

```bash
# Revert to previous card layout
git revert HEAD~3..HEAD

# Or restore specific file
git checkout feature/ui-redesign~3 -- src/components/BlogPostCard.tsx
```

---

## Future Enhancements

- Add tags/categories as additional `[tag]` badges
- Implement keyboard navigation (j/k vim-style)
- Add color-coded status indicators
- Syntax highlighting for code-related post titles
- Experiment with interactive divider (clickable to expand excerpt)
