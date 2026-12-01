# Recon: Mobile Menu Toggle

- **Hamburger Element:** Generated dynamically in `assets/js/script.js` as `<button class="menu-toggle" id="menu-toggle" aria-label="Menu">...</button>`.
- **Menu Container:** Generated dynamically in `assets/js/script.js` as `<nav class="nav-links" id="nav-links">...</nav>`.
- **Event Listener in `assets/js/script.js`:**
  ```javascript
  const navLinks = document.getElementById('nav-links');
  const menuToggle = document.getElementById('menu-toggle');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      navLinks.classList.toggle('open');
    });
  }
  ```
- **CSS Status (`assets/css/style.css`):**
  - `.menu-toggle` has `display: none;` on desktop and `@media (max-width: 900px)` sets `display: grid; z-index: 9999; pointer-events: auto; position: relative; cursor: pointer; min-width: 44px; min-height: 44px;`.
  - `.nav-links` on mobile (`max-width: 900px`) has `position: fixed; top: calc(32px + var(--header-h)); z-index: 9999; opacity: 0; visibility: hidden;` and `.nav-links.open` / `.nav-links.active` has `opacity: 1; visibility: visible;`.
- **Potential Issue:**
  - The script listens for `.open`, but some expectations might check for `.active` or `.open`. Let's support both `.open` and `.active` in CSS (`.nav-links.open, .nav-links.active`) and JS (`navLinks.classList.toggle('open'); navLinks.classList.toggle('active');`) to guarantee compatibility.
  - Ensure the class name checked by CSS and JS is fully synchronized.
