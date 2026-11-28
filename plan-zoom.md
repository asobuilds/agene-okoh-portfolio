# Plan: Zoom-Out Hero Background (`plan-zoom.md`)
1. Change `background-size` to `contain;` so the entire image is visible without zooming or cropping.
2. Change `background-position` to `right center;` so the portrait sits neatly on the right side of the screen.
3. Set the `.hero` background-color to `#0a0a0f` so the empty space on the left is a solid dark color.
4. Set `.hero-overlay` to a linear-gradient that is solid `#0a0a0f` on the left (`rgba(10, 10, 15, 1) 0%`, `rgba(10, 10, 15, 0.9) 45%`, `rgba(10, 10, 15, 0) 100%`), so the text on the left is readable and the image on the right blends seamlessly into the dark background.
5. Ensure the text container (`.hero .container`) is on the left side (`max-width: 650px`, `position: relative`, `z-index: 2`).
6. Ensure `min-height: 100vh` so it fills the screen vertically.
