# AGENTS.md

> Generated: December 17, 2025 — Based on codebase analysis of existing patterns and conventions.

## Project Overview

A local-first documentation website + slide-style deck for a 1-hour seminar on Cursor-based agentic development. The site features a docs mode with rich content sections and a presentation deck mode with keyboard navigation.

### Tech Stack

- **Language**: TypeScript 5.0 (strict mode enabled)
- **Framework**: Next.js 15.0 (App Router)
- **Runtime**: React 19.0
- **Styling**: Tailwind CSS 4.0 (PostCSS plugin: `@tailwindcss/postcss`)
- **Animation**: Framer Motion 12.23
- **Package Manager**: npm
- **Build Tool**: Next.js built-in (Turbopack in dev)

### Key Dependencies

| Package        | Purpose                                      |
| -------------- | -------------------------------------------- |
| `next`         | App Router, SSR, file-based routing          |
| `framer-motion`| Page transitions, hover effects, animations  |
| `tailwindcss`  | Utility-first styling via PostCSS            |

---

## Project Structure

```
sem/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx          # Root layout with sidebar + topbar
│   │   ├── page.tsx            # Redirects to /docs/intro
│   │   ├── globals.css         # CSS variables, utility classes
│   │   ├── docs/
│   │   │   ├── [slug]/page.tsx # Dynamic doc pages
│   │   │   ├── page.tsx        # Redirects to /docs/intro
│   │   │   └── references/page.tsx
│   │   └── deck/page.tsx       # Slide presentation mode
│   ├── components/             # Reusable UI components
│   │   ├── CodeBlock.tsx       # Syntax-highlighted code display
│   │   ├── CopyButton.tsx      # Animated copy-to-clipboard
│   │   ├── SidebarNav.tsx      # Navigation sidebar
│   │   └── TopBar.tsx          # Top navigation bar
│   ├── content/
│   │   └── docs.tsx            # All content as TypeScript data
│   └── lib/
│       ├── animations.ts       # Framer Motion variants
│       └── use-mounted.ts      # SSR-safe mount hook
├── CLAUDE.md                   # Project guidance for AI agents
├── package.json
├── tsconfig.json
├── next.config.ts
└── postcss.config.mjs
```

### Important Files

| File                       | Purpose                                              |
| -------------------------- | ---------------------------------------------------- |
| `src/content/docs.tsx`     | All content: pages, sections, examples, deck slides  |
| `src/app/globals.css`      | Design tokens, utility classes, CSS custom properties|
| `src/lib/animations.ts`    | Reusable Framer Motion animation variants            |
| `CLAUDE.md`                | Existing AI agent guidance (legacy)                  |

---

## Development Commands

### Setup

```bash
npm install
```

### Development

```bash
# Start dev server (default: http://localhost:3000)
npm run dev

# Use custom port
npm run dev -- --port 5174
```

### Building

```bash
npm run build    # Production build
npm run start    # Start production server
```

### Per-File Operations (Preferred for Fast Feedback)

```bash
# Type check single file
npx tsc --noEmit src/path/to/file.tsx

# Lint (uses Next.js lint)
npm run lint

# Type check entire project
npx tsc --noEmit
```

### Key URLs

- `/` → Redirects to `/docs/intro`
- `/docs/[slug]` → Dynamic doc pages
- `/deck` → Slide presentation mode
- `/docs/references` → All source links

---

## Code Style & Conventions

### Naming Conventions

| Context           | Convention      | Example                          |
| ----------------- | --------------- | -------------------------------- |
| **Files (utils)** | kebab-case      | `use-mounted.ts`, `animations.ts`|
| **Files (components)** | PascalCase | `CodeBlock.tsx`, `SidebarNav.tsx`|
| **Components**    | PascalCase      | `export function TopBar()`       |
| **Functions**     | camelCase       | `getAllSlides()`, `useMounted()` |
| **Variables**     | camelCase       | `const mounted = useMounted()`   |
| **Constants**     | SCREAMING_SNAKE | `DOCS`, `SOURCES`, `NAV_GROUPS`  |
| **Types**         | PascalCase      | `type DocPage`, `type Citation`  |
| **CSS Variables** | kebab-case      | `--accent-1`, `--gradient-glow`  |

### Import Organization

Follow this order (observed pattern):

```typescript
// 1. React/Next.js imports
"use client";
import { useCallback, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

// 2. Third-party libraries
import { motion, AnimatePresence } from "framer-motion";

// 3. Internal imports (path alias @/*)
import { CodeBlock } from "@/components/CodeBlock";
import { DOC_BY_SLUG } from "@/content/docs";
import { useMounted } from "@/lib/use-mounted";
```

