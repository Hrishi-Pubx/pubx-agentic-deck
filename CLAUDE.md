# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A local-first doc website + slide-style deck for a 1-hour seminar on Cursor-based agentic development. Built with Next.js (App Router), Tailwind CSS, and Framer Motion.

## Commands

```bash
npm install          # Install dependencies
npm run dev          # Start dev server (default: http://localhost:3000)
npm run dev -- --port 5174  # Use custom port
npm run build        # Production build
```

Key URLs:
- `/docs/intro` - Docs landing (root redirects here)
- `/deck` - Slide deck mode
- `/docs/references` - Sources

## Architecture

### Content System

All content is authored in `src/content/docs.tsx` as TypeScript data structures:
- `DOCS` array contains all `DocPage` objects with sections, examples, code snippets, citations, and deck slides
- `DOC_BY_SLUG` provides slug-based lookup
- `NAV_GROUPS` generates sidebar navigation from the DOCS array
- `getAllSlides()` flattens deck slides from all pages for deck mode

### Routing

- `/` - Redirects to `/docs/intro`
- `/docs/[slug]` - Dynamic doc pages rendered from `DOC_BY_SLUG`
- `/deck` - Client-side slide presentation with keyboard navigation (arrow keys, space, page up/down)
- `/docs/references` - Static references page

### Components

- `SidebarNav` - Animated navigation sidebar with gradient active indicator
- `TopBar` - Top navigation with glassmorphism effect
- `CodeBlock` - Syntax-highlighted code blocks with language-colored indicator
- `CopyButton` - Animated copy-to-clipboard with icon transitions

### Animation System

Animations are defined in `src/lib/animations.ts` using Framer Motion:
- `staggerContainer` / `fadeUpItem` - Staggered entrance animations
- `bulletContainer` / `bulletItem` - Deck slide bullet animations
- `slideTransition` - Deck slide transitions
- `cardHover` - Card hover effects
- `buttonVariants` - Button hover/tap effects

### Design Tokens

CSS custom properties in `src/app/globals.css`:
- Accent gradient: `--accent-1` (indigo) → `--accent-2` (violet) → `--accent-3` (purple)
- `--gradient-accent`, `--gradient-subtle`, `--gradient-glow`
- `--glass-bg`, `--glass-border` for glassmorphism
- Utility classes: `.gradient-text`, `.glass-card`, `.gradient-border`, `.animated-underline`

### Content Types

```typescript
DocPage {
  slug, group, title, summary, talkMinutes?,
  sections: DocSection[],    // heading + body paragraphs + examples
  citations: Citation[],     // primary sources
  deck: DeckSlide[]          // slides for deck mode
}

Example {
  title, whyItMatters?, steps?, code?: { language, value }
}
```

## Adding Content

Edit `src/content/docs.tsx`:
1. Add/modify entries in the `DOCS` array
2. Each page needs: slug, group (for nav grouping), title, summary, sections, citations, deck
3. Use `SOURCES` object for consistent citation URLs
