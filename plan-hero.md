# Execution Plan: Hero Section Refinement (`plan-hero.md`)

## Objective
Refine the portfolio hero section (`index.html` and `assets/css/style.css`) to meet exact layout constraints, copy formulas, structural cleanup, and robust mobile responsiveness.

---

## Step-by-Step Implementation Plan

### 1. Constrain Terminal Container (`assets/css/style.css`)
- **File**: `assets/css/style.css`
- **Target**: `.terminal-hero`
- **Change**: Update max-width from `880px` to `860px` (or `~900px` e.g., `860px`), centered via `margin: 0 auto`, with balanced padding and box sizing.

### 2. Rewrite Headline (`index.html`)
- **File**: `index.html`
- **Target**: Hero `<h1>` inside `.terminal-hero-body`
- **Formula**: `[what you do] + [who for] + [result]`
- **Proposed Copy**:
  `I build <span class="accent">AI-native products</span> that ship fast and scale without drama—for founders who need results, not promises.`

### 3. Tighten Subheadline (`index.html` & `assets/js/script.js`)
- **File**: `index.html` & `assets/js/script.js` (if typing effect overrides or supplies subheadline)
- **Target**: `.hero-sub` / `.typing-text`
- **Change**: Replace multi-part or wordy subheadline with a single, sharp, outcome-focused line:
  `Full-stack Python, Go, and React engineering built for high-velocity teams and zero technical debt.`

### 4. Remove Floating Metrics Row (`index.html`)
- **File**: `index.html`
- **Target**: `<div class="hero-meta">` inside `.terminal-hero-body`
- **Change**: Remove the entire `.hero-meta` block containing `🚀 5+ Production Apps`, `⚡ Python · Go · React`, `⏱️ Reply within 24h` to eliminate clutter inside the terminal container. Also clean up any orphan CSS rules for `.hero-meta` in `assets/css/style.css` if appropriate.

### 5. Ensure Mobile Responsiveness & Zero Overflow (`assets/css/style.css`)
- **File**: `assets/css/style.css`
- **Target**: `@media (max-width: 640px)` and general rules for `.terminal-hero`, `.terminal-hero-body`, typography (`clamp()`), and container widths.
- **Changes**:
  - Ensure `.terminal-hero` width is `100%` with max-width `860px`, and horizontal padding adapts smoothly (`clamp(16px, 4vw, 24px)`).
  - Ensure headline and subheadline use `clamp()` for fluid scaling on small screens (`320px` to `768px`).
  - Prevent horizontal overflow by setting `box-sizing: border-box`, `overflow-x: hidden` on container elements, and ensuring CTA buttons stack cleanly (`flex-direction: column; width: 100%;`).

---

## Verification Plan
1. Inspect `index.html` layout across mobile viewports (`320px`, `375px`, `768px`, `1024px`).
2. Confirm zero horizontal scrollbar / overflow at any viewport size.
3. Validate headline copy format and subheadline outcome focus.
4. Verify terminal dimensions (`~860px` max-width, centered, metrics row absent).