### Component Structure Pattern

```typescript
"use client";

import { ... } from "react";
import { motion } from "framer-motion";
import { useMounted } from "@/lib/use-mounted";

type Props = {
  // Props defined inline for single-use, exported for reuse
};

export function ComponentName({ prop1, prop2 }: Props) {
  const mounted = useMounted(); // SSR-safe animations
  
  // Early return for invalid state
  if (!data) return null;

  return (
    <motion.div
      whileHover={mounted ? { scale: 1.02 } : undefined}
      // ...
    >
      {/* JSX */}
    </motion.div>
  );
}
```

### Styling Rules

1. **Always use Tailwind CSS** for styling—no CSS modules or styled-components
2. **CSS variables** are defined in `globals.css` and used via `var(--name)`
3. **Utility classes** are defined in `globals.css`: `.gradient-text`, `.glass-card`, `.gradient-border`, `.animated-underline`
4. **Dark mode** is handled via `dark:` Tailwind variant and `prefers-color-scheme` media query
5. **Glassmorphism** pattern: `bg-white/50 backdrop-blur-sm` (light) or `dark:bg-zinc-900/50`

### Animation Patterns

```typescript
// Use useMounted() to avoid SSR hydration mismatches
const mounted = useMounted();

<motion.div
  whileHover={mounted ? { y: -2 } : undefined}
  // ...
/>
```

Reuse variants from `src/lib/animations.ts`:
- `staggerContainer` / `fadeUpItem` — staggered entrance
- `bulletContainer` / `bulletItem` — deck slide bullets
- `slideTransition` — deck slide transitions
- `cardHover` — card hover effects
- `buttonVariants` — button hover/tap states

### Anti-Patterns to Avoid

```typescript
// ❌ Don't use CSS modules
import styles from './Button.module.css';

// ✅ Use Tailwind classes
<button className="rounded-lg bg-violet-500 px-4 py-2" />

// ❌ Don't animate without mount check (causes hydration errors)
<motion.div whileHover={{ scale: 1.02 }} />

// ✅ Guard animations with useMounted()
<motion.div whileHover={mounted ? { scale: 1.02 } : undefined} />

// ❌ Don't define types separately when used once
// ✅ Inline type definitions for component props
type Props = { value: string };
export function Component({ value }: Props) { ... }
```

---

## Content System

All content is authored in `src/content/docs.tsx` as TypeScript data structures:

```typescript
// Key exports
export const DOCS: DocPage[]                    // All doc pages
export const DOC_BY_SLUG: Record<string, DocPage> // Lookup by slug
export const NAV_GROUPS                         // Sidebar navigation
export function getAllSlides(): DeckSlideResolved[] // Flattened deck slides
```

### Adding Content

1. Edit `src/content/docs.tsx`
2. Add/modify entries in the `DOCS` array
3. Required fields: `slug`, `group`, `title`, `summary`, `sections`, `citations`, `deck`
4. Use the `SOURCES` object for consistent citation URLs

### Content Types

```typescript
type DocPage = {
  slug: string;           // URL segment
  group: string;          // Nav group (e.g., "Cursor — Core")
  title: string;          // Page title
  summary: string;        // Brief description
  talkMinutes?: number;   // Estimated talk time
  sections: DocSection[]; // Page content
  citations: Citation[];  // Source links
  deck: DeckSlide[];      // Slides for deck mode
};

type DocSection = {
  heading: string;
  body: string[];         // Paragraphs (supports backtick inline code)
  examples: Example[];
};

type Example = {
  title: string;
  whyItMatters?: string;
  steps?: string[];
  code?: { language: string; value: string };
};
```

---

## Testing Guidelines

### Test Framework

This project does not currently have a test suite configured. If adding tests:

- **Recommended**: Vitest (for speed) or Jest
- **Location**: Co-locate tests as `*.test.tsx` or use `__tests__/` directory
- **E2E**: Consider Playwright for deck navigation testing

### Running Tests (if configured)

```bash
# Would be:
npm test                      # Run all tests
npm test -- path/to/file.test.tsx  # Single file
```

---

## Git & Version Control

### Commit Messages

Observed pattern: `type: description`

```
cursor: empty commit to allow worktree creation
feat: add new doc page for debug mode
fix: correct hydration error in SidebarNav
```

### Branch Naming

Not strictly enforced. Suggested: `feature/slug`, `fix/issue-description`

### Pre-Commit Checks

