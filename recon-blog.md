# Agent 1: Recon - Blog UI & Grid Structure

## Current Blog Grid CSS Classes (from assets/css/style.css)

### Testimonial Grid
- `.testimonials-grid` (line ~543): `grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 24px;`
- `.testimonial-card` (line ~694): 
  - `display: flex; flex-direction: column;`
  - `background: #0a0a0f;` (was `#0a0a0f`, now being changed)
  - `backdrop-filter: none; -webkit-backdrop-filter: none;`
  - `border: 1px solid rgba(255,255,255,0.08); border-radius: 0; padding: 28px;`
  - `transition: all var(--transition);`
- `.testimonial-quote` - font-size 0.95rem, color #fff, line-height 1.65, margin-bottom 24px
- `.testimonial-attrib` - padding-top 20px, border-top, flex display gap 16px
- `.testimonial-avatar` - width/height 48px, border-radius 50%, gradient background, grid placement
- `.testimonial-name` - font-weight 600, font-size 1rem, color #fff
- `.testimonial-role` - font-family var(--font-mono), font-size 0.75rem, color var(--text-muted), margin-top 4px

### Writing / Project Grid
- `.projects-grid` / `.project-card` - semantic mismatch (project cards in writing section)
- `.project-card` (line 246):
  - `display: flex; flex-direction: column;`
  - `background: rgba(255,255,255,0.03);` (being changed to #0a0a0f)
  - `backdrop-filter: blur(16px);` (being removed, set to none)
  - `-webkit-backdrop-filter: blur(16px);` (being removed)
  - `border: 1px solid rgba(255,255,255,0.08);` (being changed)
  - `border-radius: 0;` (being changed to 20px)
  - `overflow: hidden; transition: all var(--transition); color: var(--text); box-shadow: var(--shadow-sm);`
- `.project-card:hover` - `transform: translateY(-4px); box-shadow: var(--shadow-lg); border-color: var(--accent); background: rgba(255,255,255,0.05); color: var(--text);`
- `.project-thumb` - aspect-ratio 16/9, gradient background, color var(--accent), font-size 2.2rem
- `.project-body` - padding 24px, flex 1, display flex flex-direction column
- `.project-body h3` - margin-bottom 8px, color #fff
- `.project-body .project-link` - margin-top 18px, font-weight 600, font-size 0.9rem, inline-flex gap 6px

### Key Issues identified
1. **Emoji size problem** - `.project-thumb` uses large emoji characters (🗺️, 📢, 🎨, 💼) as large 2.2rem "thumbs" which create visual noise
2. **`.project-card` / `.project-body` use `backdrop-filter: blur(16px)`** which is being removed in the redesign
3. **`.project-thumb`** uses emoji characters at 2.2rem creating oversized visual noise
4. **Writing section uses `.project-card` class** - semantic mismatch; should use `.writing-card` or similar
5. **Inconsistent spacing** - some elements have inline `margin-bottom:6px` on `.section-eyebrow` while others use CSS variables
6. **Grid pattern** should be: `grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 24px` for both testimonial and writing grids

## Plan Requirements (for Agent 2 & 3)
- Blog cards should look identical to new Bento/Project cards
- Clean layout, no massive emojis, proper dates, and tags
- Remove backdrop-filter, set border-radius to 20px, use consistent dark background
- Grid: `grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 24px`
- Both `.testimonial-grid` and `.writing-grid` should use the same pattern