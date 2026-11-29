# Recon: Resume Current State (2-Column Grid)

## `resume.html` — Current Structure
- **Grid layout:** `display: grid; grid-template-columns: 30% 70%; gap: 0; min-height: 100vh`
- **Left Sidebar (30%):** Dark background `#111111`, white text, sticky position, contact + skills + education
- **Right Content (70%):** White background, dark text, summary + experience + education
- **Sidebar content blocks:** skills-grid (2-column grid), job elements with borders, uppercase letter-spaced section headers
- **Typography:** `system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`
- **Name:** 3rem, font-weight 800, letter-spacing -0.02em
- **Title:** uppercase, letter-spacing 0.15em, font-size 1rem
- **Print styling:** Complex `@media print` rules that convert dark sidebar to white with black text, adjust grid to 1fr 1fr, force color adjustments

## `assets/css/resume.css` — Current Styling
- **Reset:** `box-sizing: border-box; margin: 0; padding: 0;`
- **Body:** `font-family: system-ui, -apple-system, ...; line-height: 1.6; color: #111111; background: #ffffff; print-color-adjust: exact;`
- **Grid layout:** `.resume-container { display: grid; grid-template-columns: 30% 70%; gap: 0; min-height: 100vh; width: 100%; }`
- **Responsive:** `@media screen and (max-width: 768px) { grid-template-columns: 1fr; }`
- **Sidebar:** `background: #111111; color: #ffffff; padding: 40px 32px; position: sticky; top: 0;`
- **Content area:** `background: #ffffff; color: #111111; padding: 40px 32px; overflow-y: auto;`
- **Typography:** Various sizes for name (3rem), title (1rem), section headers (1rem), body (1rem)
- **Print styling:** Complex `@media print` that:
  - Converts grid to `1fr 1fr`
  - Changes sidebar background to `#ffffff`, color to `#000000`
  - Forces body background white, text black `!important`
  - Removes sticky positioning, underlines on links
  - Adjusts skills-grid to `repeat(2, 1fr)`

## Key Characteristics
- Dual-column visual design with dark sidebar
- Sticky sidebar that stays on top
- Grid-based skill display (2 columns in main content)
- Modern sans-serif typography with letter-spaced headers
- Print-ready with color conversions for dark elements
- Full-screen min-height layout