No git hooks configured. Before committing:

```bash
npm run lint        # Check for linting errors
npx tsc --noEmit    # Type check
npm run build       # Verify production build
```

---

## Debugging & Issue Resolution

### Common Issues

| Issue                          | Solution                                              |
| ------------------------------ | ----------------------------------------------------- |
| Hydration mismatch with motion | Wrap `whileHover`/`whileTap` with `useMounted()` check|
| CSS variables not working      | Check `globals.css` is imported in layout             |
| Deck navigation not responding | Ensure focus is on page (not input elements)          |
| Dark mode not switching        | Uses `prefers-color-scheme`—check system settings     |

### Console Debugging

The dev script injects React Grab in development mode for UI context selection:

```typescript
// In layout.tsx (development only)
<Script src="//unpkg.com/react-grab/dist/index.global.js" />
<Script src="//unpkg.com/@react-grab/claude-code/dist/client.global.js" />
```

---

## Architecture & Design Patterns

### Routing

- **App Router**: All routes under `src/app/`
- **Dynamic routes**: `[slug]` pattern for doc pages
- **Redirects**: Root and `/docs` redirect to `/docs/intro`

### Data Flow

```
src/content/docs.tsx  →  DOCS array
        ↓
DOC_BY_SLUG[slug]     →  Page component
        ↓
Render sections, examples, citations
```

### Animation System

Centralized in `src/lib/animations.ts`. Components import variants:

```typescript
import { staggerContainer, fadeUpItem } from "@/lib/animations";

<motion.div variants={staggerContainer} initial="initial" animate="animate">
  <motion.div variants={fadeUpItem}>Item</motion.div>
</motion.div>
```

### Design Tokens

CSS custom properties in `globals.css`:

| Token                 | Purpose                           |
| --------------------- | --------------------------------- |
| `--accent-1/2/3`      | Indigo → Violet → Purple gradient |
| `--gradient-accent`   | Primary gradient for text/buttons |
| `--gradient-subtle`   | Background tints                  |
| `--glass-bg/border`   | Glassmorphism effect              |
| `--shadow-sm/md/lg`   | Elevation shadows                 |

---

## Boundaries & Permissions

### ✅ Always Do

- Use Tailwind classes for styling—never CSS modules
- Wrap Framer Motion hover/tap animations with `useMounted()` check
- Run `npm run lint` after modifying files
- Run `npx tsc --noEmit` to type-check before committing
- Add content through `src/content/docs.tsx`, not hardcoded in components
- Use the `@/*` path alias for imports

### ⚠️ Ask First

- Adding new dependencies (check if Tailwind/Framer Motion already covers the need)
- Modifying `globals.css` design tokens
- Changing the content data structure in `docs.tsx`
- Adding new routes or changing the routing pattern

### 🚫 Never Do

- Commit secrets, API keys, or credentials
- Use CSS-in-JS or CSS modules (Tailwind only)
- Modify `.next/` directory contents
- Push directly to main/master branch without review
- Add external stylesheets or fonts (use Geist from `next/font`)

### Files to Never Modify

- `.next/*` — build output
- `node_modules/*` — dependencies

### Files to Be Careful With

- `src/content/docs.tsx` — all content lives here; changes affect entire site
- `src/app/globals.css` — design tokens used throughout
- `next.config.ts` — affects build behavior
- `tsconfig.json` — TypeScript settings

---

## Environment Setup

### Required Environment Variables

None required for local development. The app is designed to run fully locally.

### Local Development Setup

```bash
# 1. Clone and install
git clone <repo-url>
cd sem
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
open http://localhost:3000/docs/intro
```

### IDE Recommendations

- **Editor**: VS Code / Cursor with TypeScript + Tailwind CSS IntelliSense
- **Extensions**: 
  - Tailwind CSS IntelliSense
  - ESLint
  - Prettier (if configured)

---

## Quick Reference

### Key Commands

| Command           | Purpose                          |
| ----------------- | -------------------------------- |
| `npm run dev`     | Start dev server                 |
| `npm run build`   | Production build                 |
| `npm run lint`    | Run ESLint                       |
| `npx tsc --noEmit`| Type check without emitting      |

### Key Files for Common Tasks

| Task                      | File                            |
| ------------------------- | ------------------------------- |
| Add/edit content          | `src/content/docs.tsx`          |
| Add new component         | `src/components/NewComponent.tsx` |
| Modify design tokens      | `src/app/globals.css`           |
| Add animation variant     | `src/lib/animations.ts`         |
| Change layout structure   | `src/app/layout.tsx`            |
