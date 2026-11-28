# Reconnaissance Findings: Hero & Bento Grid

## 1. Hero Section & Background Image
- **Container Class**: `.hero` (defined in `assets/css/style.css`, lines 131–143)
- **Background Image & Gradient Overlay**:
  - Implemented via `background-image` property on `.hero`:
    ```css
    background-image: linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.85)), url('../images/profile.jpg');
    ```
  - Background properties:
    ```css
    background-size: cover;
    background-position: center;
    min-height: 85vh;
    display: flex;
    align-items: center;
    position: relative;
    width: 100%;
    color: #ffffff;
    text-shadow: 0 2px 4px rgba(0,0,0,0.5);
    padding: 120px 0 80px;
    ```
  - Mobile override (`@media (max-width: 768px)`):
    ```css
    background-position: top center;
    ```

## 2. Text Positioning & Hero Elements
- **Wrapper**: `<div class="container" style="position: relative; z-index: 2;">` inside `<section class="hero">`.
- **Eyebrow**: `.hero .hero-eyebrow` (`font-family: var(--font-mono); font-size: 0.85rem; color: #4ade80; margin-bottom: 16px; display: inline-flex; align-items: center; gap: 8px; text-shadow: 0 2px 4px rgba(0,0,0,0.5);`)
- **Headline**: `.hero h1` (`font-size: clamp(2rem, 5vw, 3.25rem); color: #ffffff; margin-bottom: 20px; line-height: 1.15; text-shadow: 0 2px 4px rgba(0,0,0,0.5);`)
  - Accent text: `.hero h1 .accent` (`color: var(--accent, #60a5fa);`)
- **Subtitle / Typing text**: `.hero .hero-sub` (`font-size: clamp(1rem, 1.3vw, 1.2rem); color: rgba(255, 255, 255, 0.9); max-width: 600px; margin-bottom: 32px; min-height: 1.8em; text-shadow: 0 2px 4px rgba(0,0,0,0.5);`)
- **CTAs**: `.hero .hero-ctas` (`display: flex; gap: 14px; flex-wrap: wrap; margin-bottom: 0;`)
  - Secondary button custom styling in hero: `.hero .btn-secondary` (`background: rgba(255, 255, 255, 0.15); color: #ffffff; border-color: rgba(255, 255, 255, 0.3); backdrop-filter: blur(8px);`)

## 3. Bento Grid Positioning & Layout
- **Grid Container**: `.bento-grid` (lines 989–992)
  ```css
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  ```
- **Cards & Spanning**:
  - Base card: `.bento-card` (`background: transparent; border: none; border-radius: var(--radius-xl); padding: 32px; display: flex; flex-direction: column; justify-content: space-between; transition: all var(--transition); position: relative; overflow: hidden; text-decoration: none; color: var(--text); box-shadow: none;`)
  - Large card: `.bento-large` (`grid-column: span 2;`)
  - Small card: `.bento-small` (`grid-column: span 1;`)
  - Wide card: `.bento-wide` (`grid-column: 1 / -1;`)
- **Responsive Breakpoints**:
  - Max-width 1024px: 2 columns (`grid-template-columns: repeat(2, 1fr);`, `.bento-wide` spans 2).
  - Max-width 768px: 1 column (`grid-template-columns: 1fr;`, all span 1).

## 4. Sections Below Hero
- **General Section**: `.section` (`padding: clamp(64px, 8vw, 104px) 0;`)
- **Container**: `.container` (`max-width: var(--max-width); margin-left: auto; margin-right: auto; padding-left: clamp(20px, 4vw, 32px); padding-right: clamp(20px, 4vw, 32px); width: 100%;`)
- **Metrics Section**: `.metrics-section` (`padding: 40px 0 20px;`) with `.metrics-grid` (4 columns, responsive to 2 and 1).
- **Marquee Section**: `.marquee-section` (`position: relative; width: 100%; overflow: hidden; background: var(--bg-alt); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); padding: 20px 0; margin: 40px 0;`)
