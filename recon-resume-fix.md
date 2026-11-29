# Recon: About Page Resume Link Structure

## Current State

### `about.html` — "Download Resume (PDF)" Button
- **Line 48:** `<a href="resume.html" download="Agene_Okoh_Resume.pdf" class="btn btn-primary" style="width:100%; justify-content:center;" target="_blank">⬇ Download Resume (PDF)</a>`
- Current `href` already points to `resume.html` (correct)
- Button text: "⬇ Download Resume (PDF)"
- Has `target="_blank"` attribute

### `about.html` — "Resume Preview" Iframe
- **Line 52:** `<iframe src="assets/Agene_Okoh_Resume.pdf" width="100%" height="420" title="Agene S. Okoh — Resume"><p>Your browser does not support PDFs. <a href="assets/Agene_Okoh_Resume.pdf" download>Download the PDF</a>.</p></iframe>`
- Current `src` points to `assets/Agene_Okoh_Resume.pdf` (the old PDF file)
- Shows PDF preview inside the about page
- Has fallback download link

### `resume.html` — Already Exists
- Contains synthesized CV data with "NativityGuard.com" project name
- Linked to `assets/css/resume.css` for styling
- Has professional layout with header, summary, skills, experience, education, footer

### `assets/css/resume.css` — Already Exists
- Print-optimized stylesheet with `@media print` rules
- A4 page size, 2cm margins, page numbering
- Clean sans-serif typography, skill grid, section headers

## Issues Identified

1. **Preview Iframe Stale:** The `<iframe>` in `about.html` still points to the old PDF (`assets/Agene_Okoh_Resume.pdf`) which may contain corrupted/"CommunityShield" data. Should point to `resume.html` instead so recruiters see the new HTML resume.

2. **Button Text Mismatch:** The button says "Download Resume (PDF)" but now links to `resume.html` (an HTML page). Text should change to "View Full Resume ↗" to accurately reflect the destination.

3. **PDF File May Be Outdated:** The `assets/Agene_Okoh_Resume.pdf` file may contain old data ("CommunityShield"). The new source of truth is `resume.html`.

## Recommendations

1. Update the "Download Resume" button text to "View Full Resume ↗"
2. Update the `<iframe>` `src` from `assets/Agene_Okoh_Resume.pdf` to `resume.html`
3. Ensure `resume.html` contains the correct synthesized data with "NativityGuard.com"
4. Ensure `assets/css/resume.css` has full `@media print` support