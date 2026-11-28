# Portfolio Recon: Hero Section & Scroll Blur Logic

## .hero CSS Rules (assets/css/style.css, lines 135-146)

```css
.hero {
  position: relative;
  width: 100%;
  min-height: 100vh;
  background-image: url('../images/home-new.jpg');
  background-size: cover;
  background-position: right center;
  background-attachment: fixed;
  background-repeat: no-repeat;
  color: #111111;
  padding: 120px 0 80px;
}
```

### Exact property values:
- **background-image**: `url('../images/home-new.jpg')`
- **background-size**: `cover`
- **background-position**: `right center`
- **background-attachment**: `fixed`
- **background-repeat**: `no-repeat`
- **color**: `#111111`
- **padding**: `120px 0 80px`
- **position**: `relative`
- **width**: `100%`
- **min-height**: `100vh`

### Pseudo-element:
- `.hero::before` (line 147-156): Absolute positioned gradient overlay covering left 50% of hero, `linear-gradient(to right, rgba(255, 255, 255, 0.02) 0%, transparent 100%)`, `z-index: 1`

---

## .hero-image CSS Rules (assets/css/style.css, lines 206-212)

```css
.hero-image {
  width: 100%;
  max-height: 520px;
  object-fit: cover;
  border-radius: 20px;
  box-shadow: 0 20px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.08);
}
```

### Exact property values:
- **width**: `100%`
- **max-height**: `520px`
- **object-fit**: `cover`
- **border-radius**: `20px`
- **box-shadow**: `0 20px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.08)`

---

## .hero-portrait CSS Rules (assets/css/style.css, referenced in media queries)

`.hero-portrait` does not have a standalone rule outside media queries. It is referenced inside the following media query blocks:

### `@media (max-width: 768px)` (lines 453-460):
```css
.hero-portrait { max-width: 220px; margin: 0 auto; }
```

### `@media (max-width: 640px)` (lines 697-716):
```css
.hero-portrait { max-width: 180px; }
```

### `@media (max-width: 480px)` (lines 762-763):
No specific .hero-portrait rule (inherits from 640px query)

### `@media (max-width: 400px)` (lines 808-815):
```css
.hero-portrait { max-width: 150px; }
```

### `@media (max-height: 500px) and (orientation: landscape)` (lines 826-832):
```css
.hero-portrait { max-width: 130px; }
```

---

## HTML Structure Inside `<section class="hero">` (index.html, lines 21-36)

```html
<section class="hero">
  <div class="hero-overlay"></div>
  <div class="container">
    <div class="hero-content">
      <div class="hero-eyebrow">🟢 Available for Q1/Q2 Projects · Remote Worldwide</div>
      <h1>I build <span class="accent">AI-native products</span> that ship fast and scale without drama—for founders who need results, not promises.</h1>
      <p class="hero-sub"><span class="typing-text"></span></p>
      <div class="hero-ctas">
        <a href="contact.html" class="btn btn-primary">Hire Me
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
        </a>
        <a href="projects.html" class="btn btn-secondary">Explore Projects</a>
      </div>
    </div>
  </div>
</section>
```

### Structure breakdown:
- **`.hero-overlay`**: Empty div used as absolute-positioned background overlay within the hero section
- **`.container`**: Absolutely positioned container (`position: absolute; left: 6%; top: 50%; transform: translateY(-50);`) with `max-width: 650px`, `background: rgba(255, 255, 255, 0.4)`, `backdrop-filter: blur(10px)`, `border-radius: 20px`, `padding: 40px`, `color: #111111`
- **`.hero-content`**: Max-width container (`max-width: 800px; margin: 0 auto`) holding the hero copy
- **`.hero-eyebrow`**: Top label line with green globe emoji and availability text
- **`<h1>`**: Main headline with `<span class="accent">` highlighting "AI-native products"
- **`.hero-sub`**: Subheadline paragraph containing the typing-text span
- **`.hero-ctas`**: CTA button group with primary (Hire Me) and secondary (Explore Projects) actions

### `<img>` tags inside hero:
No `<img>` tags exist directly inside the `<section class="hero">`. The hero background image is set via CSS `background-image` on the `.hero` selector itself. The `.hero-image` CSS rule exists but is not instantiated in the HTML — it appears to be a placeholder for a future portrait/image element.

---

## Scroll Blur JS Logic (assets/js/script.js, lines 198-204)

```javascript
/* ============ SCROLL ANIMATIONS ============ */
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => { entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }); }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
} else {
  document.querySelectorAll('.fade-in').forEach(el => el.classList.add('visible'));
}
```

### How it works:
1. Checks for `IntersectionObserver` support in the browser
2. Creates an `IntersectionObserver` with:
   - **threshold**: `0.08` (8% of the element must be visible to trigger)
   - **rootMargin**: `'0px 0px -40px 0px'` (triggers when element is 40px above the viewport — early trigger as it scrolls into view)
3. Observes all elements with class `.fade-in`
4. When an element intersects the viewport, the class `'visible'` is added to it
5. Fallback: If `IntersectionObserver` is not supported, all `.fade-in` elements immediately get the `'visible'` class applied

The `.fade-in` CSS class (style.css line 383-384) defines the animation:
```css
.fade-in { opacity: 0; transform: translateY(20px); transition: opacity 600ms ease, transform 600ms ease; }
.fade-in.visible { opacity: 1; transform: translateY(0); }
```

When `.visible` is added via JS, the element animates from transparent/offset position to fully visible over 600ms.
