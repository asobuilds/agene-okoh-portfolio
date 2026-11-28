# Plan: Full Screen Hero Background & Layout (`plan-full.md`)

1. Change `background-size` in `.hero` to `cover;` so the image fills the entire screen.
2. Change `background-position` in `.hero` to `center 18%;` (or `center top;` / `center 20%;`) to ensure the subject's face is centered and visible without cutting off the head.
3. Maintain the dark gradient overlay (`.hero-overlay`), ensuring `background: linear-gradient(to right, rgba(10, 10, 15, 0.95) 0%, rgba(10, 10, 15, 0.75) 50%, rgba(10, 10, 15, 0.3) 100%);` or similar so text is perfectly readable over the cover image.
4. Ensure `.hero` and its container maintain proper styling for full viewport layout.
