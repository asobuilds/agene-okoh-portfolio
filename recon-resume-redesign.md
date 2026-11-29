# Recon: Resume Redesign Current State

## `resume.html` — Current Structure
- Single column layout
- `.resume-container` max-width: 21cm, centered
- `.resume-header` with `.name`, `.role`, `.contact` in normal flow
- `.summary` section with h2 + p
- `.technical-skills` with `.skill-grid` (3-column grid of skill blocks)
- `.experience` with `.job` elements
- `.education` with `<ul><li>` items
- `.resume-footer` with copyright + "Back to Portfolio" link
- Light/default background, no distinctive branding

## `assets/css/resume.css` — Current Styling
- Default system font (Segoe UI, Tahoma, Arial)
- Basic typography: name 2.5rem, section h2 1.5rem
- Light gray backgrounds (`#f8f9fa`), dark text (#2d3748)
- Print: A4 size, 2cm margins, page numbering
- `.skill-grid`: repeat(3, 1fr) desktop, repeat(2, 1fr) mobile
- Simple borders, minimal visual hierarchy
- No dark mode / high-contrast option
- Print: `print-color-adjust: exact`, visibility toggling

## Key Issues
1. **Boring layout** — single column, no visual distinction between sections
2. **No branding** — doesn't project a top-tier engineering brand
3. **Generic typography** — system fonts, no personality
4. **No dual-column design** — missed opportunity for contact/info sidebar
5. **Print-ready but not web-stunning** — functional but unmemorable

## Required Changes (from plan)
- 2-column CSS Grid: left 30% (dark), right 70% (white)
- Modern sans-serif typography (Inter/system-ui)
- Huge bold name, uppercase section titles
- Specific content as outlined
- Print @media print rules for clean A4 PDF