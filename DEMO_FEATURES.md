# Demo Features for Showcase

---

## Feature 1: Dark Mode Toggle Button

Add a toggle button in the TopBar to switch between light/dark mode manually (currently only uses system preference).

**Files to modify:**
- `src/components/TopBar.tsx`
- `src/app/globals.css` (optional)

**Implementation hints:**
- Add state for theme preference
- Store preference in localStorage
- Toggle `dark` class on `<html>` element

---

## Feature 2: Slide Progress Indicator Dots

Add clickable dots below the deck progress bar showing each slide - click to jump to any slide.

**Files to modify:**
- `src/app/deck/page.tsx`

**Implementation hints:**
- Map over slides array to render dots
- Highlight current slide dot
- onClick handler to set slide index

---

## Feature 3: Copy Link to Current Slide

Add a "Share" button in deck mode that copies the URL with `?slide=N` to clipboard.

**Files to modify:**
- `src/app/deck/page.tsx`

**Implementation hints:**
- Use `window.location` to build URL
- `navigator.clipboard.writeText()` to copy
- Show brief "Copied!" feedback

---

## Feature 4: Keyboard Shortcut Hints Tooltip

Add a `?` button in deck mode that shows a small modal/tooltip with all keyboard shortcuts (arrows, space, N, O, F, T).

**Files to modify:**
- `src/app/deck/page.tsx`

**Implementation hints:**
- Toggle state for showing hints
- Render modal/overlay with shortcut list
- Close on click outside or Escape key

---

## Feature 5: Reading Time Estimate on Doc Pages

Calculate and display estimated reading time based on word count for each doc page (e.g., "5 min read").

**Files to modify:**
- `src/app/docs/[slug]/page.tsx`

**Implementation hints:**
- Count words in sections and examples
- Average reading speed: ~200 words/minute
- Display next to title or in header