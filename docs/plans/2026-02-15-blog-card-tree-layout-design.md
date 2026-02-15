# Blog Card Tree-Style Layout Design

**Date:** 2026-02-15
**Status:** Approved
**Author:** Design brainstorming session

## Overview

Redesign blog post cards with a terminal-themed tree-style layout that prioritizes scanability, information density, and authentic command-line aesthetics.

## Goals

- **Scanability**: Quick browsing to find interesting posts
- **Information density**: Fit more posts on screen with compact layout
- **Terminal authenticity**: Strong command-line/hacker aesthetic
- **Excerpt prominence**: Keep excerpt visible but constrained to single line

## Design Decision

Selected **Tree-Style Command Prompt Layout** after evaluating three options:
1. Terminal File Listing (boxed)
2. Command Prompt Compact (tree-style) ← **Selected**
3. Terminal Window Style

### Why Tree-Style?

- Highest information density
- Pure terminal aesthetic (command prompt + tree characters)
- Clear visual separation via dividers
- Excerpt truncation keeps cards compact
- No heavy borders or containers

## Visual Structure

```
> post-title  [2024-01-15] [3 min]
└─ Excerpt text truncated to single line with ellipsis...
─────────────────────────────────────────────────────────

> another-post  [2024-01-20] [5 min]
└─ This is another post with a longer excerpt that...
─────────────────────────────────────────────────────────
```

### Layout Components

**Line 1: Command prompt row**
- `>` prompt character (green accent, Space Mono bold)
- Post title (Space Mono, text-sm/base, normal weight)
- Date badge `[YYYY-MM-DD]` (Space Mono, text-xs/sm)
- Read time badge `[X min]` (Space Mono, text-xs/sm)

**Line 2: Excerpt line**
- `└─` tree branch character (secondary color)
- Single-line excerpt (Inter font, text-xs/sm)
- CSS truncation with ellipsis

**Line 3: Divider**
- `───` horizontal separator (border color, 0.3 opacity)
- Full-width line between posts

## Typography

### Font Hierarchy

```
> prompt          Space Mono, bold, --color-primary
  title           Space Mono, normal, text-sm/base, --color-text-primary
  [badges]        Space Mono, text-xs/sm, --color-text-secondary
└─ tree char      --color-text-secondary
   excerpt        Inter, text-xs/sm, --color-text-secondary
─── divider       --color-border, opacity: 0.3
```

### Sizing Strategy

- **Mobile** (< 640px): text-sm title, text-xs metadata/excerpt
- **Desktop** (≥ 640px): text-base title, text-sm metadata/excerpt

## Styling

### Container
- No background or padding (flat design)
- Cursor: Custom terminal block cursor (`█`)
- Transition: 0.3s ease on all properties

### Hover State
- Background: `rgba(0, 255, 65, 0.05)` (very subtle tint)
- Divider opacity: `0.3 → 0.5`
- No transform or text color changes
- Maintains layout stability

### Spacing
- Gap between prompt and title: `0.5rem`
- Gap between metadata badges: `0.25rem`
- Line height: `1.6`
- Card spacing: `1rem` between cards (reduced from 1.5rem)
- Container: `space-y-4` (reduced from space-y-6)

## Behavior

### Truncation
```css
.excerpt-text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}
```

### Responsive Behavior

**Mobile**: If title is too long, stack metadata on second line:
```
> very-long-post-title-here
[2024-01-15] [3 min]
└─ excerpt...
```

**Desktop**: Keep all inline:
```
> post-title  [2024-01-15] [3 min]
└─ excerpt...
```

### Interactions
- Entire card is clickable link
- Navigates to `/posts/[id]`
- Hover shows subtle background tint
- No lift or movement animations

### Load Animations
- Reuse existing `fade-in-up` animation
- Stagger with `stagger-1` through `stagger-6` classes
- 0.1s delay increment per card

## Component Structure

### BlogPostCard.tsx

```typescript
type BlogPostCardProps = {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  readTime: string;
};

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

  <div className="divider">
    ───────────────────────────────────────
  </div>
</Link>
```

### Required CSS Classes

- `.terminal-prompt-card` - Container with hover, cursor, transitions
- `.prompt-line` - Flex row with space-between alignment
- `.prompt` - Green `>` character styling
- `.title` - Post title
- `.metadata` - Right-aligned badges container
- `.badge` - Individual bracket-wrapped metadata
- `.excerpt-line` - Flex row for tree + excerpt
- `.tree-char` - `└─` styling
- `.excerpt-text` - Truncated text with ellipsis
- `.divider` - Horizontal separator

### Parent Container

```typescript
<div className="space-y-4">
  {allPostsData.map((post, index) => (
    <div key={post.id} className={`fade-in-up stagger-${Math.min(index + 1, 6)}`}>
      <BlogPostCard {...post} />
    </div>
  ))}
</div>
```

## Implementation Notes

### Terminal Cursor
Implement custom cursor using CSS:
```css
.terminal-prompt-card {
  cursor: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><text y="14" style="font-size:14px;font-family:monospace;fill:rgb(0,255,65)">█</text></svg>') 8 8, pointer;
}
```

### Divider Generation
Use CSS to generate dynamic-width divider or calculate based on container width. Alternative: Use border-top with dashed style for cleaner implementation.

### Accessibility
- Maintain semantic HTML structure
- Ensure sufficient color contrast (terminal green meets WCAG AA)
- Preserve focus states for keyboard navigation
- Test with screen readers

## Success Metrics

- Cards are more compact (reduced vertical space by ~30%)
- Users can scan 4-5 posts without scrolling (mobile)
- Terminal aesthetic is immediately recognizable
- Excerpt readability remains high despite truncation
- Load animations feel smooth and professional

## Future Considerations

- Add tags/categories as additional badges `[tag1] [tag2]`
- Consider syntax highlighting for code post titles
- Experiment with color-coded status indicators
- Add keyboard shortcuts for navigation (j/k vim-style)
