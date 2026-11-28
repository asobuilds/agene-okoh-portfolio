# Implementation Plan: Hero Background Image & Parallax Effect (`plan-bg.md`)

## Objective
Update the portfolio hero section background to use `assets/images/hero-bg.jpg` with a fixed parallax effect, dark gradient overlay for readability, full-height viewport coverage (`min-height: 100vh`), solid backgrounds for subsequent sections to ensure smooth scrolling over the fixed background, and iOS/mobile fallback (`background-attachment: scroll`).

---

## Implementation Steps

### Step 1: Update Hero Background Image Source
- **File**: `assets/css/style.css`
- **Location**: `.hero` class rule (approx. lines 131–143)
- **Change**: Replace `profile.jpg` with `hero-bg.jpg` in the `background-image` property value:
  ```css
  background-image: linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.85)), url('../images/hero-bg.jpg');
  ```

### Step 2: Implement Parallax Fixed Background & Positioning
- **File**: `assets/css/style.css`
- **Location**: `.hero` class rule
- **Change**: Add `background-attachment: fixed;` and update background properties to keep the focal point visible:
  ```css
  background-attachment: fixed;
  background-size: cover;
  background-position: center top;
  ```

### Step 3: Verify Dark Gradient Overlay Hierarchy
- **File**: `assets/css/style.css`
- **Location**: `.hero` class rule
- **Verification**: Ensure the `linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.85))` is listed first in `background-image` so it sits on top of `url('../images/hero-bg.jpg')`, maintaining high contrast and readability for white text and text shadows.

### Step 4: Ensure Smooth Scrolling & Full-Height Coverage
- **File**: `assets/css/style.css`
- **Location**: `.hero` and subsequent sections/body
- **Changes**:
  1. Set hero minimum height to `100vh`:
     ```css
     min-height: 100vh;
     ```
  2. Ensure body and section elements (e.g. `.section`, Bento grid, metrics, marquee, footer) have solid background colors (`background: var(--bg);` or `background: var(--bg-alt);`) so they cleanly cover the fixed hero background when scrolling down the page.

### Step 5: Mobile Fallback for iOS Reliability
- **File**: `assets/css/style.css`
- **Location**: `@media (max-width: 768px)` media query
- **Change**: Override `background-attachment` to `scroll` on mobile devices where `fixed` background attachment can cause visual glitches or jitter on iOS Safari:
  ```css
  @media (max-width: 768px) {
    .hero {
      background-attachment: scroll;
      background-position: top center;
    }
  }
  ```

---

## Verification Plan
1. Inspect desktop view: verify fixed parallax background scrolling effect and readability.
2. Inspect mobile view (< 768px): verify `background-attachment: scroll` fallback and proper top alignment.
3. Run project build if applicable (`npm run build`).
