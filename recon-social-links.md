# Recon: Social Links in Navbar

- **Files inspected:** `index.html`, `about.html`, `assets/js/script.js`.
- **Navbar implementation:** Generated dynamically via `assets/js/script.js` (`headerHTML`).
- **Current navbar social icon links in `assets/js/script.js`:**
  1. GitHub: `<a href="https://github.com/asobuilds" target="_blank" rel="noopener" aria-label="GitHub" title="GitHub" ...>🐙</a>`
  2. LinkedIn: `<a href="https://www.linkedin.com/in/agene-sunday-4b35702aa" target="_blank" rel="noopener" aria-label="LinkedIn" title="LinkedIn" ...>💼</a>`
  3. Email: `<a href="mailto:agenesunday143@gmail.com" aria-label="Email" title="Email" ...>✉️</a>`

- **Observations:**
  - LinkedIn URL lacks trailing slash (`/`).
  - `rel` attribute uses `noopener` instead of `noopener noreferrer`.
  - All pages loading `assets/js/script.js` get this navbar automatically.
