# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A local-first doc website + slide-style deck for a 1-hour seminar on Cursor-based agentic development. Built with Next.js 15 (App Router), Tailwind CSS 4, and Framer Motion.

## Commands

```bash
npm install          # Install dependencies
npm run dev          # Start dev server (default: http://localhost:3000)
npm run dev -- --port 5174  # Use custom port
npm run build        # Production build
npm run lint         # Run ESLint
npx tsc --noEmit     # Type check without emitting
```

Key URLs:
- `/docs/intro` - Docs landing (root redirects here)
- `/docs/[slug]` - Dynamic doc pages
- `/deck` - Slide deck mode (keyboard nav: arrows, space, page up/down)
- `/examples` - Interactive tool demos
- `/examples/[tool]` - Individual tool demo pages
- `/docs/references` - Sources

## Architecture

### Content System

Two content files define all site content as TypeScript data structures:

**`src/content/docs.tsx`** - Documentation pages and deck slides:
- `DOCS` array contains all `DocPage` objects with sections, examples, code snippets, citations, and deck slides
- `DOC_BY_SLUG` provides slug-based lookup
- `NAV_GROUPS` generates sidebar navigation from the DOCS array
- `getAllSlides()` flattens deck slides from all pages for deck mode
- `SOURCES` object contains all external URLs for consistent citations

**`src/content/examples.tsx`** - Interactive tool demos:
- `EXAMPLES` array contains `ExamplePage` objects for each tool (worktrees, visual-editor, debug-mode, react-grab, cursor-cli, claude-code)
- `EXAMPLE_BY_SLUG` provides slug-based lookup
- `EXAMPLE_NAV` groups examples by tool category (Cursor vs Ecosystem)

### Routing

- `/` - Redirects to `/docs/intro`
- `/docs/[slug]` - Dynamic doc pages rendered from `DOC_BY_SLUG`
- `/deck` - Client-side slide presentation with keyboard navigation (arrow keys, space, page up/down)
- `/docs/references` - Static references page
- `/examples` - Examples landing page
- `/examples/[tool]` - Dynamic example pages rendered from `EXAMPLE_BY_SLUG`

### Components

- `SidebarNav` - Animated navigation sidebar with gradient active indicator
- `TopBar` - Top navigation with glassmorphism effect
- `CodeBlock` - Syntax-highlighted code blocks with language-colored indicator
- `CopyButton` - Animated copy-to-clipboard with icon transitions
- `src/components/examples/` - Interactive demo components for each tool (DebugModeDemo, VisualEditorDemo, etc.)

### Animation System

Animations are defined in `src/lib/animations.ts` using Framer Motion:
- `staggerContainer` / `fadeUpItem` - Staggered entrance animations
- `bulletContainer` / `bulletItem` - Deck slide bullet animations
- `slideTransition` - Deck slide transitions
- `cardHover` - Card hover effects
- `buttonVariants` - Button hover/tap effects

**SSR Safety**: Use the `useMounted()` hook from `src/lib/use-mounted.ts` to guard Framer Motion hover/tap animations and avoid hydration mismatches:
```typescript
const mounted = useMounted();
<motion.div whileHover={mounted ? { scale: 1.02 } : undefined} />
```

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

**For docs/deck content** - Edit `src/content/docs.tsx`:
1. Add/modify entries in the `DOCS` array
2. Each page needs: slug, group (for nav grouping), title, summary, sections, citations, deck
3. Use `SOURCES` object for consistent citation URLs

**For tool examples** - Edit `src/content/examples.tsx`:

1. Add/modify entries in the `EXAMPLES` array
2. Each example needs: slug, tool, title, tagline, description, icon, demos, resources
3. Optionally add interactive demo component in `src/components/examples/`

## Styling

- Use Tailwind CSS classes exclusively (no CSS modules or styled-components)
- Design tokens are CSS custom properties in `globals.css` (use `var(--name)`)
- Utility classes: `.gradient-text`, `.glass-card`, `.gradient-border`, `.animated-underline`
- Dark mode: uses `dark:` Tailwind variant and `prefers-color-scheme` media query
- Glassmorphism pattern: `bg-white/50 backdrop-blur-sm` (light) or `dark:bg-zinc-900/50`
